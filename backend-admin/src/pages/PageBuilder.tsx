import React, { useState } from 'react';
import {
  Editor,
  Frame,
  Element,
  useNode,
  useEditor,
} from '@craftjs/core';

import {
  X,
  Type,
  Square,
  LayoutTemplate,
  Image as ImageIcon,
  Settings,
  Layout,
  MousePointerClick,
  Save,
  Columns,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

/* =========================================================
   TEXT COMPONENT
========================================================= */

export const Text = ({
  text,
  fontSize,
  color,
  textAlign,
}: any) => {
  const {
    connectors: { connect, drag },
    selected,
    actions: { setProp },
  } = useNode((node) => ({
    selected: node.events.selected,
  }));

  return (
    <div
      ref={(ref) => connect(drag(ref as any))}
      className={`p-2 outline-none ${
        selected ? 'ring-2 ring-blue-500' : ''
      }`}
    >
      <p
        style={{
          fontSize: `${fontSize}px`,
          color,
          textAlign,
        }}
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) =>
          setProp((props: any) => {
            props.text = e.currentTarget.innerText;
          })
        }
      >
        {text}
      </p>
    </div>
  );
};

Text.craft = {
  props: {
    text: 'Edit this text',
    fontSize: 16,
    color: '#e5e7eb',
    textAlign: 'left',
  },

  related: {
    settings: () => {
      const {
        actions: { setProp },
        fontSize,
        color,
        textAlign,
      } = useNode((node) => ({
        fontSize: node.data.props.fontSize,
        color: node.data.props.color,
        textAlign: node.data.props.textAlign,
      }));

      return (
        <div className="space-y-4">
          <div>
            <label className="block text-xs text-gray-400 mb-1">
              Font Size
            </label>

            <input
              type="range"
              min="10"
              max="80"
              value={fontSize}
              onChange={(e) =>
                setProp((p: any) => {
                  p.fontSize = Number(e.target.value);
                })
              }
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">
              Color
            </label>

            <input
              type="color"
              value={color}
              onChange={(e) =>
                setProp((p: any) => {
                  p.color = e.target.value;
                })
              }
              className="w-full h-8 rounded cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">
              Align
            </label>

            <select
              value={textAlign}
              onChange={(e) =>
                setProp((p: any) => {
                  p.textAlign = e.target.value;
                })
              }
              className="w-full bg-gray-800 text-white p-2 rounded text-sm border border-gray-700"
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>
          </div>
        </div>
      );
    },
  },
};

/* =========================================================
   CONTAINER COMPONENT
========================================================= */

export const Container = ({
  background,
  padding,
  borderRadius,
  children,
}: any) => {
  const {
    connectors: { connect, drag },
    selected,
  } = useNode((node) => ({
    selected: node.events.selected,
  }));

  return (
    <div
      ref={(ref) => connect(drag(ref as any))}
      className={`relative w-full min-h-[50px] border border-transparent ${
        selected
          ? 'border-blue-500 ring-1 ring-blue-500'
          : 'hover:border-dashed hover:border-gray-600'
      }`}
      style={{
        background,
        padding: `${padding}px`,
        borderRadius: `${borderRadius}px`,
      }}
    >
      {children}
    </div>
  );
};

Container.craft = {
  props: {
    background: 'transparent',
    padding: 20,
    borderRadius: 0,
  },

  related: {
    settings: () => {
      const {
        actions: { setProp },
        background,
        padding,
        borderRadius,
      } = useNode((node) => ({
        background: node.data.props.background,
        padding: node.data.props.padding,
        borderRadius: node.data.props.borderRadius,
      }));

      return (
        <div className="space-y-4">
          <div>
            <label className="block text-xs text-gray-400 mb-1">
              Background
            </label>

            <input
              type="color"
              value={background}
              onChange={(e) =>
                setProp((p: any) => {
                  p.background = e.target.value;
                })
              }
              className="w-full h-8 rounded cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">
              Padding
            </label>

            <input
              type="range"
              min="0"
              max="100"
              value={padding}
              onChange={(e) =>
                setProp((p: any) => {
                  p.padding = Number(e.target.value);
                })
              }
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">
              Border Radius
            </label>

            <input
              type="range"
              min="0"
              max="50"
              value={borderRadius}
              onChange={(e) =>
                setProp((p: any) => {
                  p.borderRadius = Number(e.target.value);
                })
              }
              className="w-full"
            />
          </div>
        </div>
      );
    },
  },
};

