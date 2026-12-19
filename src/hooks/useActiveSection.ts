import { useEffect, useState } from "react";
import type { NavSection } from "../data/site";

export function useActiveSection(ids: NavSection[]): NavSection {
  const [active, setActive] = useState<NavSection>(ids[0] ?? "home");

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const marker = window.scrollY + window.innerHeight * 0.38;
      let current: NavSection = ids[0] ?? "home";

      for (const id of ids) {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= marker) {
          current = id;
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 6;

      if (atBottom) {
        current = ids[ids.length - 1] ?? current;
      }

      setActive((previous) => (previous === current ? previous : current));
    };

    const handleScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [ids]);

  return active;
}
