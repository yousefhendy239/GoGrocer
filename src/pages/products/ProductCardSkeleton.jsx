const ProductCardSkeleton = () => {
  return (
    <article
      className="animate-pulse rounded-2xl border border-border bg-surface p-2 shadow-sm"
      aria-hidden="true"
    >
      <div className="aspect-square rounded-xl bg-surface-muted" />

      <div className="space-y-2 px-2 pb-2 pt-3">
        <div className="flex items-center justify-between">
          <div className="h-2.5 w-16 rounded bg-surface-muted" />
          <div className="h-2.5 w-8 rounded bg-surface-muted" />
        </div>

        <div className="h-3.5 w-3/4 rounded bg-surface-muted" />

        <div className="flex items-center justify-between pt-1">
          <div className="h-4 w-20 rounded bg-surface-muted" />
          <div className="size-8 rounded-full bg-surface-muted" />
        </div>
      </div>
    </article>
  );
};

export default ProductCardSkeleton;
