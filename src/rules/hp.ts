import type { Character } from '@/store/character.store';

export function applyDamage(hp: Character['hp'], damage: number): Character['hp'] {
  const tempAfter = Math.max(hp.temp - damage, 0);
  const damageToHp = Math.max(damage - hp.temp, 0);
  const currentAfter = Math.max(hp.current - damageToHp, 0);

  return { ...hp, temp: tempAfter, current: currentAfter };
}

export function applyHealing(hp: Character['hp'], healing: number): Character['hp'] {
  const currentAfter = Math.min(hp.current + healing, hp.max);
  return { ...hp, current: currentAfter };
}

export function applyTempHp(hp: Character['hp'], tempHp: number): Character['hp'] {
  const tempAfter = Math.max(hp.temp, tempHp);
  return { ...hp, temp: tempAfter };
}
