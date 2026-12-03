import { motion } from 'framer-motion';
import {
  Activity,
  Cpu,
  Droplets,
  Languages,
  Lock,
  Music,
  Pause,
  Play,
  QrCode,
  ShieldCheck,
  Terminal,
  Wrench,
} from 'lucide-react';
import { useState } from 'react';
import type { Locale, ProjectItem } from '../types';

interface ProjectInteractivePreviewProps {
  project: ProjectItem;
  locale: Locale;
}

const BIOASSET_ITEMS = [
  {
    code: 'QR-BIO-014',
    name: 'Monitor Multiparámetro',
    sede: 'Sede Principal · UCI',
    status: 'Operativo',
    badge: 'bg-emerald-500/20 text-emerald-300',
    nextMaint: 'En 18 días',
  },
  {
    code: 'QR-BIO-008',
    name: 'Ventilador Mecánico',
    sede: 'Sede Principal · Emergencias',
    status: 'En mantenimiento',
    badge: 'bg-amber-400/20 text-amber-300',
    nextMaint: 'En curso (SendGrid enviado)',
  },
  {
    code: 'QR-BIO-021',
    name: 'Desfibrilador Bifásico',
    sede: 'Sede Sur · Quirófano',
    status: 'Mantenimiento vencido',
    badge: 'bg-rose-500/20 text-rose-300',
    nextMaint: 'Alerta RabbitMQ activa',
  },
];

