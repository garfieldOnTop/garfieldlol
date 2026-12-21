export type SocialIcon =
  | 'discord'
  | 'github'
  | 'instagram'
  | 'kick'
  | 'mail'
  | 'pinterest'
  | 'reddit'
  | 'roblox'
  | 'snapchat'
  | 'spotify'
  | 'steam'
  | 'telegram'
  | 'tiktok'
  | 'twitch'
  | 'website'
  | 'x'
  | 'youtube'

export type SocialLink = {
  name: string
  url: string
  icon: SocialIcon
}

export type SiteConfig = {
  username: string
  bio: string
  avatar: string
  video: string
  accentColor: string
  /** Set to false to show the whole bio at once. */
  typewriter: boolean
  socials: SocialLink[]
}

// This is the only file you need to edit to change the page.
export const config: SiteConfig = {
  username: 'garfield',
  bio: 'lasagna enjoyer · hates mondays · garfield.mom',
  avatar: '/avatar.png',
  video: 'https://media.matumaka.com/videos/garfield-netanyahu-fb6365650c.mp4',
  accentColor: '#ff9d2e',
  typewriter: true,
  socials: [
    { name: 'Discord', url: 'https://discord.com', icon: 'discord' },
    { name: 'Instagram', url: 'https://instagram.com', icon: 'instagram' },
    { name: 'TikTok', url: 'https://tiktok.com', icon: 'tiktok' },
    { name: 'GitHub', url: 'https://github.com/garfieldOnTop', icon: 'github' },
    { name: 'YouTube', url: 'https://youtube.com', icon: 'youtube' },
  ],
}

export default config
