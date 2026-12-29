import { useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

const sampleBootstrapIcons = [
  'bi-speedometer2', 'bi-envelope-open', 'bi-chat-dots', 'bi-calendar-week',
  'bi-people', 'bi-person-circle', 'bi-gear', 'bi-bell',
  'bi-search', 'bi-bag-check', 'bi-cash', 'bi-currency-dollar',
  'bi-graph-up', 'bi-bar-chart', 'bi-pie-chart', 'bi-map',
  'bi-card-heading', 'bi-card-image', 'bi-table', 'bi-columns',
  'bi-check-circle', 'bi-exclamation-circle', 'bi-info-circle', 'bi-x-circle',
  'bi-trash', 'bi-pencil-square', 'bi-download', 'bi-upload',
  'bi-star', 'bi-heart', 'bi-bookmark', 'bi-shield-check',
  'bi-lock', 'bi-unlock', 'bi-globe', 'bi-lightning',
];

export function IconsPage({ mode }: { mode: 'bootstrap' | 'fa' }) {
  const [search, setSearch] = useState('');
  const [copied, setCopied] = useState<string | null>(null);

  const list = sampleBootstrapIcons.filter((ic) =>
    ic.toLowerCase().includes(search.toLowerCase())
  );

  const copyIcon = (name: string) => {
    navigator.clipboard?.writeText(name).catch(() => {});
    setCopied(name);
    window.setTimeout(() => setCopied(null), 1500);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-[1.5rem] font-semibold text-[#222d33] dark:text-white">
          {mode === 'bootstrap' ? 'Bootstrap Icons' : 'Icon Directory'}
        </h3>
        <div className="flex items-center gap-3">
          {copied && <span className="text-xs text-[#32936f] font-medium">Copied {copied}</span>}
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter icons..."
            className="h-9 px-3 text-sm rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-white dark:bg-[#2b3047] text-[#222d33] dark:text-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-4">
        {list.map((ic) => (
          <button
            key={ic}
            type="button"
            onClick={() => copyIcon(ic)}
            className="silk-card p-5 flex flex-col items-center gap-2.5 hover:border-[#2274a5] transition-colors cursor-pointer"
          >
            <i className={`bi ${ic} text-2xl text-[#2274a5]`} />
            <span className="text-xs text-[#6d6b77] dark:text-[#c5c8d8] truncate w-full text-center">
              {ic.replace('bi-', '')}
            </span>
          </button>
        ))}
      </div>
    </motion.div>
  );
}

const offices = [
  { name: 'San Francisco HQ', coords: '37.7749° N, 122.4194° W', x: 22, y: 42, team: '148 employees' },
  { name: 'London Studio', coords: '51.5072° N, 0.1276° W', x: 48, y: 31, team: '64 employees' },
  { name: 'Tokyo Office', coords: '35.6762° N, 139.6503° E', x: 81, y: 43, team: '52 employees' },
  { name: 'Mumbai Hub', coords: '19.0760° N, 72.8777° E', x: 67, y: 54, team: '89 employees' },
];

export function LeafletPage() {
  const [selected, setSelected] = useState(offices[0]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h3 className="text-[1.5rem] font-semibold text-[#222d33] dark:text-white">Leaflet Map</h3>
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        <div className="silk-card p-4 space-y-2">
          <h5 className="text-sm font-semibold text-[#222d33] dark:text-white px-2 mb-2">Locations</h5>
          {offices.map((o) => (
            <button
              key={o.name}
              type="button"
              onClick={() => setSelected(o)}
              className={`w-full text-start px-3 py-2.5 rounded-md text-sm transition-colors cursor-pointer ${
                selected.name === o.name
                  ? 'bg-[#2274a5] text-white'
                  : 'hover:bg-[#ecf2f9] dark:hover:bg-white/10 text-[#222d33] dark:text-white'
              }`}
            >
              <div className="font-medium">{o.name}</div>
              <div className={`text-xs ${selected.name === o.name ? 'text-white/80' : 'text-[#6d6b77]'}`}>
                {o.team}
              </div>
            </button>
          ))}
        </div>

        <div className="xl:col-span-3 silk-card overflow-hidden relative min-h-[400px] bg-[#dbeaf3] dark:bg-[#1e2638] p-6">
          {/* Clean offline SVG grid + continent contours */}
          <svg viewBox="0 0 100 60" className="w-full h-full min-h-[360px]" preserveAspectRatio="xMidYMid slice">
            <defs>
              <pattern id="mapGrid" width="8" height="8" patternUnits="userSpaceOnUse">
                <path d="M 8 0 L 0 0 0 8" fill="none" stroke="rgba(34,116,165,0.12)" strokeWidth="0.2" />
              </pattern>
            </defs>
            <rect width="100" height="60" fill="url(#mapGrid)" />
            <g fill="#b5cfe0" className="dark:fill-[#2d3b54]">
              <path d="M12,18 Q18,14 26,18 L29,26 Q24,33 18,32 L12,26 Z" />
              <path d="M22,36 Q28,38 30,47 L26,54 L20,48 Z" />
              <path d="M44,16 Q56,12 68,17 L76,25 Q68,36 56,34 L46,27 Z" />
              <path d="M46,35 Q55,37 56,48 L50,53 L43,45 Z" />
              <path d="M62,28 Q74,26 84,32 L82,45 Q73,46 65,40 Z" />
              <path d="M77,46 Q85,46 88,52 L80,55 Z" />
            </g>
            {offices.map((o) => {
              const isAct = selected.name === o.name;
              return (
                <g key={o.name} onClick={() => setSelected(o)} className="cursor-pointer">
                  {isAct && <circle cx={o.x} cy={o.y} r="3.4" fill="rgba(232,63,111,0.28)" />}
                  <circle cx={o.x} cy={o.y} r={isAct ? 1.8 : 1.3} fill={isAct ? '#e83f6f' : '#2274a5'} stroke="#fff" strokeWidth="0.4" />
                </g>
              );
            })}
          </svg>

          <div className="absolute bottom-5 start-5 bg-white dark:bg-[#2b3047] rounded-md shadow-lg border border-[#dee2e6] dark:border-[#3a405c] px-4 py-3">
            <h6 className="text-sm font-semibold text-[#222d33] dark:text-white m-0">{selected.name}</h6>
            <p className="text-xs text-[#6d6b77] dark:text-[#c5c8d8] m-0 tabular-nums">{selected.coords}</p>
            <span className="text-xs font-medium text-[#32936f]">{selected.team}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function EditorPage() {
  const editorRef = useRef<HTMLDivElement>(null);
  const [wordCount, setWordCount] = useState(19);

  const exec = (cmd: string) => {
    document.execCommand(cmd, false);
    editorRef.current?.focus();
  };

  const handleInput = () => {
    const text = editorRef.current?.innerText.trim() || '';
    setWordCount(text ? text.split(/\s+/).length : 0);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-[1.5rem] font-semibold text-[#222d33] dark:text-white">Editor</h3>
        <span className="text-sm text-[#6d6b77] dark:text-[#c5c8d8] tabular-nums">{wordCount} words</span>
      </div>

      <div className="silk-card overflow-hidden">
        <div className="flex flex-wrap items-center gap-1.5 px-4 py-2.5 border-b border-[#dee2e6] dark:border-[#3a405c] bg-[#f6f9fc] dark:bg-[#21273e]">
          {[
            ['bold', 'bi-type-bold', 'Bold'],
            ['italic', 'bi-type-italic', 'Italic'],
            ['underline', 'bi-type-underline', 'Underline'],
            ['insertUnorderedList', 'bi-list-ul', 'Bullet List'],
            ['insertOrderedList', 'bi-list-ol', 'Numbered List'],
            ['justifyLeft', 'bi-text-left', 'Align Left'],
            ['justifyCenter', 'bi-text-center', 'Align Center'],
          ].map(([cmd, icon, label]) => (
            <button
              key={cmd}
              type="button"
              onClick={() => exec(cmd)}
              title={label}
              aria-label={label}
              className="w-8 h-8 rounded hover:bg-[#dbeaf3] dark:hover:bg-white/10 text-[#222d33] dark:text-white flex items-center justify-center cursor-pointer"
            >
              <i className={`bi ${icon}`} />
            </button>
          ))}
        </div>

        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={handleInput}
          className="min-h-[300px] p-6 text-[15px] leading-relaxed text-[#222d33] dark:text-white focus:outline-none"
        >
          Welcome to the Silk rich text editor. Select text and use the toolbar above to format headings, lists, and emphasis effortlessly.
        </div>
      </div>
    </motion.div>
  );
}

export function UIComponentsPage() {
  const { component = 'buttons' } = useParams();
  const [modalOpen, setModalOpen] = useState(false);
  const [accordionOpen, setAccordionOpen] = useState(0);
  const [page, setPage] = useState(1);

  const title = component
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h3 className="text-[1.5rem] font-semibold text-[#222d33] dark:text-white">{title}</h3>

      <div className="silk-card p-6 space-y-6">
        {/* Buttons */}
        <div className="space-y-3">
          <h5 className="text-base font-semibold text-[#222d33] dark:text-white">Buttons</h5>
          <div className="flex flex-wrap gap-3">
            <button className="px-4 py-2 text-sm font-medium rounded-md bg-[#2274a5] text-white cursor-pointer">Primary</button>
            <button className="px-4 py-2 text-sm font-medium rounded-md bg-[#32936f] text-white cursor-pointer">Success</button>
            <button className="px-4 py-2 text-sm font-medium rounded-md bg-[#ffbf00] text-[#222d33] cursor-pointer">Warning</button>
            <button className="px-4 py-2 text-sm font-medium rounded-md bg-[#e83f6f] text-white cursor-pointer">Danger</button>
            <button className="px-4 py-2 text-sm font-medium rounded-md border border-[#2274a5] text-[#2274a5] cursor-pointer">Outline</button>
          </div>
        </div>

        {/* Alerts */}
        <div className="space-y-2.5 border-t border-[#e9ecef] dark:border-[#3a405c] pt-5">
          <h5 className="text-base font-semibold text-[#222d33] dark:text-white">Alerts</h5>
          <div className="p-3.5 rounded-md bg-[#dbeaf3] text-[#0e2e42] text-sm">A primary alert with crisp Silk contrast.</div>
          <div className="p-3.5 rounded-md bg-[#d5ece3] text-[#143b2c] text-sm">Your workspace changes have been saved successfully.</div>
          <div className="p-3.5 rounded-md bg-[#fad9e2] text-[#5d192c] text-sm">Action required: review pending tickets before midnight.</div>
        </div>

        {/* Progress & Spinners */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#e9ecef] dark:border-[#3a405c] pt-5">
          <div className="space-y-3">
            <h5 className="text-base font-semibold text-[#222d33] dark:text-white">Progress Bars</h5>
            <div className="h-3 rounded-full bg-[#e9ecef] dark:bg-[#21273e] overflow-hidden"><div className="h-full w-3/4 bg-[#2274a5]" /></div>
            <div className="h-3 rounded-full bg-[#e9ecef] dark:bg-[#21273e] overflow-hidden"><div className="h-full w-1/2 bg-[#32936f]" /></div>
            <div className="h-3 rounded-full bg-[#e9ecef] dark:bg-[#21273e] overflow-hidden"><div className="h-full w-5/6 bg-[#e83f6f]" /></div>
          </div>

          <div className="space-y-3">
            <h5 className="text-base font-semibold text-[#222d33] dark:text-white">Spinners & Modal</h5>
            <div className="flex items-center gap-4">
              <span className="w-6 h-6 border-2 border-[#2274a5] border-t-transparent rounded-full animate-spin" />
              <span className="w-6 h-6 border-2 border-[#32936f] border-t-transparent rounded-full animate-spin" />
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="px-4 py-2 text-sm font-medium rounded-md btn-silk-primary cursor-pointer"
              >
                Open Sample Modal
              </button>
            </div>
          </div>
        </div>

        {/* Accordion & Pagination */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#e9ecef] dark:border-[#3a405c] pt-5">
          <div className="border border-[#dee2e6] dark:border-[#3a405c] rounded-md divide-y divide-[#dee2e6] dark:divide-[#3a405c]">
            {['Accordion Item #1', 'Accordion Item #2'].map((lbl, idx) => (
              <div key={lbl}>
                <button
                  type="button"
                  onClick={() => setAccordionOpen(accordionOpen === idx ? -1 : idx)}
                  className="w-full px-4 py-3 text-start text-sm font-medium text-[#222d33] dark:text-white cursor-pointer"
                >
                  {lbl}
                </button>
                {accordionOpen === idx && (
                  <p className="px-4 pb-3 text-xs text-[#6d6b77] dark:text-[#c5c8d8] m-0">
                    Clean expandable content panel styled to match Silk UI.
                  </p>
                )}
              </div>
            ))}
          </div>

          <div>
            <h5 className="text-base font-semibold text-[#222d33] dark:text-white mb-3">Pagination</h5>
            <div className="inline-flex rounded-md border border-[#dee2e6] dark:border-[#3a405c] overflow-hidden">
              {[1, 2, 3, 4].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPage(p)}
                  className={`px-3.5 py-2 text-sm cursor-pointer tabular-nums ${
                    page === p
                      ? 'bg-[#2274a5] text-white'
                      : 'bg-white dark:bg-[#2b3047] text-[#222d33] dark:text-white hover:bg-[#ecf2f9] dark:hover:bg-white/10'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-[1060] bg-black/50 flex items-center justify-center p-4" onClick={() => setModalOpen(false)}>
          <div className="bg-white dark:bg-[#2b3047] rounded-md shadow-2xl max-w-md w-full p-6 space-y-4" onClick={(e) => e.stopPropagation()}>
            <h4 className="text-lg font-semibold text-[#222d33] dark:text-white">Silk Sample Modal</h4>
            <p className="text-sm text-[#6d6b77] dark:text-[#c5c8d8]">
              Modals adapt seamlessly between light mode, dark mode, and RTL layouts.
            </p>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 text-sm rounded-md btn-silk-primary cursor-pointer">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
