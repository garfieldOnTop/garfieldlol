import type { ComponentType } from 'react'
import { Globe, Mail } from 'lucide-react'
import {
  SiDiscord,
  SiGithub,
  SiInstagram,
  SiKick,
  SiPinterest,
  SiReddit,
  SiRoblox,
  SiSnapchat,
  SiSpotify,
  SiSteam,
  SiTelegram,
  SiTiktok,
  SiTwitch,
  SiX,
  SiYoutube,
} from 'react-icons/si'
import type { SocialIcon } from '@/config'

type IconComponent = ComponentType<{ className?: string; 'aria-hidden'?: boolean }>

// Keyed by the `icon` value used in src/config.ts, so a typo fails the type check.
export const socialIcons: Record<SocialIcon, IconComponent> = {
  discord: SiDiscord,
  github: SiGithub,
  instagram: SiInstagram,
  kick: SiKick,
  mail: Mail,
  pinterest: SiPinterest,
  reddit: SiReddit,
  roblox: SiRoblox,
  snapchat: SiSnapchat,
  spotify: SiSpotify,
  steam: SiSteam,
  telegram: SiTelegram,
  tiktok: SiTiktok,
  twitch: SiTwitch,
  website: Globe,
  x: SiX,
  youtube: SiYoutube,
}
