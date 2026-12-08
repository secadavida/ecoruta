import { useEffect, useRef } from 'preact/hooks';

// Revelado por scroll: añade clase `in` a descendientes `.reveal-on-scroll`
// cuando entran al viewport (threshold 0.1). Sin IntersectionObserver,
// revela todo de inmediato. Limpia el observer al desmontar.
//
// Uso:
//   const ref = useReveal();
//   <div ref={ref}><div class="reveal-on-scroll">…</div></div>
export function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const targets = root.querySelectorAll('.reveal-on-scroll');
    if (targets.length === 0) return;

    if (typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('in'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );

    targets.forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, []);

  return ref;
}

export default useReveal;
