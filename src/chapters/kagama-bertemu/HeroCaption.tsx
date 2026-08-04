type HeroCaptionProps = {
  location: string;
  organization: string;
  discipline: string;
};

export function HeroCaption({ location, organization, discipline }: HeroCaptionProps) {
  return (
    <figcaption className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-body text-[11px] leading-5 text-slate-500">
      <span>{location}</span>
      <span aria-hidden="true">/</span>
      <span>{organization}</span>
      <span aria-hidden="true">/</span>
      <span>{discipline}</span>
    </figcaption>
  );
}
