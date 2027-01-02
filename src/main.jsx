import { createRoot } from 'react-dom/client';
import { profile, skills, services } from './data';
import { Nav, Section, Projects, Img, useParallax, tilt } from './components';
import react from 'devicon/icons/react/react-original.svg';
import html from 'devicon/icons/html5/html5-original.svg';
import css from 'devicon/icons/css3/css3-original.svg';
import js from 'devicon/icons/javascript/javascript-original.svg';
import py from 'devicon/icons/python/python-original.svg';
import './styles.css';

const logos = { React: react, HTML5: html, CSS3: css, JavaScript: js, Python: py };

const Telegram = ({ children }) => (
  <a className="btn solid" href={profile.telegram.url} target="_blank" rel="noreferrer">{children}</a>
);

const Wordmark = () => (
  <svg viewBox="0 0 1000 300" aria-hidden="true">
    <text x="0" y="285" textLength="1000" lengthAdjust="spacingAndGlyphs">{profile.name.toUpperCase()}</text>
  </svg>
);

function App() {
  useParallax();
  return (
    <>
      <Nav />
      <main>
        <div id="home" className="hero slide">
          <h1 className="sr">{profile.name}</h1>
          <div className="stage"><Img name="hero" eager alt="Red poster: SLAYER lettering behind a figure in a straw hat seated on a stone throne" /></div>
          <div className="roles"><span>Frontend developer</span><span>Python developer</span></div>
          <div className="pitch">
            <p className="tag">{profile.tagline}</p>
            <p>{profile.intro}</p>
            <a className="btn solid" href="#work">Explore My Work</a>
            <a className="btn" href="#contact">Contact Me</a>
          </div>
        </div>
        <Section id="about" title="About me">
          <figure className="big"><Img name="about" alt="SLAYER artwork of a red-haired swordsman in a crimson coat" /></figure>
          <div className="copy">
            <p className="lead">I like the point where programming meets design: an idea becomes something you can see, click and use.</p>
            <p>My focus is frontend development and Python. I approach a build by getting the structure right first, keeping components simple, and then refining spacing, type and motion until the experience feels intentional.</p>
          </div>
        </Section>
        <Section id="skills" title="Skills and technologies">
          <Img name="skills" className="poster" alt="SLAYER artwork of a swordsman surrounded by golden lightning" />
          <ul className="tech">
            {skills.map((s) => (
              <li key={s.name} {...tilt}>
                <img src={logos[s.name]} alt="" width="96" height="96" loading="lazy" />
                <h3>{s.name}</h3><p>{s.note}</p>
              </li>
            ))}
          </ul>
        </Section>
        <Section id="services" title="What I do">
          <Img name="services" className="poster" alt="SLAYER lettering filled with a golden thunder scene" />
          <ul className="rows">
            {services.map(([t, d], i) => (
              <li key={t}>
                <div><h3>{t}</h3><p>{d}</p></div>
              </li>
            ))}
          </ul>
        </Section>
        <Section id="work" title="Projects"><Projects /></Section>
        <Section id="contact" title="Let’s talk">
          <p className="lead">Have an idea or a question? Message me on Telegram, or see my code on GitHub.</p>
          <Telegram>Message {profile.telegram.handle}</Telegram>
          <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub: SlayerCreates</a>
        </Section>
      </main>
      <footer>
        <div className="giant"><Wordmark /></div>
        <div><span>{profile.title}</span><a href={profile.telegram.url} target="_blank" rel="noreferrer">Telegram</a><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a><a href="#home">Back to top</a></div>
      </footer>
    </>
  );
}
createRoot(document.getElementById('root')).render(<App />);
