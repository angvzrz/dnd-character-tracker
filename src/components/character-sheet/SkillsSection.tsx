import { Card, CardContent } from '../ui/card';
import {
  getSkillBonus,
  SKILL_ABILITY_MAP,
  SKILL_UI_NAMES,
  type ProficiencyLevel,
  type SkillKey,
} from '@/rules/skills';
import { getAbilityModifiers } from '@/rules/abilityScores';
import { useCharacterStore } from '@/store/character.store';
import { ProficiencyCheck } from '../common';

export function SkillsSection() {
  const character = useCharacterStore((state) => state.characters['1']);
  const abilityModifiers = getAbilityModifiers(character.abilityScores);
  const proficiencyBonus = character.proficiencyBonus;
  const characterSkills = character.skills;
  const skillEntries = Object.entries(characterSkills);

  return (
    <Card className="w-fit">
      <CardContent>
        <div className="flex flex-col gap-2">
          <div className="w-10">
            <abbr className="text-muted-foreground text-xs">PROF</abbr>
          </div>

          <ul className="flex flex-col gap-2">
            {skillEntries.map(([skillKey, proficiency]) => (
              <SkillRow
                key={skillKey}
                name={skillKey}
                modifier={abilityModifiers[SKILL_ABILITY_MAP[skillKey as SkillKey]]}
                proficiencyLevel={proficiency}
                proficiencyBonus={proficiencyBonus}
              />
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

type SKillRowProps = Readonly<{
  name: string;
  modifier: number;
  proficiencyLevel: ProficiencyLevel;
  proficiencyBonus: number;
}>;

function SkillRow({ name, modifier, proficiencyLevel, proficiencyBonus }: SKillRowProps) {
  const skillBonus = getSkillBonus(proficiencyLevel, modifier, proficiencyBonus);
  const skillBonusUi = skillBonus >= 0 ? `+${skillBonus}` : skillBonus.toString();
  const abilityAbbr = SKILL_ABILITY_MAP[name as SkillKey].slice(0, 3).toUpperCase();
  const skillName = SKILL_UI_NAMES[name as SkillKey];

  return (
    <li className="flex gap-4 flex-1 items-baseline">
      <div className="w-10 -mr-4">
        <ProficiencyCheck proficiencyLevel={proficiencyLevel} />
      </div>
      <span className="text-muted-foreground text-xs w-8">{abilityAbbr}</span>
      <span className="flex-1">{skillName}</span>
      <span className="text-lg">{skillBonusUi}</span>
    </li>
  );
}
