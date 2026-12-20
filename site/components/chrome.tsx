"use client";

import { useEffect, useState } from "react";
import { nav } from "@/lib/content";

export function Chrome() {
  const [active, setActive] = useState<string>(nav[0].id);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const root = document.documentElement;
      const max = root.scrollHeight - root.clientHeight;
      setProgress(max > 0 ? root.scrollTop / max : 0);

      const line = window.scrollY + Math.min(180, window.innerHeight * 0.3);
      let current: string = nav[0].id;
      for (const item of nav) {
        const node = document.getElementById(item.id);
        if (!node) continue;
        const top = node.getBoundingClientRect().top + window.scrollY;
        if (top <= line) current = item.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <nav className="nav" aria-label="Proposal">
      <div className="progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <a className="skip" href="#offer">
        Skip to the proposal
      </a>
      <a className="nav-brand" href="#offer">
        <span className="sq" aria-hidden="true" />
        Dreamstate
      </a>
      <ol className="nav-list">
        {nav.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined}>
              <span>{item.n}</span>
              {item.label}
            </a>
          </li>
        ))}
      </ol>
      <p className="nav-extra">
        <a href="/plan">Plan</a>
        <a href="/sheets">Sheets</a>
        <a href="/events">Events</a>
      </p>
      <p className="nav-foot">Confidential · Dec 2026</p>
    </nav>
  );
}
