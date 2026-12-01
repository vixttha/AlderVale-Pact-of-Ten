import { describe, expect, it } from 'vitest';
import { GEAR_BY_ID } from '../shared/wardrobe.ts';
import {
  guestAccountNeedsOnlineImport,
  readGuestAccountImport,
} from '../server/guestAccountImport.ts';

const hat = 'hat_pointed_brim';

describe('guest account import reader', () => {
  it('accepts earned term progress and known vault gear', () => {
    expect(readGuestAccountImport({
      termXp: 140,
      claimedTermTiers: [2, 1],
      sharedVault: [hat, hat],
    })).toEqual({
      termXp: 140,
      claimedTermTiers: [1, 2],
      sharedVault: [hat, hat],
    });
  });

  it('rejects missing fields, NaN, unknown rewards, and an oversized vault', () => {
    expect(() => readGuestAccountImport(null)).toThrow(/could not be read/);
    expect(() => readGuestAccountImport({})).toThrow(/could not be read/);
    expect(() => readGuestAccountImport({
      termXp: Number.NaN, claimedTermTiers: [], sharedVault: [],
    })).toThrow(/Term XP/);
    expect(() => readGuestAccountImport({
      termXp: 0, claimedTermTiers: [9], sharedVault: [],
    })).toThrow(/Term reward could not be imported/);
    expect(() => readGuestAccountImport({
      termXp: 0, claimedTermTiers: [1], sharedVault: [],
    })).toThrow(/ahead of the guest Term XP/);
    expect(() => readGuestAccountImport({
      termXp: 0, claimedTermTiers: [], sharedVault: ['not-gear'],
    })).toThrow(/vault item/);
    expect(() => readGuestAccountImport({
      termXp: 0,
      claimedTermTiers: [],
      sharedVault: Array.from({ length: 61 }, () => hat),
    })).toThrow(/too large/);
    expect(Object.hasOwn(GEAR_BY_ID, hat)).toBe(true);
  });

  it('offers an import only when the guest account has progress beyond the starter hat', () => {
    expect(guestAccountNeedsOnlineImport({ termXp: 0, claimedTermTiers: [], sharedVault: [hat] })).toBe(false);
    expect(guestAccountNeedsOnlineImport({ termXp: 0, claimedTermTiers: [], sharedVault: [] })).toBe(false);
    expect(guestAccountNeedsOnlineImport({ termXp: 60, claimedTermTiers: [], sharedVault: [hat] })).toBe(true);
    expect(guestAccountNeedsOnlineImport({ termXp: 0, claimedTermTiers: [1], sharedVault: [hat] })).toBe(true);
    expect(guestAccountNeedsOnlineImport({ termXp: 0, claimedTermTiers: [], sharedVault: [hat, 'back_scarf'] })).toBe(true);
  });
});
