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
  bio: 'just an orange cat taking over the internet.',
  avatar: '/avatar.png',
  video: 'https://media.matumaka.com/videos/garfield-netanyahu-fb6365650c.mp4',
  accentColor: '#ff8a3d',
  typewriter: true,
  socials: [
    { name: 'Discord', url: 'https://discord.com/users/your-id', icon: 'discord' },
    { name: 'Instagram', url: 'https://www.instagram.com/garfield', icon: 'instagram' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@garfield', icon: 'tiktok' },
    { name: 'GitHub', url: 'https://github.com/garfieldOnTop', icon: 'github' },
    { name: 'YouTube', url: 'https://www.youtube.com/@garfield', icon: 'youtube' },
    { name: 'X', url: 'https://x.com/garfield', icon: 'x' },
  ],
}

export default config
