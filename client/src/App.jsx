import Carousel from './Carousel.jsx'

function PinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
}

export default function App() {
  return (
    <div className="page">
      <header className="nav">
        <a className="brand" href="#">BioTechellence'27</a>
      </header>

      <main className="hero">
        <section className="intro">
          <img className="event-logo" src="/logo.png" alt="BTX'27 logo" />
          <h1>BioTechellence'27</h1>
          <p className="location">
            <PinIcon />
            Anna University, Chennai
          </p>
          <div className="soon" aria-disabled="true">Coming soon</div>
        </section>
        <Carousel />
      </main>
    </div>
  )
}
