import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(PrismaService.name);

  async onModuleInit(): Promise<void> {
    if (!process.env.DATABASE_URL) {
      this.logger.warn(
        'DATABASE_URL chưa được cấu hình — bỏ qua kết nối PostgreSQL khi khởi động.',
      );
      return;
    }

    const connectTask = this.$connect()
      .then(() => {
        this.logger.log('Đã kết nối PostgreSQL qua Prisma.');
      })
      .catch((error: unknown) => {
        this.logger.warn(
          `Không thể kết nối PostgreSQL lúc khởi động (hãy chạy "pnpm db:up"): ${
            error instanceof Error ? error.message : String(error)
          }`,
        );
      });

    if (process.env.NODE_ENV === 'production') {
      await connectTask;
    }
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }
}
