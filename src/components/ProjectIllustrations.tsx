import { motion } from 'framer-motion';

export function ProjectIllustration({
  type,
}: {
  type: 'hype' | 'hospital' | 'ris';
}) {
  if (type === 'hype') {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-white/8 bg-[#090C12] p-3">
        <svg
          viewBox="0 0 360 150"
          className="h-full w-full"
          role="img"
          aria-label="Illustration of server logs flowing into GPU parallel cores and producing analysis results"
        >
          {/* Left: Server Log Streams */}
          <g>
            <rect
              x="12"
              y="20"
              width="84"
              height="110"
              rx="8"
              fill="#111622"
              stroke="rgba(255,255,255,0.12)"
            />
            <text x="22" y="37" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              SERVER LOGS
            </text>
            {[0, 1, 2, 3, 4].map((row) => (
              <motion.rect
                key={row}
                x="22"
                y={48 + row * 15}
                width={row % 2 === 0 ? 60 : 46}
                height="6"
                rx="3"
                fill={row === 1 || row === 3 ? '#F43F5E' : 'rgba(var(--accent-rgb), 0.55)'}
                animate={{ opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 1.8, delay: row * 0.2, repeat: Infinity }}
              />
            ))}
          </g>

          {/* Animated flow arrows Left -> GPU */}
          {[42, 75, 108].map((y, idx) => (
            <g key={y}>
              <line
                x1="98"
                y1={y}
                x2="138"
                y2={y}
                stroke="rgba(var(--accent-rgb), 0.35)"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <motion.circle
                cx="98"
                cy={y}
                r="2.8"
                fill="var(--accent)"
                initial={{ x: 0 }}
                animate={{ x: [0, 40] }}
                transition={{ duration: 1.3, delay: idx * 0.25, repeat: Infinity, ease: 'linear' }}
              />
            </g>
          ))}

          {/* Center: GPU Parallel Grid */}
          <g>
            <rect
              x="140"
              y="18"
              width="90"
              height="114"
              rx="10"
              fill="#111622"
              stroke="var(--accent)"
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
            <text
              x="185"
              y="35"
              textAnchor="middle"
              fill="var(--accent)"
              fontSize="8.5"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              CUDA GPU
            </text>
            {[0, 1, 2].map((r) =>
              [0, 1, 2, 3].map((c) => (
                <motion.rect
                  key={`${r}-${c}`}
                  x={152 + c * 17}
                  y={45 + r * 20}
                  width="12"
                  height="14"
                  rx="2.5"
                  fill="rgba(var(--accent-rgb), 0.2)"
                  stroke="rgba(var(--accent-rgb), 0.55)"
                  strokeWidth="0.8"
                  animate={{ fillOpacity: [0.18, 0.75, 0.18] }}
                  transition={{
                    duration: 1.2,
                    delay: (r * 4 + c) * 0.09,
                    repeat: Infinity,
                  }}
                />
              ))
            )}
            <text
              x="185"
              y="122"
              textAnchor="middle"
              fill="#CBD5E1"
              fontSize="7.5"
              fontFamily="JetBrains Mono, monospace"
            >
              10M ENTRIES
            </text>
          </g>

          {/* Animated flow GPU -> Output */}
          <line
            x1="232"
            y1="75"
            x2="262"
            y2="75"
            stroke="rgba(var(--accent-rgb), 0.45)"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <motion.circle
            cx="232"
            cy="75"
            r="3"
            fill="var(--accent)"
            initial={{ x: 0 }}
            animate={{ x: [0, 30] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
          />

          {/* Right: Output Summary */}
          <g>
            <rect
              x="264"
              y="26"
              width="84"
              height="98"
              rx="8"
              fill="#111622"
              stroke="rgba(255,255,255,0.12)"
            />
            <text x="274" y="43" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">
              REPORT
            </text>
            <text x="274" y="65" fill="var(--accent)" fontSize="11" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
              ~15 ms
            </text>
            <text x="274" y="80" fill="#CBD5E1" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              ERR / WARN
            </text>
            <rect x="274" y="90" width="62" height="5" rx="2.5" fill="#10B981" fillOpacity="0.7" />
            <rect x="274" y="101" width="44" height="5" rx="2.5" fill="#F59E0B" fillOpacity="0.7" />
            <rect x="274" y="112" width="28" height="5" rx="2.5" fill="#F43F5E" fillOpacity="0.7" />
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'hospital') {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-white/8 bg-[#090C12] p-3">
        <svg
          viewBox="0 0 360 150"
          className="h-full w-full"
          role="img"
          aria-label="Illustration of a hospital management simulation dashboard with triage and bed availability"
        >
          {/* Outer Dashboard Frame */}
          <rect
            x="10"
            y="10"
            width="340"
            height="130"
            rx="10"
            fill="#111622"
            stroke="rgba(255,255,255,0.12)"
          />
          <rect x="10" y="10" width="340" height="22" rx="10" fill="#151C2C" />
          <circle cx="24" cy="21" r="3" fill="#F43F5E" />
          <circle cx="34" cy="21" r="3" fill="#F59E0B" />
          <circle cx="44" cy="21" r="3" fill="#10B981" />
          <text x="60" y="24" fill="#CBD5E1" fontSize="8" fontFamily="JetBrains Mono, monospace">
            TRIAGE &amp; BED ALLOCATION SIM
          </text>

          {/* Left: Triage Queue */}
          <rect x="22" y="42" width="136" height="86" rx="7" fill="#0B0D12" stroke="rgba(255,255,255,0.08)" />
          <text x="32" y="57" fill="var(--accent)" fontSize="8" fontFamily="JetBrains Mono, monospace">
            PATIENT TRIAGE
          </text>
          {[
            { label: 'CRITICAL', color: '#F43F5E', w: 96, y: 67 },
            { label: 'URGENT', color: '#F59E0B', w: 82, y: 86 },
            { label: 'STABLE', color: '#10B981', w: 68, y: 105 },
          ].map((item, i) => (
            <g key={item.label}>
              <rect x="32" y={item.y} width="116" height="13" rx="3.5" fill="#141A29" />
              <motion.circle
                cx="40"
                cy={item.y + 6.5}
                r="2.5"
                fill={item.color}
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.6, delay: i * 0.3, repeat: Infinity }}
              />
              <text x="48" y={item.y + 9} fill="#E2E8F0" fontSize="6.8" fontFamily="JetBrains Mono, monospace">
                {item.label}
              </text>
              <rect x="96" y={item.y + 4.5} width={item.w * 0.42} height="4" rx="2" fill={item.color} fillOpacity="0.6" />
            </g>
          ))}

          {/* Right: Bed Grid */}
          <rect x="170" y="42" width="168" height="86" rx="7" fill="#0B0D12" stroke="rgba(255,255,255,0.08)" />
          <text x="180" y="57" fill="var(--accent)" fontSize="8" fontFamily="JetBrains Mono, monospace">
            WARD BED STATUS
          </text>
          {[0, 1].map((r) =>
            [0, 1, 2, 3].map((c) => {
              const occupied = (r === 0 && c < 3) || (r === 1 && c === 0);
              return (
                <g key={`${r}-${c}`}>
                  <motion.rect
                    x={180 + c * 38}
                    y={67 + r * 28}
                    width="30"
                    height="20"
                    rx="4"
                    fill={occupied ? 'rgba(var(--accent-rgb), 0.18)' : 'rgba(16, 185, 129, 0.14)'}
                    stroke={occupied ? 'var(--accent)' : '#10B981'}
                    strokeOpacity="0.65"
                    strokeWidth="1"
                    animate={
                      !occupied
                        ? { strokeOpacity: [0.45, 0.95, 0.45] }
                        : undefined
                    }
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <text
                    x={195 + c * 38}
                    y={80 + r * 28}
                    textAnchor="middle"
                    fill="#E2E8F0"
                    fontSize="6.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    B{r * 4 + c + 1}
                  </text>
                </g>
              );
            })
          )}
        </svg>
      </div>
    );
  }

  // RIS-Assisted Wireless Federated Learning
  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-white/8 bg-[#090C12] p-3">
      <svg
        viewBox="0 0 360 150"
        className="h-full w-full"
        role="img"
        aria-label="Illustration of edge devices communicating through an RIS reflecting panel to a base station"
      >
        {/* Left: Edge Devices */}
        {[28, 75, 122].map((y, idx) => (
          <g key={y}>
            <rect
              x="18"
              y={y - 14}
              width="58"
              height="28"
              rx="6"
              fill="#111622"
              stroke="rgba(255,255,255,0.16)"
            />
            <text
              x="47"
              y={y + 3}
              textAnchor="middle"
              fill="#E2E8F0"
              fontSize="7.5"
              fontFamily="JetBrains Mono, monospace"
            >
              DEV {idx + 1}
            </text>

            {/* Signal to RIS */}
            <line
              x1="78"
              y1={y}
              x2="156"
              y2="68"
              stroke="rgba(var(--accent-rgb), 0.35)"
              strokeWidth="1.3"
              strokeDasharray="4 3"
            />
            <motion.circle
              cx="78"
              cy={y}
              r="2.6"
              fill="var(--accent)"
              initial={{ x: 0, y: 0 }}
              animate={{ x: [0, 78], y: [0, 68 - y] }}
              transition={{ duration: 1.6, delay: idx * 0.3, repeat: Infinity, ease: 'linear' }}
            />
          </g>
        ))}

        {/* Top-Center: RIS Reflecting Panel */}
        <g>
          <rect
            x="148"
            y="16"
            width="64"
            height="58"
            rx="8"
            fill="#111622"
            stroke="var(--accent)"
            strokeOpacity="0.65"
            strokeWidth="1.5"
          />
          <text
            x="180"
            y="30"
            textAnchor="middle"
            fill="var(--accent)"
            fontSize="8"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            RIS PANEL
          </text>
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((c) => (
              <motion.rect
                key={`${r}-${c}`}
                x={159 + c * 11}
                y={36 + r * 10}
                width="8"
                height="7"
                rx="1.5"
                fill="rgba(var(--accent-rgb), 0.35)"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.4, delay: (r + c) * 0.15, repeat: Infinity }}
              />
            ))
          )}
        </g>

        {/* Obstacle block between Devices and Base Station */}
        <rect
          x="166"
          y="96"
          width="28"
          height="36"
          rx="4"
          fill="#1E293B"
          stroke="rgba(244,63,94,0.45)"
          strokeDasharray="3 2"
        />
        <text x="180" y="117" textAnchor="middle" fill="#94A3B8" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
          BLOCK
        </text>

        {/* Signal RIS -> Base Station */}
        <line
          x1="214"
          y1="52"
          x2="280"
          y2="75"
          stroke="rgba(var(--accent-rgb), 0.55)"
          strokeWidth="1.6"
          strokeDasharray="4 3"
        />
        <motion.circle
          cx="214"
          cy="52"
          r="3"
          fill="var(--accent)"
          initial={{ x: 0, y: 0 }}
          animate={{ x: [0, 66], y: [0, 23] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
        />

        {/* Right: Base Station */}
        <g>
          <rect
            x="282"
            y="35"
            width="64"
            height="80"
            rx="10"
            fill="#111622"
            stroke="rgba(255,255,255,0.16)"
          />
          <motion.circle
            cx="314"
            cy="58"
            r="8"
            fill="rgba(var(--accent-rgb), 0.2)"
            stroke="var(--accent)"
            strokeWidth="1.5"
            animate={{ scale: [1, 1.18, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <path d="M314 66 L304 94 L324 94 Z" fill="rgba(var(--accent-rgb), 0.35)" />
          <text
            x="314"
            y="107"
            textAnchor="middle"
            fill="#CBD5E1"
            fontSize="7"
            fontFamily="JetBrains Mono, monospace"
          >
            BASE STN
          </text>
        </g>
      </svg>
    </div>
  );
}
