import { cn } from '@/lib/utils';
import { useCharacterStore, type Character } from '@/store/character.store';
import { FavouriteIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { applyDamage, applyHealing } from '@/rules/hp';
import { useRef, useState } from 'react';

interface HpSectionProps {
  readonly characterId: string;
}

export function HpSection({ characterId }: HpSectionProps) {
  const hp = useCharacterStore((state) => state.characters[characterId].hp);
  const [currentHp, setCurrentHp] = useState(hp.current.toString());
  const [maxHp, setMaxHp] = useState(hp.max.toString());
  const [tempHp, setTempHp] = useState(hp.temp.toString());
  const updateHp = useCharacterStore((state) => state.updateCharacter);
  const hpAmountRef = useRef<HTMLInputElement>(null);

  const handleApplyDamage = () => {
    const damage = Number.parseInt(hpAmountRef.current?.value || '0');
    const updatedHp = applyDamage(hp, damage);

    updateHp(characterId, {
      hp: updatedHp,
    });

    setTempHp(updatedHp.temp.toString());
    setCurrentHp(updatedHp.current.toString());
    hpAmountRef.current!.value = '';
  };

  const handleApplyHealing = () => {
    const healing = Number.parseInt(hpAmountRef.current?.value || '0');
    const updatedHp = applyHealing(hp, healing);

    updateHp(characterId, {
      hp: updatedHp,
    });

    setCurrentHp(updatedHp.current.toString());
    hpAmountRef.current!.value = '';
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="flex gap-6 ">
        <HpValue
          characterId={characterId}
          variant="current"
          value={currentHp}
          setValue={setCurrentHp}
          updateHp={updateHp}
        />
        <HpValue
          characterId={characterId}
          variant="max"
          value={maxHp}
          setValue={setMaxHp}
          updateHp={updateHp}
        />
        <HpValue
          characterId={characterId}
          variant="temp"
          value={tempHp}
          setValue={setTempHp}
          updateHp={updateHp}
        />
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

type HpVariant = 'max' | 'current' | 'temp';

interface HpValueProps {
  readonly characterId: string;
  readonly variant: HpVariant;
  readonly value: string;
  readonly setValue: (value: string) => void;
  readonly updateHp: (id: string, updatedCharacter: Partial<Character>) => void;
}

function HpValue({ characterId, variant, value, setValue, updateHp }: HpValueProps) {
  const hp = useCharacterStore((state) => state.characters[characterId].hp);

  const handleHpChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;

    if (!newValue) {
      setValue('');
      return;
    }

    setValue(newValue);
    updateHp(characterId, {
      hp: {
        ...hp,
        [variant]: Number.parseInt(newValue),
      },
    });
  };

  return (
    <div className="flex flex-col">
      <div className="relative w-10">
        <HearthIcon variant={variant} />
        <Input
          variant="underline"
          value={value}
          onChange={handleHpChange}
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
  readonly variant: 'max' | 'current' | 'temp';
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
