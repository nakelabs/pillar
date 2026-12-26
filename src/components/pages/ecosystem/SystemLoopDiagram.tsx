import React from 'react';
import { motion } from 'framer-motion';
import { ECOSYSTEM_CONTENT } from '../../../data';
import { EcosystemFlowId, EcosystemLoopFlow, ProductId } from '../../../types';

interface SystemLoopDiagramProps {
  mode: 'connected' | 'standalone';
  activeFlow: EcosystemLoopFlow;
  onSelectFlow: (flowId: EcosystemFlowId) => void;
}

interface BusNode {
  id: ProductId;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

const BUS_NODES: BusNode[] = [
  {
    id: 'buy',
    label: 'Pillar Buy',
    sublabel: 'Wholesale orders',
    x: 14,
    y: 54,
    width: 184,
    height: 68
  },
  {
    id: 'jobs',
    label: 'Jobs by Pillar',
    sublabel: 'Verified income',
    x: 14,
    y: 182,
    width: 184,
    height: 68
  },
  {
    id: 'kobo',
    label: 'Kobo by Pillar',
    sublabel: 'Credit scoring API',
    x: 360,
    y: 118,
    width: 186,
    height: 68
  }
];

// Clean 90° orthogonal rounded-corner bus paths (r = 12)
const BUS_PATHS: Record<EcosystemFlowId, string> = {
  trade: 'M 198 88 H 268 Q 280 88 280 100 V 130 Q 280 142 292 142 H 356',
  work: 'M 198 216 H 268 Q 280 216 280 204 V 174 Q 280 162 292 162 H 356',
  capital: 'M 453 118 V 24 Q 453 12 441 12 H 118 Q 106 12 106 24 V 50'
};

const NODE_DEFAULT_FLOW: Record<ProductId, EcosystemFlowId> = {
  buy: 'trade',
  jobs: 'work',
  kobo: 'capital'
};

export const SystemLoopDiagram: React.FC<SystemLoopDiagramProps> = ({
  mode,
  activeFlow,
  onSelectFlow
}) => {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] backdrop-blur-md p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.08)]">
      {/* Subtle top specular glass hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
        aria-hidden="true"
      />

      {/* Orthogonal schematic SVG */}
      <svg
        viewBox="0 0 560 272"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Pillar Ecosystem Architecture Schematic connecting Pillar Buy, Jobs by Pillar, and Kobo by Pillar"
      >
        <defs>
          <marker
            id="bus-arrow-active"
            viewBox="0 0 10 10"
            refX="7.5"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#24B36B" />
          </marker>
          <marker
            id="bus-arrow-muted"
            viewBox="0 0 10 10"
            refX="7.5"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto"
          >
            <path
              d="M 0 1.5 L 8.5 5 L 0 8.5 z"
              fill="rgba(255,255,255,0.22)"
            />
          </marker>
        </defs>

        {/* Orthogonal bus rails */}
        {ECOSYSTEM_CONTENT.flows.map((flow) => {
          const d = BUS_PATHS[flow.id];
          const isActive = mode === 'connected' && activeFlow.id === flow.id;

          return (
            <g key={flow.id}>
              {/* Base structural rail */}
              <path
                d={d}
                fill="none"
                stroke={
                  mode === 'standalone'
                    ? 'rgba(255,255,255,0.06)'
                    : 'rgba(255,255,255,0.12)'
                }
                strokeWidth="1.25"
                strokeDasharray={mode === 'standalone' ? '4 6' : undefined}
                markerEnd={
                  mode === 'standalone' ? undefined : 'url(#bus-arrow-muted)'
                }
              />

              {/* Active flow emerald trace + restrained travelling dash */}
              {isActive && (
                <>
                  <motion.path
                    key={`bus-draw-${flow.id}`}
                    d={d}
                    fill="none"
                    stroke="#24B36B"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    markerEnd="url(#bus-arrow-active)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 0.55,
                      ease: [0.22, 1, 0.36, 1]
                    }}
                  />
                  <path
                    d={d}
                    fill="none"
                    stroke="#6EE7B7"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="18 220"
                    opacity="0.7"
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      values="238;0"
                      dur="2.8s"
                      repeatCount="indefinite"
                    />
                  </path>
                </>
              )}
            </g>
          );
        })}

        {/* Clean dark-glass architectural modules */}
        {BUS_NODES.map((node) => {
          const isSource =
            mode === 'connected' && activeFlow.fromId === node.id;
          const isTarget =
            mode === 'connected' && activeFlow.toId === node.id;

          const strokeColor = isTarget
            ? '#24B36B'
            : isSource
              ? 'rgba(255,255,255,0.45)'
              : mode === 'standalone'
                ? 'rgba(255,255,255,0.22)'
                : 'rgba(255,255,255,0.12)';

          return (
            <g
              key={node.id}
              onClick={() => onSelectFlow(NODE_DEFAULT_FLOW[node.id])}
              className="cursor-pointer"
            >
              <motion.rect
                x={node.x}
                y={node.y}
                width={node.width}
                height={node.height}
                rx="8"
                animate={{
                  fill: isTarget ? '#0F1C17' : '#0E1418',
                  stroke: strokeColor
                }}
                transition={{ duration: 0.2 }}
                strokeWidth="1.2"
              />

              {/* Subtle status dot */}
              <circle
                cx={node.x + 22}
                cy={node.y + 27}
                r="3"
                fill={
                  isTarget
                    ? '#24B36B'
                    : isSource
                      ? 'rgba(255,255,255,0.75)'
                      : 'rgba(255,255,255,0.22)'
                }
              />

              <text
                x={node.x + 34}
                y={node.y + 31}
                fill="#FFFFFF"
                fontSize="14"
                fontWeight="600"
                letterSpacing="-0.01em"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                {node.label}
              </text>

              <text
                x={node.x + 34}
                y={node.y + 50}
                fill="rgba(255,255,255,0.48)"
                fontSize="11.5"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                {node.sublabel}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
