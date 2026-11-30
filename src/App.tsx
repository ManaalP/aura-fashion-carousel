import { SceneSwitcher } from './components/SceneSwitcher';
import { CircularCarousel } from './components/CircularCarousel';
import { SneakerCloud } from './components/sneakers/SneakerCloud';
import { LuminaSlider } from './components/hero/LuminaSlider';
import { BagDrawer } from './components/BagDrawer';
import { useUIStore } from './store/uiStore';

export function App() {
  const currentScene = useUIStore((s) => s.currentScene);

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-[#f1f1ee]">
      {/* Top Scene Switcher Navigation (Looks | Sneakers | Lumina) */}
      <SceneSwitcher />

      {/* Main Interactive Stage */}
      <main className="w-full h-full">
        {currentScene === 'looks' && <CircularCarousel />}
        {currentScene === 'sneakers' && <SneakerCloud />}
        {currentScene === 'lumina' && <LuminaSlider />}
      </main>

      {/* Universal Shopping Bag Drawer */}
      <BagDrawer />
    </div>
  );
}

export default App;
