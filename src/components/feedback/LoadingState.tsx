type LoadingStateProps = { label?: string };

export function LoadingState({ label = 'Memuat' }: LoadingStateProps) {
  return (
    <div
      className="grid min-h-[50vh] place-items-center bg-surface-soft px-6"
      role="status"
      aria-live="polite"
    >
      <div className="text-center">
        <span
          className="mx-auto mb-4 block size-8 animate-spin rounded-full border-2 border-brand-primary/20 border-t-brand-primary"
          aria-hidden="true"
        />
        <p className="font-body text-sm text-slate-600">{label}</p>
      </div>
    </div>
  );
}
