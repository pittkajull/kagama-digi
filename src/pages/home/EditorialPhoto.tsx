type EditorialPhotoProps = {
  src: string;
  alt: string;
  caption: string;
  className?: string;
  frameClassName?: string;
  imageClassName?: string;
  loading?: 'eager' | 'lazy';
};

export function EditorialPhoto({
  src,
  alt,
  caption,
  className = '',
  frameClassName = '',
  imageClassName = '',
  loading = 'lazy',
}: EditorialPhotoProps) {
  return (
    <figure className={className}>
      <div className={`overflow-hidden bg-slate-200 ${frameClassName}`}>
        <img
          className={`h-full w-full object-cover grayscale-[12%] transition duration-700 ease-out hover:scale-[1.03] ${imageClassName}`}
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
        />
      </div>
      {caption && (
        <figcaption className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-heading text-[10px] uppercase tracking-[0.16em] text-slate-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
