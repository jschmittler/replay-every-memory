import howItStartedVideo from '../assets/media/trash-dash-how-it-started.mp4?url';
import decemberPlaytestVideo from '../assets/media/trash-dash-december-playtest.mp4?url';

export type MediaItem = {
  id: string; title: string; category: 'Artwork' | 'Logos' | 'Videos';
  type: 'image' | 'video'; src: string; alt: string; description: string;
  width: number; height: number;
  presentation?: 'character' | 'dark' | 'board';
  poster?: string; captions?: string;
};
export const decemberPlaytest = {
  id: 'december-playtest',
  title: 'Trashy finds his stride',
  category: 'Videos',
  type: 'video',
  src: decemberPlaytestVideo,
  poster: '/_astro/media/trash-dash-december-playtest-poster.jpg',
  alt: 'Side-by-side woodland runs compare Trashy’s old and updated stride, followed by a landing, a turn, and a before-and-after look at the creek crossing.',
  description: 'A silent 12-second excerpt from the November 30–December 2 playtest. The same inputs drive both runs, but the updated animation matches Trashy’s footfalls to the ground he covers. The creek comparison shows the same stepping stone with the extra scaffolding removed.',
  width: 1280,
  height: 720,
} satisfies MediaItem;

export const cityPlaytestStill = {
  id: 'city-playtest-still',
  title: 'A route above the city',
  category: 'Artwork',
  type: 'image',
  src: '/assets/media/trash-dash-city-playtest.png',
  alt: 'Trashy runs along a raised path beside a rooftop railing, with colorful pennants and a sunlit city skyline behind him.',
  description: 'A gameplay still from the November 30–December 2 playtest, by the time Trashy’s breakfast detour has taken him well beyond the woods.',
  width: 1072,
  height: 804,
  presentation: 'board',
} satisfies MediaItem;

// Add artwork or self-hosted videos here. See CONTENT_GUIDE.md for examples.
export const media: MediaItem[] = [
  decemberPlaytest,
  cityPlaytestStill,
  { id: 'first-character-sketches', title: 'The first character sketches', category: 'Artwork', type: 'image', src: '/assets/media/first-character-sketch.jpeg', alt: 'A photographed sheet of paper with four early hand-drawn character ideas, including a small raccoon, a bird, and two creatures.', description: 'A few quick drawings from the first burst of Trash Dash ideas. The little raccoon that began as something to color soon had a cast of characters growing around it.', width: 3024, height: 4032, presentation: 'board' },
  { id: 'how-it-started', title: 'How it started', category: 'Videos', type: 'video', src: howItStartedVideo, poster: '/_astro/media/trash-dash-how-it-started-poster.jpg', alt: 'A 30-second montage of Trash Dash platforming scenes, from the forest to a night-time encounter.', description: 'A 30-second look at Trash Dash in motion, shared with the first sketches that set the idea in motion. What began as a tiny browser platformer kept growing into a larger adventure.', width: 1920, height: 1080 },
  { id: 'story-concept', title: 'Story concept', category: 'Artwork', type: 'image', src: '/assets/media/social-story.png', alt: 'Eight opening-story panels showing a peaceful forest, discarded rubbish, Trashy and Jimothy, strange enemies, and a looming threat.', description: 'An opening-story concept exploring why Trashy and Jimothy set out to protect their home. Created to establish the adventure’s emotional starting point, it connects the warmth of the forest with the first signs of pollution and the darker shapes of its threats.', width: 505, height: 941, presentation: 'board' },
  { id: 'character-design', title: 'Character design', category: 'Artwork', type: 'image', src: '/assets/media/social-character-design.png', alt: 'Chapter-one concept sheet with Trashy and Jimothy turnarounds, expressions, enemies, environments, props, and animation poses.', description: 'A visual development sheet bringing the chapter-one cast into one shared world. Created to explore silhouettes, expressions, and movement, it sets out the contrast between Trashy’s compact, energetic shape and Jimothy’s taller frame, alongside a playful but threatening enemy cast.', width: 1536, height: 1024, presentation: 'board' },
  { id: 'environment-concepts', title: 'Environment concepts', category: 'Artwork', type: 'image', src: '/assets/media/social-environments.png', alt: 'Four environment concepts: a sunny forest path, waterfall creek crossing, lantern-lit campsite, and a polluted approach filled with green sludge.', description: 'A chapter-one journey from sunlit forest paths to a polluted clearing. Created to explore how each area could feel distinct, these scenes guide the use of color, lighting, platforms, and set dressing as the welcoming woodland gives way to more dangerous ground.', width: 614, height: 941, presentation: 'board' },
  { id: 'props-and-items', title: 'Props & items', category: 'Artwork', type: 'image', src: '/assets/media/social-prop-and-items.png', alt: 'Concept catalogue of collectible tokens and leaves, breakable containers, log platforms, rope bridges, campsite objects, and forest scenery.', description: 'A concept catalogue of collectibles, containers, traversal objects, and forest details. Created to give small objects clear roles, it explores recognizable shapes and materials that help distinguish a reward, an obstacle, or a piece of scenery while making the world feel lived in.', width: 541, height: 941, presentation: 'board' },
  { id: 'story-beat-board', title: 'Story beat storyboard', category: 'Artwork', type: 'image', src: '/assets/media/social-story-board.png', alt: 'Six story beats showing Trashy and Jimothy setting out, discovering purple corruption, scavenging, facing danger, following a trail, and heading toward the city.', description: 'A six-beat storyboard connecting the opening forest adventure to the city beyond. Created to bring story and exploration into the same sequence, it maps the visual progression from bright, inviting woods through purple corruption to a distant skyline that promises a larger world.', width: 1774, height: 887, presentation: 'board' },
  { id: 'trash-dash', title: 'Trash Dash', category: 'Logos', type: 'image', src: '/assets/trash-dash-logo.png', alt: 'The official Trash Dash logo, with cream lettering, an orange underline, and a paw print.', description: 'The official title artwork for our first game.', width: 2049, height: 869, presentation: 'dark' },
];
