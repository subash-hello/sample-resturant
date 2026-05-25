"use client";

import React from 'react';
import { useNode } from '@craftjs/core';

// 1. Text Component
export const Text = ({ text, fontSize, color, textAlign }: any) => {
  const { connectors: { connect } } = useNode();
  return (
    <div ref={(ref) => connect(ref as any)} className="p-2">
      <p style={{ fontSize: `${fontSize}px`, color, textAlign }}>{text}</p>
    </div>
  );
};

// 2. Container Component
export const Container = ({ background, padding, borderRadius, children }: any) => {
  const { connectors: { connect } } = useNode();
  return (
    <div ref={(ref) => connect(ref as any)}
         className="relative w-full min-h-[50px]"
         style={{ background, padding: `${padding}px`, borderRadius: `${borderRadius}px` }}>
      {children}
    </div>
  );
};

// 3. Button Component
export const Button = ({ text, bgColor, textColor, padding }: any) => {
  const { connectors: { connect } } = useNode();
  return (
    <button ref={(ref) => connect(ref as any)}
            className="rounded-md font-medium transition cursor-pointer"
            style={{ backgroundColor: bgColor, color: textColor, padding: `${padding}px ${padding * 2}px` }}>
      {text}
    </button>
  );
};

// 4. Image Component
export const ImageComponent = ({ src, width, height, borderRadius }: any) => {
  const { connectors: { connect } } = useNode();
  return (
    <div ref={(ref) => connect(ref as any)} className="inline-block">
      <img src={src} alt="image" style={{ width: `${width}%`, height: height === 'auto' ? 'auto' : `${height}px`, borderRadius: `${borderRadius}px`, objectFit: 'cover' }} />
    </div>
  );
};

// 5. Hero Component
export const Hero = ({ background, children }: any) => {
  const { connectors: { connect } } = useNode();
  return (
    <div ref={(ref) => connect(ref as any)} className="w-full py-24 px-8 text-center bg-cover bg-center" style={{ background }}>
      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center space-y-6">
        {children}
      </div>
    </div>
  );
};

// 6. Grid Component (2 Columns)
export const Grid = ({ gap, children }: any) => {
  const { connectors: { connect } } = useNode();
  return (
    <div ref={(ref) => connect(ref as any)} className="w-full grid grid-cols-1 md:grid-cols-2" style={{ gap: `${gap}px` }}>
      {children}
    </div>
  );
};
