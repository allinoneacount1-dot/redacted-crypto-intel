import { HashRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import Layout from "@/components/Layout";

const Home = lazy(() => import("@/pages/Home"));
const BriefingRoom = lazy(() => import("@/pages/BriefingRoom"));
const DeclassifiedArchive = lazy(() => import("@/pages/DeclassifiedArchive"));
const Agency = lazy(() => import("@/pages/Agency"));
const NotFound = lazy(() => import("@/pages/NotFound"));

function PageLoader() {
  return (
    <div className="min-h-screen bg-war-room flex items-center justify-center">
      <div className="font-mono text-mono-muted text-sm animate-pulse">
        LOADING...
      </div>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/briefing" element={<BriefingRoom />} />
            <Route path="/declassified" element={<DeclassifiedArchive />} />
            <Route path="/agency" element={<Agency />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </HashRouter>
  );
}
