import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { SafeImage } from '../components/SafeImage';

interface ChatContact {
  name: string;
  avatar: { type: string; src?: string; letter?: string; status: string };
  lastMessage: string;
  timestamp: string;
}

interface ChatSection {
  title: string;
  contacts: ChatContact[];
}

interface ChatMsg {
  sender: 'self' | 'other';
  message: string;
  time: string;
  avatar: string;
}

const statusColor: Record<string, string> = {
  online: 'bg-[#32936f]',
  offline: 'bg-[#acaab2]',
  away: 'bg-[#ffbf00]',
  busy: 'bg-[#e83f6f]',
};

export function ChatPage() {
  const [sections, setSections] = useState<ChatSection[]>([]);
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [activeContact, setActiveContact] = useState<ChatContact | null>(null);
  const [input, setInput] = useState('');
  const [tab, setTab] = useState<'chat' | 'files'>('chat');

  useEffect(() => {
    fetch('/data/chat/chat-sidebar.json')
      .then((r) => r.json())
      .then((d) => {
        const secs: ChatSection[] = d.sections || [];
        setSections(secs);
        if (secs[0]?.contacts[0]) {
          setActiveContact(secs[0].contacts[0]);
        }
      })
      .catch(() => {});

    fetch('/data/chat/chat-messages.json')
      .then((r) => r.json())
      .then((d) => setMessages(d.messages || []))
      .catch(() => {});
  }, []);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => [
      ...prev,
      {
        sender: 'self',
        message: input.trim(),
        time: now,
        avatar: '/images/avatars/face1.jpg',
      },
    ]);
    setInput('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="silk-card overflow-hidden flex flex-col lg:flex-row h-[calc(100vh-8rem)] min-h-[540px]"
    >
      {/* Contacts Sidebar */}
      <aside className="w-full lg:w-[320px] border-b lg:border-b-0 lg:border-e border-[#dee2e6] dark:border-[#3a405c] flex flex-col shrink-0 max-h-60 lg:max-h-full">
        <div className="p-4 border-b border-[#dee2e6] dark:border-[#3a405c]">
          <h4 className="text-base font-semibold text-[#222d33] dark:text-white">Messages</h4>
        </div>
        <div className="flex-1 overflow-y-auto sl-scrollbar-light">
          {sections.map((sec) => (
            <div key={sec.title}>
              <p className="text-xs font-semibold text-[#6d6b77] dark:text-[#a0a5ba] px-4 pt-3 pb-1.5">
                {sec.title}
              </p>
              {sec.contacts.map((c) => {
                const selected = activeContact?.name === c.name;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setActiveContact(c)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-start transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#2274a5] text-white'
                        : 'hover:bg-[#2274a5] hover:text-white text-[#222d33] dark:text-white group'
                    }`}
                  >
                    <div className="relative shrink-0">
                      {c.avatar.src ? (
                        <SafeImage
                          src={c.avatar.src}
                          alt={c.name}
                          width={42}
                          height={42}
                          className="w-[42px] h-[42px] rounded-full object-cover"
                          fallbackText={c.name[0]}
                        />
                      ) : (
                        <span className="w-[42px] h-[42px] rounded-full bg-[#32936f] text-white font-semibold flex items-center justify-center">
                          {c.avatar.letter || c.name[0]}
                        </span>
                      )}
                      <span
                        className={`w-3 h-3 rounded-full border-2 border-white absolute bottom-0 end-0 ${
                          statusColor[c.avatar.status] || 'bg-[#32936f]'
                        }`}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold truncate">{c.name}</span>
                        <span
                          className={`text-[11px] shrink-0 ${
                            selected ? 'text-white/80' : 'text-[#9b9aa3] group-hover:text-white/80'
                          }`}
                        >
                          {c.timestamp}
                        </span>
                      </div>
                      <p
                        className={`text-xs truncate m-0 ${
                          selected ? 'text-white/90' : 'text-[#6d6b77] dark:text-[#c5c8d8] group-hover:text-white/90'
                        }`}
                      >
                        {c.lastMessage}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </aside>

      {/* Active Conversation */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Conversation Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#dee2e6] dark:border-[#3a405c]">
          <div className="flex items-center gap-3">
            <SafeImage
              src={activeContact?.avatar.src || '/images/avatars/face3.jpg'}
              alt={activeContact?.name || 'Jordan Lee'}
              width={40}
              height={40}
              className="w-10 h-10 rounded-full object-cover"
              fallbackText={(activeContact?.name || 'J')[0]}
            />
            <div>
              <h5 className="text-sm font-semibold text-[#222d33] dark:text-white">
                {activeContact?.name || 'Jordan Lee'}
              </h5>
              <span className="text-xs text-[#32936f]">Online</span>
            </div>
          </div>

          <div className="flex items-center gap-5">
            {(['chat', 'files'] as const).map((tKey) => (
              <button
                key={tKey}
                type="button"
                onClick={() => setTab(tKey)}
                className={`text-sm font-semibold pb-1 border-b-2 transition-colors cursor-pointer capitalize ${
                  tab === tKey
                    ? 'border-[#2274a5] text-[#2274a5]'
                    : 'border-transparent text-[#6d6b77] dark:text-[#c5c8d8]'
                }`}
              >
                {tKey}
              </button>
            ))}
          </div>
        </div>

        {/* Messages Area */}
        {tab === 'chat' ? (
          <div className="flex-1 overflow-y-auto sl-scrollbar-light p-5 space-y-4">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex items-end gap-2.5 max-w-[82%] ${
                  m.sender === 'self' ? 'ms-auto flex-row-reverse' : ''
                }`}
              >
                <SafeImage
                  src={m.avatar}
                  alt={m.sender}
                  width={34}
                  height={34}
                  className="w-8 h-8 rounded-full object-cover shrink-0"
                />
                <div>
                  <div
                    className={`px-4 py-2.5 rounded-lg text-sm leading-relaxed ${
                      m.sender === 'self'
                        ? 'bg-[#2274a5] text-white rounded-ee-none'
                        : 'bg-[#ecf2f9] dark:bg-[#21273e] text-[#222d33] dark:text-white rounded-es-none'
                    }`}
                  >
                    {m.message}
                  </div>
                  <span className={`text-[11px] text-[#9b9aa3] mt-1 block ${m.sender === 'self' ? 'text-end' : ''}`}>
                    {m.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex-1 p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 content-start">
            {['Q2_Proposal_v3.pdf', 'Vendor_Invoices.xlsx', 'Silk_Brand_Kit.zip', 'Meeting_Notes.docx'].map(
              (file) => (
                <div
                  key={file}
                  className="flex items-center gap-3 p-4 rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-[#f6f9fc] dark:bg-[#21273e]"
                >
                  <i className="bi bi-file-earmark-text text-2xl text-[#2274a5]" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#222d33] dark:text-white truncate">{file}</p>
                    <span className="text-xs text-[#6d6b77]">Shared in chat</span>
                  </div>
                </div>
              )
            )}
          </div>
        )}

        {/* Composer */}
        <form
          onSubmit={sendMessage}
          className="p-3.5 border-t border-[#dee2e6] dark:border-[#3a405c] flex items-center gap-2.5"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 h-10 px-4 text-sm rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-white dark:bg-[#21273e] text-[#222d33] dark:text-white focus:outline-none focus:border-[#2274a5]"
          />
          <button
            type="submit"
            className="h-10 px-5 text-sm font-medium rounded-md btn-silk-primary cursor-pointer whitespace-nowrap"
          >
            Send <i className="bi bi-send ms-1" />
          </button>
        </form>
      </div>
    </motion.div>
  );
}
