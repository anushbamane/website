
import { useEffect, useState } from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { Home, About, Projects, Contact } from './pages';
import Navbar from './components/Navbar';

import sakura from './assets/sakura.mp3';
import { soundoff, soundon } from './assets/icons';

const audio = new Audio(sakura);
audio.volume = 0.4;
audio.loop = true;

const App = () => {
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  useEffect(() => {
    const startMusicOnInteraction = () => {
      if (audio.paused) {
        audio.play()
          .then(() => setIsPlayingMusic(true))
          .catch(() => {});
      }
    };

    document.addEventListener('click', startMusicOnInteraction, {
      once: true,
    });

    document.addEventListener('keydown', startMusicOnInteraction, {
      once: true,
    });

    return () => {
      document.removeEventListener('click', startMusicOnInteraction);
      document.removeEventListener('keydown', startMusicOnInteraction);
    };
  }, []);

  const toggleMusic = () => {
    if (audio.paused) {
      audio.play()
        .then(() => setIsPlayingMusic(true))
        .catch(console.error);
    } else {
      audio.pause();
      setIsPlayingMusic(false);
    }
  };

  return (
    <main className="bg-slate-300/20 min-h-screen">
      <Router>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        <div className="fixed bottom-2 left-2 z-50">
          <img
            src={isPlayingMusic ? soundon : soundoff}
            alt={isPlayingMusic ? 'Pause music' : 'Play music'}
            title={isPlayingMusic ? 'Pause music' : 'Play music'}
            className="w-10 h-10 cursor-pointer object-contain"
            onClick={toggleMusic}
          />
        </div>
      </Router>
    </main>
  );
};

export default App;
