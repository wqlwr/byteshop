import { useEffect, useRef, useState } from 'react';

const stats = [
  { to: 1000, suffix: '+', label: 'товаров в наличии' },
  { to: 12, suffix: ' ч', label: 'отправка заказа' },
  { to: 3, suffix: ' года', label: 'гарантия на сборки' },
];

const formatValue = (value, suffix) =>
  `${Math.round(value).toLocaleString('ru-RU').replace(/\u00A0/g, ' ')}${suffix}`;

export default function HomeStats() {
  const [values, setValues] = useState(() => stats.map(() => 0));
  const containerRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!container) return undefined;

    if (prefersReducedMotion) {
      setValues(stats.map((item) => item.to));
      return undefined;
    }

    let started = false;

    const startCounting = () => {
      if (started) return;
      started = true;

      const startTime = performance.now();
      const duration = 900;

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - (1 - progress) ** 3;

        setValues(stats.map((item) => item.to * eased));

        if (progress < 1) {
          frameRef.current = requestAnimationFrame(step);
        }
      };

      frameRef.current = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          observer.disconnect();
          startCounting();
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <section className="stats" aria-label="Показатели магазина" ref={containerRef}>
      {stats.map((item, index) => (
        <div className="stats__item" key={item.label}>
          <p className="stats__value">
            {formatValue(values[index], item.suffix)}
          </p>
          <p className="stats__label">{item.label}</p>
        </div>
      ))}
    </section>
  );
}
