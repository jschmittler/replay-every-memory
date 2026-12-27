/** Keep app-specific support links tied to this game even when the featured game changes. */
export const trashDash = {
  slug: 'trash-dash',
  title: 'Trash Dash',
  // The Apple listing and its support and privacy pages use the exclamation mark.
  appleName: 'Trash Dash!',
  logo: '/assets/trash-dash-logo.png',
  status: 'In development',
  platforms: 'Planned for Steam, the App Store, and Google Play.',
  format: '2D side-scrolling adventure',
  summary: 'A 2D side-scrolling adventure about Trashy, his best friend Jimothy, and the mysterious Gunk threatening their home. Playful, a little chaotic, and full of heart.',
  charactersHref: '/characters',
  mediaHref: '/media',
  supportHref: '/support/trash-dash',
  privacyHref: '/privacy/trash-dash',
} as const;

export const games = [trashDash] as const;
export const featuredGame = games[0];
