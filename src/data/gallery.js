const supportedMedia = /\.(jpe?g|png|webp|gif|mp4|webm|mov)$/i;
const videoMedia = /\.(mp4|webm|mov)$/i;

const localMedia = import.meta.glob('/gallary/**/*', {
  eager: true,
  query: '?url',
  import: 'default',
});

export const galleryItems = Object.entries(localMedia)
  .filter(([path]) => supportedMedia.test(path))
  .sort(([firstPath], [secondPath]) =>
    firstPath.localeCompare(secondPath, undefined, { numeric: true, sensitivity: 'base' }),
  )
  .map(([path, url]) => {
    const fileName = path.split('/').pop() ?? path;
    const fileTitle = fileName.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim();
    const isVideo = videoMedia.test(fileName);

    return {
      id: path,
      category: isVideo ? 'Videos' : 'Images',
      title: `${isVideo ? 'Video' : 'Image'} ${fileTitle}`,
      format: fileName.split('.').pop()?.toUpperCase(),
      type: isVideo ? 'video' : 'image',
      ...(isVideo ? { video: url } : { image: url }),
    };
  });
