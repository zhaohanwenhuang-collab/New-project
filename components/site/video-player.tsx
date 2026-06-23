function getEmbedUrl(url: string) {
  if (url.includes("youtube.com/watch")) {
    const id = new URL(url).searchParams.get("v");
    return id ? `https://www.youtube.com/embed/${id}` : url;
  }
  if (url.includes("youtu.be/")) {
    return `https://www.youtube.com/embed/${url.split("youtu.be/")[1]}`;
  }
  if (url.includes("vimeo.com/")) {
    return `https://player.vimeo.com/video/${url.split("vimeo.com/")[1]}`;
  }
  return null;
}

export function VideoPlayer({ src, poster }: { src?: string | null; poster: string }) {
  if (!src) {
    return (
      <div className="grid aspect-video place-items-center rounded-md border border-white/10 bg-white/[0.055] text-white/50">
        暂无视频
      </div>
    );
  }

  const embed = getEmbedUrl(src);

  if (embed) {
    return (
      <iframe
        className="aspect-video w-full rounded-md border border-white/10"
        src={embed}
        title="项目视频"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        loading="lazy"
      />
    );
  }

  return (
    <video
      className="aspect-video w-full rounded-md border border-white/10 bg-black"
      controls
      preload="metadata"
      poster={poster}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
