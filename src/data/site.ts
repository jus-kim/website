export type SocialIcon = 'youtube' | 'github' | 'linkedin' | 'twitter' | 'tiktok' | 'discord' | 'instagram' | 'email';

export interface SocialLink {
  name: string;
  href: string;
  icon: SocialIcon;
}

export const site = {
  name: 'juskim',
  tagline: 'Professional tinkerer, occasional engineer',
  description: 'juskim: professional tinkerer, occasional engineer. Explore projects, videos, and the tools in my PC and electronics lab.',
  socials: [
    { name: 'YouTube', href: 'https://www.youtube.com/@juskim', icon: 'youtube' },
    { name: 'GitHub', href: 'https://github.com/jus-kim', icon: 'github' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/juskim/', icon: 'linkedin' },
    { name: 'Twitter / X', href: 'https://twitter.com/juskimYT', icon: 'twitter' },
    { name: 'TikTok', href: 'https://www.tiktok.com/@juskimyt', icon: 'tiktok' },
    { name: 'Discord', href: 'https://discord.gg/DD3DqW9ACe', icon: 'discord' },
  ] satisfies SocialLink[],
};
