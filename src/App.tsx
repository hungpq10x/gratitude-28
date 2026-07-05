import { AppProvider, useApp } from './context/AppContext';
import type { Screen } from './context/AppContext';
import HomeScreen from './screens/HomeScreen';
import MorningRitual from './screens/MorningRitual';
import EveningRitual from './screens/EveningRitual';
import JournalScreen from './screens/JournalScreen';

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}

function Shell() {
  const { loading, screen, setScreen } = useApp();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-base text-accent-700">Đang tải...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto min-h-screen max-w-md">
      {screen === 'home' && <HomeScreen />}
      {screen === 'morning' && <MorningRitual key="morning" />}
      {screen === 'evening' && <EveningRitual key="evening" />}
      {screen === 'journal' && <JournalScreen />}

      {(screen === 'home' || screen === 'journal') && (
        <BottomNav screen={screen} onNavigate={setScreen} />
      )}
    </div>
  );
}

function BottomNav({
  screen,
  onNavigate,
}: {
  screen: Screen;
  onNavigate: (s: Screen) => void;
}) {
  const item = (target: Screen, icon: string, label: string) => {
    const active = screen === target;
    return (
      <button
        type="button"
        onClick={() => onNavigate(target)}
        className={`flex flex-1 flex-col items-center gap-0.5 py-2.5 text-xs font-medium ${
          active ? 'text-accent-700' : 'text-stone-400'
        }`}
      >
        <span className="text-xl leading-none">{icon}</span>
        {label}
      </button>
    );
  };

  return (
    <nav className="fixed inset-x-0 bottom-0 border-t border-accent-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-md">
        {item('home', '☀️', 'Hôm nay')}
        {item('journal', '📖', 'Nhật ký')}
      </div>
    </nav>
  );
}
