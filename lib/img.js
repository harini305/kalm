// Responsive WebP helper for the originals converted by scripts/images.mjs
const widths = {
  rhythm: [700, 1100], room: [900, 1500], place: [800, 1300], panel: [900, 1600], gallery: [600, 1600], strip: [1200, 2000],
};
export const srcSet = (key, kind) => {
  const [a, b] = widths[kind];
  return { src: `/img/${key}-${a}.webp`, srcSet: `/img/${key}-${a}.webp ${a}w, /img/${key}-${b}.webp ${b}w` };
};
