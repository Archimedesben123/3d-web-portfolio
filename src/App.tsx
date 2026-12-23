import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { AnimatedText, ContactButton, FadeIn, LiveProjectButton, Magnet } from './components';

const FIG = 'https://shrug-person-78902957.figma.site/_components/v2/';
const DECOR = FIG + 'ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/';
const BIG = { fontSize: 'clamp(3rem, 12vw, 160px)' };
const NUM = { fontSize: 'clamp(3rem, 10vw, 140px)' };
const ROUND = 'rounded-[40px] sm:rounded-[50px] md:rounded-[60px]';
const TOP_ROUND = 'rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px]';
const NAME = 'BENEDICT';
const NAME_SIZE = `${Math.min(17.5, 95 / (3 + 0.62 * NAME.length))}vw`;

function Hero() {
  const links = [['About', '#about'], ['Price', '#services'], ['Projects', '#projects'], ['Contact', 'mailto:hello@example.com']];
  return (
    <section className="relative flex h-screen flex-col" style={{ overflowX: 'clip' }}>
      <FadeIn as="nav" y={-20} className="relative z-20 flex justify-between px-6 pt-6 md:px-10 md:pt-8">
        {links.map(([l, h]) => <a key={l} href={h} className="text-sm md:text-lg lg:text-[1.4rem] font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70">{l}</a>)}
      </FadeIn>
      <div className="overflow-hidden">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading mt-6 w-full whitespace-nowrap text-center text-[14vw] font-black uppercase leading-none tracking-tight sm:mt-4 sm:text-[15vw] md:-mt-5 md:text-[16vw] lg:text-[17.5vw]">Hi, i&rsquo;m Ben</h1>
        </FadeIn>
      </div>
      <div className="relative z-20 mt-auto flex items-end justify-between gap-4 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p className="max-w-[160px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[220px] md:max-w-[260px]" style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}>a student with a passion for web design and web development</p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}><ContactButton /></FadeIn>
      </div>
      {/* positioning lives on the outer div so Framer's transform can't override it */}
      <div className="absolute left-1/2 top-1/2 z-10 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:w-[360px] sm:translate-y-0 md:w-[440px] lg:w-[520px]">
        <FadeIn delay={0.6} y={30}>
          <Magnet><img className="w-full" alt="Portrait of Jack" src={FIG + 'd24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png'} /></Magnet>
        </FadeIn>
      </div>
    </section>
  );
}

const TILES = `248bfc5d-56db-4239-9b8b-55d078c89c70 42da50f7-535b-49bc-a72a-0138b2f15755 7ada20e6-bbc6-453e-b6a4-680482f45f83 3bf83841-dc08-4ce8-8854-b34e6bbe7dd9 f5d2e3bf-2320-43f8-94ec-8b451f0537d8 2a92fa81-1507-4698-b82e-641a8e1ebd54 12228a3b-6b4d-4054-87b2-0b7b2e21a464 55e16004-e636-4340-8194-9719ea9f0033 1185e3d2-9101-42b5-bee0-54c53c1e2c66 7e8cae29-2041-43ae-ae70-4aa1ca292eba 18674b94-060b-4a3b-9fd4-5d25a0951ace ef3346bf-f2a4-4657-8941-0b7dbf781c0e f43de64a-7d88-4b0b-b9cb-d93ae4378f7d 02e9b7cc-3194-4206-b4d5-6280cce7170f 8dd2ab4a-166c-4c64-a6c4-57ef2c9618e3 0fcce704-0219-4d80-876f-fe1effbef7b5 78f09194-6f98-4b51-8bf2-555b3d613e5a ec416072-5508-4057-81b3-db72b42c510c c95010ee-ded7-45ac-82ca-b76f4e742dd7 c77626df-fc94-46d4-a032-069923d39ef0 5f31a038-b188-4d05-81e9-1427fc36609b`
  .split(' ').map(id => `https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/${id}.webp`);

function Marquee() {
  const section = useRef<HTMLElement>(null);
  const rows = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    const update = () => {
      const top = section.current!.getBoundingClientRect().top + window.scrollY;
      const move = (window.scrollY - top + window.innerHeight) * 0.3 - 200;
      // start one copy in (-33.333%) so neither direction exposes a blank edge
      rows.current.forEach((el, i) => { if (el) el.style.transform = `translateX(calc(-33.333% + ${i ? -move : move}px))`; });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  return (
    <section ref={section} className="flex flex-col gap-3 overflow-hidden bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40">
      {[TILES.slice(0, 11), TILES.slice(11)].map((set, i) => (
        <div key={i} ref={el => { rows.current[i] = el; }} className="flex w-max gap-3" style={{ willChange: 'transform' }}>
          {[...set, ...set, ...set].map((src, k) => <img key={k} src={src} alt="" loading="lazy" className="h-[270px] w-[420px] shrink-0 rounded-2xl object-cover" />)}
        </div>
      ))}
    </section>
  );
}

// [file, position and width, delay, x]
const ORNAMENTS: [string, string, number, number][] = [
  ['moon_icon.11395d36.png', 'top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px]', 0.1, -80],
  ['p59_1.4659672e.png', 'bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px]', 0.25, -80],
  ['lego_icon-1.703bb594.png', 'top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px]', 0.15, 80],
  ['Group_134-1.2e04f3ce.png', 'bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px]', 0.3, 80],
];

const About = () => (
  <section id="about" className="relative flex min-h-screen flex-col items-center justify-center gap-16 px-5 py-20 sm:gap-20 sm:px-8 md:gap-24 md:px-10">
    {ORNAMENTS.map(([file, pos, delay, x]) => (
      <div key={file} className={`pointer-events-none absolute ${pos}`}>
        <FadeIn delay={delay} x={x} y={0} duration={0.9}><img src={DECOR + file} alt="" className="w-full" /></FadeIn>
      </div>
    ))}
    <div className="relative flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
      <FadeIn y={40}><h2 className="hero-heading text-center font-black uppercase leading-none tracking-tight" style={BIG}>About me</h2></FadeIn>
      <AnimatedText className="max-w-[560px] text-center font-medium leading-relaxed text-[#D7E2EA]" style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
        text=" A student of Accra Technical University (ATU), i am passionate about design and its potential to create meaningful experiences. With more than three years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together! " />
    </div>
    <div className="relative"><ContactButton /></div>
  </section>
);

const SERVICES = [
  ['3D Modeling', 'Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.'],
  ['Rendering', 'High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.'],
  ['Motion Design', 'Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.'],
  ['Branding', 'Crafting cohesive visual identities -- from logos to full brand systems -- that communicate a clear and memorable presence.'],
  ['Web Design', 'Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.'],
];

const Services = () => (
  <section id="services" className={`bg-white px-5 py-20 text-[#0C0C0C] sm:px-8 sm:py-24 md:px-10 md:py-32 ${TOP_ROUND}`}>
    <h2 className="mb-16 text-center font-black uppercase leading-none sm:mb-20 md:mb-28" style={BIG}>Services</h2>
    <ul className="mx-auto max-w-5xl list-none">
      {SERVICES.map(([name, desc], i) => (
        <FadeIn as="li" key={name} delay={i * 0.1} className="flex items-center gap-6 border-b border-[rgba(12,12,12,0.15)] py-8 first:border-t sm:py-10 md:gap-12 md:py-12">
          <span className="font-black leading-none" style={NUM}>0{i + 1}</span>
          <div className="flex flex-col gap-2">
            <h3 className="font-medium uppercase" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>{name}</h3>
            <p className="max-w-2xl font-light leading-relaxed opacity-60" style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}>{desc}</p>
          </div>
        </FadeIn>
      ))}
    </ul>
  </section>
);

const shot = (name: string) => `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_${name}.png&w=1280&q=85`;

const PROJECTS = [
  { name: 'Nextlevel Studio', type: 'Client', img: ['055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db', '055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8', '055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327'] },
  { name: 'Aura Brand Identity', type: 'Personal', img: ['055654_911201c5-36d9-4bc6-bac7-331adfce159f', '055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1', '055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea'] },
  { name: 'Solaris Digital', type: 'Client', img: ['055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f', '060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b', '055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee'] },
];

function Card({ p, i, progress }: { p: (typeof PROJECTS)[number]; i: number; progress: MotionValue<number> }) {
  const scale = useTransform(progress, [i / PROJECTS.length, 1], [1, 1 - (PROJECTS.length - 1 - i) * 0.03]);
  const img = `w-full object-cover ${ROUND}`;
  return (
    // the wrapper is the sticky element, so earlier cards stay put while later ones stack on top
    <div className="sticky top-24 h-[85vh] md:top-32">
      <motion.article style={{ scale, top: i * 28 }} className={`relative origin-top border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 text-[#D7E2EA] sm:p-6 md:p-8 ${ROUND}`}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4 md:mb-6">
          <span className="font-black leading-none" style={NUM}>0{i + 1}</span>
          <div className="mr-auto">
            <p className="font-light uppercase opacity-60">{p.type}</p>
            <h3 className="text-xl font-medium uppercase md:text-3xl">{p.name}</h3>
          </div>
          <LiveProjectButton />
        </div>
        <div className="grid grid-cols-[2fr_3fr] gap-3">
          <div className="flex flex-col gap-3">
            <img src={shot(p.img[0])} alt={`${p.name} preview 1`} loading="lazy" className={img} style={{ height: 'clamp(130px, 16vw, 230px)' }} />
            <img src={shot(p.img[1])} alt={`${p.name} preview 2`} loading="lazy" className={img} style={{ height: 'clamp(160px, 22vw, 340px)' }} />
          </div>
          <div className="relative"><img src={shot(p.img[2])} alt={`${p.name} preview 3`} loading="lazy" className={`absolute inset-0 h-full ${img}`} /></div>
        </div>
      </motion.article>
    </div>
  );
}

function Projects() {
  const list = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ['start start', 'end end'] });
  return (
    <section id="projects" className={`relative z-10 -mt-10 bg-[#0C0C0C] px-5 py-20 sm:-mt-12 sm:px-8 md:-mt-14 md:px-10 ${TOP_ROUND}`}>
      <h2 className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight" style={BIG}>Project</h2>
      <div ref={list}>{PROJECTS.map((p, i) => <Card key={p.name} p={p} i={i} progress={scrollYProgress} />)}</div>
    </section>
  );
}

export default function App() {
  return (
    <main className="bg-[#0C0C0C]" style={{ overflowX: 'clip' }}>
      <Hero /><Marquee /><About /><Services /><Projects />
    </main>
  );
}
