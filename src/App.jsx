import { useState } from 'react'
import { ArrowUpRight, ArrowRight, ArrowLeft, Menu, X, Search, PanelsTopLeft, Workflow, MapPin, Plus } from 'lucide-react'

const slides = [
  ['Stockholm, Sweden', 'stockholm.webp', 'Technology partners', 'across borders.', 'We help Swedish companies find software teams in China, assess their capabilities and manage delivery from Stockholm.'],
  ['Software development', 'service-development-photo.png', 'Choose your team', 'with confidence.', 'Compare engineering skills, project experience and ways of working before you commit to a development partner.'],
  ['Project management', 'service-projects-photo.png', 'Two countries,', 'one project plan.', 'We bring Swedish and Chinese teams together around clear milestones, responsibilities and decisions.'],
]

const services = [
  [PanelsTopLeft, 'IT consulting', 'Turn a business goal into technical requirements and decide which work to outsource.', 'We review your current systems, constraints and in-house skills with you. Together we outline a project brief that development teams can estimate.'],
  [Search, 'Partner search in China', 'Find and compare software companies in China against your technical needs and budget.', 'We look at relevant projects, interview prospective teams and compare their proposals. You choose the partner based on a shortlist and the trade-offs behind each option.'],
  [Workflow, 'Cross-border delivery', 'Keep Swedish and Chinese teams aligned from the first planning meeting through handover.', 'We coordinate progress reviews, track dependencies and flag issues that need a decision. Both teams know who owns each action and when it is due.'],
]

const process = [
  ['Define the brief', 'Agree on scope, timing, budget and what a successful release looks like.'],
  ['Assess candidates', 'Review comparable work and check who would actually join your project.'],
  ['Choose a partner', 'Compare proposals side by side and meet the shortlisted teams before deciding.'],
  ['Start delivery', 'Set milestones, name decision makers and agree on a rhythm for demos and feedback.'],
]

function Logo() {
  return <a className="logo" href="#home" aria-label="Moweigo home">
    <svg viewBox="0 0 50 34" width="46" aria-hidden="true">
      <path d="M2 31 17 5c1.4-2.4 4.8-2.4 6.2 0l6.2 10.7-5.2 9L20 17.4 12.2 31H2Z" fill="#55c9ff"/>
      <path d="m24.8 7.5 4.8-7.2L47.5 31H37.2L24.8 9.7a2.1 2.1 0 0 1 0-2.2Z" fill="#258bff"/>
    </svg>
    <span>MOWEIGO<small>CONSULTING</small></span>
  </a>
}

function App() {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const [caption, image, title, ending, copy] = slides[index]
  return <>
    <header id="home" onKeyDown={e => { if (e.key === 'Escape') setOpen(false) }}>
      <img className="scene" src={'/images/' + image} alt="" fetchPriority="high"/>
      <nav className="wrap" onClick={e => { if (e.target.closest('a')) setOpen(false) }}>
        <Logo/>
        <div id="links" className={open ? 'open' : ''}>
          <a href="#services">Services</a><a href="#industries">Expertise</a>
          <a href="#process">How it works</a><a href="#about">About us</a>
        </div>
        <a className="outline" href="#contact">Contact us <ArrowUpRight/></a>
        <button className="menu" aria-expanded={open} aria-controls="links" aria-label="Toggle navigation" onClick={()=>setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      </nav>
      <div className="wrap hero">
        <div className="label">Sweden & China · IT consulting</div>
        <div aria-live="polite"><h1>{title}<br/><em>{ending}</em></h1><p>{copy}</p></div>
        <div className="actions"><a className="primary" href="#contact">Discuss a project <ArrowUpRight/></a>
        <a href="#services">Explore services <ArrowRight/></a></div>
      </div>
      <div className="wrap controls">
        <span><MapPin size={16} style={{display:index ? 'none':'block'}}/>{caption}</span>
        <div>0{index+1} <i/> 03
          {[-1,1].map(n=><button key={n} aria-label={n===1?'Next slide':'Previous slide'} onClick={()=>setIndex((index+n+slides.length)%slides.length)}>{n===1?<ArrowRight/>:<ArrowLeft/>}</button>)}
        </div>
      </div>
    </header>
    <main>
      <section id="services" className="wrap">
        <div className="label">Our services</div>
        <h2>How we help</h2>
        <div className="columns">{services.map(([Icon,name,intro,detail])=><article key={name}>
          <Icon size={34} strokeWidth={1.5}/><h3>{name}</h3><p>{intro}</p>
          <details><summary>Service details <Plus size={17}/></summary><p>{detail}</p></details>
        </article>)}</div>
      </section>
      <section className="tint" id="industries"><div className="wrap split">
        <img loading="lazy" src="/images/service-development-photo.png" alt="Developers reviewing code together"/>
        <div><div className="label">Technical expertise</div><h2>What are you building?</h2>
        <p>A mobile app and an enterprise integration call for different partners. We tailor the search to your product, existing systems and engineering team.</p>
        <ul>{['Custom software','Web & mobile apps','Cloud & DevOps','Enterprise systems','AI solutions','IT strategy'].map(x=><li key={x}>{x}</li>)}</ul></div>
      </div></section>
      <section id="process" className="wrap"><div className="label">How it works</div><h2>From brief to delivery</h2>
        <div className="steps">{process.map(([title,text],i)=><article key={title}><b>0{i+1}</b><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <section id="about" className="tint"><div className="wrap split">
        <div><div className="label">About Moweigo Sweden AB</div><h2>Based in Stockholm</h2>
        <p>We work with Swedish businesses looking for software development partners in China. Our role starts with understanding what your team needs and continues after you choose a supplier.</p>
        <p>During delivery, we help project leads on both sides resolve open questions about scope, schedules and technical changes.</p></div>
        <figure><img loading="lazy" src="/images/mianpicture.png" alt="Mian Wang"/><figcaption>Mian Wang · Founder</figcaption></figure>
      </div></section>
      <section id="contact"><div className="wrap split"><div><div className="label">Contact us</div><h2>Tell us about your project</h2><p>What would you like to build, and where do you need support? A short outline and your target timeline are enough to start.</p></div>
      <div className="contact"><a href="mailto:info@moweigo.com">info@moweigo.com <ArrowUpRight/></a><a href="tel:+46736731111">+46 73 673 11 11 <ArrowUpRight/></a><a href="https://linkedin.com/company/moweigo-consulting">LinkedIn <ArrowUpRight/></a></div></div></section>
    </main>
    <footer><div className="wrap"><Logo/>© 2026 Moweigo Sweden AB · Stockholm, Sweden<a href="#home">Back to top ↑</a></div></footer>
  </>
}

export default App
