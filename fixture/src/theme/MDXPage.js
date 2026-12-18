// The smallest MDX page layout (theme-classic provides a full one); enough for the fixture's MDX page.
import React from 'react';

export default function MDXPage({ content: MDXContent }) {
  return (
    <main>
      <MDXContent />
    </main>
  );
}
