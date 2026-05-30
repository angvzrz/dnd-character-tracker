export interface Hp {
  current: number;
  max: number;
  temp: number;
}

export type HpKey = keyof Hp;

export function clampCurrentHp(current: number, max: number): number {
  return Math.min(current, max);
}

export function updateMaxHp(hp: Hp, newMax: number): Hp {
  return {
    ...hp,
    max: newMax,
    current: Math.min(hp.current, newMax),
  };
}

export function applyDamage(hp: Hp, damage: number): Hp {
  const tempAfter = Math.max(hp.temp - damage, 0);
  const damageToHp = Math.max(damage - hp.temp, 0);
  const currentAfter = Math.max(hp.current - damageToHp, 0);

  return { ...hp, temp: tempAfter, current: currentAfter };
}

export function applyHealing(hp: Hp, healing: number): Hp {
  const currentAfter = Math.min(hp.current + healing, hp.max);
  return { ...hp, current: currentAfter };
}

export function applyTempHp(hp: Hp, tempHp: number): Hp {
  const tempAfter = Math.max(hp.temp, tempHp);
  return { ...hp, temp: tempAfter };
}
