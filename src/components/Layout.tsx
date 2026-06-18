import { Outlet } from "react-router-dom";
import WarningGate from "./WarningGate";
import TopBar from "./TopBar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FilmGrain from "./FilmGrain";

export default function Layout() {
  return (
    <div className="min-h-screen bg-war-room text-nav-hover">
      <WarningGate />
      <TopBar />
      <Navbar />
      <main className="pt-[6.5rem]">
        <Outlet />
      </main>
      <Footer />
      <FilmGrain />
    </div>
  );
}
