import { Shield01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { Input } from '../ui/input';
import { getArmorClass } from '@/rules/armorClass';

interface AcSectionProps {
  readonly dexterity: number;
}

export function AcSection({ dexterity }: AcSectionProps) {
  const armorClass = getArmorClass(dexterity);

  return (
    <div className="w-10 flex flex-col items-center ">
      <div className="w-full relative">
        <HugeiconsIcon icon={Shield01Icon} className="size-full text-muted-foreground" />
        <Input
          defaultValue={armorClass.toString()}
          className="size-4 text-center absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-sm font-bold rounded-none bg-transparent p-0 border-0 border-b-2 border-input focus-visible:ring-0"
        />
      </div>
      <span className="text-sm text-muted-foreground p-0">AC</span>
    </div>
  );
}
