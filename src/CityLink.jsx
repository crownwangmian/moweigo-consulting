import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const cities = [
  ['Stockholm', 'Europe/Stockholm'],
  ['Shanghai', 'Asia/Shanghai'],
].map(([name, timeZone]) => ({
  name,
  format: new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' }),
}))

export function CityTimes({ paused, onToggle }) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    let timer
    function update() {
      clearTimeout(timer)
      if (document.hidden) return
      const time = Date.now()
      setNow(time)
      timer = setTimeout(update, 60000 - (time % 60000))
    }
    update()
    document.addEventListener('visibilitychange', update)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  const label = paused ? 'Resume route animation' : 'Pause route animation'
  return (
    <div className="city-times">
      {cities.map(({ name, format }) => (
        <span key={name}>
          {name} <time>{format.format(now)}</time>
        </span>
      ))}
      <button type="button" aria-label={label} title={label} onClick={onToggle}>
        {paused ? <Play size={13} fill="currentColor" /> : <Pause size={13} fill="currentColor" />}
      </button>
    </div>
  )
}

// Keep the image and its light path in the same 1920 × 819 coordinate space.
export function CityLink({ image, paused }) {
  const sky = useRef(null)
  useEffect(() => {
    const element = sky.current
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      element.classList.toggle('out-of-view', !entry.isIntersecting)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={sky} className={paused ? 'sky paused' : 'sky'} aria-hidden="true">
      <div className="panorama">
        <img src={image} alt="" fetchPriority="high" />
        <svg className="route" viewBox="0 0 1920 819" preserveAspectRatio="none">
          <defs>
            <radialGradient id="halo">
              <stop stopColor="white" />
              <stop offset=".23" stopColor="#92ecff" stopOpacity=".93" />
              <stop offset=".58" stopColor="#3aabff" stopOpacity=".32" />
              <stop offset="1" stopColor="#147fff" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="tail">
              <stop stopColor="#78d8ff" stopOpacity="0" />
              <stop offset="1" stopColor="white" />
            </linearGradient>
          </defs>
          <circle className="ripple" cx="858" cy="226" r="31" stroke="#88e8ff" />
          <circle className="ripple destination" cx="1436" cy="412" r="31" stroke="#ffc7a6" />
          <g className="signal">
            <path d="M-78 0Q-25 -3.2 0 -2.6V2.6Q-25 1 -78 0" fill="url(#tail)" />
            <circle r="26" fill="url(#halo)" />
            <circle r="5" fill="white" />
          </g>
        </svg>
      </div>
    </div>
  )
}
