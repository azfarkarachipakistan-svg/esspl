import { useEffect, useRef } from 'react'

export default function VideoBg({ src, poster, className = '', overlay = true, overlayStyle = null, children }) {
  const videoRef = useRef(null)

  useEffect(() => {
    const v = videoRef.current
    if (v) {
      v.muted = true
      v.play().catch(() => {})
    }
  }, [src])

  return (
    <div className={"relative overflow-hidden " + className}>
      <div className="absolute inset-0">
        {poster && (
          <div
            className="absolute inset-0 bg-cover bg-center pointer-events-none"
            style={{ backgroundImage: 'url(' + poster + ')' }}
          />
        )}
        <video
          ref={videoRef}
          className="w-full h-full object-cover video-grade will-change-transform opacity-100"
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
      </div>
      {overlay && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={overlayStyle || { background: 'linear-gradient(100deg,rgba(11,25,44,.94) 0%,rgba(11,25,44,.72) 46%,rgba(11,25,44,.32) 100%)' }}
        />
      )}
      <div className="relative z-[2] w-full flex flex-col items-center justify-center">{children}</div>
    </div>
  )
}
