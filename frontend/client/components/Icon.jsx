import React from 'react';

export default function Icon({ icons, name }) {
  const markup = icons[name];
  if (!markup) throw new Error(`Không tìm thấy icon: ${name}`);

  return <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: markup }} />;
}
