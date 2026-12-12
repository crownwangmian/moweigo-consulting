import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Languages,
  ChevronDown,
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
import { useEffect, useRef, useState } from 'react'
import { CityLink, CityTimes } from './CityLink'

const imageUrl = (name) => import.meta.env.BASE_URL + 'images/' + name + '.webp'

const industries = [
  { icon: Code2, label: 'Custom Software Development' },
  { icon: BrainCircuit, label: 'AI Solutions' },
  { icon: Cloud, label: 'Cloud & DevOps' },
  { icon: Building2, label: 'Enterprise Systems' },
  { icon: MonitorSmartphone, label: 'Web & Mobile Apps' },
  { icon: Handshake, label: 'Technology Consulting' },
]

function Logo({ compact = false }) {
  const gradient = compact ? 'footer-gradient' : 'logo-gradient'
  return (
    <a href="#home" className="brand" aria-label="Moweigo home">
      <svg viewBox="0 0 50 34" aria-hidden="true">
        <defs>
          <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#31d8ff" />
            <stop offset="1" stopColor="#0676ff" />
          </linearGradient>
        </defs>
        <path
          d="M2 31 17 5c1.4-2.4 4.8-2.4 6.2 0l6.2 10.7-5.2 9L20 17.4 12.2 31H2Z"
          fill={`url(#${gradient})`}
        />
        <path d="m24.8 7.5 4.8-7.2L47.5 31H37.2L24.8 9.7a2.1 2.1 0 0 1 0-2.2Z" fill="#159cff" />
      </svg>
      <span>
        MOWEIGO<small>{compact ? 'SWEDEN AB' : 'CONSULTING'}</small>
      </span>
    </a>
  )
}

const features = [
  [MapPin, 'Based in Sweden', 'Local guidance from Stockholm'],
  [Globe2, 'China Partner Search', 'Software teams matched to your needs'],
  [ShieldCheck, 'Technical Evaluation', 'Skills and experience reviewed'],
  [Users, 'Cross-Border Delivery', 'Coordination across both teams'],
]

const services = [
  {
    icon: Code2,
    image: 'service-development-photo',
    title: 'Find the Right Development Team',
    text: 'We shortlist software teams in China that match your technical requirements, budget and timeline.',
    details:
      'We start with the skills you already have in-house. Together we define the gaps, agree on a brief and narrow the search to teams with relevant project experience.',
  },
  {
    icon: ShieldCheck,
    image: 'service-partners-photo',
    title: 'Evaluate Technology Partners',
    text: 'We compare engineering skills, past projects and delivery plans so you can choose a partner with confidence.',
    details:
      'We look at who will do the work, how they test software and what each estimate includes. We highlight the differences between proposals and the questions to resolve before you sign.',
  },
  {
    icon: Users,
    image: 'service-projects-photo',
    title: 'Manage Cross‑Border Projects',
    text: 'We coordinate milestones, decisions and handovers between your team in Sweden and your partner in China.',
    details:
      'We help both teams agree on ownership and meeting times, keep track of open decisions and flag risks to the release schedule. At handover we review documentation and outstanding work together.',
  },
]

const reasons = [
  [Building2, 'Swedish Perspective', 'Discuss your priorities with a consultant based in Stockholm.'],
  [Search, 'Local Partner Search', 'Compare Chinese suppliers against the same project brief.'],
  [Languages, 'Clear Communication', 'Resolve differences in expectations across languages and time zones.'],
  [Handshake, 'One Point of Contact', 'Work with us from your first shortlist through delivery.'],
]

const steps = [
  [
    MessageSquareText,
    'Tell Us About Your Project',
    'Share your goals, technical needs and target launch date.',
  ],
  [Search, 'We Find Potential Partners', 'We assess candidates in China and prepare a shortlist.'],
  [CheckSquare, 'You Review and Choose', 'Meet the teams, compare proposals and choose your partner.'],
  [Rocket, 'We Support Delivery', 'We coordinate the kickoff, progress reviews and handover.'],
]

