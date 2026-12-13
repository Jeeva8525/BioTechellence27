import { useEffect, useState } from 'react'

function Chevron({ direction }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={direction === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  )
}

export default function Carousel() {
  const [images, setImages] = useState([])
  const [index, setIndex] = useState(0)
  const count = images.length

  useEffect(() => {
    fetch('/api/intro-images')
      .then((res) => res.json())
      .then(setImages)
      .catch(() => setImages([]))
  }, [])

  useEffect(() => {
    if (count < 2) return
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), 3000)
    return () => clearTimeout(timer)
  }, [index, count])

  const step = (delta) => setIndex((i) => (i + delta + count) % count)

  return (
    <div className="showcase">
      <div className="card">
        <div className="frame">
          {count === 0 && <p className="empty">Add images to public/intro_images</p>}
          {images.map((src, i) => (
            <img key={src} src={src} alt="" className={i === index ? 'slide active' : 'slide'} />
          ))}
          {count > 1 && (
            <>
              <button className="arrow prev" onClick={() => step(-1)} aria-label="Previous image">
                <Chevron direction="left" />
              </button>
              <button className="arrow next" onClick={() => step(1)} aria-label="Next image">
                <Chevron direction="right" />
              </button>
            </>
          )}
        </div>
        <div className="strip">
          {count > 1 &&
            images.map((src, i) => (
              <button
                key={src}
                className={i === index ? 'dot active' : 'dot'}
                onClick={() => setIndex(i)}
                aria-label={`Show image ${i + 1}`}
              />
            ))}
        </div>
      </div>
    </div>
  )
}