/* =========================================================
   BUTTON COMPONENT
========================================================= */

export const Button = ({
  text,
  bgColor,
  textColor,
  padding,
}: any) => {
  const {
    connectors: { connect, drag },
    selected,
  } = useNode((node) => ({
    selected: node.events.selected,
  }));

  return (
    <button
      ref={(ref) => connect(drag(ref as any))}
      className={`rounded-md font-medium transition ${
        selected ? 'ring-2 ring-blue-500' : ''
      }`}
      style={{
        backgroundColor: bgColor,
        color: textColor,
        padding: `${padding}px ${padding * 2}px`,
      }}
    >
      {text}
    </button>
  );
};

Button.craft = {
  props: {
    text: 'Click Me',
    bgColor: '#ef4444',
    textColor: '#ffffff',
    padding: 8,
  },

  related: {
    settings: () => {
      const {
        actions: { setProp },
        text,
        bgColor,
        textColor,
        padding,
      } = useNode((node) => ({
        text: node.data.props.text,
        bgColor: node.data.props.bgColor,
        textColor: node.data.props.textColor,
        padding: node.data.props.padding,
      }));

      return (
        <div className="space-y-4">
          <div>
            <label className="block text-xs text-gray-400 mb-1">
              Button Text
            </label>

            <input
              type="text"
              value={text}
              onChange={(e) =>
                setProp((p: any) => {
                  p.text = e.target.value;
                })
              }
              className="w-full bg-gray-800 text-white p-2 rounded text-sm border border-gray-700 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">
              Background
            </label>

            <input
              type="color"
              value={bgColor}
              onChange={(e) =>
                setProp((p: any) => {
                  p.bgColor = e.target.value;
                })
              }
              className="w-full h-8 rounded cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">
              Text Color
            </label>

            <input
              type="color"
              value={textColor}
              onChange={(e) =>
                setProp((p: any) => {
                  p.textColor = e.target.value;
                })
              }
              className="w-full h-8 rounded cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">
              Padding
            </label>

            <input
              type="range"
              min="4"
              max="32"
              value={padding}
              onChange={(e) =>
                setProp((p: any) => {
                  p.padding = Number(e.target.value);
                })
              }
              className="w-full"
            />
          </div>
        </div>
      );
    },
  },
};

/* =========================================================
   IMAGE COMPONENT
========================================================= */

export const ImageComponent = ({
  src,
  width,
  borderRadius,
}: any) => {
  const {
    connectors: { connect, drag },
    selected,
  } = useNode((node) => ({
    selected: node.events.selected,
  }));

  return (
    <div
      ref={(ref) => connect(drag(ref as any))}
      className={`inline-block ${
        selected ? 'ring-2 ring-blue-500' : ''
      }`}
    >
      <img
        src={src}
        alt="img"
        style={{
          width: `${width}%`,
          borderRadius: `${borderRadius}px`,
          objectFit: 'cover',
        }}
      />
    </div>
  );
};

ImageComponent.craft = {
  props: {
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    width: 100,
    borderRadius: 8,
  },
};

/* =========================================================
   HERO COMPONENT
========================================================= */

export const Hero = ({
  background,
  children,
}: any) => {
  const {
    connectors: { connect, drag },
    selected,
  } = useNode((node) => ({
    selected: node.events.selected,
  }));

  return (
    <div
      ref={(ref) => connect(drag(ref as any))}
      className={`w-full py-24 px-8 text-center ${
        selected ? 'ring-2 ring-blue-500' : ''
      }`}
      style={{ background }}
    >
      <div className="max-w-4xl mx-auto flex flex-col gap-6">
        {children}
      </div>
    </div>
  );
};

