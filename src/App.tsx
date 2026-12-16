import { useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import Home from "./Home";
import {
  BmccPage, CaseStudyPage, CunyPage, GamesPage, GraphicDesignPage, GraphicPortfolioPage, WebsitesAppsPage,
} from "./pages";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <main className="stub">
      <p className="mono">PAGE NOT FOUND</p>
      <Link className="btn btn-fill" to="/">← Back to portfolio</Link>
    </main>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/games" element={<GamesPage />} />
        <Route path="/games/twine" element={<CaseStudyPage id="twine" />} />
        <Route path="/games/bitsy" element={<CaseStudyPage id="bitsy" />} />
        <Route path="/games/godot" element={<CaseStudyPage id="godot" />} />
        <Route path="/websites-apps" element={<WebsitesAppsPage />} />
        <Route path="/graphic-design" element={<GraphicDesignPage />} />
        <Route path="/graphic-design/portfolio" element={<GraphicPortfolioPage />} />
        <Route path="/projects/cuny-arts" element={<CunyPage />} />
        <Route path="/projects/paws-shelter" element={<CaseStudyPage id="paws-shelter" />} />
        <Route path="/projects/nyc-landmarks" element={<CaseStudyPage id="nyc-landmarks" />} />
        <Route path="/projects/bmcc-connect" element={<BmccPage />} />
        <Route path="/projects/red-rum-art-haus" element={<CaseStudyPage id="red-rum-art-haus" />} />
        <Route path="/projects/neon-game-lab" element={<CaseStudyPage id="neon-game-lab" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
