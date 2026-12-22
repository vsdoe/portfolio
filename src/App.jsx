import { useEffect, useRef, useState } from 'react';
import { content, links } from './content';

const SECTION_IDS = ['home', 'projects', 'thesis', 'journey'];

// Read a saved choice, or fall back to what the browser prefers.
function initialLang() {
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'en' || saved === 'de') return saved;
  } catch {}
  return navigator.language?.toLowerCase().startsWith('de') ? 'de' : 'en';
}

function initialTheme() {
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {}
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function save(key, value) {
  try { localStorage.setItem(key, value); } catch {}
}

export default function App() {
  const [lang, setLang] = useState(initialLang);
  const [theme, setTheme] = useState(initialTheme);
  const [active, setActive] = useState(0);
  const scroller = useRef(null);
  const sections = useRef([]);
  const t = content[lang];

  // Keep <html> in sync with language and theme.
  useEffect(() => {
    document.documentElement.lang = lang;
    save('lang', lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    save('theme', theme);
  }, [theme]);

  // Track which slide is on screen, and keep the URL hash in step (#projects, #thesis ...).
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const i = sections.current.indexOf(entry.target);
            setActive(i);
            const url = i === 0 ? location.pathname : `#${SECTION_IDS[i]}`;
            history.replaceState(null, '', url);
          }
        });
      },
      // A slide counts as "on screen" when it crosses the middle of the screen.
      // Works for the swipe layout and for normal scrolling on phones.
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );
    sections.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Open on the slide named in the URL, e.g. divyagupta.de/#thesis
  useEffect(() => {
    const i = SECTION_IDS.indexOf(location.hash.slice(1));
    if (i > 0) sections.current[i]?.scrollIntoView();
  }, []);

  const goTo = (i) => sections.current[i]?.scrollIntoView({ behavior: 'smooth' });
  const slide = (i) => ({
    id: SECTION_IDS[i],
    ref: (el) => (sections.current[i] = el),
    className: `slide${active === i ? ' is-active' : ''}`,
  });

  return (
    <>
      <div className="controls">
        <button aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
        <button aria-pressed={lang === 'de'} onClick={() => setLang('de')}>DE</button>
        <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
          {theme === 'light' ? t.meta.themeToDark : t.meta.themeToLight}
        </button>
      </div>

      <nav className="dots" aria-label={t.meta.nav}>
        {t.meta.sections.map((label, i) => (
          <button
            key={label}
            aria-current={active === i ? 'true' : undefined}
            onClick={() => goTo(i)}
          >
            <span className="dot-label">{label}</span>
            <span className="dot" aria-hidden="true" />
          </button>
        ))}
      </nav>

      <main className="scroller" ref={scroller}>
        <section {...slide(0)}>
          <p className="kicker">{t.home.kicker}</p>
          <div className="reveal home-name">
            <h1>Divya <em>Gupta</em></h1>
          </div>
          <div className="home-bottom">
            <div className="intro">
              <p className="hook">{t.home.hook}</p>
              <p>{t.home.intro}</p>
              <p className="open-to">{t.home.openTo}</p>
            </div>
            <div className="contact">
              <p className="kicker">{t.home.contact}</p>
              <div className="contact-links">
                <a href={links.email}>{links.emailText}</a>
                <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href={links.cv} target="_blank" rel="noopener noreferrer">{t.home.cv}</a>
              </div>
            </div>
          </div>
        </section>

        <section {...slide(1)}>
          <div className="reveal">
            <h2>{t.projects.heading}</h2>
            <div className="cols-3">
              {t.projects.items.map((p) => (
                <article key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  {p.url && (
                    <a className="more" href={p.url} target="_blank" rel="noopener noreferrer">
                      {p.more}
                    </a>
                  )}
                </article>
              ))}
            </div>
            <a className="button" href={links.github} target="_blank" rel="noopener noreferrer">
              {t.projects.allOnGithub}
            </a>
          </div>
        </section>

        <section {...slide(2)}>
          <div className="reveal">
            <h2>{t.thesis.heading}</h2>
            <article className="thesis">
              <h3>{t.thesis.title}</h3>
              <p className="lab">
                {t.thesis.labBefore}{' '}
                <a href={links.lab} target="_blank" rel="noopener noreferrer">{t.thesis.labName}</a>
                , {t.thesis.labAfter}
              </p>
              <p>{t.thesis.text}</p>
            </article>
          </div>
        </section>

        <section {...slide(3)}>
          <div className="reveal">
            <h2>{t.journey.heading}</h2>
            <div className="timeline" role="list">
              <span className="line" aria-hidden="true" />
              {t.journey.items.map((item, i) => (
                <div
                  role="listitem"
                  key={item.title}
                  className={`stop ${i % 2 ? 'below' : 'above'}${item.current ? ' current' : ''}`}
                  style={{ gridColumn: `${i + 1} / span 2` }}
                >
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
          <footer className="footer">
            <span>© {new Date().getFullYear()} Divya Gupta</span>
            <button onClick={() => goTo(0)}>
              {t.meta.toTop} <span aria-hidden="true">↑</span>
            </button>
          </footer>
        </section>
      </main>
    </>
  );
}