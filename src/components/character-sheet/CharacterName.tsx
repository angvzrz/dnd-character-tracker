import { Input } from '../ui/input';
import { useCharacterStore } from '@/store/character.store';
import { useDebounce } from '@/hooks';

interface CharacterNameProps {
  readonly characterId: string;
  readonly name: string;
}

export function CharacterName({ characterId, name }: CharacterNameProps) {
  const updateCharacter = useCharacterStore((state) => state.updateCharacter);

  const handleNameChange = useDebounce((event: React.ChangeEvent<HTMLInputElement>) => {
    const newName = event.target.value;
    updateCharacter(characterId, { name: newName });
  }, 300);

  return (
    <Input
      variant="underline"
      placeholder="Character Name"
      defaultValue={name}
      onChange={handleNameChange}
    />
  );
}
