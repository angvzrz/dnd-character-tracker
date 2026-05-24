import './App.css';
import {
  AbilityScores,
  AcSection,
  CharacterName,
  HpSection,
  InitiativeSection,
  Skills,
} from './components/character-sheet';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from './components/ui/card';
import { Badge } from './components/ui/badge';
import { getAbilityModifiers } from './rules/abilityScores';
import { useCharacterStore } from './store/character.store';

function App() {
  const character = useCharacterStore((state) => state.characters['1']);
  const modifiers = getAbilityModifiers(character.abilityScores);

  return (
    <div className="container px-8">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4 justify-between">
            <CardTitle className="flex items-center">
              <CharacterName characterId={character.id} name={character.name} />
              <Badge variant="outline">Level {character.level}</Badge>
            </CardTitle>
            <div className="flex items-baseline justify-around w-full">
              <HpSection characterId={character.id} />
              <AcSection dexterity={modifiers.dexterity} />
              <InitiativeSection dexterity={modifiers.dexterity} />
            </div>
          </div>
          <CardDescription>
            {character.race} {character.characterClass} ({character.subclass})
            <div>
              <span className="text-muted-foreground">Background: </span>
              <span>{character.background}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Proficiency: </span>
              <span className="text-primary font-medium">
                +{character.proficiencyBonus}
              </span>
            </div>
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <AbilityScores />
        </CardContent>
      </Card>

      <Skills />
    </div>
  );
}

export default App;