const resources = {
  'Case Studies': {
    title: 'Choosing a Mobile Development Partner',
    label: 'Illustrative scenario · Not a client engagement',
    points: [
      [
        'The brief',
        'A Swedish retailer needs an app for repeat orders. Its own engineers maintain the inventory system, but have little mobile experience.',
      ],
      [
        'The decision',
        'One supplier offers a lower estimate. Another includes testing on real devices, integration with the existing stock system and post-launch support.',
      ],
      [
        'The next step',
        'Ask both teams to price the same small pilot. Test what happens when two customers try to buy the last item in stock, then compare the results and costs.',
      ],
    ],
  },
  Insights: {
    title: 'Three Questions Before You Choose a Partner',
    label: 'Partner selection guide',
    points: [
      [
        'Who will write the code?',
        'Meet the proposed engineers and ask them to walk you through a similar technical decision. Check whether the same people will stay on the project.',
      ],
      [
        'What is missing from the estimate?',
        'Compare testing, deployment, documentation and support line by line. Ask how changes will be priced.',
      ],
      [
        'How will decisions travel between teams?',
        'Agree on overlapping hours, a shared record of decisions and a named contact on each side before kickoff.',
      ],
    ],
  },
}

const navItems = [
  ['Home', '#home'],
  ['Services', '#services'],
  ['Industries', '#industries'],
  ['About Us', '#about'],
  ['Case Studies'],
  ['Insights'],
  ['Contact', '#contact'],
]

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [resource, setResource] = useState(null)
  const toggle = useRef(null)
  const dialog = useRef(null)
  const navigation = useRef(null)

  useEffect(() => {
    if (!menuOpen) return
    const closeOutside = (event) => {
      if (!navigation.current.contains(event.target)) setMenuOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
    }
  }, [menuOpen])

  useEffect(() => {
    if (resource) dialog.current.showModal()
  }, [resource])

  function dismissMenu() {
    setMenuOpen(false)
    toggle.current.focus()
  }

  return (
    <nav
      ref={navigation}
      aria-label="Main"
      onClick={(event) => {
        if (event.target.closest('a')) setMenuOpen(false)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) dismissMenu()
      }}
    >
      <div className="nav-inner">
        <Logo />
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <div id="navigation" className={menuOpen ? 'links is-open' : 'links'}>
          {navItems.map(([label, href]) =>
            href ? (
              <a key={label} href={href}>
                {label}
              </a>
            ) : (
              <button
                type="button"
                key={label}
                aria-haspopup="dialog"
                onClick={() => {
                  if (menuOpen) dismissMenu()
                  setResource(resources[label])
                }}
              >
                {label}
              </button>
            ),
          )}
        </div>
        <a href="#contact" className="talk">
          Let’s Talk <ArrowUpRight size={17} />
        </a>
      </div>
      <dialog
        ref={dialog}
        onClose={() => setResource(null)}
        aria-labelledby="resource-heading"
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close()
        }}
      >
        <div className="reading">
          <button type="button" aria-label="Close dialog" onClick={() => dialog.current.close()}>
            <X />
          </button>
          <strong>{resource?.label}</strong>
          <h2 id="resource-heading">{resource?.title}</h2>
          {resource?.points.map(([heading, text]) => (
            <div key={heading}>
              <h3>{heading}</h3>
              <p>{text}</p>
            </div>
          ))}
          <a className="primary" href="#contact" onClick={() => dialog.current.close()}>
            Discuss Your Project <ArrowRight size={17} />
          </a>
        </div>
      </dialog>
    </nav>
  )
}

function Hero() {
  const [paused, setPaused] = useState(false)
  return (
    <header id="home">
      <CityLink image={imageUrl('hero-panorama-v2')} paused={paused} />
      <Navigation />
      <div className="wrap intro">
        <h1>
          Find Reliable IT
          <br />
          Development Partners
          <br />
          in <span>China</span>
        </h1>
        <p>
          Moweigo Consulting helps Swedish businesses find, evaluate and work with software development teams
          in China.
        </p>
        <div className="actions">
          <a className="primary" href="#contact">
            Book a Free Consultation <ArrowRight size={18} />
          </a>
          <a className="secondary" href="#services">
            Our Services <ChevronDown size={17} />
          </a>
        </div>
        <CityTimes paused={paused} onToggle={() => setPaused(!paused)} />
      </div>
      <div className="wrap features">
        {features.map(([Icon, title, text]) => (
          <div key={title}>
            <Icon aria-hidden="true" />
            <div>
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
          </div>
        ))}
      </div>
    </header>
  )
}

