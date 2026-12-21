import { useEffect, useRef, useState } from 'react'
import { IntroScreen } from '@/components/intro-screen'
import { ProfileCard } from '@/components/profile-card'
import { VolumeControl } from '@/components/volume-control'
import { TooltipProvider } from '@/components/ui/tooltip'
import { config } from '@/config'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { cn } from '@/lib/utils'

const YEAR = new Date().getFullYear()

export default function App() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [opened, setOpened] = useState(false)
  const [volume, setVolume] = useState(0.7)
  const [muted, setMuted] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    document.title = config.username
    document.documentElement.style.setProperty('--accent', config.accentColor)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.volume = volume
    video.muted = !opened || muted || volume === 0
  }, [opened, volume, muted])

  // Muted preview gives the intro screen a moving blurred backdrop.
  useEffect(() => {
    void videoRef.current?.play().catch(() => {})
  }, [])

  const open = () => {
    if (opened) return
    const video = videoRef.current
    if (video) {
      video.muted = false
      video.volume = volume
      // Must run inside the click handler so the browser allows audio.
      void video.play().catch(() => {
        video.muted = true
        setMuted(true)
        void video.play().catch(() => {})
      })
    }
    setOpened(true)
  }

  const toggleMute = () => {
    if (volume === 0) {
      setVolume(0.6)
      setMuted(false)
      return
    }
    setMuted((m) => !m)
  }

  const changeVolume = (next: number) => {
    setVolume(next)
    if (next > 0) setMuted(false)
  }

  return (
    <TooltipProvider delayDuration={150}>
      <div className="relative min-h-dvh overflow-x-hidden text-white">
        <div aria-hidden className="fixed inset-0 z-0 overflow-hidden bg-[#07060a]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,color-mix(in_srgb,var(--accent)_22%,transparent),transparent_55%)]" />
          <video
            ref={videoRef}
            src={config.video}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            tabIndex={-1}
            disablePictureInPicture
            onTimeUpdate={(event) => {
              // Keep the final watermark frames out even if browser loop timing varies.
              const video = event.currentTarget
              if (Number.isFinite(video.duration) && video.duration > 2 && video.currentTime >= video.duration - 0.15) {
                video.currentTime = 0
              }
            }}
            onVolumeChange={(event) => {
              // Browsers may restore audio on loop; the React state remains authoritative.
              const video = event.currentTarget
              if (opened && video.muted !== (muted || volume === 0)) {
                video.muted = muted || volume === 0
              }
            }}
            className={cn(
              'absolute inset-0 size-full object-cover transition-[filter,transform] duration-1000 ease-out',
              opened ? 'scale-100 blur-0' : 'scale-110 blur-2xl brightness-[0.75]',
            )}
          />
          <div
            className={cn(
              'absolute inset-0 transition-colors duration-1000',
              opened
                ? 'bg-gradient-to-b from-black/60 via-black/30 to-black/75'
                : 'bg-black/45',
            )}
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.55)_100%)]" />
        </div>

        <main
          inert={!opened}
          className={cn(
            'relative z-10 flex min-h-dvh flex-col items-center justify-center px-4 pt-16 pb-28 transition-all duration-700 ease-out',
            opened
              ? 'translate-y-0 opacity-100 delay-200'
              : 'pointer-events-none translate-y-4 opacity-0',
          )}
        >
          <ProfileCard config={config} opened={opened} reducedMotion={reducedMotion} />
          <p className="mt-6 text-xs tracking-[0.18em] text-white/45 uppercase">
            © {YEAR} {config.username}
          </p>
        </main>

        <VolumeControl
          visible={opened}
          volume={volume}
          muted={muted}
          onToggleMute={toggleMute}
          onVolumeChange={changeVolume}
        />

        <IntroScreen opened={opened} onOpen={open} />
      </div>
    </TooltipProvider>
  )
}
