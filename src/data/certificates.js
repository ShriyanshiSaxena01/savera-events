const certificateMedia = import.meta.glob([
  '/certificate*.{jpg,jpeg,png,webp,gif}',
  '/certificate*/**/*.{jpg,jpeg,png,webp,gif}',
  '/cirtficate*.{jpg,jpeg,png,webp,gif}',
  '/cirtficate*/**/*.{jpg,jpeg,png,webp,gif}',
], {
  eager: true,
  query: '?url',
  import: 'default',
});

export const certificates = Object.entries(certificateMedia)
  .sort(([firstPath], [secondPath]) =>
    firstPath.localeCompare(secondPath, undefined, { numeric: true, sensitivity: 'base' }),
  )
  .map(([path, src]) => ({ id: path, src }));
