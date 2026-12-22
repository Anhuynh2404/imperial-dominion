import {
  Global,
  Inject,
  Logger,
  Module,
  OnApplicationShutdown,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Queue } from 'bullmq';
import Redis from 'ioredis';
import {
  BULLMQ_CONNECTION,
  GAME_TICK_QUEUE,
  REDIS_CLIENT,
} from './redis.constants';

function parseRedisConnection(redisUrl: string): {
  host: string;
  port: number;
  password?: string;
} {
  const parsed = new URL(redisUrl);
  return {
    host: parsed.hostname || 'localhost',
    port: parsed.port ? Number(parsed.port) : 6379,
    ...(parsed.password ? { password: parsed.password } : {}),
  };
}

@Global()
@Module({
  providers: [
    {
      provide: BULLMQ_CONNECTION,
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const redisUrl = config.get<string>('REDIS_URL', 'redis://localhost:6379');
        return {
          ...parseRedisConnection(redisUrl),
          maxRetriesPerRequest: null,
          lazyConnect: true,
        };
      },
    },
    {
      provide: REDIS_CLIENT,
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const logger = new Logger('RedisClient');
        const redisUrl = config.get<string>('REDIS_URL', 'redis://localhost:6379');
        const client = new Redis(redisUrl, {
          lazyConnect: true,
          maxRetriesPerRequest: null,
        });
        client.on('error', (err) => {
          logger.warn(`Redis connection error: ${err.message}`);
        });
        return client;
      },
    },
    {
      provide: GAME_TICK_QUEUE,
      inject: [BULLMQ_CONNECTION],
      useFactory: (connection: {
        host: string;
        port: number;
        password?: string;
        maxRetriesPerRequest: null;
        lazyConnect: boolean;
      }) => {
        const logger = new Logger('BullMQ');
        const queue = new Queue('game-economy-tick', {
          connection,
          skipVersionCheck: true,
        });
        queue.on('error', (err) => {
          logger.warn(`BullMQ queue error: ${err.message}`);
        });
        return queue;
      },
    },
  ],
  exports: [REDIS_CLIENT, BULLMQ_CONNECTION, GAME_TICK_QUEUE],
})
export class RedisModule implements OnApplicationShutdown {
  constructor(
    @Inject(REDIS_CLIENT) private readonly redisClient: Redis,
    @Inject(GAME_TICK_QUEUE) private readonly gameTickQueue: Queue,
  ) {}

  async onApplicationShutdown(): Promise<void> {
    await this.gameTickQueue.close().catch(() => undefined);
    this.redisClient.disconnect();
  }
}
