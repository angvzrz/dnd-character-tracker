import { ABILITY_ABBREVIATIONS, type AbilityModifiers } from '@/rules/abilityScores';
import type { AbilityScores } from '@/store/character.store';

interface AbilityScoresProps {
  readonly abilityScores: AbilityScores;
  readonly modifiers: AbilityModifiers;
}

export function AbilityScores({ abilityScores, modifiers }: AbilityScoresProps) {
  const abilityAbbr = Object.entries(ABILITY_ABBREVIATIONS);

  return (
    <div className="grid grid-cols-6 gap-2">
      {abilityAbbr.map(([key, abbr]) => {
        const score = abilityScores[key as keyof typeof abilityScores];
        const modifier = modifiers[key as keyof typeof modifiers];
        return (
          <div
            key={key}
            className="flex flex-col items-center p-2 rounded-md border bg-card"
          >
            <span className="text-xs text-muted-foreground">{abbr}</span>
            <span className="text-lg font-semibold text-primary">+{modifier}</span>
            <span className="text-xs text-muted-foreground">{score}</span>
          </div>
        );
      })}
    </div>
  );
}
