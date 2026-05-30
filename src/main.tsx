import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { useCharacterStore } from './store/character.store.ts';
import { mockCharacter } from './mocks/characters.ts';
import { TooltipProvider } from './components/ui/tooltip.tsx';
import './index.css';
import App from './App.tsx';

const existingCharacters = useCharacterStore.getState().characters;

if (Object.keys(existingCharacters).length === 0) {
  useCharacterStore.getState().setCharacters({ '1': mockCharacter });
  useCharacterStore.getState().setActiveCharacter('1');
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TooltipProvider>
      <App />
    </TooltipProvider>
  </StrictMode>,
);
