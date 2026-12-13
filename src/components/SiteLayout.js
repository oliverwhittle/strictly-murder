
import { Outlet } from "react-router-dom";
import Navigation from "./Navigation";
import Hero from "./Hero";
import SidePanel from "./SidePanel";
import Footer from "./Footer";

export default function SiteLayout() {
  return (
    <div className="site-shell">

      <Navigation />

      <div className="site-main">

        <Hero />

        <main className="page-content">
          <Outlet />
        </main>

        <Footer />

      </div>

      <SidePanel />

    </div>
  );
}
