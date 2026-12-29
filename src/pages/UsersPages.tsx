import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SafeImage } from '../components/SafeImage';

interface UserStat {
  title: string;
  icon: string;
  value: string;
  details: { label: string; value: string; icon?: string; color?: string }[];
}

interface UserRow {
  id: string;
  name: string;
  email: string;
  avatarLetter: string;
  role: string;
  status: string;
  statusClass: string;
  joinedAt: string;
}

const badgeMap: Record<string, string> = {
  success: 'bg-[#d5ece3] text-[#143b2c] border-[#add4c5]',
  warning: 'bg-[#fff2cc] text-[#664c00] border-[#ffe599]',
  danger: 'bg-[#fad9e2] text-[#5d192c] border-[#f6b2c5]',
  secondary: 'bg-[#e9ecef] text-[#495057] border-[#ced4da]',
};

export function UsersListPage() {
  const [stats, setStats] = useState<UserStat[]>([]);
  const [users, setUsers] = useState<UserRow[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/data/users/user-stat.json').then((r) => r.json()).then(setStats).catch(() => {});
    fetch('/data/users/user-list-table.json').then((r) => r.json()).then(setUsers).catch(() => {});
  }, []);

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-[1.5rem] font-semibold text-[#222d33] dark:text-white">User List</h3>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search users..."
          className="h-9 w-full sm:w-64 px-3 text-sm rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-white dark:bg-[#2b3047] text-[#222d33] dark:text-white"
        />
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((s) => (
          <div key={s.title} className="silk-card p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-[#6d6b77] dark:text-[#c5c8d8]">{s.title}</span>
              <i className={`${s.icon} text-xl text-[#2274a5]`} />
            </div>
            <h4 className="text-2xl font-semibold text-[#222d33] dark:text-white tabular-nums mb-3">
              {s.value}
            </h4>
            <div className="space-y-1.5 border-t border-[#e9ecef] dark:border-[#3a405c] pt-3">
              {s.details.map((d) => (
                <div key={d.label} className="flex items-center justify-between text-xs">
                  <span className="text-[#6d6b77] dark:text-[#a0a5ba]">{d.label}</span>
                  <span className={`font-medium tabular-nums ${d.color?.includes('success') ? 'text-[#32936f]' : 'text-[#222d33] dark:text-white'}`}>
                    {d.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Users Table */}
      <div className="silk-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-start border-collapse">
            <thead>
              <tr className="border-b border-[#dee2e6] dark:border-[#3a405c] text-[#222d33] dark:text-white">
                <th className="py-3.5 ps-5 pe-3 text-start font-medium">ID</th>
                <th className="py-3.5 px-3 text-start font-medium">User</th>
                <th className="py-3.5 px-3 text-start font-medium">Role</th>
                <th className="py-3.5 px-3 text-start font-medium">Status</th>
                <th className="py-3.5 px-3 text-start font-medium">Joined</th>
                <th className="py-3.5 ps-3 pe-5 text-end font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e9ecef] dark:divide-[#3a405c]">
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-[#f6f9fc] dark:hover:bg-white/[0.03] transition-colors">
                  <td className="py-3.5 ps-5 pe-3 tabular-nums text-[#222d33] dark:text-white">{u.id}</td>
                  <td className="py-3.5 px-3">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-full bg-[#2274a5] text-white text-sm font-semibold flex items-center justify-center shrink-0">
                        {u.avatarLetter}
                      </span>
                      <div>
                        <p className="font-medium text-[#222d33] dark:text-white m-0">{u.name}</p>
                        <span className="text-xs text-[#6d6b77] dark:text-[#a0a5ba]">{u.email}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-3 text-[#6d6b77] dark:text-[#c5c8d8]">{u.role}</td>
                  <td className="py-3.5 px-3">
                    <span
                      className={`inline-flex items-center text-xs font-medium px-2.5 py-0.5 rounded-full border ${
                        badgeMap[u.statusClass] || badgeMap.secondary
                      }`}
                    >
                      {u.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-xs text-[#6d6b77] dark:text-[#a0a5ba] whitespace-nowrap">
                    {u.joinedAt}
                  </td>
                  <td className="py-3.5 ps-3 pe-5 text-end">
                    <Link
                      to="/user/detail"
                      className="text-xs font-medium text-[#2274a5] hover:underline whitespace-nowrap"
                    >
                      View Detail
                    </Link>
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

export function UserDetailPage() {
  const [activity, setActivity] = useState<{ title?: string; description?: string; time?: string }[]>([]);
  const [orders, setOrders] = useState<{ id?: string; orderId?: string; product?: string; amount?: string; status?: string; date?: string }[]>([]);

  useEffect(() => {
    fetch('/data/users/user-activity.json')
      .then((r) => r.json())
      .then((d) => setActivity(Array.isArray(d) ? d : d.activities || []))
      .catch(() => {});
    fetch('/data/users/order-history.json')
      .then((r) => r.json())
      .then((d) => setOrders(Array.isArray(d) ? d : d.orders || []))
      .catch(() => {});
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-[1.5rem] font-semibold text-[#222d33] dark:text-white">User Detail</h3>
        <Link to="/user" className="text-sm font-medium text-[#2274a5] hover:underline">
          ← Back to Users
        </Link>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="silk-card p-6 text-center">
          <SafeImage
            src="/images/avatars/admin-main.jpg"
            alt="John Doe"
            width={110}
            height={110}
            className="w-28 h-28 rounded-full border-4 border-[#2274a5] object-cover mx-auto mb-4"
            fallbackText="J"
          />
          <h4 className="text-xl font-semibold text-[#222d33] dark:text-white">John Doe</h4>
          <p className="text-sm text-[#6d6b77] dark:text-[#a0a5ba] mb-4">Administrator · San Francisco, CA</p>
          <div className="grid grid-cols-2 gap-3 border-t border-[#e9ecef] dark:border-[#3a405c] pt-4 text-center">
            <div>
              <p className="text-lg font-semibold text-[#222d33] dark:text-white tabular-nums">124</p>
              <span className="text-xs text-[#6d6b77]">Orders</span>
            </div>
            <div>
              <p className="text-lg font-semibold text-[#222d33] dark:text-white tabular-nums">$14,820</p>
              <span className="text-xs text-[#6d6b77]">Total Spent</span>
            </div>
          </div>
          <div className="mt-5 space-y-2 text-start text-sm border-t border-[#e9ecef] dark:border-[#3a405c] pt-4">
            <p className="m-0"><strong className="text-[#222d33] dark:text-white">Email:</strong> john.doe@example.com</p>
            <p className="m-0"><strong className="text-[#222d33] dark:text-white">Phone:</strong> +1 (555) 234-5678</p>
            <p className="m-0"><strong className="text-[#222d33] dark:text-white">Status:</strong> <span className="text-[#32936f] font-medium">Active</span></p>
          </div>
        </div>

        {/* Orders + Activity */}
        <div className="xl:col-span-2 space-y-6">
          <div className="silk-card p-5">
            <h4 className="text-base font-semibold text-[#222d33] dark:text-white mb-4">Order History</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-start">
                <thead>
                  <tr className="border-b border-[#dee2e6] dark:border-[#3a405c]">
                    <th className="py-2.5 text-start font-medium">Order</th>
                    <th className="py-2.5 text-start font-medium">Date</th>
                    <th className="py-2.5 text-start font-medium">Amount</th>
                    <th className="py-2.5 text-start font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e9ecef] dark:divide-[#3a405c]">
                  {orders.slice(0, 6).map((o, i) => (
                    <tr key={i}>
                      <td className="py-3 font-medium text-[#222d33] dark:text-white tabular-nums">{o.orderId || o.id || `#ORD-${1020 + i}`}</td>
                      <td className="py-3 text-[#6d6b77] dark:text-[#c5c8d8]">{o.date || 'Apr 12, 2025'}</td>
                      <td className="py-3 tabular-nums text-[#222d33] dark:text-white">{o.amount || '$149.00'}</td>
                      <td className="py-3"><span className="text-xs font-medium text-[#32936f]">{o.status || 'Completed'}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="silk-card p-5">
            <h4 className="text-base font-semibold text-[#222d33] dark:text-white mb-4">Recent Activity</h4>
            <div className="space-y-3">
              {activity.slice(0, 6).map((a: { title?: string; details?: string; description?: string; time?: string }, i) => (
                <div key={i} className="flex items-start justify-between gap-3 border-b border-[#e9ecef] dark:border-[#3a405c] pb-3 last:border-0 last:pb-0">
                  <div>
                    <p className="text-sm font-medium text-[#222d33] dark:text-white m-0">{a.title || 'Account activity logged'}</p>
                    <span className="text-xs text-[#6d6b77] dark:text-[#a0a5ba]">{a.details || a.description || 'Updated account profile preferences'}</span>
                  </div>
                  <span className="text-xs text-[#9b9aa3] whitespace-nowrap">{a.time || '2h ago'}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
