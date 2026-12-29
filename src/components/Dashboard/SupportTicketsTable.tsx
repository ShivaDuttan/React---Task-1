import { useEffect, useRef, useState } from 'react';

export interface TicketRow {
  ticketId: string;
  customer: string;
  subject: string;
  status: string;
  actions: { label: string; icon: string; class?: string }[];
}

const statusStyleMap: Record<string, string> = {
  Open: 'bg-[#fad9e2] border-[#f6b2c5] text-[#5d192c] dark:bg-[#e83f6f]/20 dark:border-[#e83f6f]/40 dark:text-[#f18ca9]',
  Resolved: 'bg-[#d5ece3] border-[#add4c5] text-[#143b2c] dark:bg-[#32936f]/20 dark:border-[#32936f]/40 dark:text-[#84bea9]',
  Pending: 'bg-[#fff2cc] border-[#ffe599] text-[#664c00] dark:bg-[#ffbf00]/20 dark:border-[#ffbf00]/40 dark:text-[#ffd966]',
  'In Progress': 'bg-[#e9ecef] border-[#ced4da] text-[#495057] dark:bg-white/10 dark:border-white/20 dark:text-[#dee2e6]',
  Closed: 'bg-[#e9ecef] border-[#ced4da] text-[#6d6b77] dark:bg-white/10 dark:border-white/15 dark:text-[#acaab2]',
};

export function SupportTicketsTable({
  title,
  initialTickets,
}: {
  title: string;
  initialTickets: TicketRow[];
}) {
  const [tickets, setTickets] = useState<TicketRow[]>(initialTickets);
  const [search, setSearch] = useState('');
  const [openRowId, setOpenRowId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const tableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTickets(initialTickets);
  }, [initialTickets]);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (tableRef.current && !tableRef.current.contains(e.target as Node)) {
        setOpenRowId(null);
      }
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const showNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(null), 2800);
  };

  const handleAction = (ticketId: string, actionLabel: string) => {
    setOpenRowId(null);
    if (actionLabel === 'Mark as Resolved') {
      setTickets((prev) =>
        prev.map((t) => (t.ticketId === ticketId ? { ...t, status: 'Resolved' } : t))
      );
      showNotice(`Ticket ${ticketId} marked as Resolved.`);
    } else if (actionLabel === 'Close Ticket') {
      setTickets((prev) =>
        prev.map((t) => (t.ticketId === ticketId ? { ...t, status: 'Closed' } : t))
      );
      showNotice(`Ticket ${ticketId} closed.`);
    } else {
      showNotice(`${actionLabel} selected for ${ticketId}.`);
    }
  };

  const filtered = tickets.filter(
    (t) =>
      t.ticketId.toLowerCase().includes(search.toLowerCase()) ||
      t.customer.toLowerCase().includes(search.toLowerCase()) ||
      t.subject.toLowerCase().includes(search.toLowerCase()) ||
      t.status.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div ref={tableRef} className="silk-card overflow-visible">
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 pt-5 pb-3">
        <div className="flex items-center gap-3">
          <h4 className="text-[1.15rem] font-semibold text-[#222d33] dark:text-white">
            {title || 'Support Tickets'}
          </h4>
          {notice && (
            <span className="text-xs font-medium text-[#32936f] dark:text-[#84bea9]">
              {notice}
            </span>
          )}
        </div>
        <div className="w-full sm:w-64">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tickets..."
            className="w-full h-9 px-3 text-sm rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-white dark:bg-[#21273e] text-[#222d33] dark:text-white placeholder:text-[#9b9aa3] focus:outline-none focus:border-[#2274a5]"
          />
        </div>
      </div>

      <div className="overflow-x-auto pb-2">
        <table className="w-full text-sm text-start border-collapse">
          <thead>
            <tr className="border-b border-[#dee2e6] dark:border-[#3a405c] text-[#222d33] dark:text-[#f1f3f9]">
              <th className="py-3 ps-5 pe-3 text-start font-medium">Ticket ID</th>
              <th className="py-3 px-3 text-start font-medium">Customer</th>
              <th className="py-3 px-3 text-start font-medium">Subject</th>
              <th className="py-3 px-3 text-start font-medium">Status</th>
              <th className="py-3 ps-3 pe-5 text-end font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e9ecef] dark:divide-[#3a405c]">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-[#6d6b77] dark:text-[#a0a5ba]">
                  No tickets matching “{search}”
                </td>
              </tr>
            ) : (
              filtered.map((ticket) => (
                <tr
                  key={ticket.ticketId}
                  className="hover:bg-[#f6f9fc] dark:hover:bg-white/[0.03] transition-colors"
                >
                  <td className="py-3.5 ps-5 pe-3 font-medium text-[#222d33] dark:text-white tabular-nums whitespace-nowrap">
                    {ticket.ticketId}
                  </td>
                  <td className="py-3.5 px-3 text-[#222d33] dark:text-[#e1e4ef] whitespace-nowrap">
                    {ticket.customer}
                  </td>
                  <td className="py-3.5 px-3 text-[#6d6b77] dark:text-[#c5c8d8] whitespace-nowrap">
                    {ticket.subject}
                  </td>
                  <td className="py-3.5 px-3 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center text-xs font-medium px-2.5 py-0.5 rounded-full border ${
                        statusStyleMap[ticket.status] || statusStyleMap['In Progress']
                      }`}
                    >
                      {ticket.status}
                    </span>
                  </td>
                  <td className="py-3.5 ps-3 pe-5 text-end relative whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenRowId(openRowId === ticket.ticketId ? null : ticket.ticketId)
                      }
                      aria-label={`Actions for ${ticket.ticketId}`}
                      className="text-[#6d6b77] hover:text-[#222d33] dark:text-[#c5c8d8] dark:hover:text-white p-1 rounded cursor-pointer"
                    >
                      <i className="bi bi-three-dots text-lg leading-none" />
                    </button>

                    {openRowId === ticket.ticketId && (
                      <div className="absolute end-5 top-10 w-52 bg-white dark:bg-[#2b3047] rounded-md shadow-xl border border-[#dee2e6] dark:border-[#3a405c] py-1 z-40 text-start">
                        {ticket.actions.map((action) => (
                          <button
                            key={action.label}
                            type="button"
                            onClick={() => handleAction(ticket.ticketId, action.label)}
                            className={`w-full flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-[#f6f9fc] dark:hover:bg-white/10 transition-colors cursor-pointer ${
                              action.class?.includes('text-danger')
                                ? 'text-[#e83f6f]'
                                : 'text-[#222d33] dark:text-white'
                            }`}
                          >
                            <i className={action.icon.replace('me-10', '')} />
                            <span>{action.label}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
