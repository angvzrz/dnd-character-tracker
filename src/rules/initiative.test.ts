import { describe, expect, it } from 'vitest';
import { getInitiative } from './initiative';

describe('getInitiative', () => {
  it('returns the dexterity modifier as initiative', () =>
    expect(getInitiative(3)).toBe(3));
});
