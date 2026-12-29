// --- External ---
import { describe, expect, it } from 'vitest';

// --- Lib ---
import { formatDuration } from '@/lib/format';

describe('formatDuration', () => {
  it('formats zero, minutes-only, hours-only, and combined durations', () => {
    expect(formatDuration(0)).toBe('0h');
    expect(formatDuration(45)).toBe('45m');
    expect(formatDuration(60)).toBe('1h');
    expect(formatDuration(74)).toBe('1h 14m');
    expect(formatDuration(900)).toBe('15h');
    expect(formatDuration(-10)).toBe('0h');
  });
});
