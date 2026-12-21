import { Play, Volume2 } from 'lucide-react'
import { cn } from '@/lib/utils'

type IntroScreenProps = {
  opened: boolean
  onOpen: () => void
}

export function IntroScreen({ opened, onOpen }: IntroScreenProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={opened}
      inert={opened}
      aria-hidden={opened}
      aria-label="Click to open with sound"
      className={cn(
        'group fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center gap-7 bg-black/25 px-6 text-center transition-all duration-700 ease-out focus-visible:outline-none',
        opened && 'pointer-events-none scale-[1.03] opacity-0',
      )}
    >
      <span className="relative flex size-20 items-center justify-center">
        <span
          aria-hidden
          className="intro-pulse absolute inset-0 rounded-full border border-white/40"
        />
        <span
          aria-hidden
          className="intro-pulse intro-pulse-delay absolute inset-0 rounded-full border border-white/30"
        />
        <span className="relative flex size-20 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white shadow-[0_0_50px_-8px_color-mix(in_srgb,var(--accent)_70%,transparent),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-white/40 group-hover:bg-white/15 group-focus-visible:ring-2 group-focus-visible:ring-[var(--accent)] group-focus-visible:ring-offset-4 group-focus-visible:ring-offset-black/50">
          <Play aria-hidden className="ml-1 size-7 fill-current" />
        </span>
      </span>
      <span className="flex flex-col items-center gap-2.5">
        <span className="pl-[0.28em] text-xl font-medium tracking-[0.28em] text-white transition-colors duration-300 group-hover:text-[color-mix(in_srgb,var(--accent)_72%,white)] sm:text-2xl">
          click to open
        </span>
        <span className="flex items-center gap-1.5 pl-[0.22em] text-xs font-medium uppercase tracking-[0.22em] text-white/55">
          <Volume2 aria-hidden className="size-3.5" />
          sound on
        </span>
      </span>
    </button>
  )
}
