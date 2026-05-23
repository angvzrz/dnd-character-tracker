import { type CharacterState } from './character.store';

export function selectActiveCharacter(state: CharacterState) {
  return state.activeCharacterId ? state.characters[state.activeCharacterId] : null;
}
