import type { ProjectItem } from '../types';

interface ProjectDiagramProps {
  project: ProjectItem;
}

export function ProjectDiagram({ project }: ProjectDiagramProps) {
  if (project.screenshotUrl) {
    return (
      <div className="relative h-44 w-full overflow-hidden border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
        <img
          src={project.screenshotUrl}
          alt={project.title.es}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  const palette =
    project.category === 'architecture'
      ? {
          bg: 'from-slate-900 via-blue-950 to-slate-900',
          accent: '#60a5fa',
          secondary: '#38bdf8',
          badge: 'ARCHITECTURE',
        }
      : project.category === 'ml'
        ? {
            bg: 'from-slate-900 via-indigo-950 to-slate-900',
            accent: '#818cf8',
            secondary: '#34d399',
            badge: 'MACHINE LEARNING',
          }
        : {
            bg: 'from-slate-900 via-teal-950 to-slate-900',
            accent: '#2dd4bf',
            secondary: '#fbbf24',
            badge: 'SYSTEMS & IOT',
          };

  return (
    <div
      className={`relative flex h-44 w-full items-center justify-center overflow-hidden border-b border-slate-200 bg-gradient-to-br ${palette.bg} px-5 dark:border-slate-800`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.45) 1px, transparent 0)',
          backgroundSize: '18px 18px',
        }}
      />

      <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-slate-200 backdrop-blur-sm">
        {palette.badge}
      </span>
      <span className="absolute top-3 right-3 rounded-full border border-white/15 bg-black/25 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
        {project.term}
      </span>

      <svg
        viewBox="0 0 320 110"
        className="relative z-10 h-28 w-full max-w-[300px]"
        aria-hidden="true"
      >
        {project.diagramType === 'microservices' && (
          <g>
            <rect x="8" y="34" width="64" height="42" rx="8" fill="#0f172a" stroke={palette.accent} strokeWidth="1.5" />
            <text x="40" y="53" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="monospace">React SSR</text>
            <text x="40" y="65" textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="monospace">QR + RBAC</text>

            <line x1="72" y1="55" x2="104" y2="55" stroke={palette.secondary} strokeWidth="1.5" strokeDasharray="3 3" />

            <rect x="104" y="30" width="66" height="50" rx="8" fill="#1e293b" stroke={palette.secondary} strokeWidth="1.5" />
            <text x="137" y="51" textAnchor="middle" fill="#f8fafc" fontSize="9" fontFamily="monospace">Nginx</text>
            <text x="137" y="64" textAnchor="middle" fill="#7dd3fc" fontSize="7" fontFamily="monospace">API Gateway</text>

            <line x1="170" y1="42" x2="210" y2="24" stroke={palette.accent} strokeWidth="1.3" />
            <line x1="170" y1="55" x2="210" y2="55" stroke={palette.accent} strokeWidth="1.3" />
            <line x1="170" y1="68" x2="210" y2="86" stroke={palette.accent} strokeWidth="1.3" />

            <rect x="210" y="10" width="98" height="26" rx="6" fill="#0f172a" stroke="#475569" />
            <text x="259" y="26" textAnchor="middle" fill="#e2e8f0" fontSize="8" fontFamily="monospace">.NET 8 Services</text>

            <rect x="210" y="42" width="98" height="26" rx="6" fill="#0f172a" stroke={palette.secondary} />
            <text x="259" y="58" textAnchor="middle" fill="#bae6fd" fontSize="8" fontFamily="monospace">RabbitMQ Bus</text>

            <rect x="210" y="74" width="98" height="26" rx="6" fill="#0f172a" stroke="#475569" />
            <text x="259" y="90" textAnchor="middle" fill="#e2e8f0" fontSize="8" fontFamily="monospace">SendGrid Alerts</text>
          </g>
        )}

        {project.diagramType === 'transformer' && (
          <g>
            <rect x="10" y="36" width="58" height="38" rx="7" fill="#0f172a" stroke={palette.accent} strokeWidth="1.5" />
            <text x="39" y="52" textAnchor="middle" fill="#e2e8f0" fontSize="8.5" fontFamily="monospace">BPE (EN)</text>
            <text x="39" y="64" textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="monospace">Custom Vocab</text>

            <line x1="68" y1="55" x2="90" y2="55" stroke={palette.accent} strokeWidth="1.5" />

            <rect x="90" y="20" width="66" height="70" rx="8" fill="#1e1b4b" stroke={palette.accent} strokeWidth="1.5" />
            <text x="123" y="42" textAnchor="middle" fill="#eef2ff" fontSize="8.5" fontFamily="monospace">Encoder</text>
            <text x="123" y="56" textAnchor="middle" fill="#a5b4fc" fontSize="7" fontFamily="monospace">Multi-Head</text>
            <text x="123" y="68" textAnchor="middle" fill="#a5b4fc" fontSize="7" fontFamily="monospace">Attention</text>

            <line x1="156" y1="55" x2="178" y2="55" stroke={palette.secondary} strokeWidth="1.5" />

            <rect x="178" y="20" width="66" height="70" rx="8" fill="#1e1b4b" stroke={palette.secondary} strokeWidth="1.5" />
            <text x="211" y="42" textAnchor="middle" fill="#ecfdf5" fontSize="8.5" fontFamily="monospace">Decoder</text>
            <text x="211" y="56" textAnchor="middle" fill="#6ee7b7" fontSize="7" fontFamily="monospace">Cross-Attn</text>
            <text x="211" y="68" textAnchor="middle" fill="#6ee7b7" fontSize="7" fontFamily="monospace">Beam Search</text>

            <line x1="244" y1="55" x2="262" y2="55" stroke={palette.secondary} strokeWidth="1.5" />

            <rect x="262" y="34" width="48" height="42" rx="7" fill="#0f172a" stroke={palette.secondary} strokeWidth="1.5" />
            <text x="286" y="52" textAnchor="middle" fill="#d1fae5" fontSize="8.5" fontFamily="monospace">ES Out</text>
            <text x="286" y="64" textAnchor="middle" fill="#94a3b8" fontSize="6.5" fontFamily="monospace">BLEU/COMET</text>
          </g>
        )}

        {project.diagramType === 'plm' && (
          <g>
            <rect x="12" y="34" width="76" height="42" rx="8" fill="#0f172a" stroke={palette.accent} strokeWidth="1.5" />
            <text x="50" y="52" textAnchor="middle" fill="#e2e8f0" fontSize="8.5" fontFamily="monospace">Portal Web</text>
            <text x="50" y="64" textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="monospace">JWT + Roles</text>

            <line x1="88" y1="55" x2="118" y2="55" stroke={palette.secondary} strokeWidth="1.5" />

            <rect x="118" y="24" width="84" height="62" rx="8" fill="#1e293b" stroke={palette.secondary} strokeWidth="1.5" />
            <text x="160" y="45" textAnchor="middle" fill="#f8fafc" fontSize="8.5" fontFamily="monospace">Node / Express</text>
            <text x="160" y="58" textAnchor="middle" fill="#7dd3fc" fontSize="7" fontFamily="monospace">Docker + Nginx</text>
            <text x="160" y="72" textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="monospace">Scrum (5 devs)</text>

            <line x1="202" y1="42" x2="232" y2="34" stroke={palette.accent} strokeWidth="1.4" />
            <line x1="202" y1="68" x2="232" y2="76" stroke={palette.accent} strokeWidth="1.4" />

            <rect x="232" y="18" width="76" height="30" rx="6" fill="#0f172a" stroke="#475569" />
            <text x="270" y="37" textAnchor="middle" fill="#e2e8f0" fontSize="8" fontFamily="monospace">PostgreSQL</text>

            <rect x="232" y="62" width="76" height="30" rx="6" fill="#0f172a" stroke="#475569" />
            <text x="270" y="81" textAnchor="middle" fill="#e2e8f0" fontSize="8" fontFamily="monospace">SendGrid</text>
          </g>
        )}

        {project.diagramType === 'iot' && (
          <g>
            <rect x="10" y="16" width="86" height="30" rx="6" fill="#0f172a" stroke={palette.accent} strokeWidth="1.4" />
            <text x="53" y="35" textAnchor="middle" fill="#ccfbf1" fontSize="8" fontFamily="monospace">Capacitivo</text>

            <rect x="10" y="64" width="86" height="30" rx="6" fill="#0f172a" stroke={palette.accent} strokeWidth="1.4" />
            <text x="53" y="83" textAnchor="middle" fill="#ccfbf1" fontSize="8" fontFamily="monospace">Turbidez</text>

            <line x1="96" y1="31" x2="124" y2="48" stroke={palette.accent} strokeWidth="1.4" />
            <line x1="96" y1="79" x2="124" y2="62" stroke={palette.accent} strokeWidth="1.4" />

            <rect x="124" y="28" width="82" height="54" rx="8" fill="#134e4a" stroke={palette.secondary} strokeWidth="1.5" />
            <text x="165" y="49" textAnchor="middle" fill="#fef3c7" fontSize="8.5" fontFamily="monospace">C++ Firmware</text>
            <text x="165" y="62" textAnchor="middle" fill="#99f6e4" fontSize="7" fontFamily="monospace">LCD + Onshape 3D</text>

            <line x1="206" y1="55" x2="232" y2="55" stroke={palette.secondary} strokeWidth="1.5" strokeDasharray="3 2" />

            <rect x="232" y="30" width="78" height="50" rx="8" fill="#0f172a" stroke={palette.secondary} strokeWidth="1.5" />
            <text x="271" y="52" textAnchor="middle" fill="#fde68a" fontSize="8.5" fontFamily="monospace">Node-RED</text>
            <text x="271" y="64" textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="monospace">Dashboard IoT</text>
          </g>
        )}

        {(project.diagramType === 'ml-scratch' || project.diagramType === 'bert') && (
          <g>
            <rect x="14" y="24" width="84" height="62" rx="8" fill="#0f172a" stroke={palette.accent} strokeWidth="1.5" />
            <text x="56" y="46" textAnchor="middle" fill="#e2e8f0" fontSize="8.5" fontFamily="monospace">
              {project.diagramType === 'bert' ? '8,700 Tesis' : '4,000+ Estud.'}
            </text>
            <text x="56" y="60" textAnchor="middle" fill="#a5b4fc" fontSize="7" fontFamily="monospace">
              {project.diagramType === 'bert' ? 'Web Scraping' : 'Sin scikit-learn'}
            </text>
            <text x="56" y="72" textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="monospace">
              {project.diagramType === 'bert' ? '8 Facultades' : '5-Fold CV'}
            </text>

            <line x1="98" y1="55" x2="124" y2="55" stroke={palette.accent} strokeWidth="1.5" />

            <rect x="124" y="24" width="82" height="62" rx="8" fill="#1e1b4b" stroke={palette.secondary} strokeWidth="1.5" />
            <text x="165" y="48" textAnchor="middle" fill="#ecfdf5" fontSize="8.5" fontFamily="monospace">
              {project.diagramType === 'bert' ? 'Spanish BERT' : 'LogReg / KNN'}
            </text>
            <text x="165" y="62" textAnchor="middle" fill="#6ee7b7" fontSize="7" fontFamily="monospace">
              {project.diagramType === 'bert' ? 'Fine-Tuning' : 'Trees Scratch'}
            </text>

            <line x1="206" y1="55" x2="230" y2="55" stroke={palette.secondary} strokeWidth="1.5" />

            <rect x="230" y="24" width="76" height="62" rx="8" fill="#0f172a" stroke={palette.secondary} strokeWidth="1.5" />
            <text x="268" y="49" textAnchor="middle" fill="#34d399" fontSize="13" fontWeight="bold" fontFamily="monospace">
              {project.diagramType === 'bert' ? '98%' : '89.7%'}
            </text>
            <text x="268" y="64" textAnchor="middle" fill="#cbd5e1" fontSize="7" fontFamily="monospace">
              {project.diagramType === 'bert' ? 'F1 Macro 0.88' : 'F1-Score 0.92'}
            </text>
          </g>
        )}

        {project.diagramType === 'streaming' && (
          <g>
            <rect x="14" y="30" width="80" height="50" rx="8" fill="#0f172a" stroke={palette.accent} strokeWidth="1.5" />
            <text x="54" y="52" textAnchor="middle" fill="#e2e8f0" fontSize="8.5" fontFamily="monospace">React UI</text>
            <text x="54" y="65" textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="monospace">Playlists</text>

            <line x1="94" y1="55" x2="124" y2="55" stroke={palette.secondary} strokeWidth="1.5" />

            <rect x="124" y="26" width="86" height="58" rx="8" fill="#1e293b" stroke={palette.secondary} strokeWidth="1.5" />
            <text x="167" y="48" textAnchor="middle" fill="#f8fafc" fontSize="8.5" fontFamily="monospace">Airsonic</text>
            <text x="167" y="61" textAnchor="middle" fill="#7dd3fc" fontSize="7" fontFamily="monospace">Subsonic API</text>
            <text x="167" y="73" textAnchor="middle" fill="#94a3b8" fontSize="6.5" fontFamily="monospace">Docker Compose</text>

            <line x1="210" y1="55" x2="236" y2="55" stroke={palette.accent} strokeWidth="1.5" />

            <rect x="236" y="30" width="70" height="50" rx="8" fill="#0f172a" stroke="#475569" />
            <text x="271" y="52" textAnchor="middle" fill="#e2e8f0" fontSize="8" fontFamily="monospace">HLS / DASH</text>
            <text x="271" y="65" textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="monospace">Audio Stream</text>
          </g>
        )}

        {project.diagramType === 'blockchain' && (
          <g>
            {[0, 1, 2].map((idx) => (
              <g key={idx} transform={`translate(${18 + idx * 100}, 28)`}>
                <rect width="78" height="54" rx="8" fill="#0f172a" stroke={idx === 2 ? palette.secondary : palette.accent} strokeWidth="1.5" />
                <text x="39" y="21" textAnchor="middle" fill="#f8fafc" fontSize="8.5" fontFamily="monospace">
                  Block #{idx + 1}
                </text>
                <text x="39" y="35" textAnchor="middle" fill="#5eead4" fontSize="7" fontFamily="monospace">
                  SHA-256
                </text>
                <text x="39" y="46" textAnchor="middle" fill="#94a3b8" fontSize="6.5" fontFamily="monospace">
                  {idx === 0 ? 'ECDSA Sign' : idx === 1 ? 'Mempool PoW' : 'Socket.IO'}
                </text>
                {idx < 2 && (
                  <line x1="78" y1="27" x2="100" y2="27" stroke={palette.accent} strokeWidth="1.6" />
                )}
              </g>
            ))}
          </g>
        )}

        {project.diagramType === 'compiler' && (
          <g>
            <rect x="10" y="32" width="66" height="46" rx="7" fill="#0f172a" stroke={palette.accent} strokeWidth="1.5" />
            <text x="43" y="52" textAnchor="middle" fill="#ccfbf1" fontSize="8" fontFamily="monospace">DSL Code</text>
            <text x="43" y="64" textAnchor="middle" fill="#94a3b8" fontSize="6.5" fontFamily="monospace">Algoritmia</text>

            <line x1="76" y1="55" x2="98" y2="55" stroke={palette.accent} strokeWidth="1.5" />

            <rect x="98" y="26" width="84" height="58" rx="8" fill="#134e4a" stroke={palette.secondary} strokeWidth="1.5" />
            <text x="140" y="48" textAnchor="middle" fill="#fef3c7" fontSize="8.5" fontFamily="monospace">ANTLR4</text>
            <text x="140" y="61" textAnchor="middle" fill="#99f6e4" fontSize="7" fontFamily="monospace">AST + Python</text>
            <text x="140" y="73" textAnchor="middle" fill="#cbd5e1" fontSize="6.5" fontFamily="monospace">Flask + Docker</text>

            <line x1="182" y1="42" x2="214" y2="34" stroke={palette.secondary} strokeWidth="1.4" />
            <line x1="182" y1="68" x2="214" y2="76" stroke={palette.secondary} strokeWidth="1.4" />

            <rect x="214" y="18" width="94" height="30" rx="6" fill="#0f172a" stroke="#475569" />
            <text x="261" y="37" textAnchor="middle" fill="#e2e8f0" fontSize="8" fontFamily="monospace">Partitura (PDF)</text>

            <rect x="214" y="62" width="94" height="30" rx="6" fill="#0f172a" stroke="#475569" />
            <text x="261" y="81" textAnchor="middle" fill="#e2e8f0" fontSize="8" fontFamily="monospace">Audio (MIDI/WAV)</text>
          </g>
        )}
      </svg>
    </div>
  );
}
