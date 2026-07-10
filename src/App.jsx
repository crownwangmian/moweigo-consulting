import {
  ArrowRight,
  BrainCircuit,
  Building2,
  CheckSquare,
  Cloud,
  Code2,
  Globe2,
  Handshake,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageSquareText,
  MonitorSmartphone,
  Phone,
  Rocket,
  Search,
  Users,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'

const navItems = [
  ['Home', '#home'],
  ['Services', '#services'],
  ['Industries', '#industries'],
  ['About Us', '#about'],
  ['Case Studies', '#contact'],
  ['Insights', '#contact'],
  ['Contact', '#contact'],
]

const featureItems = [
  {
    icon: MapPin,
    title: 'Stockholm, Sweden',
    text: 'Home of Moweigo Sweden AB',
  },
  {
    icon: MonitorSmartphone,
    title: 'IT Consulting',
    text: 'Technology guidance for business initiatives',
  },
  {
    icon: Search,
    title: 'China Partner Search',
    text: 'Finding suitable technology partners in China',
  },
  {
    icon: Globe2,
    title: 'Cross-Border Delivery',
    text: 'Project coordination between Sweden and China',
  },
]

const helpCards = [
  {
    icon: Code2,
    image: '/images/service-development-photo.png',
    title: 'Find the Right Development Team',
    text: 'We help Swedish businesses identify reliable software development partners in China that match your requirements and budget.',
  },
  {
    icon: CheckSquare,
    image: '/images/service-partners-photo.png',
    title: 'Evaluate Technology Partners',
    text: 'We conduct technical and business evaluation to reduce risks and ensure you work with the right company.',
  },
  {
    icon: Users,
    image: '/images/service-projects-photo.png',
    title: 'Manage Cross-Border Projects',
    text: 'We support communication and coordination throughout the project lifecycle to ensure smooth execution.',
  },
]

const reasons = [
  {
    icon: Building2,
    title: 'Sweden-Based Company',
    text: 'Moweigo Sweden AB is based in Stockholm, Sweden.',
  },
  {
    icon: MonitorSmartphone,
    title: 'IT Consulting',
    text: 'Guidance for technology planning, partner selection and delivery.',
  },
  {
    icon: Search,
    title: 'China Partner Search',
    text: 'Focused support identifying suitable technology partners in China.',
  },
  {
    icon: Globe2,
    title: 'Cross-Border Coordination',
    text: 'Project management across Swedish and Chinese stakeholders.',
  },
]

const steps = [
  {
    icon: MessageSquareText,
    title: 'Tell Us About Your Project',
    text: 'Share your goals, technology needs and delivery requirements.',
  },
  {
    icon: Search,
    title: 'We Find the Right Partners',
    text: 'We identify and evaluate suitable technology companies in China.',
  },
  {
    icon: CheckSquare,
    title: 'You Review and Choose',
    text: 'You review the options and select the partner that fits you best.',
  },
  {
    icon: Rocket,
    title: 'Project Starts with Our Support',
    text: 'We coordinate communication and delivery across borders.',
  },
]

const industries = [
  { icon: Code2, label: 'Custom Software Development' },
  { icon: BrainCircuit, label: 'AI Solutions' },
  { icon: Cloud, label: 'Cloud & DevOps' },
  { icon: Building2, label: 'Enterprise Systems' },
  { icon: MonitorSmartphone, label: 'Web & Mobile Apps' },
  { icon: Handshake, label: 'Technology Consulting' },
]

function Logo({ compact = false }) {
  return (
    <a href="#home" className={`flex items-center ${compact ? 'gap-2.5 lg:gap-3' : 'gap-2.5 lg:gap-2'}`} aria-label="Moweigo home">
      <svg
        viewBox="0 0 54 38"
        className={compact ? 'h-7 w-10 lg:h-6 lg:w-10' : 'h-9 w-12 lg:h-6 lg:w-9'}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="logo-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#22c5ff" />
            <stop offset="1" stopColor="#0878ff" />
          </linearGradient>
        </defs>
        <path
          d="M2 31 17 5c1.4-2.4 4.8-2.4 6.2 0l6.2 10.7-5.2 9L20 17.4 12.2 31H2Z"
          fill="url(#logo-gradient)"
        />
        <path
          d="m24.8 7.5 4.8-7.2L47.5 31H37.2L24.8 9.7a2.1 2.1 0 0 1 0-2.2Z"
          fill="#159cff"
        />
      </svg>
      <span className="leading-none">
        <span
          className={`${compact ? 'text-sm lg:text-[13px]' : 'text-[17px] lg:text-[13px]'} block font-extrabold tracking-[0.08em] text-white`}
        >
          MOWEIGO
        </span>
        <span
          className={`${compact ? 'tracking-[0.28em] lg:text-[6px]' : 'tracking-[0.52em] lg:text-[5px]'} mt-1 block text-[7px] font-semibold text-slate-300`}
        >
          {compact ? 'SWEDEN AB' : 'CONSULTING'}
        </span>
      </span>
    </a>
  )
}

function SectionTitle({ children, light = false }) {
  return (
    <div className="mb-9 text-center lg:mb-4 xl:mb-5">
      <h2
        className={`text-2xl font-bold tracking-tight md:text-[28px] lg:text-[18px] xl:text-[21px] 2xl:text-[24px] ${
          light ? 'text-white' : 'text-navy-950'
        }`}
      >
        {children}
      </h2>
      <span className="mx-auto mt-3 block h-0.5 w-8 bg-brand-500 lg:mt-2 lg:w-6" />
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [floatingContactVisible, setFloatingContactVisible] = useState(false)
  const [floatingContactClosed, setFloatingContactClosed] = useState(false)

  useEffect(() => {
    if (floatingContactClosed) return undefined

    const timer = window.setTimeout(() => {
      setFloatingContactVisible(true)
    }, 10000)

    return () => window.clearTimeout(timer)
  }, [floatingContactClosed])

  return (
    <div className="min-h-screen overflow-hidden bg-white text-navy-950">
      <header
        id="home"
        className="hero-bg relative isolate min-h-[1030px] overflow-hidden bg-navy-950 text-white sm:min-h-[820px] lg:h-[425px] lg:min-h-0"
      >
        <div className="hero-overlay absolute inset-0" />
        <div className="hero-grid absolute inset-0 opacity-10" />
        <nav className="relative z-30 mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 lg:h-[54px] lg:px-7">
          <Logo />
          <div className="hidden translate-x-[30px] items-center gap-[21px] lg:flex">
            {navItems.map(([label, href], index) => (
              <a
                key={label}
                href={href}
                className={`relative py-3 text-[11px] font-medium text-slate-100 transition hover:text-brand-400 xl:text-xs 2xl:text-sm ${
                  index === 0
                    ? 'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-white'
                    : ''
                }`}
              >
                {label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="hidden rounded-md bg-white px-4 py-1.5 text-[11px] font-bold text-brand-600 shadow-lg transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-blue-50 hover:brightness-105 lg:inline-flex xl:text-xs"
          >
            Let&apos;s Talk
          </a>
          <button
            type="button"
            className="rounded-md border border-white/20 p-2 lg:hidden"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {menuOpen && (
          <div className="absolute inset-x-4 top-20 z-40 rounded-xl border border-white/10 bg-navy-950/95 p-5 shadow-2xl backdrop-blur lg:hidden">
            <div className="grid gap-1">
              {navItems.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="rounded-lg px-4 py-3 text-sm font-semibold text-white hover:bg-white/10"
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="relative z-20 mx-auto px-5 pb-44 pt-12 md:pt-20 lg:w-[76%] lg:px-0 lg:pb-0 lg:pt-[34px] xl:pt-[26px] 2xl:max-w-[1240px]">
          <div className="max-w-[590px] lg:max-w-[390px] xl:max-w-[470px]">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-400/25 bg-brand-500/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-400 md:hidden">
              Sweden <ArrowRight size={13} /> China
            </p>
            <h1 className="text-4xl font-bold leading-[1.06] tracking-[-0.025em] sm:text-5xl lg:text-[36px] xl:text-[44px]">
              Find Reliable IT
              <br />
              Development Partners
              <br />
              in China
            </h1>
            <p className="mt-6 max-w-[490px] text-[17px] leading-relaxed text-slate-100 md:text-lg lg:mt-3 lg:max-w-[280px] lg:text-[13px] lg:leading-[1.45] xl:max-w-[420px]">
              Moweigo Consulting helps Swedish businesses identify, evaluate and
              work with trusted Chinese software development companies.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row lg:mt-4 lg:gap-3">
              <a href="#contact" className="primary-button hero-cta-button">
                Book a Free Consultation <ArrowRight size={18} />
              </a>
              <a href="#services" className="secondary-button hero-cta-button">
                Our Services <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-20">
          <div className="mx-auto px-4 lg:w-[79%] lg:max-w-[1280px] lg:px-0">
            <div className="grid grid-cols-1 overflow-hidden rounded-t-xl border border-white/5 bg-[#071a38]/95 shadow-2xl backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4 lg:rounded-t-lg">
              {featureItems.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="flex gap-4 border-b border-white/10 px-6 py-6 last:border-0 sm:[&:nth-child(odd)]:border-r lg:gap-3 lg:border-b-0 lg:border-r lg:px-5 lg:py-5 xl:px-6"
                >
                  <Icon className="mt-0.5 h-[34px] w-[34px] shrink-0 text-brand-400 lg:h-7 lg:w-7 xl:h-8 xl:w-8" strokeWidth={1.7} />
                  <div>
                    <h3 className="text-sm font-bold leading-tight text-white lg:text-[11px] xl:text-xs">{title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300 lg:mt-1.5 lg:text-[9px] xl:text-[10px]">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main>
        <section id="services" className="bg-white px-5 py-14 md:py-16 lg:py-[14px]">
          <div className="mx-auto max-w-6xl lg:w-[73%] lg:max-w-[920px]">
            <div className="mb-4 text-center lg:mb-[9px]">
              <h2 className="text-2xl font-bold tracking-tight text-navy-950 md:text-[28px] lg:text-[18px] lg:leading-5">
                What We Help With
              </h2>
              <span className="mx-auto mt-2 block h-0.5 w-6 bg-brand-500" />
            </div>
            <div className="grid gap-5 md:grid-cols-3 lg:gap-4">
              {helpCards.map(({ icon: Icon, image, title, text }) => (
                <article
                  key={title}
                  className="group overflow-hidden rounded-md border border-slate-200 bg-white shadow-card transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative h-40 overflow-hidden bg-navy-900 lg:h-[100px]">
                    <img
                      src={image}
                      alt=""
                      className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute bottom-0 left-4 grid h-[31px] w-[31px] place-items-center rounded bg-brand-600 text-white shadow-lg lg:left-3 lg:h-[27px] lg:w-[27px]">
                      <Icon className="h-[17px] w-[17px] lg:h-3.5 lg:w-3.5" strokeWidth={1.8} />
                    </div>
                  </div>
                  <div className="px-3.5 pb-3.5 pt-3.5 lg:px-2 lg:pb-1 lg:pt-[5px] xl:px-2.5 xl:pb-1">
                    <h3 className="text-xl font-bold leading-tight lg:text-[15px] lg:leading-[1.15] xl:text-base">{title}</h3>
                    <p className="mt-3 min-h-[57px] text-sm leading-relaxed text-slate-700 lg:mt-2 lg:min-h-[34px] lg:text-[10px] lg:leading-[1.3] xl:text-[11px]">{text}</p>
                    <a
                      href="#process"
                      className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-brand-600 lg:mt-[5px] lg:text-[10px] xl:text-[11px]"
                    >
                      Learn more <ArrowRight size={14} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative mt-3 overflow-hidden bg-navy-950 px-5 py-12 text-white md:py-14 lg:py-5 xl:py-7">
          <div className="reason-globe absolute -bottom-44 -right-32 h-[470px] w-[470px] rounded-full border border-brand-400/30 lg:-right-[200px] lg:h-[270px] lg:w-[270px]" />
          <div className="relative mx-auto grid max-w-7xl gap-9 lg:w-[90%] lg:grid-cols-[1.15fr_4fr] lg:items-center lg:gap-5 2xl:max-w-[1380px]">
            <h2 className="text-3xl font-bold leading-tight md:text-4xl lg:self-start lg:-translate-y-[14px] lg:pt-2 lg:text-[16px] lg:leading-[1.15] xl:text-[18px]">
              Why Work
              <br />
              With Moweigo?
            </h2>
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
              {reasons.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="border-white/10 lg:border-l lg:px-5 xl:px-6"
                >
                  <Icon className="h-9 w-9 text-brand-400 lg:h-7 lg:w-7 xl:h-8 xl:w-8" strokeWidth={1.7} />
                  <h3 className="mt-4 text-sm font-bold leading-tight lg:mt-2.5 lg:text-[11px] xl:text-xs">{title}</h3>
                  <p className="mt-3 text-xs leading-relaxed text-slate-300 lg:mt-2 lg:text-[9px] xl:text-[10px]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="bg-white px-5 py-16 md:py-20 lg:py-4 lg:pb-[11px] xl:py-6 xl:pb-[19px]">
          <div className="mx-auto max-w-6xl lg:w-[66%] lg:max-w-[1050px]">
            <SectionTitle>How It Works</SectionTitle>
            <div className="grid gap-10 md:grid-cols-4 md:gap-5">
              {steps.map(({ icon: Icon, title, text }, index) => (
                <div key={title} className="relative text-center md:text-left">
                  <div className="relative mx-auto w-fit md:mx-0">
                    <span className="absolute -left-3 -top-4 grid h-7 w-7 place-items-center rounded-full bg-brand-600 text-xs font-bold text-white lg:-left-2 lg:-top-3 lg:h-[25px] lg:w-[25px] lg:text-[9px]">
                      {index + 1}
                    </span>
                    <Icon className="h-[49px] w-[49px] text-brand-600 lg:h-9 lg:w-9 xl:h-10 xl:w-10" strokeWidth={1.5} />
                  </div>
                  {index < steps.length - 1 && (
                    <ArrowRight className="absolute right-0 top-5 hidden text-brand-400 md:block lg:top-3.5 lg:h-5 lg:w-5" strokeWidth={1.3} />
                  )}
                  <h3 className="mt-5 pr-7 text-base font-bold leading-tight lg:mt-3 lg:text-[11px] xl:text-xs">{title}</h3>
                  <p className="mx-auto mt-3 max-w-[225px] text-sm leading-relaxed text-slate-600 md:mx-0 lg:mt-2 lg:text-[9px] xl:text-[10px]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="industries" className="bg-white px-5 py-10 md:py-12 lg:pb-0 lg:pt-0">
          <div className="mx-auto max-w-5xl lg:w-[72%] lg:max-w-[900px]">
            <div className="text-center">
              <h2 className="text-2xl font-bold tracking-tight text-navy-950 md:text-[26px] lg:text-[15px] lg:leading-5 xl:text-base">
                Industries We Support
              </h2>
              <span className="mx-auto mt-2 block h-0.5 w-8 bg-brand-500 lg:mt-1 lg:w-6" />
            </div>
            <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3 lg:mt-3 lg:grid-cols-6 lg:gap-x-5 lg:gap-y-0">
              {industries.map(({ icon: Icon, label }) => (
                <div key={label} className="group flex flex-col items-center text-center">
                  <Icon className="h-9 w-9 text-brand-600 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 lg:h-6 lg:w-6 xl:h-7 xl:w-7" strokeWidth={1.7} />
                  <p className="mt-3 max-w-[118px] text-xs font-bold leading-tight text-navy-950 lg:mt-1.5 lg:max-w-[92px] lg:text-[8px] lg:leading-[1.2] xl:text-[9px]">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="bg-white px-5 py-12 md:py-14 lg:mt-7 lg:pb-[14px] lg:pt-0 xl:pb-4 xl:pt-0">
          <div className="mx-auto grid max-w-6xl gap-10 lg:w-[82%] lg:max-w-[1050px] lg:grid-cols-[1fr_1fr] lg:gap-8">
            <div>
              <h2 className="text-2xl font-bold text-navy-950 lg:text-[12px] lg:leading-4 xl:text-[13px]">
                About Moweigo Consulting
              </h2>
              <span className="mt-3 block h-0.5 w-8 bg-brand-500 lg:mt-1 lg:h-px lg:w-4 xl:w-5" />
              <div className="mt-7 grid gap-5 sm:grid-cols-[150px_1fr] lg:mt-2 lg:grid-cols-[104px_1fr] lg:gap-4 xl:grid-cols-[112px_1fr]">
                <div className="overflow-hidden rounded-md bg-slate-200 shadow-card lg:h-[118px] lg:w-[104px] xl:h-[122px] xl:w-[112px]">
                  <img
                    src="/images/mianpicture.png"
                    alt="Mian Wang, Founder"
                    className="h-full w-full object-cover object-[center_42%]"
                  />
                </div>
                <div className="flex flex-col items-start lg:min-h-[118px] xl:min-h-[122px]">
                  <p className="text-sm leading-relaxed text-slate-700 lg:text-[7px] lg:leading-[1.55] xl:text-[8px]">
                    Moweigo Consulting is a Sweden-based IT consulting company.
                    We help Swedish businesses connect with reliable Chinese
                    software development companies and technology partners.
                  </p>
                  <p className="mt-5 text-sm leading-relaxed text-slate-700 lg:mt-2 lg:text-[7px] lg:leading-[1.55] xl:text-[8px]">
                    Our goal is to make international technology collaboration
                    simpler, safer and more efficient.
                  </p>
                  <a href="#about" className="primary-button mt-6 !px-5 !py-3 lg:mt-auto lg:h-[22px] lg:!px-3 lg:!py-0 lg:text-[7px] xl:text-[8px]">
                    Learn More About Us <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-950 lg:text-[12px] lg:leading-4 xl:text-[13px]">
                Let&apos;s Build Something Great Together
              </h2>
              <span className="mt-3 block h-0.5 w-8 bg-brand-500 lg:mt-1 lg:h-px lg:w-4 xl:w-5" />
              <div className="mt-7 lg:mt-3">
                <div className="grid gap-4 rounded-md border border-slate-200 bg-white p-5 shadow-card sm:grid-cols-2 lg:gap-x-5 lg:gap-y-3 lg:p-4">
                  {[
                    { icon: Mail, text: 'info@moweigo.com' },
                    { icon: Phone, text: '+46 73 6 73 1111' },
                    { icon: MapPin, text: 'Stockholm, Sweden' },
                    { icon: Linkedin, text: 'linkedin.com/company/moweigo-consulting' },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-start gap-3 text-sm text-slate-700 lg:gap-2 lg:text-[7px] lg:leading-3 xl:text-[8px]">
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 lg:h-3 lg:w-3" strokeWidth={1.7} />
                      <span>{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="bg-navy-950 px-5 py-9 text-white lg:pb-2 lg:pt-3">
        <div className="mx-auto grid max-w-6xl gap-10 border-b border-white/10 pb-7 sm:grid-cols-2 lg:w-[82%] lg:max-w-[1320px] lg:grid-cols-[1.2fr_.8fr_.8fr_1.15fr] lg:gap-6 lg:pb-2.5">
          <div>
            <Logo compact />
            <p className="mt-5 max-w-[230px] text-xs leading-relaxed text-slate-300 lg:mt-2 lg:text-[9px] lg:leading-[1.35]">
              Bridging Sweden and China
              <br />
              Through Technology
            </p>
          </div>
          <FooterGroup title="Quick Links">
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#process">How It Works</a>
            <a href="#about">About Us</a>
          </FooterGroup>
          <FooterGroup title="Company">
            <span>Moweigo Sweden AB</span>
            <span>Mian Wang, Founder</span>
            <span>Stockholm, Sweden</span>
          </FooterGroup>
          <FooterGroup title="Services">
            <span>IT Consulting</span>
            <span>Software Development Outsourcing</span>
            <span>China Technology Partner Search</span>
            <span>Cross-Border Project Management</span>
          </FooterGroup>
        </div>
        <p className="mx-auto max-w-6xl pt-5 text-center text-[11px] text-slate-400 lg:pt-1.5 lg:text-[8px] lg:leading-[1.1]">
          © 2026 Moweigo Sweden AB. All rights reserved.
        </p>
      </footer>

      <FloatingContactCard
        visible={floatingContactVisible && !floatingContactClosed}
        onClose={() => {
          setFloatingContactClosed(true)
          setFloatingContactVisible(false)
        }}
      />
    </div>
  )
}

function FloatingContactCard({ visible, onClose }) {
  return (
    <aside
      aria-hidden={!visible}
      className={`fixed bottom-6 right-6 z-50 hidden w-[280px] rounded-md border border-white/10 bg-navy-950 p-4 text-white shadow-2xl transition-all duration-700 ease-out lg:block ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <button
        type="button"
        aria-label="Close contact card"
        onClick={onClose}
        className="absolute right-3 top-3 rounded-full border border-white/10 p-1 text-slate-300 transition hover:border-brand-400/50 hover:text-white"
      >
        <X className="h-3.5 w-3.5" strokeWidth={1.8} />
      </button>

      <h3 className="pr-8 text-sm font-bold leading-5">Send us a message</h3>
      <div className="mt-4 space-y-3">
        <input
          aria-label="Name"
          className="h-10 w-full rounded border border-white/15 bg-navy-900 px-3 text-[11px] text-white placeholder:text-slate-400"
          placeholder="Your Name"
        />
        <input
          aria-label="Email"
          className="h-10 w-full rounded border border-white/15 bg-navy-900 px-3 text-[11px] text-white placeholder:text-slate-400"
          placeholder="Your Email"
        />
        <input
          aria-label="Company"
          className="h-10 w-full rounded border border-white/15 bg-navy-900 px-3 text-[11px] text-white placeholder:text-slate-400"
          placeholder="Company"
        />
        <textarea
          aria-label="Message"
          className="h-20 w-full resize-none rounded border border-white/15 bg-navy-900 px-3 py-2 text-[11px] text-white placeholder:text-slate-400"
          placeholder="How can we help you?"
        />
        <button type="button" className="h-10 w-full rounded bg-brand-600 text-[11px] font-bold text-white transition hover:bg-brand-500">
          Send Message
        </button>
      </div>
    </aside>
  )
}

function FooterGroup({ title, children }) {
  return (
    <div>
      <h3 className="text-xs font-bold lg:text-[9px] lg:leading-tight">{title}</h3>
      <div className="mt-4 flex flex-col gap-2 text-xs text-slate-300 lg:mt-1.5 lg:gap-0.5 lg:text-[9px] lg:leading-[1.25] [&_a]:transition [&_a]:hover:text-brand-400">
        {children}
      </div>
    </div>
  )
}

export default App
