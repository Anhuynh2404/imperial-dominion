import { describe, expect, it } from 'vitest';
import {
  COMBAT_CASUALTY_RATES,
  ECONOMY_CONSTANTS,
  FormationLine,
  TERRAIN_MODIFIER_LIMITS,
  TerrainType,
  clampTerrainModifier,
  simulateBattle,
} from '../index';

describe('@imperial/core — Economy & Combat Engine v2', () => {
  it('exposes accurate v2 economy baseline constants', () => {
    expect(ECONOMY_CONSTANTS.TILES_PER_REGION).toBe(12);
    expect(ECONOMY_CONSTANTS.PRODUCTION_CYCLE_HOURS).toBe(1);
    expect(ECONOMY_CONSTANTS.TAX_GOLD_PER_CITIZEN_PER_HOUR).toBe(0.03);
    expect(ECONOMY_CONSTANTS.RICE_PER_FARM_PER_HOUR).toBe(60);
    expect(ECONOMY_CONSTANTS.RICE_UPKEEP_PER_TROOP_PER_HOUR).toBe(1);
    expect(ECONOMY_CONSTANTS.GOLD_PER_GEM).toBe(1000);
    expect(TERRAIN_MODIFIER_LIMITS.CAP).toBe(0.2);
    expect(COMBAT_CASUALTY_RATES.WINNER.TROOP_LOSS_RATE).toBe(0.05);
    expect(COMBAT_CASUALTY_RATES.WINNER.WEAPON_LOSS_RATE).toBe(0.1);
    expect(COMBAT_CASUALTY_RATES.LOSER.TROOP_LOSS_RATE).toBe(0.25);
    expect(COMBAT_CASUALTY_RATES.LOSER.WEAPON_LOSS_RATE).toBe(0.2);
  });

  it('clamps terrain modifier strictly within ±20%', () => {
    expect(clampTerrainModifier(0.45)).toBe(0.2);
    expect(clampTerrainModifier(-0.35)).toBe(-0.2);
    expect(clampTerrainModifier(0.12)).toBe(0.12);
  });

  it('simulates a deterministic battle applying winner/loser casualty rates', () => {
    const result = simulateBattle({
      battleId: 'battle-test-01',
      terrain: TerrainType.PLAIN,
      attacker: {
        commanderId: 'cmd-attacker',
        terrainModifier: 0.5, // should clamp to +0.2
        formation: {
          [FormationLine.VANGUARD]: { troops: 100, weapons: 100 },
          [FormationLine.CENTER]: { troops: 100, weapons: 100 },
          [FormationLine.REAR]: { troops: 0, weapons: 0 },
        },
      },
      defender: {
        commanderId: 'cmd-defender',
        terrainModifier: -0.5, // should clamp to -0.2
        formation: {
          [FormationLine.VANGUARD]: { troops: 80, weapons: 50 },
          [FormationLine.CENTER]: { troops: 40, weapons: 50 },
          [FormationLine.REAR]: { troops: 0, weapons: 0 },
        },
      },
    });

    expect(result.winner).toBe('ATTACKER');
    expect(result.attacker.appliedTerrainModifier).toBe(0.2);
    expect(result.defender.appliedTerrainModifier).toBe(-0.2);
    // Attacker (winner): 200 troops -> 5% loss = 10; 200 weapons -> 10% loss = 20
    expect(result.attacker.troopsLost).toBe(10);
    expect(result.attacker.weaponsLost).toBe(20);
    // Defender (loser): 120 troops -> 25% loss = 30; 100 weapons -> 20% loss = 20
    expect(result.defender.troopsLost).toBe(30);
    expect(result.defender.weaponsLost).toBe(20);
  });
});
