// The one place the site's name and links live. Change the name here and it changes everywhere.
export const site = {
  name: 'Glance Time',
  author: 'Jatin Khanna',
  description:
    'Essays and short notes on in-vehicle interfaces, the design systems behind them, and living with vehicles in India.',
  // Used for canonical URLs, share tags, RSS and the sitemap.
  url: 'https://telltale.blog',
  portfolio: 'https://www.jatinkhanna.in/',
  // The "New here? Start with …" post on the home page.
  startHere: '/essays/the-two-second-glance/',
  newsletter: {
    name: 'Slow News',
    // Substack or Buttondown form URL, set later.
    action: '',
  },
  wordsPerMinute: 230,
  noteWordLimit: 300,
} as const;
