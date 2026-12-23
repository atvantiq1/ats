/**
 * The home page story film. Rendered from `videos/hero-story` (HyperFrames source)
 * into `public/videos/`. Re-render there and replace these files to change it.
 */
export interface StoryFilm {
  webm: string;
  mp4: string;
  /** A still of the closing frame, shown before playback and when motion is reduced. */
  poster: string;
  width: number;
  height: number;
  /** What the film shows, for people who cannot see it. */
  description: string;
}

export const heroFilm: StoryFilm = {
  webm: "/videos/hero-story.webm",
  mp4: "/videos/hero-story.mp4",
  poster: "/videos/hero-story-poster.jpg",
  width: 1440,
  height: 1080,
  description:
    "A short animation of our main services. Laptops on rent: a laptop opens and more land around it, starting from ₹1,500 a month, for a day, a month or longer, in any quantity. Refurbished laptops: a worn laptop is cleaned and checked, then graded A plus; HP, Dell and Lenovo. WhatsApp: one offer sent from a phone reaches a wall of other phones, and replies come back. It ends with our other services circling the words: We do what we commit.",
};