Hero.craft = {
  props: {
    background: '#111827',
  },
};

/* =========================================================
   GRID COMPONENT
========================================================= */

export const Grid = ({ gap, children }: any) => {
  const {
    connectors: { connect, drag },
    selected,
  } = useNode((node) => ({
    selected: node.events.selected,
  }));

  return (
    <div
      ref={(ref) => connect(drag(ref as any))}
      className={`grid grid-cols-1 md:grid-cols-2 ${
        selected ? 'ring-2 ring-blue-500' : ''
      }`}
      style={{ gap: `${gap}px` }}
    >
      {children}
    </div>
  );
};

Grid.craft = {
  props: {
    gap: 16,
  },
};

/* =========================================================
   SIDEBAR
========================================================= */

const Sidebar = ({ isOpen, toggle }: any) => {
  const { connectors } = useEditor();

  const items = [
    {
      label: 'Text',
      icon: <Type className="w-5 h-5 text-gray-400" />,
      create: <Text text="New Text" />,
    },

    {
      label: 'Container',
      icon: <Square className="w-5 h-5 text-gray-400" />,
      create: (
        <Element is={Container} padding={20} canvas />
      ),
    },

    {
      label: 'Button',
      icon: (
        <MousePointerClick className="w-5 h-5 text-gray-400" />
      ),
      create: <Button />,
    },

    {
      label: 'Image',
      icon: (
        <ImageIcon className="w-5 h-5 text-gray-400" />
      ),
      create: <ImageComponent />,
    },

    {
      label: 'Hero',
      icon: (
        <LayoutTemplate className="w-5 h-5 text-gray-400" />
      ),
      create: <Element is={Hero} canvas />,
    },

    {
      label: 'Grid',
      icon: <Columns className="w-5 h-5 text-gray-400" />,
      create: (
        <Element is={Grid} canvas>
          <Element is={Container} padding={10} canvas />
          <Element is={Container} padding={10} canvas />
        </Element>
      ),
    },
  ];

  return (
    <div
      className={`
        ${
          isOpen
            ? 'translate-x-0'
            : '-translate-x-full lg:translate-x-0'
        }
        fixed inset-y-0 left-0 z-40 w-64 lg:static bg-[#0F0F0F]
        border-r border-white/5 transition-transform duration-300
      `}
    >
      <div className="h-14 flex items-center px-6 border-b border-white/5">
        <span className="text-white font-bold">
          Components
        </span>

        <button
          onClick={toggle}
          className="ml-auto lg:hidden text-gray-400"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-4 grid grid-cols-2 gap-3">
        {items.map(({ label, icon, create }) => (
          <div
            key={label}
            ref={(ref) =>
              connectors.create(ref as any, create)
            }
            className="bg-white/5 p-4 rounded-xl cursor-grab flex flex-col items-center gap-2 hover:bg-white/10 transition"
          >
            {icon}

            <span className="text-xs text-gray-300">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* =========================================================
   PROPERTIES PANEL
========================================================= */

const PropertiesPanel = ({
  isOpen,
  toggle,
}: any) => {
  const { selected, selectedId } = useEditor(
    (state, query) => {
      const selectedNodeId = state.events.selected;

      if (
        typeof selectedNodeId === 'string' &&
        state.nodes[selectedNodeId]
      ) {
        return {
          selectedId: selectedNodeId,

          selected: {
            name:
              state.nodes[selectedNodeId].data
                ?.displayName ||
              state.nodes[selectedNodeId].data?.name,

            settings:
              state.nodes[selectedNodeId].related
                ?.settings,

            isDeletable:
              query.node(selectedNodeId).isDeletable(),
          },
        };
      }

      return {
        selected: null,
        selectedId: null,
      };
    }
  );

  const { actions } = useEditor();

  return (
    <div
      className={`
        ${
          isOpen
            ? 'translate-x-0'
            : 'translate-x-full lg:translate-x-0'
        }
        fixed inset-y-0 right-0 z-40 w-72 lg:static
        bg-[#0F0F0F] border-l border-white/5
        transition-transform duration-300
      `}
    >
      <div className="h-14 flex items-center px-6 border-b border-white/5">
        <span className="text-white font-bold">
          Properties
        </span>

        <button
          onClick={toggle}
          className="ml-auto lg:hidden text-gray-400"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-6">
        {selected ? (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-white font-bold">
                {selected.name}
              </span>

              {selected.isDeletable && (
                <button
                  onClick={() => {
                    if (selectedId) {
                      actions.delete(selectedId);
                    }
                  }}
                  className="text-red-500 text-sm"
                >
                  Delete
                </button>
              )}
            </div>

            <div>
              {selected.settings
                ? React.createElement(
                    selected.settings
                  )
                : null}
            </div>
          </div>
        ) : (
          <div className="text-gray-500 text-sm">
            Select an element
          </div>
        )}
      </div>
    </div>
  );
};

/* =========================================================
   BUILDER CONTENT
========================================================= */

function BuilderContent() {
  const { token } = useAuth();

  const { query } = useEditor();

  const [showLeftPanel, setShowLeftPanel] =
    useState(false);

  const [showRightPanel, setShowRightPanel] =
    useState(false);

  const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL ||
    'http://localhost:5000';

  const handleSave = async () => {
    const json = query.serialize();

    try {
      const res = await fetch(
        `${API_BASE_URL}/api/pages`,
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            slug: 'home',
            content: json,
          }),
        }
      );

      if (res.ok) {
        alert('Layout saved successfully!');
      } else {
        alert('Save failed.');
      }
    } catch {
      alert('Cannot connect to backend.');
    }
  };

  return (
    <div className="flex flex-col h-screen bg-black overflow-hidden">

      {/* TOPBAR */}

      <div className="h-14 bg-[#111] border-b border-white/5 flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() =>
              setShowLeftPanel(!showLeftPanel)
            }
            className="lg:hidden text-gray-400"
          >
            <Layout className="w-5 h-5" />
          </button>

          <span className="text-white font-bold">
            Page Builder
          </span>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() =>
              setShowRightPanel(!showRightPanel)
            }
            className="lg:hidden text-gray-400"
          >
            <Settings className="w-5 h-5" />
          </button>

          <button
            onClick={handleSave}
            className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            Save
          </button>
        </div>
      </div>

      {/* MAIN */}

      <div className="flex flex-1 overflow-hidden">

        <Sidebar
          isOpen={showLeftPanel}
          toggle={() => setShowLeftPanel(false)}
        />

        <main className="flex-1 overflow-auto bg-[#050505] p-6">
          <div className="max-w-5xl mx-auto bg-[#0F0F0F] rounded-3xl overflow-hidden border border-white/5">

            <div className="h-10 bg-[#111] border-b border-white/5 flex items-center px-6">
              <div className="mx-auto text-gray-500 text-xs uppercase">
                Live Preview
              </div>
            </div>

            <div className="min-h-[800px]">
              <Frame>
                <Element
                  is={Container}
                  padding={40}
                  background="#0F0F0F"
                  canvas
                >
                  <Text
                    text="Royal Spice Restaurant"
                    fontSize={48}
                    color="#D4AF37"
                    textAlign="center"
                  />

                  <Text
                    text="Drag components here..."
                    fontSize={18}
                    color="#6b7280"
                    textAlign="center"
                  />
                </Element>
              </Frame>
            </div>
          </div>
        </main>

        <PropertiesPanel
          isOpen={showRightPanel}
          toggle={() => setShowRightPanel(false)}
        />
      </div>
    </div>
  );
}

/* =========================================================
   MAIN PAGE BUILDER
========================================================= */

export default function PageBuilder() {
  return (
    <Editor
      resolver={{
        Text,
        Container,
        Button,
        ImageComponent,
        Hero,
        Grid,
      }}
    >
      <BuilderContent />
    </Editor>
  );
}