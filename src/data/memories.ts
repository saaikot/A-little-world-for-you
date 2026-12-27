export type Memory = { year: string; title: string; text: string; image: string; caption: string };
// All 88 supplied photographs are bundled in public/images under these exact filenames.
export const photos = Array.from({ length: 88 }, (_, i) => {
  const n = i + 1;
  return { src: `/images/emi-${String(n).padStart(2, '0')}.webp`, number: n, caption: ['A little moment worth keeping','A frame full of her kind of sunshine','One of those effortlessly lovely days','A smile that stays in the memory'][i % 4] };
});
export const memories: Memory[] = [
  { year: 'Class 2', title: 'The very first collision', text: 'Our story began with a bump, a fall, a window, and a little argument. You did not even know my name then. I cannot remember what we argued about — but somehow, I remember you.', image: '/images/emi-01.webp', caption: 'Where the story quietly began' },
  { year: 'Class 10', title: 'Strangers, a little less', text: 'Years passed before we slowly started talking and getting to know each other. Every time we seemed about to become closer, life had its own timing. I kept a respectful distance, and perhaps our bond never got the chance to become what it might have been.', image: '/images/emi-12.webp', caption: 'Finding our way into conversation' },
  { year: 'College days', title: 'A little closer', text: 'Those days remain especially dear to me. We talked more, laughed more, and people sometimes wondered if there was something more between us. I simply knew that your friendship meant a lot.', image: '/images/emi-28.webp', caption: 'The days I hold close' },
  { year: 'Still, always', title: 'A friendship I value', text: 'The last time we met was perhaps in 2023. Time has moved on, life has changed, and you have begun a new chapter. But the kindness and comfort I associate with you remain.', image: '/images/emi-53.webp', caption: 'Some people remain special from a distance' }
];