function Services() {
  return (
    <section className="wrap block-section" id="services">
      <h2 className="heading">What We Help With</h2>
      <div className="service-grid">
        {services.map(({ icon: Icon, image, title, text, details }) => (
          <article key={title}>
            <div className="photo">
              <img src={imageUrl(image)} alt="" />
            </div>
            <div className="description">
              <div className="badge">
                <Icon aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              <details>
                <summary>
                  <span className="more">Learn more</span>
                  <span className="less">Show less</span>
                  <span className="sr-only"> about {title}</span>
                  <ArrowRight size={17} />
                </summary>
                <p>{details}</p>
                <a href="#contact">
                  Discuss your project <ArrowUpRight size={16} />
                </a>
              </details>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Process() {
  return (
    <>
      <section id="why">
        <div className="wrap benefits">
          <h2>
            Why Work
            <br /> With Moweigo?
          </h2>
          {reasons.map(([Icon, title, text]) => (
            <div key={title}>
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="process" className="wrap block-section">
        <h2 className="heading">How It Works</h2>
        <ol>
          {steps.map(([Icon, title, text], index) => (
            <li key={title}>
              <div className="step">
                <span>{index + 1}</span>
                <Icon aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section id="industries">
        <div className="wrap">
          <h2 className="heading">Industries We Support</h2>
          <ul>
            {industries.map(({ icon: Icon, label }) => (
              <li key={label}>
                <Icon aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

function ContactForm() {
  function composeEmail(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const body = [
      fields.get('message'),
      '',
      fields.get('name'),
      fields.get('company'),
      fields.get('email'),
    ].join('\r\n')
    window.location.href =
      'mailto:info@moweigo.com?subject=Project%20consultation&body=' + encodeURIComponent(body)
  }
  return (
    <form onSubmit={composeEmail}>
      <h3>Tell Us About Your Project</h3>
      <div className="fields">
        <label>
          Name
          <input name="name" autoComplete="name" maxLength="80" required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" maxLength="160" required />
        </label>
      </div>
      <label>
        Company (optional)
        <input name="company" autoComplete="organization" maxLength="100" />
      </label>
      <label>
        Message
        <textarea rows="3" name="message" maxLength="1000" required />
      </label>
      <button className="primary">
        Open Email Draft <ArrowUpRight size={17} />
      </button>
      <p>Review and send the draft in your email app.</p>
    </form>
  )
}

function Company() {
  return (
    <div className="wrap company block-section">
      <section id="about">
        <h2 className="heading">About Moweigo Consulting</h2>
        <div className="portrait">
          <img src={imageUrl('mianpicture')} alt="Mian Wang" loading="lazy" />
          <div>
            <h3>Mian Wang</h3>
            <p>Founder, Moweigo Sweden AB</p>
            <p>Stockholm, Sweden</p>
          </div>
        </div>
        <p>
          From our base in Stockholm, we help Swedish companies choose software development partners in China.
          We work with both teams to agree on scope, review progress and resolve questions as they arise.
        </p>
        <div className="addresses">
          <a href="mailto:info@moweigo.com">
            <Mail />
            info@moweigo.com
          </a>
          <a href="tel:+46736731111">
            <Phone />
            +46 73 673 11 11
          </a>
          <a href="https://linkedin.com/company/moweigo-consulting">
            <Linkedin />
            LinkedIn <ArrowUpRight size={15} />
          </a>
        </div>
      </section>
      <section id="contact" aria-label="Contact us">
        <ContactForm />
      </section>
    </div>
  )
}

function App() {
  const main = useRef(null)

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return
    // Animate only on first entry. Content remains visible without an observer.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('arrived')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px 24px' },
    )
    main.current
      .querySelectorAll('.heading, article, .benefits, #process li, #industries ul, .portrait, form')
      .forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Hero />
      <main ref={main}>
        <Services />
        <Process />
        <Company />
      </main>
      <footer>
        <div className="wrap">
          <div className="footer-links">
            <div>
              <Logo compact />
              <p>
                Bridging Sweden and China
                <br />
                Through Technology
              </p>
            </div>
            <div>
              <h3>Quick Links</h3>
              <a href="#home">Home</a>
              <a href="#services">Services</a>
              <a href="#process">How It Works</a>
              <a href="#about">About Us</a>
            </div>
            <div>
              <h3>Company</h3>
              <span>Moweigo Sweden AB</span>
              <span>Mian Wang, Founder</span>
              <span>Stockholm, Sweden</span>
              <a href="#contact">Contact</a>
            </div>
            <div>
              <h3>Services</h3>
              <a href="#services">IT Consulting</a>
              <a href="#services">Software Development Outsourcing</a>
              <a href="#services">China Technology Partner Search</a>
              <a href="#services">Cross-Border Project Management</a>
            </div>
          </div>
          <p>© 2026 Moweigo Sweden AB. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}

export default App
