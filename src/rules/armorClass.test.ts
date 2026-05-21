import { describe, expect, it } from 'vitest';
import { getArmorClass } from './armorClass';

describe('getArmorClass', () => {
  it('calculates armor class correctly', () => expect(getArmorClass(3)).toBe(13));
});
