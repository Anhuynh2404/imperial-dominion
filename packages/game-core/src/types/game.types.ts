/**
 * Domain Types & Enums dùng chung cho toàn bộ hệ thống Imperial Dominion.
 */

/** 5 loại tài nguyên cốt lõi */
export enum ResourceType {
  RICE = 'RICE',
  GOLD = 'GOLD',
  STONE = 'STONE',
  WOOD = 'WOOD',
  CITIZEN = 'CITIZEN',
}

export type ResourceBundle = Record<ResourceType, number>;

/** 4 loại công trình cơ bản trong vùng lãnh thổ (Map 1) */
export enum BuildingType {
  /** Khu nuôi trồng — sản xuất Lúa */
  FARM = 'FARM',
  /** Xưởng gỗ — khai thác Gỗ */
  LUMBER_MILL = 'LUMBER_MILL',
  /** Mỏ đá — khai thác Đá */
  QUARRY = 'QUARRY',
  /** Doanh trại — tuyển quân & rèn vũ khí */
  BARRACKS = 'BARRACKS',
}

/** 4 loại địa hình ảnh hưởng đến chiến đấu & khai thác */
export enum TerrainType {
  MOUNTAIN = 'MOUNTAIN',
  FOREST = 'FOREST',
  PLAIN = 'PLAIN',
  RIVER = 'RIVER',
}

/** 3 tuyến đội hình trong giao đấu (Map 2) */
export enum FormationLine {
  /** Tiền quân (Tiên phong) */
  VANGUARD = 'VANGUARD',
  /** Trung quân */
  CENTER = 'CENTER',
  /** Hậu quân */
  REAR = 'REAR',
}

/** 10 bậc quan trong triều đình: từ Cửu Phẩm (1) đến Vua (10) (Map 3) */
export enum CourtRank {
  RANK_9 = 'RANK_9',
  RANK_8 = 'RANK_8',
  RANK_7 = 'RANK_7',
  RANK_6 = 'RANK_6',
  RANK_5 = 'RANK_5',
  RANK_4 = 'RANK_4',
  RANK_3 = 'RANK_3',
  RANK_2 = 'RANK_2',
  RANK_1 = 'RANK_1',
  KING = 'KING',
}

export interface CourtRankMetadata {
  readonly rank: CourtRank;
  readonly tier: number;
  readonly labelVi: string;
}

export const COURT_RANK_METADATA: Record<CourtRank, CourtRankMetadata> = {
  [CourtRank.RANK_9]: { rank: CourtRank.RANK_9, tier: 1, labelVi: 'Cửu Phẩm' },
  [CourtRank.RANK_8]: { rank: CourtRank.RANK_8, tier: 2, labelVi: 'Bát Phẩm' },
  [CourtRank.RANK_7]: { rank: CourtRank.RANK_7, tier: 3, labelVi: 'Thất Phẩm' },
  [CourtRank.RANK_6]: { rank: CourtRank.RANK_6, tier: 4, labelVi: 'Lục Phẩm' },
  [CourtRank.RANK_5]: { rank: CourtRank.RANK_5, tier: 5, labelVi: 'Ngũ Phẩm' },
  [CourtRank.RANK_4]: { rank: CourtRank.RANK_4, tier: 6, labelVi: 'Tứ Phẩm' },
  [CourtRank.RANK_3]: { rank: CourtRank.RANK_3, tier: 7, labelVi: 'Tam Phẩm' },
  [CourtRank.RANK_2]: { rank: CourtRank.RANK_2, tier: 8, labelVi: 'Nhị Phẩm' },
  [CourtRank.RANK_1]: { rank: CourtRank.RANK_1, tier: 9, labelVi: 'Nhất Phẩm' },
  [CourtRank.KING]: { rank: CourtRank.KING, tier: 10, labelVi: 'Vua' },
};

/** 4 Bộ trong hệ thống triều đình (Map 3) */
export enum MinistryType {
  /** Bộ Hộ — Tài chính, thuế, lương thực */
  FINANCE = 'FINANCE',
  /** Bộ Công — Kiến thiết, công trình, lãnh thổ */
  PUBLIC_WORKS = 'PUBLIC_WORKS',
  /** Bộ Binh — Quân sự, điều binh, chiến trận */
  WAR = 'WAR',
  /** Bộ Lễ — Ngoại giao, sắc phong, triều nghi */
  RITES = 'RITES',
}

export interface MinistryMetadata {
  readonly type: MinistryType;
  readonly labelVi: string;
}

export const MINISTRY_METADATA: Record<MinistryType, MinistryMetadata> = {
  [MinistryType.FINANCE]: { type: MinistryType.FINANCE, labelVi: 'Bộ Hộ' },
  [MinistryType.PUBLIC_WORKS]: { type: MinistryType.PUBLIC_WORKS, labelVi: 'Bộ Công' },
  [MinistryType.WAR]: { type: MinistryType.WAR, labelVi: 'Bộ Binh' },
  [MinistryType.RITES]: { type: MinistryType.RITES, labelVi: 'Bộ Lễ' },
};
