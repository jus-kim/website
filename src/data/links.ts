import { site, type SocialLink } from './site';

export interface BioLink {
  label: string;
  href: string;
  detail?: string;
  help: string;
  sponsored?: boolean;
  transition?: 'fold';
}

const social = (icon: SocialLink['icon']): SocialLink => {
  const link = site.socials.find((item) => item.icon === icon);
  if (!link) throw new Error(`Missing social link: ${icon}`);
  return link;
};

export const bioLinks = {
  email: { label: 'hi@jus.kim', href: 'mailto:hi@jus.kim' },
  socials: [social('youtube'), social('tiktok'), { name: 'Instagram', href: 'https://www.instagram.com/juskimyt/', icon: 'instagram' }, { ...social('twitter'), name: 'X' }, social('discord'), social('github')] satisfies SocialLink[],
  support: { label: 'Become a Member', href: 'https://www.youtube.com/@juskim/join', detail: 'YouTube', help: 'Support the channel with a YouTube membership.' } satisfies BioLink,
  gear: [
    { label: 'GEEKOM A8 AI Mini PC', href: 'https://amzn.to/4oKemCX', detail: 'Amazon US', help: 'GEEKOM A8 AI Mini PC on Amazon US. Affiliate link.', sponsored: true },
    { label: 'GEEKOM A8 AI Mini PC', href: 'https://amzn.to/4jbaUAp', detail: 'Amazon CA', help: 'GEEKOM A8 AI Mini PC on Amazon CA. Affiliate link.', sponsored: true },
    { label: 'My favourite multimeter', href: 'https://amzn.to/3BA3btz', detail: 'Amazon', help: 'My favourite multimeter. Affiliate link.', sponsored: true },
    { label: 'My PC setup', href: '/affiliate-store-my-pc/', detail: '→', help: 'Everything in my PC setup.', transition: 'fold' },
    { label: 'My lab setup', href: '/affiliate-store-my-lab/', detail: '→', help: 'Everything on my electronics bench.', transition: 'fold' },
  ] satisfies BioLink[],
};
