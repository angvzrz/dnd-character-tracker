import { getInitiative } from '@/rules/initiative';
import { Diamond01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

interface InitiativeSectionProps {
  readonly dexterity: number;
}

export function InitiativeSection({ dexterity }: InitiativeSectionProps) {
  const initiative = getInitiative(dexterity);
  const initiativeBonus = initiative >= 0 ? `+${initiative}` : initiative.toString();

  return (
    <div className="flex items-center flex-col w-10">
      <div className="w-full relative">
        <HugeiconsIcon icon={Diamond01Icon} className="size-full" />
        <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-sm font-bold">
          {initiativeBonus}
        </span>
      </div>
      <span className="text-muted-foreground">Initiative</span>
    </div>
  );
}
