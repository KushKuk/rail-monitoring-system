'use client';

import { useEffect, useState } from 'react';
import { formatDistanceToNow } from 'date-fns';

interface RelativeTimeProps {
  timestamp: number;
}

export function RelativeTime({ timestamp }: RelativeTimeProps) {
  const [relativeTime, setRelativeTime] = useState('');

  useEffect(() => {
    // This effect runs only on the client side, after hydration.
    setRelativeTime(formatDistanceToNow(timestamp, { addSuffix: true }));

    // Optional: Set up an interval to update the time periodically.
    const interval = setInterval(() => {
      setRelativeTime(formatDistanceToNow(timestamp, { addSuffix: true }));
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [timestamp]);

  // Render a placeholder on the server and initial client render.
  if (!relativeTime) {
    return null;
  }

  return <>{relativeTime}</>;
}
