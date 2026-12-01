import { TERM_REWARD_TRACK } from '../shared/economy.ts';
import { GEAR_BY_ID } from '../shared/wardrobe.ts';

export const MAX_GUEST_IMPORT_TERM_XP = 1_000_000;
export const MAX_SHARED_VAULT = 60;
const STARTER_VAULT = ['hat_pointed_brim'];

export interface GuestAccountImport {
  termXp: number;
  claimedTermTiers: number[];
  sharedVault: string[];
}

export class GuestAccountImportError extends Error {
  readonly status = 400;

  constructor(message: string) {
    super(message);
    this.name = 'GuestAccountImportError';
  }
}

function reject(message: string): never {
  throw new GuestAccountImportError(message);
}

export function readGuestAccountImport(body: unknown): GuestAccountImport {
  if (!body || typeof body !== 'object' || Array.isArray(body)) reject('Guest progress could not be read.');
  const value = body as Record<string, unknown>;
  if (!Object.hasOwn(value, 'termXp') || !Object.hasOwn(value, 'claimedTermTiers') || !Object.hasOwn(value, 'sharedVault')) {
    reject('Guest progress could not be read.');
  }
  const { termXp, claimedTermTiers, sharedVault } = value;
  if (typeof termXp !== 'number' || !Number.isSafeInteger(termXp) || termXp < 0 || termXp > MAX_GUEST_IMPORT_TERM_XP) {
    reject('Guest Term XP could not be imported.');
  }
  if (!Array.isArray(claimedTermTiers) || !Array.isArray(sharedVault)) reject('Guest progress could not be read.');
  if (sharedVault.length > MAX_SHARED_VAULT) reject('The shared vault is too large to import.');

  const tiers: number[] = [];
  for (const tierId of claimedTermTiers) {
    const tier = TERM_REWARD_TRACK.find((entry) => entry.tier === tierId);
    if (!tier || tiers.includes(tier.tier)) reject('A guest Term reward could not be imported.');
    if (termXp < tier.xpRequired) reject('A guest Term reward is ahead of the guest Term XP.');
    tiers.push(tier.tier);
  }
  tiers.sort((a, b) => a - b);

  const vault: string[] = [];
  for (const id of sharedVault) {
    if (typeof id !== 'string' || !Object.hasOwn(GEAR_BY_ID, id)) reject('A guest vault item could not be imported.');
    vault.push(id);
  }
  return { termXp, claimedTermTiers: tiers, sharedVault: vault };
}

export function guestAccountNeedsOnlineImport(account: {
  termXp: number;
  claimedTermTiers: number[];
  sharedVault: string[];
}): boolean {
  if (account.termXp > 0 || account.claimedTermTiers.length > 0) return true;
  const untouchedStarter = account.sharedVault.length === STARTER_VAULT.length
    && account.sharedVault.every((id, index) => id === STARTER_VAULT[index]);
  return account.sharedVault.length > 0 && !untouchedStarter;
}
