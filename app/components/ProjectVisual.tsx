import type { VisualType } from "../data/portfolio";

interface ProjectVisualProps {
  type: VisualType;
  title: string;
}

export default function ProjectVisual({ type, title }: ProjectVisualProps) {
  return (
    <div className="overflow-hidden border border-[#1f1f1d] bg-[#0b0b0a]">
      {type === "retinagate" && (
        <svg
          viewBox="0 0 560 270"
          className="h-auto w-full"
          role="img"
          aria-label={`${title} architecture diagram showing IDRiD preprocessing, EfficientNet-B0 inference, calibration, and selective abstention gate`}
        >
          <rect width="560" height="270" fill="#0b0b0a" />
          <text
            x="22"
            y="28"
            fill="#666560"
            fontSize="9.5"
            fontFamily="monospace"
            letterSpacing="1.8"
          >
            01 · RETINAL UNCERTAINTY PIPELINE · ONNX FP32 / ORT-WEB
          </text>
          <line x1="22" y1="40" x2="538" y2="40" stroke="#1c1c1a" strokeWidth="1" />

          {/* Fundus reticle */}
          <circle cx="90" cy="138" r="46" fill="none" stroke="#2c2c29" strokeWidth="1" />
          <circle
            cx="90"
            cy="138"
            r="30"
            fill="none"
            stroke="#1f1f1d"
            strokeDasharray="3 3"
          />
          <circle cx="102" cy="132" r="8" fill="none" stroke="#eae7e0" strokeWidth="1" />
          <line x1="44" y1="138" x2="136" y2="138" stroke="#1c1c1a" />
          <line x1="90" y1="92" x2="90" y2="184" stroke="#1c1c1a" />
          <text
            x="90"
            y="206"
            textAnchor="middle"
            fill="#7d7c78"
            fontSize="9"
            fontFamily="monospace"
          >
            512×512 FOV
          </text>

          <line x1="144" y1="138" x2="190" y2="138" stroke="#666560" strokeWidth="1" />
          <circle cx="190" cy="138" r="2" fill="#eae7e0" />

          {/* EfficientNet-B0 Block */}
          <rect
            x="196"
            y="84"
            width="148"
            height="108"
            fill="#0f0f0e"
            stroke="#2a2a27"
            strokeWidth="1"
          />
          <text x="212" y="108" fill="#eae7e0" fontSize="10.5" fontFamily="monospace">
            EfficientNet-B0
          </text>
          <text x="212" y="126" fill="#7d7c78" fontSize="8.8" fontFamily="monospace">
            5-Class Weighted CE
          </text>
          <text x="212" y="142" fill="#7d7c78" fontSize="8.8" fontFamily="monospace">
            T-Scale (T≈1.135)
          </text>
          <g transform="translate(212, 155)">
            {[0, 1, 2, 3, 4, 5].map((col) =>
              [0, 1, 2].map((row) => (
                <rect
                  key={`${col}-${row}`}
                  x={col * 9}
                  y={row * 7}
                  width="7"
                  height="5"
                  fill={
                    col === 3 && row === 1
                      ? "#eae7e0"
                      : col >= 2 && col <= 4
                      ? "#52514d"
                      : "#1c1c1a"
                  }
                />
              ))
            )}
            <text x="64" y="15" fill="#7d7c78" fontSize="8" fontFamily="monospace">
              16×16 CAM
            </text>
          </g>

          {/* Split paths */}
          <path d="M 344 120 L 392 92" fill="none" stroke="#eae7e0" strokeWidth="1" />
          <path
            d="M 344 156 L 392 184"
            fill="none"
            stroke="#666560"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          <rect x="394" y="68" width="144" height="52" fill="#0f0f0e" stroke="#45443f" />
          <circle cx="408" cy="87" r="2.2" fill="#c8d69b" />
          <text x="417" y="90" fill="#eae7e0" fontSize="9.5" fontFamily="monospace">
            PASS · u ≤ τ
          </text>
          <text x="408" y="108" fill="#7d7c78" fontSize="8.5" fontFamily="monospace">
            Calibrated Estimate
          </text>

          <rect x="394" y="158" width="144" height="52" fill="#0f0f0e" stroke="#262623" />
          <text x="408" y="180" fill="#c7a96b" fontSize="9.5" fontFamily="monospace">
            ABSTAIN · u &gt; τ
          </text>
          <text x="408" y="198" fill="#7d7c78" fontSize="8.5" fontFamily="monospace">
            Defer Uncertain Input
          </text>

          <line x1="22" y1="238" x2="538" y2="238" stroke="#1c1c1a" strokeWidth="1" />
          <text x="22" y="255" fill="#666560" fontSize="8.5" fontFamily="monospace">
            RESEARCH PROTOTYPE · ZERO CLINICAL CLAIMS · CHROME ORT-WEB PARITY ≤ 1e-4
          </text>
        </svg>
      )}

      {type === "repomind" && (
        <svg
          viewBox="0 0 480 190"
          className="h-auto w-full"
          role="img"
          aria-label={`${title} RAG indexing and line-citation diagram`}
        >
          <rect width="480" height="190" fill="#0b0b0a" />
          <text
            x="20"
            y="26"
            fill="#666560"
            fontSize="9"
            fontFamily="monospace"
            letterSpacing="1.6"
          >
            02 · REPO INDEXING → CHROMADB → CITATIONS
          </text>
          <line x1="20" y1="36" x2="460" y2="36" stroke="#1c1c1a" />

          <rect x="20" y="54" width="118" height="58" fill="#0f0f0e" stroke="#262623" />
          <text x="32" y="78" fill="#eae7e0" fontSize="9.5" fontFamily="monospace">
            Git Clone
          </text>
          <text x="32" y="96" fill="#7d7c78" fontSize="8.2" fontFamily="monospace">
            Filter + Chunk
          </text>

          <line x1="138" y1="83" x2="174" y2="83" stroke="#4a4945" />

          <rect x="174" y="54" width="132" height="58" fill="#0f0f0e" stroke="#4a4945" />
          <circle cx="186" cy="74" r="2" fill="#c8d69b" />
          <text x="194" y="78" fill="#eae7e0" fontSize="9.5" fontFamily="monospace">
            ChromaDB
          </text>
          <text x="186" y="96" fill="#7d7c78" fontSize="8.2" fontFamily="monospace">
            Gemini Embeddings
          </text>

          <line x1="306" y1="83" x2="342" y2="83" stroke="#4a4945" />

          <rect x="342" y="54" width="118" height="58" fill="#0f0f0e" stroke="#262623" />
          <text x="354" y="78" fill="#eae7e0" fontSize="9.5" fontFamily="monospace">
            MongoDB
          </text>
          <text x="354" y="96" fill="#7d7c78" fontSize="8.2" fontFamily="monospace">
            Chat + Metadata
          </text>

          <rect x="20" y="128" width="440" height="44" fill="#0f0f0e" stroke="#1c1c1a" />
          <text x="32" y="148" fill="#eae7e0" fontSize="9" fontFamily="monospace">
            src/services/rag.ts : L42–L89
          </text>
          <text x="32" y="162" fill="#7d7c78" fontSize="8.2" fontFamily="monospace">
            httpOnly JWT Cookie · Zod Validation · Helmet · Rate Limit
          </text>
        </svg>
      )}

      {type === "upimesh" && (
        <svg
          viewBox="0 0 480 190"
          className="h-auto w-full"
          role="img"
          aria-label={`${title} simulated offline gossip mesh and idempotent settlement diagram`}
        >
          <rect width="480" height="190" fill="#0b0b0a" />
          <text
            x="20"
            y="26"
            fill="#666560"
            fontSize="9"
            fontFamily="monospace"
            letterSpacing="1.6"
          >
            03 · SIMULATED MESH · RSA-OAEP + AES-256-GCM
          </text>
          <line x1="20" y1="36" x2="460" y2="36" stroke="#1c1c1a" />

          <line x1="66" y1="104" x2="152" y2="72" stroke="#262623" strokeDasharray="3 3" />
          <line x1="66" y1="104" x2="152" y2="136" stroke="#262623" strokeDasharray="3 3" />
          <line x1="152" y1="72" x2="240" y2="104" stroke="#666560" />
          <line x1="152" y1="136" x2="240" y2="104" stroke="#262623" strokeDasharray="3 3" />

          <circle cx="66" cy="104" r="21" fill="#0f0f0e" stroke="#4a4945" />
          <text x="66" y="107" textAnchor="middle" fill="#eae7e0" fontSize="8.5" fontFamily="monospace">
            NODE-A
          </text>

          <circle cx="152" cy="72" r="18" fill="#0f0f0e" stroke="#262623" />
          <text x="152" y="75" textAnchor="middle" fill="#7d7c78" fontSize="8" fontFamily="monospace">
            HOP-1
          </text>

          <circle cx="152" cy="136" r="18" fill="#0f0f0e" stroke="#262623" />
          <text x="152" y="139" textAnchor="middle" fill="#7d7c78" fontSize="8" fontFamily="monospace">
            HOP-2
          </text>

          <circle cx="240" cy="104" r="22" fill="#0f0f0e" stroke="#eae7e0" />
          <text x="240" y="102" textAnchor="middle" fill="#eae7e0" fontSize="8" fontFamily="monospace">
            BRIDGE
          </text>
          <text x="240" y="114" textAnchor="middle" fill="#c8d69b" fontSize="7" fontFamily="monospace">
            ONLINE
          </text>

          <line x1="262" y1="104" x2="306" y2="104" stroke="#666560" />

          <rect x="306" y="54" width="154" height="98" fill="#0f0f0e" stroke="#262623" />
          <text x="318" y="76" fill="#eae7e0" fontSize="9" fontFamily="monospace">
            /api/bridge/ingest
          </text>
          <text x="318" y="96" fill="#9a9891" fontSize="8.2" fontFamily="monospace">
            SHA-256 Idempotency
          </text>
          <text x="318" y="114" fill="#7d7c78" fontSize="8.2" fontFamily="monospace">
            24h Window + Nonce
          </text>
          <text x="318" y="132" fill="#7d7c78" fontSize="8.2" fontFamily="monospace">
            @Transactional H2
          </text>

          <text x="20" y="176" fill="#666560" fontSize="8" fontFamily="monospace">
            SIMULATED MESH ENVIRONMENT · NOT A LIVE UPI NETWORK
          </text>
        </svg>
      )}

      {type === "flowsentry" && (
        <svg
          viewBox="0 0 480 190"
          className="h-auto w-full"
          role="img"
          aria-label={`${title} C++17 5-tuple hashing and worker queue diagram`}
        >
          <rect width="480" height="190" fill="#0b0b0a" />
          <text
            x="20"
            y="26"
            fill="#666560"
            fontSize="9"
            fontFamily="monospace"
            letterSpacing="1.6"
          >
            04 · C++17 MULTITHREADED DPI · 5-TUPLE AFFINITY
          </text>
          <line x1="20" y1="36" x2="460" y2="36" stroke="#1c1c1a" />

          <rect x="20" y="66" width="88" height="68" fill="#0f0f0e" stroke="#262623" />
          <text x="34" y="96" fill="#eae7e0" fontSize="9.5" fontFamily="monospace">
            PCAP
          </text>
          <text x="34" y="114" fill="#7d7c78" fontSize="8.2" fontFamily="monospace">
            Reader
          </text>

          <line x1="108" y1="100" x2="136" y2="100" stroke="#666560" />

          <rect x="136" y="66" width="110" height="68" fill="#0f0f0e" stroke="#4a4945" />
          <text x="148" y="92" fill="#eae7e0" fontSize="9.2" fontFamily="monospace">
            5-Tuple Hash
          </text>
          <text x="148" y="109" fill="#7d7c78" fontSize="8" fontFamily="monospace">
            Load Balancer
          </text>
          <text x="148" y="123" fill="#666560" fontSize="7.8" fontFamily="monospace">
            Mutex Queues
          </text>

          <line x1="246" y1="84" x2="284" y2="64" stroke="#666560" />
          <line x1="246" y1="100" x2="284" y2="100" stroke="#2c2c29" />
          <line x1="246" y1="116" x2="284" y2="136" stroke="#2c2c29" />

          {[
            { y: 48, label: "Worker 0 · TLS SNI", active: true },
            { y: 84, label: "Worker 1 · HTTP Host", active: false },
            { y: 120, label: "Worker N · Flow Track", active: false },
          ].map((w) => (
            <g key={w.label}>
              <rect
                x="284"
                y={w.y}
                width="176"
                height="28"
                fill="#0f0f0e"
                stroke={w.active ? "#4a4945" : "#262623"}
              />
              <text
                x="296"
                y={w.y + 18}
                fill={w.active ? "#eae7e0" : "#7d7c78"}
                fontSize="8.5"
                fontFamily="monospace"
              >
                {w.label}
              </text>
            </g>
          ))}

          <text x="20" y="176" fill="#666560" fontSize="8" fontFamily="monospace">
            RULES: BLOCK BY IP / DOMAIN / APP → FILTERED PCAP OUTPUT
          </text>
        </svg>
      )}

      {type === "safedine" && (
        <svg
          viewBox="0 0 480 190"
          className="h-auto w-full"
          role="img"
          aria-label={`${title} QR allergen filtering schematic`}
        >
          <rect width="480" height="190" fill="#0b0b0a" />
          <text
            x="20"
            y="26"
            fill="#666560"
            fontSize="9"
            fontFamily="monospace"
            letterSpacing="1.6"
          >
            05 · QR MENU FLOW · ALLERGEN PROFILE ENGINE
          </text>
          <line x1="20" y1="36" x2="460" y2="36" stroke="#1c1c1a" />

          <rect x="24" y="54" width="98" height="98" fill="#0f0f0e" stroke="#262623" />
          <rect x="36" y="66" width="22" height="22" fill="none" stroke="#eae7e0" strokeWidth="1.5" />
          <rect x="43" y="73" width="8" height="8" fill="#c8d69b" />
          <rect x="88" y="66" width="22" height="22" fill="none" stroke="#666560" strokeWidth="1.5" />
          <rect x="36" y="118" width="22" height="22" fill="none" stroke="#666560" strokeWidth="1.5" />
          <rect x="74" y="102" width="10" height="10" fill="#4a4945" />
          <rect x="92" y="120" width="12" height="12" fill="#eae7e0" />

          <line x1="122" y1="103" x2="164" y2="103" stroke="#4a4945" />

          <rect x="164" y="54" width="294" height="28" fill="#0f0f0e" stroke="#4a4945" />
          <text x="176" y="72" fill="#eae7e0" fontSize="9" fontFamily="monospace">
            SAFE · Grilled Herb Bowl · No Nuts / Dairy
          </text>

          <rect x="164" y="89" width="294" height="28" fill="#0f0f0e" stroke="#3b2626" />
          <text x="176" y="107" fill="#c78b8b" fontSize="9" fontFamily="monospace">
            UNSAFE · Peanut Satay · Contains Nuts
          </text>

          <rect x="164" y="124" width="294" height="28" fill="#0f0f0e" stroke="#1f1f1d" />
          <text x="176" y="142" fill="#7d7c78" fontSize="8.8" fontFamily="monospace">
            Express · Mongoose · JWT · Supertest
          </text>
        </svg>
      )}

      {type === "interntrack" && (
        <svg
          viewBox="0 0 480 190"
          className="h-auto w-full"
          role="img"
          aria-label={`${title} pipeline stages and analytics schematic`}
        >
          <rect width="480" height="190" fill="#0b0b0a" />
          <text
            x="20"
            y="26"
            fill="#666560"
            fontSize="9"
            fontFamily="monospace"
            letterSpacing="1.6"
          >
            06 · APPLICATION PIPELINE · NEXT.JS + EXPRESS
          </text>
          <line x1="20" y1="36" x2="460" y2="36" stroke="#1c1c1a" />

          {[
            { x: 20, title: "APPLIED", active: false },
            { x: 132, title: "INTERVIEW", active: true },
            { x: 244, title: "OFFER", active: false },
          ].map((col) => (
            <g key={col.title}>
              <rect
                x={col.x}
                y="54"
                width="98"
                height="112"
                fill="#0f0f0e"
                stroke={col.active ? "#4a4945" : "#262623"}
              />
              <text
                x={col.x + 10}
                y="74"
                fill={col.active ? "#eae7e0" : "#7d7c78"}
                fontSize="8.8"
                fontFamily="monospace"
              >
                {col.title}
              </text>
              <rect x={col.x + 10} y="88" width="78" height="20" fill="#141413" stroke="#232320" />
              <rect x={col.x + 10} y="116" width="78" height="20" fill="#141413" stroke="#232320" />
            </g>
          ))}

          <rect x="356" y="54" width="104" height="112" fill="#0f0f0e" stroke="#262623" />
          <text x="368" y="74" fill="#7d7c78" fontSize="8.8" fontFamily="monospace">
            ANALYTICS
          </text>
          <rect x="372" y="122" width="14" height="28" fill="#2b2b28" />
          <rect x="394" y="104" width="14" height="46" fill="#eae7e0" />
          <rect x="416" y="90" width="14" height="60" fill="#8b8982" />
          <rect x="438" y="114" width="14" height="36" fill="#2b2b28" />
        </svg>
      )}

      {type === "movieholic" && (
        <svg
          viewBox="0 0 480 190"
          className="h-auto w-full"
          role="img"
          aria-label={`${title} movie search, watchlist, and review routes diagram`}
        >
          <rect width="480" height="190" fill="#0b0b0a" />
          <text
            x="20"
            y="26"
            fill="#666560"
            fontSize="9"
            fontFamily="monospace"
            letterSpacing="1.6"
          >
            07 · DISCOVERY · WATCHLIST · REVIEWS · AUTH API
          </text>
          <line x1="20" y1="36" x2="460" y2="36" stroke="#1c1c1a" />
          {[0, 1, 2].map((idx) => (
            <g key={idx} transform={`translate(${20 + idx * 148}, 54)`}>
              <rect
                width="136"
                height="112"
                fill="#0f0f0e"
                stroke={idx === 0 ? "#4a4945" : "#262623"}
              />
              <rect x="12" y="14" width="112" height="54" fill="#151513" />
              <text x="12" y="88" fill="#eae7e0" fontSize="8.8" fontFamily="monospace">
                {idx === 0 ? "/api/movies" : idx === 1 ? "/api/watchlist" : "/api/reviews"}
              </text>
              <text x="12" y="103" fill="#7d7c78" fontSize="8" fontFamily="monospace">
                {idx === 0 ? "Search & Detail" : idx === 1 ? "JWT Protected" : "MongoDB Store"}
              </text>
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}
