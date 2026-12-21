import { Volume1, Volume2, VolumeX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'

type VolumeControlProps = {
  visible: boolean
  volume: number
  muted: boolean
  onToggleMute: () => void
  onVolumeChange: (volume: number) => void
}

export function VolumeControl({
  visible,
  volume,
  muted,
  onToggleMute,
  onVolumeChange,
}: VolumeControlProps) {
  const silent = muted || volume === 0
  const Icon = silent ? VolumeX : volume < 0.5 ? Volume1 : Volume2
  const label = silent ? 'Unmute' : 'Mute'

  return (
    <div
      inert={!visible}
      className={cn(
        'fixed right-4 bottom-5 z-40 transition-all duration-500 ease-out sm:right-7 sm:bottom-7',
        visible
          ? 'translate-y-0 opacity-100 delay-500'
          : 'pointer-events-none translate-y-3 opacity-0',
      )}
    >
      <div className="flex items-center gap-1 rounded-full border border-white/15 bg-black/45 py-1.5 pr-4 pl-1.5 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={onToggleMute}
              aria-label={label}
              className="size-10 rounded-full text-white hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <Icon aria-hidden className="size-[18px]" />
            </Button>
          </TooltipTrigger>
          <TooltipContent
            side="top"
            sideOffset={10}
            className="rounded-full border border-white/10 bg-black/85 px-3 py-1.5 text-xs font-medium text-white shadow-xl backdrop-blur-md [&>svg]:bg-black/85 [&>svg]:fill-black/85"
          >
            {label}
          </TooltipContent>
        </Tooltip>

        <Slider
          aria-label="Volume"
          value={[Math.round(volume * 100)]}
          min={0}
          max={100}
          step={1}
          onValueChange={([next]) => onVolumeChange(next / 100)}
          className="w-24 py-3 sm:w-28 [&_[data-slot=slider-range]]:bg-[var(--accent)] [&_[data-slot=slider-thumb]]:size-3.5 [&_[data-slot=slider-thumb]]:border-[var(--accent)] [&_[data-slot=slider-track]]:bg-white/20"
        />
      </div>
    </div>
  )
}
