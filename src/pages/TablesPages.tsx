import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { SupportTicketsTable, type TicketRow } from '../components/Dashboard/SupportTicketsTable';

interface SimpleRow {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
}

const statusBadge: Record<string, string> = {
  Active: 'bg-[#d5ece3] text-[#143b2c] border-[#add4c5]',
  Pending: 'bg-[#fff2cc] text-[#664c00] border-[#ffe599]',
  Inactive: 'bg-[#fad9e2] text-[#5d192c] border-[#f6b2c5]',
};

export function BasicTablePage() {
  const [rows, setRows] = useState<SimpleRow[]>([]);

  useEffect(() => {
    fetch('/data/tables/table.json').then((r) => r.json()).then(setRows).catch(() => {});
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h3 className="text-[1.5rem] font-semibold text-[#222d33] dark:text-white">Basic Table</h3>
      <div className="silk-card overflow-hidden">
        <div className="px-5 py-4 border-b border-[#dee2e6] dark:border-[#3a405c]">
          <h4 className="text-base font-semibold text-[#222d33] dark:text-white">Team Members</h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-start border-collapse">
            <thead>
              <tr className="border-b border-[#dee2e6] dark:border-[#3a405c] text-[#222d33] dark:text-white">
                <th className="py-3 ps-5 pe-3 text-start font-medium">#</th>
                <th className="py-3 px-3 text-start font-medium">Name</th>
                <th className="py-3 px-3 text-start font-medium">Email</th>
                <th className="py-3 px-3 text-start font-medium">Role</th>
                <th className="py-3 ps-3 pe-5 text-start font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e9ecef] dark:divide-[#3a405c]">
              {rows.map((r) => (
                <tr key={r.id} className="hover:bg-[#f6f9fc] dark:hover:bg-white/[0.03]">
                  <td className="py-3 ps-5 pe-3 tabular-nums text-[#222d33] dark:text-white">{r.id}</td>
                  <td className="py-3 px-3 font-medium text-[#222d33] dark:text-white">{r.name}</td>
                  <td className="py-3 px-3 text-[#6d6b77] dark:text-[#c5c8d8]">{r.email}</td>
                  <td className="py-3 px-3 text-[#6d6b77] dark:text-[#c5c8d8]">{r.role}</td>
                  <td className="py-3 ps-3 pe-5">
                    <span
                      className={`inline-flex text-xs font-medium px-2.5 py-0.5 rounded-full border ${
                        statusBadge[r.status] || statusBadge.Pending
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

export function AdvanceTablePage() {
  const [ticketData, setTicketData] = useState<{ title: string; tickets: TicketRow[] }>({
    title: 'Support Tickets',
    tickets: [],
  });

  useEffect(() => {
    fetch('/data/dashboard/ticket-data.json').then((r) => r.json()).then(setTicketData).catch(() => {});
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h3 className="text-[1.5rem] font-semibold text-[#222d33] dark:text-white">Advance Table</h3>
      <SupportTicketsTable title={ticketData.title} initialTickets={ticketData.tickets} />
    </motion.div>
  );
}
