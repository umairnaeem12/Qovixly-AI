let resolve: () => void;

// Resolves once the first page's content has hydrated, which can be well after the layout has.
export const pageReady = new Promise<void>((r) => {
  resolve = r;
});

export const markPageReady = () => resolve();
