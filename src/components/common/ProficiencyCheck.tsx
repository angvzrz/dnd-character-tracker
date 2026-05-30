import { cn } from '@/lib/utils';
import type { ProficiencyLevel } from '@/rules/skills';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';

interface ProficiencyCheckProps {
  readonly proficiencyLevel: ProficiencyLevel;
}

export function ProficiencyCheck({ proficiencyLevel }: ProficiencyCheckProps) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <button
            type="button"
            aria-label={proficiencyLevel}
            className={cn('size-2 rounded-full', {
              'border border-gray-300': proficiencyLevel === 'none',
              'bg-purple-500': proficiencyLevel === 'proficient',
              'bg-red-500': proficiencyLevel === 'expertise',
            })}
          />
        }
      />
      {proficiencyLevel !== 'none' && (
        <TooltipContent>
          {proficiencyLevel === 'proficient' ? 'Proficient' : 'Expertise'}
        </TooltipContent>
      )}
    </Tooltip>
  );
}
