import { Hero } from './Hero';
import { MetaGrid } from './MetaGrid';
import { CommandsPanel } from './CommandsPanel';
import { HistoryPanel } from './HistoryPanel';
import { ReleaseTerminal } from './ReleaseTerminal';
import { StickyTerminal } from './StickyTerminal';
import { SerialTaskQueue } from './SerialTaskQueue';
import { InteractivePromptOverlay } from './InteractivePromptOverlay';
import { ConfirmOverlay } from './ConfirmOverlay';
import { AppToast } from './AppToast';
import { GlobalLoading } from './GlobalLoading';

export function App() {
  return (
    <div class="app">
      <Hero />
      <MetaGrid />
      <StickyTerminal />
      <div class="content-grid">
        <CommandsPanel />
        <div class="history-column">
          <SerialTaskQueue />
          <HistoryPanel />
        </div>
      </div>
      <ReleaseTerminal />
      <InteractivePromptOverlay />
      <ConfirmOverlay />
      <AppToast />
      <GlobalLoading />
    </div>
  );
}