function BioassetPreview({ locale }: { locale: Locale }) {
  const [itemIdx, setItemIdx] = useState(0);
  const current = BIOASSET_ITEMS[itemIdx];

  return (
    <div className="bg-[#121210] p-4 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-500/20 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-400/20 font-display text-xs font-extrabold text-amber-300">
            C+
          </span>
          <div>
            <p className="font-display text-xs font-extrabold text-white">Creo+ · BIOASSET</p>
            <p className="font-mono text-[10px] text-amber-300/80">
              .NET 8 Microservicios · Nginx · RabbitMQ · RBAC
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setItemIdx((prev) => (prev + 1) % BIOASSET_ITEMS.length)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/45 bg-amber-400/15 px-2.5 py-1 font-mono text-[10px] font-bold text-amber-200 transition hover:bg-amber-400/25"
        >
          <QrCode className="h-3.5 w-3.5" />
          {locale === 'es' ? 'Escanear QR' : 'Scan QR'}
        </button>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-2 text-center">
        {[
          { label: 'Total', value: '25', color: 'text-amber-300' },
          { label: 'Operativos', value: '20', color: 'text-emerald-300' },
          { label: 'Mant.', value: '2', color: 'text-sky-300' },
          { label: 'Alertas', value: '4', color: 'text-rose-300' },
        ].map((kpi) => (
          <div key={kpi.label} className="rounded-xl border border-white/10 bg-white/5 p-2">
            <p className={`font-display text-sm font-extrabold ${kpi.color}`}>{kpi.value}</p>
            <p className="font-mono text-[9px] text-slate-400">{kpi.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-white/10 bg-[#1a1915] p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[10px] text-amber-300">{current.code}</p>
            <p className="font-display text-xs font-bold text-white">{current.name}</p>
            <p className="text-[11px] text-slate-400">{current.sede}</p>
          </div>
          <span className={`rounded-lg px-2 py-0.5 font-mono text-[10px] font-bold ${current.badge}`}>
            {current.status}
          </span>
        </div>
        <p className="mt-2 font-mono text-[10px] text-emerald-300/90">
          ✦ {current.nextMaint}
        </p>
      </div>
    </div>
  );
}

const TRANSFORMER_SAMPLES = [
  {
    en: 'The old Soviet Union played the sanctions game as well — for example, against China, Albania, and Yugoslavia.',
    tokens: "['The', 'Ġold', 'ĠSoviet', 'ĠUnion', 'Ġplayed', 'Ġthe', 'Ġsanctions', 'Ġgame', ...]",
    esBeam:
      'La antigua Unión Soviética practicó también el juego de las sanciones: por ejemplo, contra China, Albania y Yugoslavia.',
    esGreedy:
      'La vieja Unión Soviética jugó el juego de sanciones también, por ejemplo contra China, Albania y Yugoslavia.',
  },
  {
    en: 'Distributed microservices improve fault isolation and scalability in clinical platforms.',
    tokens: "['Dist', 'ributed', 'Ġmicro', 'services', 'Ġimprove', 'Ġfault', 'Ġisolation', ...]",
    esBeam:
      'Los microservicios distribuidos mejoran el aislamiento de fallos y la escalabilidad en plataformas clínicas.',
    esGreedy:
      'Microservicios distribuidos mejoran aislamiento de fallos y escalabilidad en plataformas clínicas.',
  },
];

function TransformerPreview({ locale }: { locale: Locale }) {
  const [sampleIdx, setSampleIdx] = useState(0);
  const [beam, setBeam] = useState(true);
  const sample = TRANSFORMER_SAMPLES[sampleIdx];

  return (
    <div className="bg-[#0e111a] p-4 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-500/20 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-300">
            <Languages className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-xs font-extrabold text-white">
              Transformer EN→ES (100% desde cero)
            </p>
            <p className="font-mono text-[10px] text-indigo-300/80">
              OPUS-100 + Europarl · Custom BPE · Mixed Precision GPU
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSampleIdx((i) => (i + 1) % TRANSFORMER_SAMPLES.length)}
            className="rounded-lg border border-white/15 bg-white/5 px-2 py-1 font-mono text-[10px] font-bold text-slate-200 hover:border-indigo-400"
          >
            {locale === 'es' ? `Ejemplo ${sampleIdx + 1}/2` : `Sample ${sampleIdx + 1}/2`}
          </button>
          <button
            type="button"
            onClick={() => setBeam((b) => !b)}
            className="rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-2 py-1 font-mono text-[10px] font-bold text-emerald-300"
          >
            {beam ? 'Beam Search (k=4)' : 'Greedy Decode'}
          </button>
        </div>
      </div>

      <div className="mt-3 space-y-2.5">
        <div className="rounded-xl border border-white/10 bg-black/30 p-2.5">
          <p className="font-mono text-[10px] text-slate-400">EN INPUT</p>
          <p className="mt-1 text-xs text-slate-200">{sample.en}</p>
          <p className="mt-1.5 truncate font-mono text-[10px] text-indigo-300">{sample.tokens}</p>
        </div>

        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-2.5">
          <div className="flex items-center justify-between font-mono text-[10px]">
            <span className="font-bold text-emerald-300">ES OUTPUT</span>
            <span className="text-slate-300">SacreBLEU · chrF · COMET</span>
          </div>
          <p className="mt-1 text-xs font-medium text-white">
            {beam ? sample.esBeam : sample.esGreedy}
          </p>
        </div>
      </div>
    </div>
  );
}

const HIRAOKA_TICKETS = [
  {
    id: '#HS-2041',
    product: 'Smart TV OLED 55"',
    stage: 'En Reparación',
    role: 'Técnico Senior',
    color: 'bg-amber-500/20 text-amber-300',
    email: 'Alerta SendGrid: Repuesto instalado',
  },
  {
    id: '#HS-2038',
    product: 'Refrigeradora Inverter',
    stage: 'Listo para entrega',
    role: 'Control de Calidad',
    color: 'bg-emerald-500/20 text-emerald-300',
    email: 'Alerta SendGrid: Cliente notificado ✓',
  },
  {
    id: '#HS-2029',
    product: 'Laptop Gaming 16"',
    stage: 'Diagnóstico',
    role: 'Recepción Post-Venta',
    color: 'bg-rose-500/20 text-rose-300',
    email: 'Ticket registrado con JWT + RBAC',
  },
];

function HiraokaPreview({ locale }: { locale: Locale }) {
  const [ticketIdx, setTicketIdx] = useState(0);
  const ticket = HIRAOKA_TICKETS[ticketIdx];

  return (
    <div className="bg-[#161012] p-4 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-red-500/25 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#CC0000] text-white">
            <Wrench className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="font-display text-xs font-extrabold text-white">
              Hiraoka Services · Portal PLM
            </p>
            <p className="font-mono text-[10px] text-red-300/90">
              Node.js · PostgreSQL · Docker · Nginx · Scrum (5 devs)
            </p>
          </div>
        </div>
        <span className="rounded-md bg-[#CC0000]/20 px-2 py-0.5 font-mono text-[10px] font-bold text-red-300">
          RBAC Activo
        </span>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {HIRAOKA_TICKETS.map((t, idx) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTicketIdx(idx)}
            className={`rounded-xl border p-2.5 text-left transition ${
              ticketIdx === idx
                ? 'border-[#CC0000] bg-[#CC0000]/15'
                : 'border-white/10 bg-white/5 hover:border-white/25'
            }`}
          >
            <p className="font-mono text-[10px] font-bold text-red-300">{t.id}</p>
            <p className="mt-0.5 truncate font-display text-xs font-bold text-white">{t.product}</p>
            <p className="mt-1 font-mono text-[10px] text-slate-400">{t.stage}</p>
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/30 px-3 py-2.5">
        <div>
          <p className="font-mono text-[10px] text-slate-400">
            {locale === 'es' ? `Responsable: ${ticket.role}` : `Owner: ${ticket.role}`}
          </p>
          <p className="font-mono text-[11px] font-semibold text-emerald-300">{ticket.email}</p>
        </div>
        <span className={`rounded-lg px-2.5 py-1 font-mono text-[10px] font-bold ${ticket.color}`}>
          {ticket.stage}
        </span>
      </div>
    </div>
  );
}

const GLACIAGUA_BASINS = [
  {
    id: 'quillcay',
    name: 'Quillcay (Huaraz)',
    seca: { score: 88, level: 'Alto', ph: '4.1 ± 0.52' },
    humeda: { score: 94, level: 'Alto', ph: '3.9 ± 0.56' },
    metals: 'Fe: 4.8 mg/L · Al: 3.2 mg/L',
    pop: '125,000 hab.',
  },
  {
    id: 'pachacoto',
    name: 'Pachacoto',
    seca: { score: 58, level: 'Medio', ph: '5.4 ± 0.16' },
    humeda: { score: 74, level: 'Alto', ph: '4.9 ± 0.24' },
    metals: 'Fe: 2.1 mg/L · Mn: 0.6 mg/L',
    pop: 'Comunidades rurales',
  },
  {
    id: 'canray',
    name: 'Canray Chico',
    seca: { score: 46, level: 'Medio', ph: '5.9 ± 0.14' },
    humeda: { score: 60, level: 'Medio', ph: '5.5 ± 0.19' },
    metals: 'Fe: 1.3 mg/L · Al: 0.8 mg/L',
    pop: 'Microcuenca agrícola',
  },
];

function GlaciAguaPreview({ locale }: { locale: Locale }) {
  const [lang, setLang] = useState<'es' | 'qu'>('es');
  const [season, setSeason] = useState<'seca' | 'humeda'>('humeda');
  const [basinIdx, setBasinIdx] = useState(0);
  const basin = GLACIAGUA_BASINS[basinIdx];
  const current = basin[season];

  const riskColor =
    current.level === 'Alto'
      ? 'border-rose-500/40 bg-rose-500/15 text-rose-300'
      : 'border-amber-400/40 bg-amber-400/15 text-amber-300';

  return (
    <div className="bg-[#0b1520] p-4 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-500/20 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-sky-300">
            <Droplets className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-xs font-extrabold text-white">GlaciAgua</p>
            <p className="font-mono text-[10px] text-sky-300">
              {lang === 'qu'
                ? 'Ritikuna yaku rikapana (Quechua Áncash)'
                : 'Alerta Temprana DAR · Cordillera Blanca'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setLang((prev) => (prev === 'es' ? 'qu' : 'es'))}
            className="rounded-lg border border-sky-400/40 bg-sky-500/15 px-2 py-1 font-mono text-[10px] font-bold text-sky-200 transition hover:bg-sky-500/25"
          >
            {lang === 'es' ? 'Castellano ⇄ Quechua' : 'Quechua ⇄ Castellano'}
          </button>
          <button
            type="button"
            onClick={() => setSeason((prev) => (prev === 'seca' ? 'humeda' : 'seca'))}
            className="rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-2 py-1 font-mono text-[10px] font-bold text-emerald-200 transition hover:bg-emerald-500/25"
          >
            {season === 'humeda'
              ? locale === 'es'
                ? 'Temporada: Húmeda'
                : 'Season: Wet'
              : locale === 'es'
                ? 'Temporada: Seca'
                : 'Season: Dry'}
          </button>
        </div>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-12">
        <div className="space-y-1.5 sm:col-span-5">
          <p className="font-mono text-[10px] uppercase text-slate-400">
            {lang === 'qu' ? 'Mayukuna (Cuencas)' : 'Cuencas piloto'}
          </p>
          {GLACIAGUA_BASINS.map((b, idx) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setBasinIdx(idx)}
              className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                basinIdx === idx
                  ? 'border-sky-400 bg-sky-500/20 text-white'
                  : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25'
              }`}
            >
              <span>{b.name}</span>
              <span className="font-mono text-[10px] text-sky-300">{b[season].score}/100</span>
            </button>
          ))}
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#102030] p-3.5 sm:col-span-7">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-display text-sm font-extrabold text-white">{basin.name}</p>
              <p className="text-[11px] text-slate-400">{basin.pop}</p>
            </div>
            <span className={`rounded-lg border px-2 py-0.5 font-mono text-[10px] font-bold ${riskColor}`}>
              Riesgo {current.level} · {current.score}
            </span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-black/25 p-2.5">
              <p className="font-mono text-[10px] text-slate-400">pH Predicho (RF-300)</p>
              <p className="mt-0.5 font-mono text-sm font-bold text-sky-300">{current.ph}</p>
            </div>
            <div className="rounded-xl bg-black/25 p-2.5">
              <p className="font-mono text-[10px] text-slate-400">Metales dominantes</p>
              <p className="mt-0.5 font-mono text-[11px] font-semibold text-amber-300">{basin.metals}</p>
            </div>
          </div>

          <p className="mt-2.5 font-mono text-[10px] text-emerald-300/90">
            {lang === 'qu'
              ? '✦ Wiyay: Yaku rikapana willakuy · Offline PWA listo'
              : '✦ Atenuación por bofedal (α = 0.65) · Offline PWA + Oficios JASS'}
          </p>
        </div>
      </div>
    </div>
  );
}

function BlockchainPreview({ locale }: { locale: Locale }) {
  const [mempool, setMempool] = useState([
    { from: '0xA9f...12', to: '0x3C4...8e', amount: '12.5 COIN' },
  ]);
  const [blocks, setBlocks] = useState([
    { id: 1, hash: '0000a8f2c9e1...4b7d', txCount: 2 },
    { id: 2, hash: '00004d19be04...9f21', txCount: 1 },
  ]);
  const [status, setStatus] = useState('(EN VIVO)');

  const addSignedTx = () => {
    const rand = Math.floor(Math.random() * 90 + 10);
    setMempool((prev) => [
      ...prev.slice(-2),
      { from: `0xV${rand}...e4`, to: `0x9B${rand}...1a`, amount: `${(rand / 4).toFixed(1)} COIN` },
    ]);
    setStatus('TX FIRMADA (ECDSA)');
  };

  const mineBlock = () => {
    const nextId = blocks[blocks.length - 1].id + 1;
    const hex = Math.random().toString(16).slice(2, 10);
    setBlocks((prev) => [
      ...prev.slice(-2),
      { id: nextId, hash: `0000${hex}...${nextId}f`, txCount: Math.max(1, mempool.length) },
    ]);
    setMempool([]);
    setStatus(`¡NUEVO BLOQUE #${nextId}!`);
  };

  return (
    <div className="bg-[#0a0e1a] p-4 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f7931a]/20 text-[#f7931a]">
            <Lock className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-xs font-extrabold text-white">
              Blockchain Simulator — ECDSA & PoW
            </p>
            <p className="font-mono text-[10px] text-slate-400">SECP256k1 · SHA-256 · Socket.IO</p>
          </div>
        </div>
        <span className="rounded-full bg-[#10b981]/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#10b981]">
          ● {status}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={addSignedTx}
          className="rounded-xl border border-[#f7931a]/50 bg-[#f7931a]/15 px-3 py-1.5 font-mono text-[11px] font-bold text-[#ffa726] transition hover:bg-[#f7931a]/25"
        >
          + {locale === 'es' ? 'Firmar TX (ECDSA)' : 'Sign TX (ECDSA)'}
        </button>
        <button
          type="button"
          onClick={mineBlock}
          className="rounded-xl border border-[#10b981]/50 bg-[#10b981]/20 px-3 py-1.5 font-mono text-[11px] font-bold text-[#34d399] transition hover:bg-[#10b981]/30"
        >
          {locale === 'es' ? 'Minar Bloque (PoW)' : 'Mine Block (PoW)'}
        </button>
        <span className="ml-auto self-center font-mono text-[10px] text-slate-400">
          Mempool: {mempool.length} tx
        </span>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {blocks.map((block) => (
          <motion.div
            key={block.id}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-xl border border-[#2d3748] bg-[#141b2d] p-2.5"
          >
            <div className="flex items-center justify-between font-mono text-[10px]">
              <span className="font-bold text-[#f7931a]">Block #{block.id}</span>
              <span className="text-[#10b981]">{block.txCount} tx</span>
            </div>
            <p className="mt-1 truncate font-mono text-[10px] text-slate-300">{block.hash}</p>
            <p className="mt-1 font-mono text-[9px] text-slate-500">PoW Verified ✓</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const ALGORITMIA_PRESETS = [
  {
    name: 'Torres de Hanoi',
    code: `Main |:\n  src <- {C D E F G}\n  HanoiRec 5 src dst aux\n:|\nHanoiRec n src dst aux |:\n  (:) note\n:|`,
    notes: ['C4', 'D4', 'E4', 'F4', 'G4', 'E4', 'C4'],
    console: 'ANTLR4 OK · 31 movimientos -> partitura.pdf + audio.wav',
  },
  {
    name: 'Arpegio Mayor',
    code: `Main |:\n  chord <- {C E G C5}\n  while #chord > 0 |:\n    (:) chord[1]\n  :|\n:|`,
    notes: ['C4', 'E4', 'G4', 'C5', 'G4', 'E4'],
    console: 'ANTLR4 OK · 6 notas sintetizadas -> musica.midi + audio.wav',
  },
];

function AlgoritmiaPreview({ locale }: { locale: Locale }) {
  const [presetIdx, setPresetIdx] = useState(0);
  const preset = ALGORITMIA_PRESETS[presetIdx];

  return (
    <div className="bg-[#0f172a] p-4 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#bd93f9]/20 text-[#bd93f9]">
            <Terminal className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-xs font-extrabold text-white">Algoritmia Studio Pro</p>
            <p className="font-mono text-[10px] text-slate-400">ANTLR4 · Python · Dracula IDE</p>
          </div>
        </div>
        <div className="flex gap-1.5">
          {ALGORITMIA_PRESETS.map((p, idx) => (
            <button
              key={p.name}
              type="button"
              onClick={() => setPresetIdx(idx)}
              className={`rounded-lg px-2.5 py-1 font-mono text-[10px] font-bold transition ${
                presetIdx === idx
                  ? 'bg-[#ff79c6] text-slate-950'
                  : 'border border-slate-700 text-slate-300 hover:border-slate-500'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-12">
        <pre className="overflow-x-auto rounded-xl border border-slate-700 bg-[#1e293b] p-3 font-mono text-[11px] leading-relaxed text-[#50fa7b] sm:col-span-7">
          {preset.code}
        </pre>

        <div className="flex flex-col justify-between gap-2 sm:col-span-5">
          <div className="rounded-xl border border-slate-700 bg-slate-950 p-3">
            <p className="font-mono text-[10px] text-slate-400">
              {locale === 'es' ? 'PARTITURA GENERADA' : 'GENERATED NOTES'}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {preset.notes.map((n, i) => (
                <span
                  key={`${n}-${i}`}
                  className="rounded-md bg-[#bd93f9]/20 px-2 py-0.5 font-mono text-[11px] font-bold text-[#bd93f9]"
                >
                  ♪ {n}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-emerald-500/30 bg-slate-950 px-3 py-2 font-mono text-[10px] text-emerald-400">
            ✓ {preset.console}
          </div>
        </div>
      </div>
    </div>
  );
}

function SafefryPreview({ locale }: { locale: Locale }) {
  const [cycles, setCycles] = useState(3);
  const capacitive = (42 + cycles * 6.4).toFixed(1);
  const turbidity = Math.round(120 + cycles * 85);
  const status =
    cycles <= 3
      ? { text: 'ACEITE APTO', color: 'text-emerald-300', badge: 'bg-emerald-500/20 text-emerald-300' }
      : cycles <= 5
        ? { text: 'PRECAUCION', color: 'text-amber-300', badge: 'bg-amber-500/20 text-amber-300' }
        : { text: 'NO APTO - CAMBIAR', color: 'text-rose-300', badge: 'bg-rose-500/20 text-rose-300' };

  return (
    <div className="bg-[#0e1613] p-4 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-900/60 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
            <Cpu className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-xs font-extrabold text-white">
              Safefry · Node-RED IoT & LCD
            </p>
            <p className="font-mono text-[10px] text-emerald-300/80">
              PlatformIO C++ · Onshape 3D · KIWIE Silver Prize
            </p>
          </div>
        </div>
        <span className={`rounded-lg px-2.5 py-0.5 font-mono text-[10px] font-bold ${status.badge}`}>
          {status.text}
        </span>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-12">
        <div className="rounded-xl border-2 border-emerald-700/70 bg-[#153320] p-3 font-mono text-xs text-[#9ef5b2] shadow-inner sm:col-span-6">
          <p className="text-[10px] opacity-75">LCD 16×2 · SAFEFRY v1</p>
          <p className="mt-1.5 font-bold">CAP: {capacitive} pF</p>
          <p className="font-bold">TURB: {turbidity} NTU</p>
          <p className={`mt-1 text-[11px] font-bold ${status.color}`}>&gt; {status.text}</p>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/5 p-3 sm:col-span-6">
          <label className="font-mono text-[11px] text-slate-300">
            {locale === 'es' ? `Ciclos de fritura simulados: ${cycles}` : `Simulated fry cycles: ${cycles}`}
          </label>
          <input
            type="range"
            min={1}
            max={8}
            value={cycles}
            onChange={(e) => setCycles(Number(e.target.value))}
            className="my-2 w-full accent-emerald-400"
          />
          <p className="font-mono text-[10px] text-slate-400">
            {locale === 'es'
              ? 'Desliza para simular degradación dieléctrica y partículas.'
              : 'Slide to simulate dielectric degradation and turbidity.'}
          </p>
        </div>
      </div>
    </div>
  );
}

const DROPOUT_MODELS = [
  { name: 'Regresión Logística', acc: '89.7%', f1: '0.92', best: true, bar: 90 },
  { name: 'KNN (k-Vecinos)', acc: '85.4%', f1: '0.87', best: false, bar: 85 },
  { name: 'Árbol de Decisión', acc: '84.1%', f1: '0.86', best: false, bar: 84 },
];

function DropoutPreview({ locale }: { locale: Locale }) {
  const [selected, setSelected] = useState(0);
  const model = DROPOUT_MODELS[selected];

  return (
    <div className="bg-[#0d1418] p-4 text-slate-100">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
            <Activity className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-xs font-extrabold text-white">
              Early Warning System · +4,000 Estudiantes
            </p>
            <p className="font-mono text-[10px] text-slate-400">
              Implementado desde cero sin scikit-learn · 5-Fold CV
            </p>
          </div>
        </div>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {DROPOUT_MODELS.map((m, idx) => (
          <button
            key={m.name}
            type="button"
            onClick={() => setSelected(idx)}
            className={`rounded-xl border p-2.5 text-left transition ${
              selected === idx
                ? 'border-emerald-400 bg-emerald-500/15'
                : 'border-white/10 bg-white/5 hover:border-white/25'
            }`}
          >
            <p className="font-display text-xs font-bold text-white">{m.name}</p>
            <p className="mt-1 font-mono text-sm font-extrabold text-emerald-300">{m.acc}</p>
            <p className="font-mono text-[10px] text-slate-400">F1-Score: {m.f1}</p>
          </button>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-white/10 bg-black/25 p-3">
        <div className="flex items-center justify-between font-mono text-[11px]">
          <span className="text-slate-300">
            {model.name} {model.best ? '✦ Mejor modelo' : ''}
          </span>
          <span className="font-bold text-emerald-300">
            {locale === 'es' ? `Exactitud ${model.acc}` : `Accuracy ${model.acc}`}
          </span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 transition-all duration-300"
            style={{ width: `${model.bar}%` }}
          />
        </div>
      </div>
    </div>
  );
}

const BERT_SAMPLES = [
  {
    title: 'Factores asociados a la adherencia terapéutica en pacientes crónicos...',
    faculty: 'Medicina',
    tfidf: 93,
    bert: 99,
  },
  {
    title: 'Diseño de arquitectura de microservicios para trazabilidad hospitalaria...',
    faculty: 'Ciencias e Ingeniería',
    tfidf: 91,
    bert: 98,
  },
  {
    title: 'Evaluación serológica en ganado bovino de zonas altoandinas...',
    faculty: 'Medicina Veterinaria',
    tfidf: 95,
    bert: 99,
  },
];

function BertPreview() {
  const [sampleIdx, setSampleIdx] = useState(0);
  const [useBert, setUseBert] = useState(true);
  const sample = BERT_SAMPLES[sampleIdx];
  const conf = useBert ? sample.bert : sample.tfidf;

  return (
    <div className="bg-[#0e1513] p-4 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-500/20 text-teal-300">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-xs font-extrabold text-white">
              Clasificador de Tesis UPCH (~8,700 registros · 8 facultades)
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setUseBert((v) => !v)}
          className="rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-1 font-mono text-[10px] font-bold text-emerald-300"
        >
          {useBert ? 'Modelo: Spanish BERT (98%)' : 'Modelo: TF-IDF + LogReg (94%)'}
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {BERT_SAMPLES.map((s, idx) => (
          <button
            key={s.faculty}
            type="button"
            onClick={() => setSampleIdx(idx)}
            className={`rounded-lg px-2.5 py-1 font-mono text-[10px] font-bold transition ${
              sampleIdx === idx
                ? 'bg-emerald-400 text-slate-950'
                : 'border border-white/10 bg-white/5 text-slate-300'
            }`}
          >
            Tesis #{idx + 1}
          </button>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-white/10 bg-black/25 p-3">
        <p className="text-xs italic text-slate-300">“{sample.title}”</p>
        <div className="mt-2.5 flex items-center justify-between font-mono text-xs">
          <span className="font-bold text-emerald-300">→ Facultad: {sample.faculty}</span>
          <span className="text-slate-300">Confianza: {conf}%</span>
        </div>
      </div>
    </div>
  );
}

const LEMONADE_TRACKS = [
  { title: 'Midnight Code Session', artist: 'Airsonic Library', duration: '3:42' },
  { title: 'Subsonic Stream Mix', artist: 'Docker Compose Radio', duration: '4:15' },
  { title: 'HLS Adaptive Chill', artist: 'Networks Lab', duration: '2:58' },
];

function LemonadePreview() {
  const [trackIdx, setTrackIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [protocol, setProtocol] = useState<'Subsonic API' | 'HLS' | 'MPEG-DASH'>('Subsonic API');

  return (
    <div className="bg-[#101815] p-4 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-400/20 text-amber-300">
            <Music className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-xs font-extrabold text-white">Lemonade Music</p>
            <p className="font-mono text-[10px] text-amber-200/80">Airsonic · React · Docker</p>
          </div>
        </div>
        <div className="flex gap-1">
          {(['Subsonic API', 'HLS', 'MPEG-DASH'] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setProtocol(p)}
              className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${
                protocol === p
                  ? 'bg-amber-300 text-slate-950'
                  : 'border border-white/10 text-slate-400'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 space-y-1.5">
        {LEMONADE_TRACKS.map((t, idx) => (
          <button
            key={t.title}
            type="button"
            onClick={() => {
              setTrackIdx(idx);
              setPlaying(true);
            }}
            className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition ${
              trackIdx === idx
                ? 'border-amber-300/50 bg-amber-300/15 text-white'
                : 'border-white/5 bg-white/5 text-slate-300 hover:border-white/20'
            }`}
          >
            <span className="font-semibold">
              {trackIdx === idx && playing ? '▶ ' : ''}
              {t.title} <span className="font-normal text-slate-400">· {t.artist}</span>
            </span>
            <span className="font-mono text-[10px] text-slate-400">{t.duration}</span>
          </button>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between rounded-xl bg-black/30 px-3 py-2">
        <button
          type="button"
          onClick={() => setPlaying((v) => !v)}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-amber-300"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {playing ? 'Streaming via ' : 'Paused · '}
          {protocol}
        </button>
        <span className="font-mono text-[10px] text-emerald-300">256 kbps · Docker OK</span>
      </div>
    </div>
  );
}

const PREVIEW_HEADER_LABEL: Record<string, string> = {
  glaciagua: 'glaciagua.lat · Vista interactiva',
  bioasset: 'creo.bioasset.pe · Dashboard interactivo',
  'transformer-translator': 'Transformer_(Traductor).ipynb · Demo BPE',
  'hiraoka-plm': 'hiraoka-services · Portal PLM',
  safefry: 'safefry-iot · Simulador LCD + Node-RED',
  'student-dropout': 'dropout-ml · Comparador interactivo',
  'upch-theses-bert': 'upch-bert-classifier · Demo interactiva',
  lemonade: 'lemonade-streaming · Reproductor Airsonic',
  'blockchain-sim': 'blockchain-sim.onrender.com · Simulador PoW',
  algoritmia: 'algoritmia-studio.onrender.com · IDE ANTLR4',
};

export function ProjectInteractivePreview({ project, locale }: ProjectInteractivePreviewProps) {
  const [showCapture, setShowCapture] = useState(false);
  const headerLabel = PREVIEW_HEADER_LABEL[project.id] ?? project.title[locale];

  return (
    <div className="mt-4 overflow-hidden rounded-2xl border border-[#24362c] bg-[#0b120e] shadow-inner">
      {/* Unified App Window Chrome for ALL 10 Projects */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#111b15] px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#34d399]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#86efac]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#fde68a]" />
        </div>
        <span className="truncate px-2 font-mono text-[10px] font-semibold text-[#98b8a6]">
          {headerLabel}
        </span>

        {project.screenshotUrl ? (
          <button
            type="button"
            onClick={() => setShowCapture((prev) => !prev)}
            className="rounded-md border border-[#34d399]/40 bg-[#34d399]/15 px-2 py-0.5 font-mono text-[9px] font-bold text-[#6ee7b7] transition hover:bg-[#34d399]/25"
          >
            {showCapture
              ? locale === 'es'
                ? 'Ver interactivo'
                : 'Interactive'
              : locale === 'es'
                ? 'Ver captura'
                : 'Screenshot'}
          </button>
        ) : (
          <span className="rounded-md bg-[#34d399]/15 px-2 py-0.5 font-mono text-[9px] font-bold text-[#6ee7b7]">
            {locale === 'es' ? 'Interactivo' : 'Interactive'}
          </span>
        )}
      </div>

      {/* Default: ALL 10 Projects Render Their Unified Interactive Preview */}
      {showCapture && project.screenshotUrl ? (
        <img
          src={project.screenshotUrl}
          alt={project.title[locale]}
          className="max-h-[340px] w-full bg-[#0c120f] object-cover object-top"
        />
      ) : project.id === 'glaciagua' ? (
        <GlaciAguaPreview locale={locale} />
      ) : project.id === 'bioasset' ? (
        <BioassetPreview locale={locale} />
      ) : project.id === 'transformer-translator' ? (
        <TransformerPreview locale={locale} />
      ) : project.id === 'hiraoka-plm' ? (
        <HiraokaPreview locale={locale} />
      ) : project.id === 'blockchain-sim' ? (
        <BlockchainPreview locale={locale} />
      ) : project.id === 'algoritmia' ? (
        <AlgoritmiaPreview locale={locale} />
      ) : project.id === 'safefry' ? (
        <SafefryPreview locale={locale} />
      ) : project.id === 'student-dropout' ? (
        <DropoutPreview locale={locale} />
      ) : project.id === 'upch-theses-bert' ? (
        <BertPreview />
      ) : (
        <LemonadePreview />
      )}
    </div>
  );
}
