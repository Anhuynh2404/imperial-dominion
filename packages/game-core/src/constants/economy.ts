/**
 * Hằng số kinh tế & chiến đấu chuẩn v2 cho Imperial Dominion.
 * Single Source of Truth dùng chung giữa Frontend (web) và Backend (api).
 */

export const GAME_CORE_VERSION = '2.0.0' as const;

export const TERRAIN_MODIFIER_LIMITS = {
  /** Trần cộng/trừ tối đa của hiệu ứng địa hình (±20%) */
  CAP: 0.2,
  MIN: -0.2,
  MAX: 0.2,
} as const;

export const COMBAT_CASUALTY_RATES = {
  WINNER: {
    /** Bên thắng hao hụt 5% quân số */
    TROOP_LOSS_RATE: 0.05,
    /** Bên thắng hao hụt 10% vũ khí */
    WEAPON_LOSS_RATE: 0.1,
  },
  LOSER: {
    /** Bên thua hao hụt 25% quân số */
    TROOP_LOSS_RATE: 0.25,
    /** Bên thua hao hụt 20% vũ khí */
    WEAPON_LOSS_RATE: 0.2,
  },
} as const;

export const ECONOMY_CONSTANTS = {
  /** Số ô đất mặc định trong mỗi vùng lãnh thổ */
  TILES_PER_REGION: 12,
  /** Chu kỳ sản xuất & thu thuế cơ bản: 1 giờ */
  PRODUCTION_CYCLE_HOURS: 1,
  PRODUCTION_CYCLE_SECONDS: 3_600,
  PRODUCTION_CYCLE_MS: 3_600_000,
  /** Thuế thu được: 0.03 Vàng / dân / giờ */
  TAX_GOLD_PER_CITIZEN_PER_HOUR: 0.03,
  /** Sản lượng Lúa: 60 Lúa / khu nuôi trồng / giờ */
  RICE_PER_FARM_PER_HOUR: 60,
  /** Chi phí duy trì quân đội: 1 Lúa / quân / giờ */
  RICE_UPKEEP_PER_TROOP_PER_HOUR: 1,
  /** Tỉ giá quy đổi: 1000 Vàng = 1 Đá quý */
  GOLD_PER_GEM: 1_000,
  /** Trần hiệu ứng địa hình (±20%) */
  TERRAIN_MODIFIER_CAP: TERRAIN_MODIFIER_LIMITS.CAP,
  /** Tỉ lệ hao hụt sau giao đấu */
  COMBAT_CASUALTY_RATES,
} as const;

export type EconomyConstants = typeof ECONOMY_CONSTANTS;
