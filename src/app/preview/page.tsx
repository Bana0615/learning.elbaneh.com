// --- React ---
import React, { Suspense } from 'react';

// --- Next / Framework ---
import type { Metadata } from 'next';

// --- Components ---
import { AppViewer } from '@/components/courses/AppViewer';

// --- Utils ---
import { generateMetadata as buildMetadata } from '@/utils/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'App Preview',
  description: 'Interactive preview for standalone course projects inside the learning hub.',
  urlPath: '/preview/',
  robots: {
    index: false,
    follow: true,
  },
});

export default function PreviewPage(): React.JSX.Element {
  return (
    <Suspense
      fallback={
        <div className="py-12 font-mono text-sm text-zinc-500 dark:text-zinc-400">
          Loading app preview...
        </div>
      }>
      <AppViewer />
    </Suspense>
  );
}
