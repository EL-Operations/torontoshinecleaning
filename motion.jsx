// motion.jsx — Reveal-on-scroll + CycleWord components

// Cycle through a list of accent words in the hero headline
function CycleWord({ words = [], interval = 3400 }) {
  const [i, setI] = React.useState(0);
  React.useEffect(() => {
    if (words.length < 2) return;
    const id = setInterval(() => setI((x) => (x + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  // Use the longest word as a layout-ghost so width stays stable
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), "");

  return (
    <span className="tsc-cycle">
      <span className="word ghost" aria-hidden="true">{longest}</span>
      <span className="word" key={i}>{words[i]}</span>
    </span>
  );
}

// Reveal-on-scroll: wraps children with [data-reveal] and toggles 'in' via IntersectionObserver
function Reveal({ children, delay = 0, as = "div", style, className = "", ...rest }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Tag = as;
  return (
    <Tag
      ref={ref}
      data-reveal=""
      data-reveal-delay={delay || undefined}
      className={className}
      style={style}
      {...rest}
    >
      {children}
    </Tag>
  );
}

Object.assign(window, { CycleWord, Reveal });
