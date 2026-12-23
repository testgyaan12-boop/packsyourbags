import { useState } from "react";
import { Connect } from "./components/sections/Connect";
import { Gallery } from "./components/sections/Gallery";
import { Hero } from "./components/sections/Hero";
import { Marquee } from "./components/sections/Marquee";
import { PlanSection } from "./components/sections/PlanSection";
import { Services } from "./components/sections/Services";
import { Testimonials } from "./components/sections/Testimonials";
import { TopCarousel } from "./components/sections/TopCarousel";
import { Trips } from "./components/sections/Trips";
import { Footer } from "./components/layout/Footer";
import { Header } from "./components/layout/Header";
import { MobileNav } from "./components/layout/MobileNav";
import { GuideModal } from "./components/modals/GuideModal";
import { PlanModal } from "./components/modals/PlanModal";
import { TripModal } from "./components/modals/TripModal";
import { BlogPage } from "./components/pages/BlogPage";
import { BlogPostPage } from "./components/pages/BlogPostPage";
import {
  SECTION_IDS,
  type Guide,
  type Trip,
} from "./data/site";
import { useActiveSection } from "./hooks/useActiveSection";
import type { ConnectPrefill, PlanPreset, TripQuery } from "./lib/app-types";
import { scrollToSectionRespectingMotion } from "./lib/utils";

function HomePage() {
  const activeSection = useActiveSection(SECTION_IDS);
  const [tripFilter, setTripFilter] = useState<TripQuery>({
    category: "All",
    month: "All",
  });
  const [activeTrip, setActiveTrip] = useState<Trip | null>(null);
  const [activeGuide, setActiveGuide] = useState<Guide | null>(null);
  const [planPreset, setPlanPreset] = useState<PlanPreset | null>(null);
  const [connectPrefill, setConnectPrefill] = useState<ConnectPrefill | null>(null);

  const openPlan = (preset?: PlanPreset) => {
    setActiveTrip(null);
    setActiveGuide(null);
    setPlanPreset(preset ?? {});
  };

  const openTrip = (trip: Trip) => {
    setActiveGuide(null);
    setPlanPreset(null);
    setActiveTrip(trip);
  };

  const openGuide = (guide: Guide) => {
    setActiveTrip(null);
    setPlanPreset(null);
    setActiveGuide(guide);
  };

  const handleFindTrips = (query: TripQuery) => {
    setTripFilter(query);
    window.requestAnimationFrame(() => {
      scrollToSectionRespectingMotion("trips");
    });
  };

  const handleAskAboutTrip = (trip: Trip) => {
    setActiveTrip(null);
    setActiveGuide(null);
    setPlanPreset(null);
    setConnectPrefill({
      interest: "A group trip",
      message: `Hi! I'd like to know more about "${trip.title}" (${trip.days} days / ${trip.nights} nights, next departure ${trip.nextDeparture}). Could you share availability, inclusions and the booking steps?`,
      key: Date.now(),
    });
    window.setTimeout(() => {
      scrollToSectionRespectingMotion("connect");
    }, 110);
  };

  return (
    <div className="relative min-h-dvh overflow-x-clip bg-cream-50">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:border-2 focus:border-mango-300 focus:bg-ocean-950 focus:px-5 focus:py-3 focus:text-sm focus:font-extrabold focus:text-cream-50"
      >
        Skip to content
      </a>

      <Header activeSection={activeSection} onPlan={() => openPlan()} />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <Hero onPlan={openPlan} onFindTrips={handleFindTrips} />
        <div className="relative mx-auto max-w-7xl px-5 pb-8 sm:px-6 lg:px-8">
          <TopCarousel onOpenTrip={openTrip} onOpenGuide={openGuide} />
        </div>
        <Marquee />
        <Services onPlan={openPlan} />
        <Trips
          filter={tripFilter}
          onFilterChange={setTripFilter}
          onOpenTrip={openTrip}
          onOpenGuide={openGuide}
          onPlan={openPlan}
        />
        <PlanSection onPlan={openPlan} />
        <Gallery />
        <Testimonials />
        <Connect prefill={connectPrefill} />
      </main>

      <Footer onPlan={() => openPlan()} />
      <MobileNav activeSection={activeSection} activePage="home" />

      <TripModal
        trip={activeTrip}
        onClose={() => setActiveTrip(null)}
        onPlan={openPlan}
        onAsk={handleAskAboutTrip}
      />
      <GuideModal
        guide={activeGuide}
        onClose={() => setActiveGuide(null)}
        onPlan={openPlan}
      />
      <PlanModal preset={planPreset} onClose={() => setPlanPreset(null)} />
    </div>
  );
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  if (path === "/blog") {
    return <BlogPage />;
  }

  if (path.startsWith("/blog/")) {
    return <BlogPostPage slug={decodeURIComponent(path.slice("/blog/".length))} />;
  }

  return <HomePage />;
}
