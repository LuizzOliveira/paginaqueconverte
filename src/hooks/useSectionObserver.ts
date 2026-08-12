import { useEffect, useState } from "react";

export function useSectionObserver() {
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    let isManualScroll = false;
    let timeoutId: number;

    const handleHashClick = (e: MouseEvent) => {
      const target = e.currentTarget as HTMLAnchorElement;
      const href = target.getAttribute("href");
      if (href && href.startsWith("#") && href.length > 1) {
        const id = href.replace("#", "");
        const element = document.getElementById(id);
        if (element) {
          e.preventDefault();
          isManualScroll = true;
          window.clearTimeout(timeoutId);

          const offset = 80;
          const top = element.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: "smooth" });

          const newHash = id === "inicio" ? "" : `#${id}`;
          const newUrl = newHash
            ? `${window.location.pathname}${window.location.search}${newHash}`
            : `${window.location.pathname}${window.location.search}`;

          window.history.pushState(null, "", newUrl);
          setActiveSection(id);

          timeoutId = window.setTimeout(() => {
            isManualScroll = false;
          }, 1000);
        }
      }
    };

    // Attach click listener to all anchor elements with section hashes
    const anchorElements = document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]');
    anchorElements.forEach((anchor) => {
      anchor.addEventListener("click", handleHashClick);
    });

    // Handle initial hash on page load
    const initialHash = window.location.hash.replace("#", "");
    if (initialHash) {
      const el = document.getElementById(initialHash);
      if (el) {
        window.setTimeout(() => {
          const offset = 80;
          const top = el.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: "smooth" });
          setActiveSection(initialHash);
        }, 300);
      }
    }

    // Observer for updating URL on scroll
    const sections = document.querySelectorAll<HTMLElement>("section[id]");

    const observerCallback: IntersectionObserverCallback = (entries) => {
      if (isManualScroll) return;

      const visibleEntries = entries.filter((entry) => entry.isIntersecting);
      if (visibleEntries.length > 0) {
        const mostVisible = visibleEntries.reduce((prev, curr) =>
          curr.intersectionRatio > prev.intersectionRatio ? curr : prev
        );

        const id = mostVisible.target.getAttribute("id");
        if (id) {
          setActiveSection(id);
          const targetHash = id === "inicio" ? "" : `#${id}`;
          const currentHash = window.location.hash;

          if (currentHash !== targetHash) {
            const newUrl = targetHash
              ? `${window.location.pathname}${window.location.search}${targetHash}`
              : `${window.location.pathname}${window.location.search}`;
            window.history.replaceState(null, "", newUrl);
          }
        }
      }
    };

    const observer = new IntersectionObserver(observerCallback, {
      root: null,
      rootMargin: "-25% 0px -45% 0px",
      threshold: [0.1, 0.3, 0.6],
    });

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      anchorElements.forEach((anchor) => {
        anchor.removeEventListener("click", handleHashClick);
      });
      sections.forEach((sec) => observer.unobserve(sec));
      window.clearTimeout(timeoutId);
    };
  }, []);

  return activeSection;
}
