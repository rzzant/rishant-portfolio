"use client";

import { useState } from "react";

interface SystemModule {
  id: string;
  index: string;
  title: string;
  layer: string;
  flow: string;
  href: string;
}

const MODULES: SystemModule[] = [
  {
    id: "retinagate",
    index: "01",
    title: "RetinaGate",
    layer: "UNCERTAINTY ML",
    flow: "IDRiD → EfficientNet-B0 → T-Scale → Abstain",
    href: "#project-retinagate",
  },
  {
    id: "repomind",
    index: "02",
    title: "RepoMind",
    layer: "GROUNDED RAG",
    flow: "Repo → Chunk → ChromaDB → Cited Answer",
    href: "#project-repomind",
  },
  {
    id: "upimesh",
    index: "03",
    title: "UPI Offline Mesh",
    layer: "SIMULATED LEDGER",
    flow: "RSA/AES → Gossip Hop → SHA-256 Claim",
    href: "#project-upi-offline-mesh",
  },
  {
    id: "flowsentry",
    index: "04",
    title: "FlowSentry",
    layer: "PACKET ENGINE",
    flow: "PCAP → 5-Tuple Hash → Worker → TLS SNI",
    href: "#project-flowsentry",
  },
];

export default function HeroVisual() {
  const [selectedId, setSelectedId] = useState<string>("retinagate");
  const active = MODULES.find((m) => m.id === selectedId) ?? MODULES[0];

  return (
    <div className="border-t border-[#1e1e1c] pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
      <div className="flex items-center justify-between pb-4">
        <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7d7c78]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#bdd964]" aria-hidden="true" />
          SYSTEMS TOPOLOGY
        </span>
        <span className="font-mono text-[10px] tracking-[0.18em] text-[#666560]">
          INDEX 01–04
        </span>
      </div>

      {/* Minimalist Monochrome Architectural Diagram */}
      <div className="border border-[#1c1c1a] bg-[#0b0b0a] p-4">
        <svg
          viewBox="0 0 380 185"
          className="h-auto w-full"
          role="img"
          aria-label="Minimalist engineering architecture diagram linking four core systems"
        >
          <rect width="380" height="185" fill="#0b0b0a" />

          {/* Subtle hairline axes */}
          <line x1="190" y1="16" x2="190" y2="169" stroke="#181816" strokeWidth="1" />
          <line x1="16" y1="92" x2="364" y2="92" stroke="#181816" strokeWidth="1" />

          {/* Center hub */}
          <circle cx="190" cy="92" r="20" fill="#090909" stroke="#2c2c29" strokeWidth="1" />
          <circle cx="190" cy="92" r="3" fill="#bdd964" />

          {[
            { id: "retinagate", x: 18, y: 18, label: "01 RETINAGATE", sub: "ONNX · ABSTAIN" },
            { id: "repomind", x: 218, y: 18, label: "02 REPOMIND", sub: "CHROMA · RAG" },
            { id: "upimesh", x: 18, y: 118, label: "03 UPI MESH", sub: "SPRING · CRYPTO" },
            { id: "flowsentry", x: 218, y: 118, label: "04 FLOWSENTRY", sub: "C++17 · DPI" },
          ].map((node) => {
            const isSelected = node.id === selectedId;
            return (
              <g key={node.id}>
                <line
                  x1={node.x < 190 ? node.x + 144 : node.x}
                  y1={node.y + 24}
                  x2={190}
                  y2={92}
                  stroke={isSelected ? "#bdd964" : "#242421"}
                  strokeWidth="1"
                  strokeDasharray={isSelected ? undefined : "2 3"}
                />
                <rect
                  x={node.x}
                  y={node.y}
                  width="144"
                  height="48"
                  fill="#0e0e0d"
                  stroke={isSelected ? "#eae7e0" : "#22221f"}
                  strokeWidth="1"
                />
                <text
                  x={node.x + 12}
                  y={node.y + 20}
                  fill={isSelected ? "#eae7e0" : "#8d8b84"}
                  fontSize="9.5"
                  fontFamily="monospace"
                >
                  {node.label}
                </text>
                <text
                  x={node.x + 12}
                  y={node.y + 36}
                  fill={isSelected ? "#bdd964" : "#666560"}
                  fontSize="8"
                  fontFamily="monospace"
                >
                  {node.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Minimal Tab Strip */}
      <div
        role="tablist"
        aria-label="Select system architecture"
        className="mt-4 grid grid-cols-4 border-b border-[#1c1c1a]"
      >
        {MODULES.map((mod) => {
          const isSelected = mod.id === selectedId;
          return (
            <button
              key={mod.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(mod.id)}
              className={`border-b py-2.5 text-left font-mono text-[10px] tracking-[0.14em] transition-colors ${
                isSelected
                  ? "border-[#bdd964] text-[#eae7e0]"
                  : "border-transparent text-[#666560] hover:text-[#eae7e0]"
              }`}
            >
              {mod.index}
            </button>
          );
        })}
      </div>

      {/* Concise Flow Readout */}
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7d7c78]">
            {active.title} · {active.layer}
          </p>
          <p className="mt-1 font-mono text-xs text-[#eae7e0]">{active.flow}</p>
        </div>
        <a
          href={active.href}
          className="shrink-0 border-b border-[#2e2e2a] pb-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9a9891] transition-colors hover:border-[#bdd964] hover:text-[#eae7e0]"
        >
          Inspect ↗
        </a>
      </div>
    </div>
  );
}
