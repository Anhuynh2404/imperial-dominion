import { Controller, Get } from '@nestjs/common';
import { ECONOMY_CONSTANTS, GAME_CORE_VERSION } from '@imperial/core';

@Controller()
export class AppController {
  @Get('health')
  getHealth() {
    return {
      status: 'ok',
      service: '@imperial/api',
      coreVersion: GAME_CORE_VERSION,
      economy: {
        tilesPerRegion: ECONOMY_CONSTANTS.TILES_PER_REGION,
        goldPerGem: ECONOMY_CONSTANTS.GOLD_PER_GEM,
        productionCycleHours: ECONOMY_CONSTANTS.PRODUCTION_CYCLE_HOURS,
      },
    };
  }
}
