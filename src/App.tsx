import React, { useCallback, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AmbientParticles } from "./components/AmbientParticles";
import { CustomCursor } from "./components/CustomCursor";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navbar } from "./components/Navbar";
import { ScrollProgress } from "./components/ScrollProgress";
import { SmoothScrollProvider } from "./components/SmoothScroll";
import { SocialOverlay } from "./components/SocialOverlay";
import { Home } from "./pages/Home";
import { MyWorks } from "./pages/MyWorks";
import { NotFound } from "./pages/NotFound";
import { Play } from "./pages/Play";

const AppContent: React.FC = () => {
  const [loaded, setLoaded] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/" || location.pathname === "";
  const handleLoaded = useCallback(() => setLoaded(true), []);

  return (
    <SmoothScrollProvider isReady={loaded}>
      {!loaded && <LoadingScreen onComplete={handleLoaded} />}
      <AmbientParticles />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      {isHome && <SocialOverlay />}

      <Routes>
        <Route path="/" element={<Home isReady={loaded} />} />
        <Route path="/myworks" element={<MyWorks />} />
        <Route path="/play" element={<Play />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </SmoothScrollProvider>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppContent />
    </BrowserRouter>
  );
};

export default App;
