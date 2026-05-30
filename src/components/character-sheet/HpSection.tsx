import { cn } from '@/lib/utils';
import { useCharacterStore } from '@/store/character.store';
import { FavouriteIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import {
  applyDamage,
  applyHealing,
  clampCurrentHp,
  updateMaxHp,
  type HpKey,
} from '@/rules/hp';
import { useEffect, useRef, useState } from 'react';
import { useActiveCharacter } from '@/store/selectors';

export function HpSection() {
  const characterId = useActiveCharacter().id;
  const hp = useCharacterStore((state) => state.characters[characterId].hp);
  const updateHp = useCharacterStore((state) => state.updateCharacter);
  const hpAmountRef = useRef<HTMLInputElement>(null);

  const handleHpBlur = (newTotal: number, variant: HpKey) => {
    if (Number.isNaN(newTotal)) return;

    if (variant === 'current') {
      const clamped = clampCurrentHp(newTotal, hp.max);
      updateHp(characterId, { hp: { ...hp, current: clamped } });
      return;
    }

    if (variant === 'max') {
      const updatedHp = updateMaxHp(hp, newTotal);
      updateHp(characterId, { hp: updatedHp });
      return;
    }

    updateHp(characterId, { hp: { ...hp, temp: newTotal } });
  };

  const handleApplyDamage = () => {
    const damage = Number.parseInt(hpAmountRef.current?.value || '0');
    const updatedHp = applyDamage(hp, damage);

    updateHp(characterId, {
      hp: updatedHp,
    });

    hpAmountRef.current!.value = '';
  };

  const handleApplyHealing = () => {
    const healing = Number.parseInt(hpAmountRef.current?.value || '0');
    const updatedHp = applyHealing(hp, healing);

    updateHp(characterId, {
      hp: updatedHp,
    });

    hpAmountRef.current!.value = '';
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="flex gap-6 ">
        <HpValue hpValue={hp.current} variant="current" onBlur={handleHpBlur} />
        <HpValue hpValue={hp.max} variant="max" onBlur={handleHpBlur} />
        <HpValue hpValue={hp.temp} variant="temp" onBlur={handleHpBlur} />
      </div>

      <div className="flex">
        <Button
          variant="destructive"
          onClick={handleApplyDamage}
          className="text-xs w-20"
        >
          Damage
        </Button>
        <Input
          ref={hpAmountRef}
          variant="underline"
          placeholder="Amount"
          className="w-20 text-center"
        />
        <Button
          onClick={handleApplyHealing}
          className="w-20 text-xs bg-teal-200 text-teal-600 hover:bg-teal-300"
        >
          Heal
        </Button>
      </div>
    </div>
  );
}

interface HpValueProps {
  readonly hpValue: number;
  readonly variant: HpKey;
  readonly onBlur: (newTotal: number, variant: HpKey) => void;
}

function HpValue({ hpValue, variant, onBlur }: HpValueProps) {
  const [inputValue, setInputValue] = useState<string>(String(hpValue));

  // Sync our local string value whenever the source of truth (Zustand store) updates
  useEffect(() => {
    setInputValue(String(hpValue));
  }, [hpValue]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleBlur = () => {
    const numValue = Number.parseInt(inputValue);

    if (inputValue === '' || Number.isNaN(numValue)) setInputValue(String(hpValue));
    else if (numValue !== hpValue) onBlur(numValue, variant);
    else setInputValue(String(hpValue));
  };

  return (
    <div className="flex flex-col">
      <div className="relative w-10">
        <HearthIcon variant={variant} />
        <Input
          variant="underline"
          value={inputValue}
          onChange={handleChange}
          onBlur={handleBlur}
          inputMode="numeric"
          maxLength={2}
          className={cn(
            'absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-accent text-sm text-center font-bold border-b-0',
            variant === 'temp' && 'text-muted-foreground',
          )}
        />
      </div>
      <span className="flex-1 text-xs text-muted-foreground text-center capitalize">
        {variant}
      </span>
    </div>
  );
}

interface HearthIconProps {
  readonly variant: HpKey;
}

function HearthIcon({ variant }: HearthIconProps) {
  switch (variant) {
    case 'max':
      return (
        <HugeiconsIcon
          icon={FavouriteIcon}
          className="size-full fill-accent-foreground"
        />
      );
    case 'current':
      return <HugeiconsIcon icon={FavouriteIcon} className="size-full fill-rose-600" />;
    case 'temp':
      return <HugeiconsIcon icon={FavouriteIcon} className="size-full" />;
  }
}
