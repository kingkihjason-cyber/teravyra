import { useMemo, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Compass, Menu, Search, SlidersHorizontal, Sparkles, X } from 'lucide-react'

type Destination = { name: string; country: string; stays: string; image: string; note: string }
const destinations: Destination[] = [
  { name: 'Paris', country: 'France', stays: '128 stays', image: 'photo-1502602898657-3e91760cbb34', note: 'Romance in every arrondissement' },
  { name: 'Santorini', country: 'Greece', stays: '86 stays', image: 'photo-1613395877344-13d4a8e0d49e', note: 'Slow days above the Aegean' },
  { name: 'Dubai', country: 'United Arab Emirates', stays: '94 stays', image: 'photo-1512453979798-5ea266f8880c', note: 'A city made for the extraordinary' },
  { name: 'Bali', country: 'Indonesia', stays: '112 stays', image: 'photo-1537996194471-e657df975ab4', note: 'Find your own island rhythm' },
]
const imageUrl = (id: string, width = 1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

function Brand() {
  return <a className="brand" href="#" aria-label="TERAVYRA home">
    <span className="brand-mark">T<span className="brand-flight">↗</span></span>
    <span className="brand-copy"><strong>TERAVYRA</strong><small>TRAVEL · STAY · EXPERIENCE</small></span>
  </a>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('All destinations')
  const [showSearch, setShowSearch] = useState(false)
  const filtered = useMemo(() => destinations.filter(d => `${d.name} ${d.country}`.toLowerCase().includes(query.toLowerCase())), [query])

  const explore = () => document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' })

  return <main>
    <header className="site-header">
      <Brand />
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#destinations" onClick={() => setMenuOpen(false)}>Destinations</a>
        <a href="#philosophy" onClick={() => setMenuOpen(false)}>Our philosophy</a>
        <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
      </nav>
      <div className="header-actions">
        <button className="text-button" onClick={() => setShowSearch(!showSearch)}><Search size={16}/> <span>Explore</span></button>
        <a className="header-cta" href="#destinations">Discover stays <ArrowUpRight size={15}/></a>
      </div>
      <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    {showSearch && <div className="quick-search"><Search size={18}/><input autoFocus placeholder="Where would you like to go?" value={query} onChange={e => {setQuery(e.target.value); explore()}}/><button onClick={() => {setQuery('');setShowSearch(false)}}><X size={18}/></button></div>}

    <section className="hero">
      <div className="hero-image" />
      <div className="hero-shade" />
      <div className="hero-content">
        <div className="eyebrow"><span/> THE ART OF GETTING AWAY</div>
        <h1>Some places<br/>stay with <em>you.</em></h1>
        <p>Discover remarkable places to stay, chosen for the feeling they leave long after you return.</p>
        <div className="hero-actions">
          <button className="gold-button" onClick={explore}>Explore destinations <ArrowUpRight size={17}/></button>
          <button className="play-button" onClick={() => document.getElementById('philosophy')?.scrollIntoView({behavior:'smooth'})}><span><ArrowDown size={15}/></span> Discover our approach</button>
        </div>
      </div>
      <div className="hero-caption"><span>01 / 04</span><i/> A WORLD OF EXTRAORDINARY STAYS</div>
      <div className="hero-side-note">CURATED FOR THE WAY YOU WANT TO FEEL</div>
    </section>

    <section className="intro section-wrap" id="philosophy">
      <div className="section-kicker">A MORE PERSONAL WAY TO TRAVEL</div>
      <div className="intro-grid">
        <h2>Not just somewhere<br/>to sleep. <em>Somewhere<br/>to belong.</em></h2>
        <div className="intro-copy"><p>We believe the right stay can change the way you experience a place. TERAVYRA brings the world's remarkable hotels into one thoughtful collection — so the journey feels yours from the very beginning.</p><a href="#how-it-works" className="under-link">The TERAVYRA difference <ArrowUpRight size={15}/></a></div>
      </div>
    </section>

    <section className="destinations-section" id="destinations">
      <div className="section-wrap">
        <div className="dest-heading">
          <div><div className="section-kicker">GO WHERE YOU FEEL MOST ALIVE</div><h2>Places worth<br/><em>finding.</em></h2></div>
          <p>Four beginnings. A thousand ways to make them your own.</p>
        </div>
        <div className="destination-toolbar">
          <div className="filter-tabs">{['All destinations','City escapes','Island retreats'].map(f => <button key={f} className={activeFilter === f ? 'filter active' : 'filter'} onClick={() => setActiveFilter(f)}>{f}</button>)}</div>
          <span className="results-count"><SlidersHorizontal size={14}/> {filtered.length} destinations</span>
        </div>
        <div className="destination-grid">
          {filtered.map((d, i) => <article className={i === 0 ? 'destination-card featured' : 'destination-card'} key={d.name}>
            <div className="destination-photo" style={{backgroundImage:`url(${imageUrl(d.image, 1100)})`}} />
            <div className="destination-overlay"/>
            <div className="destination-top"><span>0{i+1} / 04</span><span className="stay-count">{d.stays}</span></div>
            <div className="destination-info"><span>{d.country}</span><h3>{d.name}</h3><p>{d.note}</p><button aria-label={`Explore ${d.name}`} onClick={() => {setQuery(d.name);setShowSearch(true)}}><ArrowUpRight size={19}/></button></div>
          </article>)}
          {filtered.length === 0 && <p className="empty-state">No destinations match that search yet. Try Paris, Santorini, Dubai or Bali.</p>}
        </div>
        <div className="all-destinations"><span>THE WORLD IS WAITING</span><button onClick={() => {setQuery('');setActiveFilter('All destinations')}}>View all destinations <ArrowRight size={16}/></button></div>
      </div>
    </section>

    <section className="direct-section" id="how-it-works">
      <div className="direct-image" />
      <div className="direct-copy">
        <div className="section-kicker">A JOURNEY WITHOUT THE MIDDLEMAN</div>
        <h2>Discover here.<br/><em>Book direct.</em></h2>
        <p>Find a stay that speaks to you, then connect with the hotel through its official website. Clear, personal, and closer to the people who will welcome you.</p>
        <div className="direct-points"><div><span>01</span><strong>Discover thoughtfully</strong><small>Explore destinations and distinctive stays.</small></div><div><span>02</span><strong>Choose with confidence</strong><small>Review the details before you decide.</small></div><div><span>03</span><strong>Book with the hotel</strong><small>Continue securely on the hotel's own website.</small></div></div>
      </div>
    </section>

    <section className="closing section-wrap">
      <Sparkles size={19}/><div className="section-kicker">YOUR NEXT STORY STARTS SOMEWHERE</div>
      <h2>The world, a little<br/><em>closer to you.</em></h2>
      <button className="gold-button" onClick={explore}>Find your somewhere <ArrowUpRight size={17}/></button>
    </section>

    <footer><Brand/><span>© {new Date().getFullYear()} TERAVYRA. Travel thoughtfully.</span><a href="#top" onClick={e => {e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})}}>Back to top ↑</a></footer>
  </main>
}