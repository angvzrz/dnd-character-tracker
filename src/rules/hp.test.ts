import { describe, expect, it } from 'vitest';
import { applyDamage, applyHealing, applyTempHp } from './hp';

describe('hp rules', () => {
  describe('applyDamage', () => {
    it('calculates remaining hp correctly after damage applied', () => {
      const currentHp = 30;
      const tempHp = 0;
      const updatedHp = applyDamage({ current: currentHp, max: 30, temp: tempHp }, 10);
      expect(updatedHp.current).toBe(20);
    });

    it('calculates remaining hp correctly after damage applied with temp hp', () => {
      const currentHp = 30;
      const tempHp = 5;
      const updatedHp = applyDamage({ current: currentHp, max: 30, temp: tempHp }, 10);
      expect(updatedHp.current).toBe(25);
      expect(updatedHp.temp).toBe(0);
    });

    it('calculates remaining hp correctly after damage applied with excess temp hp', () => {
      const currentHp = 30;
      const tempHp = 10;
      const updatedHp = applyDamage({ current: currentHp, max: 30, temp: tempHp }, 5);
      expect(updatedHp.current).toBe(30);
      expect(updatedHp.temp).toBe(5);
    });

    it('does not allow current hp to drop below 0 after damage applied', () => {
      const currentHp = 5;
      const tempHp = 0;
      const updatedHp = applyDamage({ current: currentHp, max: 30, temp: tempHp }, 10);
      expect(updatedHp.current).toBe(0);
    });
  });

  describe('applyHealing', () => {
    it('calculates current hp correctly after healing applied', () => {
      const currentHp = 20;
      const tempHp = 0;
      const updatedHp = applyHealing({ current: currentHp, max: 30, temp: tempHp }, 5);
      expect(updatedHp.current).toBe(25);
    });

    it('does not allow current hp to exceed max hp after healing applied', () => {
      const currentHp = 28;
      const tempHp = 0;
      const updatedHp = applyHealing({ current: currentHp, max: 30, temp: tempHp }, 5);
      expect(updatedHp.current).toBe(30);
    });

    it('does not change temp hp when healing applied', () => {
      const currentHp = 20;
      const tempHp = 5;
      const updatedHp = applyHealing({ current: currentHp, max: 30, temp: tempHp }, 5);
      expect(updatedHp.current).toBe(25);
      expect(updatedHp.temp).toBe(5);
    });
  });

  describe('applyTempHp', () => {
    it('returns applied temp hp amount', () => {
      const currentHp = 20;
      const tempHp = 5;
      const updatedHp = applyTempHp({ current: currentHp, max: 30, temp: tempHp }, 5);
      expect(updatedHp.temp).toBe(5);
    });
  });
});
