import {
  COMBAT_CASUALTY_RATES,
  TERRAIN_MODIFIER_LIMITS,
} from '../constants/economy';
import { FormationLine, TerrainType } from '../types/game.types';

export interface LineUnitAllocation {
  /** Số lượng quân tại tuyến này */
  troops: number;
  /** Số lượng vũ khí trang bị tại tuyến này */
  weapons: number;
  /** Hệ số tấn công/sức mạnh đơn vị cơ bản (mặc định 1.0) */
  unitPowerMultiplier?: number;
}

export type ArmyFormation = Record<FormationLine, LineUnitAllocation>;

export interface BattleSideInput {
  commanderId: string;
  formation: ArmyFormation;
  /** Hiệu ứng địa hình thô trước khi kẹp trần ±20% (ví dụ: 0.15 = +15%) */
  terrainModifier?: number;
}

export interface BattleInput {
  battleId: string;
  terrain: TerrainType;
  attacker: BattleSideInput;
  defender: BattleSideInput;
  /** Seed tùy chọn để đảm bảo tái lập kết quả (deterministic replay) */
  seed?: number;
}

export type BattleWinner = 'ATTACKER' | 'DEFENDER' | 'DRAW';

export interface SideCasualtyReport {
  initialTroops: number;
  troopsLost: number;
  remainingTroops: number;
  initialWeapons: number;
  weaponsLost: number;
  remainingWeapons: number;
  effectivePower: number;
  appliedTerrainModifier: number;
}

export interface BattleRoundLog {
  round: number;
  summary: string;
}

export interface BattleResult {
  battleId: string;
  terrain: TerrainType;
  winner: BattleWinner;
  attacker: SideCasualtyReport;
  defender: SideCasualtyReport;
  rounds: BattleRoundLog[];
}

/**
 * Kẹp hệ số địa hình vào trần chuẩn v2 (±20%).
 */
export function clampTerrainModifier(modifier = 0): number {
  return Math.max(
    TERRAIN_MODIFIER_LIMITS.MIN,
    Math.min(TERRAIN_MODIFIER_LIMITS.MAX, modifier),
  );
}

function summarizeFormation(formation: ArmyFormation): {
  troops: number;
  weapons: number;
  basePower: number;
} {
  const lines: FormationLine[] = [
    FormationLine.VANGUARD,
    FormationLine.CENTER,
    FormationLine.REAR,
  ];

  return lines.reduce(
    (acc, line) => {
      const slot = formation[line];
      const troops = Math.max(0, Math.floor(slot.troops));
      const weapons = Math.max(0, Math.floor(slot.weapons));
      const multiplier = slot.unitPowerMultiplier ?? 1;
      const linePower = (troops + weapons * 0.5) * multiplier;

      return {
        troops: acc.troops + troops,
        weapons: acc.weapons + weapons,
        basePower: acc.basePower + linePower,
      };
    },
    { troops: 0, weapons: 0, basePower: 0 },
  );
}

function buildCasualtyReport(
  totals: { troops: number; weapons: number },
  effectivePower: number,
  appliedTerrainModifier: number,
  isWinner: boolean,
): SideCasualtyReport {
  const rates = isWinner
    ? COMBAT_CASUALTY_RATES.WINNER
    : COMBAT_CASUALTY_RATES.LOSER;

  const troopsLost = Math.floor(totals.troops * rates.TROOP_LOSS_RATE);
  const weaponsLost = Math.floor(totals.weapons * rates.WEAPON_LOSS_RATE);

  return {
    initialTroops: totals.troops,
    troopsLost,
    remainingTroops: Math.max(0, totals.troops - troopsLost),
    initialWeapons: totals.weapons,
    weaponsLost,
    remainingWeapons: Math.max(0, totals.weapons - weaponsLost),
    effectivePower,
    appliedTerrainModifier,
  };
}

/**
 * Combat Engine thuần túy (Pure Function — không side-effect, không phụ thuộc I/O).
 *
 * Lưu ý kiến trúc:
 * Đây là khung chữ ký và phép tính nền chuẩn v2 (áp trần địa hình ±20% và tỉ lệ hao hụt
 * thắng 5%/10%, thua 25%/20%). Team Map 2 sẽ mở rộng logic giao tranh theo từng tuyến
 * Vanguard / Center / Rear và khắc chế địa hình chi tiết bên trong hàm này.
 */
export function simulateBattle(input: BattleInput): BattleResult {
  const attackerTotals = summarizeFormation(input.attacker.formation);
  const defenderTotals = summarizeFormation(input.defender.formation);

  const attackerModifier = clampTerrainModifier(input.attacker.terrainModifier);
  const defenderModifier = clampTerrainModifier(input.defender.terrainModifier);

  const attackerPower = Number(
    (attackerTotals.basePower * (1 + attackerModifier)).toFixed(2),
  );
  const defenderPower = Number(
    (defenderTotals.basePower * (1 + defenderModifier)).toFixed(2),
  );

  let winner: BattleWinner = 'DRAW';
  if (attackerPower > defenderPower) {
    winner = 'ATTACKER';
  } else if (defenderPower > attackerPower) {
    winner = 'DEFENDER';
  }

  const attackerWon = winner === 'ATTACKER';
  const defenderWon = winner === 'DEFENDER';

  return {
    battleId: input.battleId,
    terrain: input.terrain,
    winner,
    attacker: buildCasualtyReport(
      attackerTotals,
      attackerPower,
      attackerModifier,
      attackerWon,
    ),
    defender: buildCasualtyReport(
      defenderTotals,
      defenderPower,
      defenderModifier,
      defenderWon,
    ),
    rounds: [
      {
        round: 1,
        summary: `Giao tranh tại địa hình ${input.terrain}: Công (${attackerPower}) vs Thủ (${defenderPower}) -> Kết quả: ${winner}`,
      },
    ],
  };
}
