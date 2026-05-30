import { useCharacterStore, type CharacterState } from './character.store';

export function selectActiveCharacter(state: CharacterState) {
  return state.activeCharacterId ? state.characters[state.activeCharacterId] : null;
}

export function useActiveCharacter() {
  const character = useCharacterStore(selectActiveCharacter);
  if (!character) {
    throw new Error('useActiveCharacter must be used within a guarded character context');
  }

  return character;
}
