import type { GiftCode } from '../data/gameData';

export function normalizeGiftCodeInput(rawCode: string): string {
  return rawCode.trim().toUpperCase().replace(/\s+/g, '');
}

export function createGiftCodeEntry(params: {
  code: string;
  rewards: string;
  status: 'working' | 'expired';
  note?: string;
}): GiftCode {
  const today = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  return {
    code: normalizeGiftCodeInput(params.code),
    rewards: params.rewards.trim() || 'In-game Mailbox Gift Rewards',
    status: params.status,
    addedDate: today,
    note: params.note?.trim() || undefined,
  };
}

/**
 * Parses uploaded .json, .csv, or line-separated .txt gift code content.
 * Supported formats:
 * - JSON array of strings or { code, rewards?, status? } objects
 * - Lines formatted as: CODE | Rewards | status  OR  CODE, Rewards  OR  CODE
 */
export function parseUploadedGiftCodes(rawText: string): GiftCode[] {
  const trimmed = rawText.trim();
  if (!trimmed) return [];

  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    try {
      const parsed = JSON.parse(trimmed);
      const list = Array.isArray(parsed) ? parsed : [parsed];
      const out: GiftCode[] = [];
      for (const item of list) {
        if (typeof item === 'string') {
          const code = normalizeGiftCodeInput(item);
          if (code) out.push(createGiftCodeEntry({ code, rewards: '', status: 'working' }));
        } else if (item && typeof item.code === 'string') {
          const code = normalizeGiftCodeInput(item.code);
          if (code) {
            out.push(
              createGiftCodeEntry({
                code,
                rewards: typeof item.rewards === 'string' ? item.rewards : '',
                status: item.status === 'expired' ? 'expired' : 'working',
              })
            );
          }
        }
      }
      return out;
    } catch {
      // Fall through to line-based parsing
    }
  }

  const lines = trimmed.split(/\r?\n/);
  const out: GiftCode[] = [];
  for (const line of lines) {
    const clean = line.trim();
    if (!clean || clean.startsWith('#')) continue;
    const sep = clean.includes('|') ? '|' : clean.includes(',') ? ',' : null;
    if (sep) {
      const parts = clean.split(sep).map((p) => p.trim());
      const code = normalizeGiftCodeInput(parts[0] ?? '');
      if (!code || code === 'CODE') continue;
      const rewards = parts[1] ?? '';
      const statusRaw = (parts[2] ?? '').toLowerCase();
      const status = statusRaw === 'expired' ? 'expired' : 'working';
      out.push(createGiftCodeEntry({ code, rewards, status }));
    } else {
      const code = normalizeGiftCodeInput(clean);
      if (code && code !== 'CODE') {
        out.push(createGiftCodeEntry({ code, rewards: '', status: 'working' }));
      }
    }
  }
  return out;
}

export function mergeGiftCodes(existing: GiftCode[], incoming: GiftCode[]): GiftCode[] {
  const map = new Map<string, GiftCode>();
  for (const c of existing) {
    map.set(c.code, c);
  }
  for (const c of incoming) {
    if (c.code) map.set(c.code, c);
  }
  return Array.from(map.values());
}
