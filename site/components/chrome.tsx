"use client";

import { useEffect, useState } from "react";
import { nav } from "@/lib/content";

export function Chrome() {
  const [active, setActive] = useState<string>(nav[0].id);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const nodes = nav
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => node !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.15, 0.4, 0.75] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const root = document.documentElement;
      const max = root.scrollHeight - root.clientHeight;
      setProgress(max > 0 ? root.scrollTop / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
