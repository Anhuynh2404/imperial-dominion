import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { GameGateway } from './gateway/game.gateway';
import { AuthModule } from './modules/auth/auth.module';
import { CombatModule } from './modules/combat/combat.module';
import { CourtModule } from './modules/court/court.module';
import { FactionModule } from './modules/faction/faction.module';
import { TerritoryModule } from './modules/territory/territory.module';
import { PrismaModule } from './prisma/prisma.module';
import { RedisModule } from './redis/redis.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '.env.example'],
    }),
    PrismaModule,
    RedisModule,
    AuthModule,
    TerritoryModule,
    CombatModule,
    CourtModule,
    FactionModule,
  ],
  controllers: [AppController],
  providers: [GameGateway],
})
export class AppModule {}
