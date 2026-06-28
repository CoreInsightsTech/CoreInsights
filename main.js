const revealItems = document.querySelectorAll(
  ".section, .hero-copy, .hero-panel, .page-hero-copy, .aside-card, .service-card, .service-detail-card, .process-grid article, .stats-grid article, .testimonial-card, .contact-card, .story-card, .spotlight-card, .timeline-card, .mosaic-card, .info-chip, .contact-banner"
);

revealItems.forEach((item) => item.classList.add("reveal"));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

const counters = document.querySelectorAll("[data-count]");

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const target = Number(entry.target.getAttribute("data-count"));
      const duration = 1200;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        entry.target.textContent = Math.round(progress * target).toString();

        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      };

      requestAnimationFrame(tick);
      counterObserver.unobserve(entry.target);
    });
  },
  {
    threshold: 0.4,
  }
);

counters.forEach((counter) => counterObserver.observe(counter));