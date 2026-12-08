'use client';

import { useEffect, useState } from 'react';

const dateTimeOptions = {
  month: 'short',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
};

function formatDateTime(value, timeZone) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat('en-US', {
    ...dateTimeOptions,
    timeZone,
  }).format(date);
}

export default function LocalDateTime({ value }) {
  const [formattedValue, setFormattedValue] = useState(() =>
    formatDateTime(value, 'UTC')
  );

  useEffect(() => {
    setFormattedValue(formatDateTime(value));
  }, [value]);

  return <time dateTime={value}>{formattedValue}</time>;
}
