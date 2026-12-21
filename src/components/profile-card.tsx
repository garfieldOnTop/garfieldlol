import { useEffect, useState } from 'react'
import { socialIcons } from '@/components/social-icon'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import type { SiteConfig } from '@/config'

type BioProps = {
  text: string
  active: boolean
  typewriter: boolean
  reducedMotion: boolean
}

function Bio({ text, active, typewriter, reducedMotion }: BioProps) {
  const [count, setCount] = useState(0)
  const animate = typewriter && !reducedMotion

  useEffect(() => {
    if (!active || !animate || count >= text.length) return
    const timer = window.setTimeout(() => setCount((c) => c + 1), 38)
    return () => window.clearTimeout(timer)
  }, [active, animate, count, text.length])

  const className =
    'mx-auto max-w-[19rem] text-pretty text-[15px] leading-relaxed text-white/80 sm:text-base'

  if (!animate) {
    return <p className={className}>{text}</p>
  }

  const done = count >= text.length
  return (
    <p className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.slice(0, count)}
        {!done && (
          <span className="caret-blink ml-0.5 inline-block h-[1.05em] w-0.5 translate-y-[0.15em] rounded-full bg-[var(--accent)]" />
        )}
      </span>
    </p>
  )
}

type ProfileCardProps = {
  config: SiteConfig
  opened: boolean
  reducedMotion: boolean
}

export function ProfileCard({ config, opened, reducedMotion }: ProfileCardProps) {
  const initial = config.username.trim().charAt(0).toUpperCase() || '?'

  return (
    <div className="relative w-full max-w-[440px]">
      <div
        aria-hidden
        className="absolute -inset-5 rounded-[3rem] bg-[var(--accent)] opacity-20 blur-3xl transition-opacity duration-700"
      />
      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.025] px-5 py-9 text-center shadow-[0_24px_80px_-20px_rgba(0,0,0,0.8),inset_0_1px_0_0_rgba(255,255,255,0.08)] backdrop-blur-xl transition-all duration-500 ease-out hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.04] hover:shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85),0_0_60px_-18px_color-mix(in_srgb,var(--accent)_60%,transparent),inset_0_1px_0_0_rgba(255,255,255,0.12)] sm:px-9 sm:py-11">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/[0.025] to-transparent"
        />

        <div className="relative">
          <div className="relative mx-auto mb-5 w-fit">
            <div
              aria-hidden
              className="absolute -inset-3 rounded-full bg-[var(--accent)] opacity-25 blur-2xl"
            />
            <div className="relative rounded-full border border-white/30 bg-white/10 p-1.5 shadow-[0_0_34px_-4px_color-mix(in_srgb,var(--accent)_60%,transparent),inset_0_1px_0_rgba(255,255,255,0.4)] backdrop-blur-md">
              <Avatar className="size-28 after:border-white/40 after:mix-blend-normal sm:size-32">
                <AvatarImage
                  src={config.avatar}
                  alt={`${config.username}'s avatar`}
                  className="bg-white"
                  draggable={false}
                />
                <AvatarFallback className="bg-white/10 text-3xl font-semibold text-white/90">
                  {initial}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-balance text-white drop-shadow-sm sm:text-4xl">
            {config.username}
          </h1>
          <div
            aria-hidden
            className="mx-auto mt-4 mb-4 h-0.5 w-10 rounded-full bg-[var(--accent)] shadow-[0_0_12px_var(--accent)]"
          />

          <Bio
            text={config.bio}
            active={opened}
            typewriter={config.typewriter}
            reducedMotion={reducedMotion}
          />

          <nav
            aria-label="Social links"
            className="mt-7 flex flex-wrap items-center justify-center gap-1.5 sm:gap-3 max-[359px]:grid max-[359px]:grid-cols-3 max-[359px]:gap-2.5"
          >
            {config.socials.map((link) => {
              const Icon = socialIcons[link.icon]
              return (
                <Tooltip key={link.name}>
                  <TooltipTrigger asChild>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.name}
                      className={`group/icon relative flex size-11 items-center justify-center ${link.icon === 'tiktok' ? 'rounded-full hover:rounded-none hover:[clip-path:polygon(25%_6.7%,75%_6.7%,100%_50%,75%_93.3%,25%_93.3%,0_50%)]' : 'rounded-full'} border border-white/10 bg-white/[0.025] text-white/75 outline-none backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--accent)_60%,transparent)] hover:bg-[color-mix(in_srgb,var(--accent)_18%,transparent)] hover:text-white hover:shadow-[0_10px_28px_-8px_color-mix(in_srgb,var(--accent)_75%,transparent)] focus-visible:border-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-black/40 active:translate-y-0 active:scale-95 sm:size-12`}
                    >
                      <Icon
                        aria-hidden
                        className="size-[18px] transition-transform duration-300 group-hover/icon:scale-110 sm:size-5"
                      />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent
                    side="bottom"
                    sideOffset={10}
                    className="rounded-full border border-white/10 bg-black/85 px-3 py-1.5 text-xs font-medium text-white shadow-xl backdrop-blur-md [&>svg]:bg-black/85 [&>svg]:fill-black/85"
                  >
                    {link.name}
                  </TooltipContent>
                </Tooltip>
              )
            })}
          </nav>
        </div>
      </section>
    </div>
  )
}
