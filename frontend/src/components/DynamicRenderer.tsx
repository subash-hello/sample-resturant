"use client";
import React from 'react';

// Premium UI Components for Dynamic Rendering
const RenderContainer = ({ props, children }: any) => (
  <div style={{ 
    background: props.background, 
    padding: `${props.padding}px`, 
    borderRadius: `${props.borderRadius}px`,
    width: '100%',
    minHeight: '50px'
  }}>
    {children}
  </div>
);

const RenderText = ({ props }: any) => (
  <p style={{ 
    fontSize: `${props.fontSize}px`, 
    color: props.color, 
    textAlign: props.textAlign,
    marginBottom: '1rem'
  }}>
    {props.text}
  </p>
);

const RenderButton = ({ props }: any) => (
  <button style={{ 
    backgroundColor: props.bgColor, 
    color: props.textColor, 
    padding: `${props.padding}px ${props.padding * 2}px`,
    borderRadius: '8px',
    fontWeight: 'bold',
    transition: 'all 0.3s'
  }} className="hover:opacity-90 active:scale-95">
    {props.text}
  </button>
);

const RenderImage = ({ props }: any) => (
  <img 
    src={props.src} 
    alt="dynamic" 
    style={{ 
      width: `${props.width}%`, 
      borderRadius: `${props.borderRadius}px`,
      objectFit: 'cover'
    }} 
    className="my-4"
  />
);

const RenderHero = ({ props, children }: any) => (
  <section style={{ background: props.background }} className="py-24 px-8 text-center min-h-[60vh] flex flex-col items-center justify-center">
    <div className="max-w-4xl mx-auto flex flex-col items-center justify-center space-y-6">
      {children}
    </div>
  </section>
);

const RenderGrid = ({ props, children }: any) => (
  <div style={{ gap: `${props.gap}px` }} className="w-full grid grid-cols-1 md:grid-cols-2 my-8">
    {children}
  </div>
);

const ComponentMap: Record<string, any> = {
  Text: RenderText,
  Container: RenderContainer,
  Button: RenderButton,
  ImageComponent: RenderImage,
  Hero: RenderHero,
  Grid: RenderGrid,
};

export default function DynamicRenderer({ data }: { data: string }) {
  if (!data) return null;

  try {
    const nodes = JSON.parse(data);
    
    const renderNode = (nodeId: string) => {
      const node = nodes[nodeId];
      if (!node) return null;

      const Component = ComponentMap[node.type.resolvedName] || 'div';
      const children = (node.nodes || []).map((childId: string) => renderNode(childId));

      return (
        <Component key={nodeId} props={node.props}>
          {children}
        </Component>
      );
    };

    return <div className="dynamic-content">{renderNode('ROOT')}</div>;
  } catch (err) {
    console.error('Failed to parse dynamic content:', err);
    return null;
  }
}
