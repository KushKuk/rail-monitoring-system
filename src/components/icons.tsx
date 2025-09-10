import type { SVGProps } from 'react';

export function IndiaMap(props: SVGProps<SVGSVGElement>) {
  // This component is no longer used, but we'll keep it to avoid breaking imports.
  // The map is now an interactive component `src/components/dashboard/interactive-map.tsx`.
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      {...props}
    >
      <path d="M0 0h100v100H0z" fill="none" />
    </svg>
  );
}
