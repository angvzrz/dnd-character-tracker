import {
  ABILITY_ABBREVIATIONS,
  getAbilityModifiers,
  type AbilityKey,
} from '@/rules/abilityScores';
import { useCharacterStore } from '@/store/character.store';
import { Input } from '../ui/input';
import { useActiveCharacter } from '@/store/selectors';

export function AbilityScoresSection() {
  const abilityAbbr = Object.entries(ABILITY_ABBREVIATIONS);

  return (
    <ol className="grid grid-cols-6  place-items-center">
      {abilityAbbr.map(([key, abbr]) => {
        return <AbilityScore key={key} abilityKey={key} abbr={abbr} />;
      })}
    </ol>
  );
}

interface AbilityScoreProps {
  readonly abilityKey: string;
  readonly abbr: string;
}

function AbilityScore({ abilityKey, abbr }: AbilityScoreProps) {
  const character = useActiveCharacter();
  const abilityScores = character.abilityScores;
  const score = abilityScores[abilityKey as AbilityKey];
  const modifiers = getAbilityModifiers(abilityScores);
  const modifier = modifiers[abilityKey as AbilityKey];
  const modifierBonus = modifier >= 0 ? `+${modifier}` : modifier.toString();
  const updateAbilityScore = useCharacterStore((state) => state.updateCharacter);

  const handleScoreChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newScore = event.target.value;

    if (!newScore) {
      event.target.value = '';
      return;
    }

    updateAbilityScore(character.id, {
      abilityScores: {
        ...abilityScores,
        [abilityKey as keyof typeof abilityScores]: Number.parseInt(newScore),
      },
    });
  };

  return (
    <li className="flex flex-col items-center justify-center p-2 rounded-full border size-28">
      <span className="text-xs text-muted-foreground">{abbr}</span>
      <span className="text-lg font-semibold text-primary">{modifierBonus}</span>
      <Input
        variant="underline"
        value={score}
        onChange={handleScoreChange}
        className="text-sm text-muted-foreground text-center w-6"
      />
    </li>
  );
}
