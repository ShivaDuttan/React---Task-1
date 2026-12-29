import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface EmailItem {
  id?: number;
  sender?: string;
  from?: string;
  subject?: string;
  preview?: string;
  body?: string;
  time?: string;
  date?: string;
  starred?: boolean;
  read?: boolean;
  label?: string;
}

const folders = [
  { label: 'Inbox', icon: 'bi bi-inbox', count: 12 },
  { label: 'Sent', icon: 'bi bi-send', count: 4 },
  { label: 'Drafts', icon: 'bi bi-file-earmark', count: 2 },
  { label: 'Spam', icon: 'bi bi-exclamation-octagon', count: 1 },
  { label: 'Trash', icon: 'bi bi-trash', count: 0 },
];

const labels = [
  { name: 'Work', color: 'bg-[#2274a5]' },
  { name: 'Personal', color: 'bg-[#32936f]' },
  { name: 'Important', color: 'bg-[#e83f6f]' },
  { name: 'Updates', color: 'bg-[#ffbf00]' },
];

export function EmailPage() {
  const [emails, setEmails] = useState<EmailItem[]>([]);
  const [activeFolder, setActiveFolder] = useState('Inbox');
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [activeEmail, setActiveEmail] = useState<EmailItem | null>(null);
  const [composeOpen, setComposeOpen] = useState(false);
  const [composeTo, setComposeTo] = useState('');
  const [composeSubject, setComposeSubject] = useState('');
  const [composeBody, setComposeBody] = useState('');

  const [folderMap, setFolderMap] = useState<Record<string, EmailItem[]>>({});

  useEffect(() => {
    fetch('/data/email/email-listing.json')
      .then((r) => r.json())
      .then((d) => {
        const normalize = (arr: EmailItem[] = []) =>
          arr.map((item, idx) => ({
            ...item,
            id: item.id ?? idx + 1,
            sender: item.sender || item.from || 'Silk Team',
            subject: item.subject || 'Project Update',
            preview: item.preview || item.body || 'Click to open and review this message in full.',
            time: item.time || item.date || '10:30 AM',
            starred: !!item.starred,
            read: item.read ?? idx % 2 === 1,
          }));
        const nextMap: Record<string, EmailItem[]> = {
          Inbox: normalize(d.inbox),
          Sent: normalize(d.sent),
          Drafts: normalize(d.draft),
          Spam: normalize(d.spam),
          Trash: [],
        };
        setFolderMap(nextMap);
        setEmails(nextMap.Inbox);
      })
      .catch(() => {});
  }, []);

  const switchFolder = (folder: string) => {
    setActiveFolder(folder);
    setActiveEmail(null);
    setSelectedIds([]);
    if (folderMap[folder]) {
      setEmails(folderMap[folder]);
    }
  };

  const filtered = emails.filter(
    (e) =>
      (e.sender || '').toLowerCase().includes(search.toLowerCase()) ||
      (e.subject || '').toLowerCase().includes(search.toLowerCase()) ||
      (e.preview || '').toLowerCase().includes(search.toLowerCase())
  );

  const toggleSelect = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleStar = (id: number) => {
    setEmails((prev) => prev.map((e) => (e.id === id ? { ...e, starred: !e.starred } : e)));
  };

  const markSelectedRead = () => {
    setEmails((prev) =>
      prev.map((e) => (selectedIds.includes(e.id!) ? { ...e, read: true } : e))
    );
    setSelectedIds([]);
  };

  const deleteSelected = () => {
    setEmails((prev) => prev.filter((e) => !selectedIds.includes(e.id!)));
    setSelectedIds([]);
  };

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!composeSubject.trim()) return;
    setEmails((prev) => [
      {
        id: Date.now(),
        sender: `To: ${composeTo || 'recipient@example.com'}`,
        subject: composeSubject,
        preview: composeBody || 'Sent from Silk Email composer.',
        time: 'Just now',
        read: true,
        starred: false,
      },
      ...prev,
    ]);
    setComposeTo('');
    setComposeSubject('');
    setComposeBody('');
    setComposeOpen(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="silk-card overflow-hidden flex flex-col lg:flex-row min-h-[calc(100vh-8rem)]"
    >
      {/* Email Sidebar */}
      <aside className="w-full lg:w-[250px] border-b lg:border-b-0 lg:border-e border-[#dee2e6] dark:border-[#3a405c] p-4 flex flex-col gap-5 shrink-0">
        <button
          type="button"
          onClick={() => setComposeOpen(true)}
          className="w-full py-2.5 px-4 text-sm font-medium rounded-md btn-silk-primary flex items-center justify-center gap-2 cursor-pointer"
        >
          <i className="bi bi-pencil-square" /> Compose
        </button>

        <ul className="space-y-1 list-none m-0 p-0">
          {folders.map((f) => (
            <li key={f.label}>
              <button
                type="button"
                onClick={() => switchFolder(f.label)}
                className={`w-full flex items-center justify-between px-3.5 py-2 text-sm rounded-md transition-colors cursor-pointer ${
                  activeFolder === f.label
                    ? 'bg-[#2274a5] text-white font-medium'
                    : 'text-[#222d33] dark:text-[#e1e4ef] hover:bg-[#ecf2f9] dark:hover:bg-white/10'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <i className={f.icon} />
                  {f.label}
                </span>
                {f.count > 0 && (
                  <span className={`text-xs tabular-nums ${activeFolder === f.label ? 'text-white/90' : 'text-[#6d6b77]'}`}>
                    {f.count}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>

        <div>
          <p className="text-xs font-semibold text-[#6d6b77] dark:text-[#a0a5ba] px-3 mb-2">
            Labels
          </p>
          <ul className="space-y-1 list-none m-0 p-0">
            {labels.map((l) => (
              <li key={l.name} className="flex items-center gap-2.5 px-3 py-1.5 text-sm text-[#222d33] dark:text-[#c5c8d8]">
                <span className={`w-2.5 h-2.5 rounded-full ${l.color}`} />
                {l.name}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Main Mail Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#dee2e6] dark:border-[#3a405c]">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={filtered.length > 0 && selectedIds.length === filtered.length}
              onChange={(e) =>
                setSelectedIds(e.target.checked ? filtered.map((m) => m.id!) : [])
              }
              aria-label="Select all emails"
              className="accent-[#2274a5] w-4 h-4 cursor-pointer"
            />
            <button
              type="button"
              onClick={deleteSelected}
              disabled={selectedIds.length === 0}
              title="Delete selected"
              className="p-1.5 rounded hover:bg-[#ecf2f9] dark:hover:bg-white/10 text-[#6d6b77] hover:text-[#e83f6f] disabled:opacity-40 cursor-pointer"
            >
              <i className="bi bi-trash" />
            </button>
            <button
              type="button"
              onClick={markSelectedRead}
              disabled={selectedIds.length === 0}
              title="Mark as read"
              className="p-1.5 rounded hover:bg-[#ecf2f9] dark:hover:bg-white/10 text-[#6d6b77] hover:text-[#2274a5] disabled:opacity-40 cursor-pointer"
            >
              <i className="bi bi-envelope-check" />
            </button>
            <span className="text-sm font-semibold text-[#222d33] dark:text-white ms-2">
              {activeFolder}
            </span>
          </div>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search mail..."
            className="w-full sm:w-64 h-9 px-3 text-sm rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-white dark:bg-[#21273e] text-[#222d33] dark:text-white focus:outline-none focus:border-[#2274a5]"
          />
        </div>

        {/* Email Detail or List */}
        {activeEmail ? (
          <div className="p-6 flex-1 overflow-y-auto">
            <button
              type="button"
              onClick={() => setActiveEmail(null)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2274a5] mb-5 cursor-pointer"
            >
              <i className="bi bi-arrow-left" /> Back to {activeFolder}
            </button>
            <h4 className="text-xl font-semibold text-[#222d33] dark:text-white mb-2">
              {activeEmail.subject}
            </h4>
            <div className="flex items-center justify-between text-sm text-[#6d6b77] dark:text-[#a0a5ba] pb-4 mb-5 border-b border-[#dee2e6] dark:border-[#3a405c]">
              <span className="font-medium text-[#222d33] dark:text-white">{activeEmail.sender}</span>
              <span>{activeEmail.time}</span>
            </div>
            <p className="text-[15px] leading-relaxed text-[#6d6b77] dark:text-[#c5c8d8] max-w-2xl">
              {activeEmail.preview}
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-[#e9ecef] dark:divide-[#3a405c] flex-1 overflow-y-auto list-none m-0 p-0">
            {filtered.length === 0 ? (
              <li className="py-12 text-center text-sm text-[#6d6b77]">
                No messages found in {activeFolder}.
              </li>
            ) : (
              filtered.map((mail) => (
                <li
                  key={mail.id}
                  className={`flex items-center gap-3 px-4 py-3.5 hover:bg-[#f6f9fc] dark:hover:bg-white/[0.03] transition-colors cursor-pointer ${
                    !mail.read ? 'bg-[#ecf2f9]/55 dark:bg-[#2274a5]/10' : ''
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(mail.id!)}
                    onChange={() => toggleSelect(mail.id!)}
                    aria-label={`Select ${mail.subject}`}
                    className="accent-[#2274a5] w-4 h-4 shrink-0 cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={() => toggleStar(mail.id!)}
                    aria-label="Star email"
                    className={`shrink-0 cursor-pointer ${
                      mail.starred ? 'text-[#ffbf00]' : 'text-[#acaab2] hover:text-[#ffbf00]'
                    }`}
                  >
                    <i className={`bi ${mail.starred ? 'bi-star-fill' : 'bi-star'}`} />
                  </button>
                  <div
                    className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3 items-center"
                    onClick={() => {
                      setActiveEmail(mail);
                      setEmails((prev) =>
                        prev.map((m) => (m.id === mail.id ? { ...m, read: true } : m))
                      );
                    }}
                  >
                    <span
                      className={`sm:col-span-3 text-sm truncate ${
                        !mail.read ? 'font-semibold text-[#222d33] dark:text-white' : 'text-[#6d6b77] dark:text-[#c5c8d8]'
                      }`}
                    >
                      {mail.sender}
                    </span>
                    <span className="sm:col-span-7 text-sm truncate">
                      <span
                        className={
                          !mail.read ? 'font-semibold text-[#222d33] dark:text-white' : 'text-[#222d33] dark:text-[#e1e4ef]'
                        }
                      >
                        {mail.subject}
                      </span>
                      <span className="text-[#6d6b77] dark:text-[#a0a5ba]"> — {mail.preview}</span>
                    </span>
                    <span className="sm:col-span-2 text-xs text-[#9b9aa3] sm:text-end whitespace-nowrap">
                      {mail.time}
                    </span>
                  </div>
                </li>
              ))
            )}
          </ul>
        )}
      </div>

      {/* Compose Modal */}
      {composeOpen && (
        <div className="fixed inset-0 z-[1060] flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={handleComposeSubmit}
            className="w-full max-w-lg bg-white dark:bg-[#2b3047] rounded-md shadow-2xl border border-[#dee2e6] dark:border-[#3a405c] overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#222d33] text-white">
              <h5 className="text-sm font-semibold text-white">New Message</h5>
              <button
                type="button"
                onClick={() => setComposeOpen(false)}
                className="text-white/80 hover:text-white cursor-pointer"
              >
                <i className="bi bi-x-lg" />
              </button>
            </div>
            <div className="p-5 space-y-3.5">
              <input
                type="email"
                required
                value={composeTo}
                onChange={(e) => setComposeTo(e.target.value)}
                placeholder="To"
                className="w-full h-10 px-3 text-sm rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-white dark:bg-[#21273e] text-[#222d33] dark:text-white"
              />
              <input
                type="text"
                required
                value={composeSubject}
                onChange={(e) => setComposeSubject(e.target.value)}
                placeholder="Subject"
                className="w-full h-10 px-3 text-sm rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-white dark:bg-[#21273e] text-[#222d33] dark:text-white"
              />
              <textarea
                rows={5}
                value={composeBody}
                onChange={(e) => setComposeBody(e.target.value)}
                placeholder="Write your message..."
                className="w-full p-3 text-sm rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-white dark:bg-[#21273e] text-[#222d33] dark:text-white"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setComposeOpen(false)}
                  className="px-4 py-2 text-sm rounded-md border border-[#dee2e6] dark:border-[#3a405c] text-[#222d33] dark:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-medium rounded-md btn-silk-primary cursor-pointer"
                >
                  Send
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </motion.div>
  );
}
