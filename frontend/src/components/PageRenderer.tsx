"use client";

import React, { useEffect, useState } from 'react';
import { Editor, Frame } from '@craftjs/core';
import { Text, Container, Button, ImageComponent, Hero, Grid } from '@/components/CraftComponents';

export default function PageRenderer({ jsonContent }: { jsonContent: string }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // Avoid hydration mismatch on server render

  return (
    <Editor resolver={{ Text, Container, Button, ImageComponent, Hero, Grid }} enabled={false}>
      <Frame data={jsonContent} />
    </Editor>
  );
}
