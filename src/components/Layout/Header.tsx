import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { silkMenu } from '../../data/menu';
import { SafeImage } from '../SafeImage';

interface MessageItem {
  avatar: string;
  sender: string;
  subject: string;
  content: string;
  time: string;
}

interface AlertItem {
  type: 'image' | 'letter' | 'icon';
  avatar?: string;
  iconClass?: string;
  title: string;
  content: string;
  time: string;
}

interface ProfileData {
  user: { name: string; avatar: string; role: string };
  menuItems: { label: string; icon: string; link: string }[];
  logout: { label: string; icon: string };
}

export function Header() {
  const { t, setMobileSidebarOpen, sidebarCollapsed, setSidebarCollapsed } = useTheme();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [openMenu, setOpenMenu] = useState<'messages' | 'alerts' | 'profile' | null>(null);

  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [profile, setProfile] = useState<ProfileData | null>(null);

  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    fetch('/data/header/messages.json')
      .then((r) => r.json())
      .then((d) => setMessages(d.messages || []))
      .catch(() => {});

    fetch('/data/header/alerts.json')
      .then((r) => r.json())
      .then((d) => setAlerts(d.alerts || []))
      .catch(() => {});

    fetch('/data/header/profile-dropdown.json')
      .then((r) => r.json())
      .then((d) => setProfile(d))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const searchRoutes = silkMenu.flatMap((m) =>
    m.children
      ? m.children.map((c) => ({ label: `${m.label} / ${c.label}`, route: c.route, icon: m.icon }))
      : [{ label: m.label, route: m.route || '/', icon: m.icon }]
  );
  const filteredRoutes = query.trim()
    ? searchRoutes.filter((r) => r.label.toLowerCase().includes(query.trim().toLowerCase()))
    : [];

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-[90] flex items-center justify-between gap-4 bg-white dark:bg-[#2b3047] border-b border-[#e9ecef] dark:border-[#21273e] px-4 sm:px-6 h-[64px] shadow-[0_1px_5px_rgba(100,100,111,0.12)] transition-colors"
    >
      {/* Left: Hamburger + Search */}
      <div className="flex items-center gap-3 flex-1 min-w-0 max-w-xl">
        <button
          type="button"
          onClick={() => {
            if (window.innerWidth < 1200) {
              setMobileSidebarOpen((prev) => !prev);
            } else {
              setSidebarCollapsed(!sidebarCollapsed);
            }
          }}
          aria-label="Toggle navigation"
          className="text-[#222d33] dark:text-white p-1.5 rounded-md hover:bg-[#ecf2f9] dark:hover:bg-white/10 transition-colors cursor-pointer xl:hidden shrink-0"
        >
          <i className="bi bi-list text-xl leading-none" />
        </button>

        <div className="relative flex-1 min-w-0">
          <i className="bi bi-search text-lg text-[#6d6b77] dark:text-[#a0a5ba] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            placeholder={t('Search')}
            aria-label={t('Search')}
            className="w-full h-10 ps-10 pe-4 text-sm rounded-md bg-transparent text-[#222d33] dark:text-white placeholder:text-[#6d6b77] dark:placeholder:text-[#8f94ab] border-0 focus:outline-none focus:ring-0"
          />

          {/* Quick Jump Search Results */}
          {searchFocused && query.trim() && (
            <div className="absolute start-0 end-0 top-full mt-2 bg-white dark:bg-[#2b3047] rounded-md shadow-lg border border-[#dee2e6] dark:border-[#3a405c] max-h-64 overflow-y-auto z-50">
              {filteredRoutes.length > 0 ? (
                filteredRoutes.map((item) => (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => {
                      navigate(item.route);
                      setQuery('');
                      setSearchFocused(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-start text-[#222d33] dark:text-white hover:bg-[#ecf2f9] dark:hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <i className={`${item.icon} text-[#2274a5]`} />
                    <span className="truncate">{item.label}</span>
                  </button>
                ))
              ) : (
                <div className="px-4 py-3 text-sm text-[#6d6b77] dark:text-[#a0a5ba]">
                  No pages matching “{query}”
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right: Messages, Alerts, Profile */}
      <ul className="flex items-center gap-3 sm:gap-5 list-none m-0 p-0 shrink-0">
        {/* Messages Dropdown */}
        <li className="relative">
          <button
            type="button"
            onClick={() => setOpenMenu(openMenu === 'messages' ? null : 'messages')}
            aria-label="Recent Messages"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#222d33] dark:text-white hover:bg-[#2274a5]/10 transition-colors cursor-pointer relative"
          >
            <i className="bi bi-chat-dots text-xl leading-none" />
          </button>

          {openMenu === 'messages' && (
            <div className="absolute end-0 top-full mt-2 w-[320px] sm:w-[340px] bg-white dark:bg-[#2b3047] rounded-md shadow-xl border border-[#dee2e6] dark:border-[#3a405c] overflow-hidden z-50">
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#dee2e6] dark:border-[#3a405c]">
                <h6 className="text-sm font-semibold text-[#222d33] dark:text-white">
                  Recent Messages
                </h6>
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#dbeaf3] text-[#0e2e42] dark:bg-[#2274a5]/25 dark:text-[#7aacc9]">
                  {messages.length} New
                </span>
              </div>
              <ul className="max-h-[340px] overflow-y-auto sl-scrollbar-light divide-y divide-[#e9ecef] dark:divide-[#3a405c] list-none m-0 p-0">
                {messages.length === 0 ? (
                  <li className="px-5 py-6 text-center text-sm text-[#6d6b77]">
                    No new messages
                  </li>
                ) : (
                  messages.map((msg, i) => (
                    <li
                      key={`${msg.sender}-${i}`}
                      className="flex items-start gap-3 px-4 py-3 hover:bg-[#f6f9fc] dark:hover:bg-white/5 transition-colors group"
                    >
                      <span className="w-9 h-9 rounded-full bg-[#2274a5] text-white text-sm font-semibold flex items-center justify-center shrink-0">
                        {msg.avatar}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] font-semibold text-[#222d33] dark:text-white truncate">
                          {msg.sender}: {msg.subject}
                        </p>
                        <p className="text-xs text-[#6d6b77] dark:text-[#c5c8d8] mt-0.5 line-clamp-2">
                          {msg.content}
                        </p>
                        <span className="text-[11px] text-[#9b9aa3] mt-1 block">
                          {msg.time}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setMessages((prev) => prev.filter((_, idx) => idx !== i))}
                        aria-label="Dismiss message"
                        className="opacity-0 group-hover:opacity-100 text-[#6d6b77] hover:text-[#e83f6f] p-1 transition-opacity cursor-pointer"
                      >
                        <i className="bi bi-x-lg text-xs" />
                      </button>
                    </li>
                  ))
                )}
              </ul>
              <div className="p-2.5 border-t border-[#dee2e6] dark:border-[#3a405c]">
                <Link
                  to="/chat"
                  onClick={() => setOpenMenu(null)}
                  className="block w-full text-center py-1.5 text-sm font-medium rounded-md btn-silk-primary"
                >
                  View All Messages
                </Link>
              </div>
            </div>
          )}
        </li>

        {/* Alerts Dropdown */}
        <li className="relative">
          <button
            type="button"
            onClick={() => setOpenMenu(openMenu === 'alerts' ? null : 'alerts')}
            aria-label="Recent Alerts"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#222d33] dark:text-white hover:bg-[#2274a5]/10 transition-colors cursor-pointer relative"
          >
            <i className="bi bi-bell text-xl leading-none" />
          </button>

          {openMenu === 'alerts' && (
            <div className="absolute end-0 top-full mt-2 w-[320px] sm:w-[340px] bg-white dark:bg-[#2b3047] rounded-md shadow-xl border border-[#dee2e6] dark:border-[#3a405c] overflow-hidden z-50">
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#dee2e6] dark:border-[#3a405c]">
                <h6 className="text-sm font-semibold text-[#222d33] dark:text-white">
                  Recent Alerts
                </h6>
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#dbeaf3] text-[#0e2e42] dark:bg-[#2274a5]/25 dark:text-[#7aacc9]">
                  {alerts.length} New
                </span>
              </div>
              <ul className="max-h-[340px] overflow-y-auto sl-scrollbar-light divide-y divide-[#e9ecef] dark:divide-[#3a405c] list-none m-0 p-0">
                {alerts.length === 0 ? (
                  <li className="px-5 py-6 text-center text-sm text-[#6d6b77]">
                    No new alerts
                  </li>
                ) : (
                  alerts.map((alert, i) => (
                    <li
                      key={`${alert.title}-${i}`}
                      className="flex items-start gap-3 px-4 py-3 hover:bg-[#f6f9fc] dark:hover:bg-white/5 transition-colors group"
                    >
                      {alert.type === 'image' && alert.avatar ? (
                        <SafeImage
                          src={alert.avatar}
                          alt={alert.title}
                          width={35}
                          height={35}
                          className="w-9 h-9 rounded-full object-cover shrink-0"
                        />
                      ) : alert.type === 'icon' ? (
                        <span className="w-9 h-9 rounded-full bg-[#32936f]/15 text-[#32936f] flex items-center justify-center shrink-0">
                          <i className={`${alert.iconClass || 'bi bi-bell'} text-base`} />
                        </span>
                      ) : (
                        <span className="w-9 h-9 rounded-full bg-[#e83f6f] text-white text-sm font-semibold flex items-center justify-center shrink-0">
                          {alert.avatar || 'A'}
                        </span>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] font-semibold text-[#222d33] dark:text-white truncate">
                          {alert.title}
                        </p>
                        <p className="text-xs text-[#6d6b77] dark:text-[#c5c8d8] mt-0.5 line-clamp-2">
                          {alert.content}
                        </p>
                        <span className="text-[11px] text-[#9b9aa3] mt-1 block">
                          {alert.time}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAlerts((prev) => prev.filter((_, idx) => idx !== i))}
                        aria-label="Dismiss alert"
                        className="opacity-0 group-hover:opacity-100 text-[#6d6b77] hover:text-[#e83f6f] p-1 transition-opacity cursor-pointer"
                      >
                        <i className="bi bi-x-lg text-xs" />
                      </button>
                    </li>
                  ))
                )}
              </ul>
              <div className="p-2.5 border-t border-[#dee2e6] dark:border-[#3a405c]">
                <button
                  type="button"
                  onClick={() => setOpenMenu(null)}
                  className="w-full py-1.5 text-sm font-medium rounded-md btn-silk-primary cursor-pointer"
                >
                  View All Alerts
                </button>
              </div>
            </div>
          )}
        </li>

        {/* Profile Dropdown */}
        <li className="relative">
          <button
            type="button"
            onClick={() => setOpenMenu(openMenu === 'profile' ? null : 'profile')}
            aria-label="User Profile Menu"
            className="flex items-center rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2274a5]"
          >
            <SafeImage
              src={profile?.user.avatar || '/images/avatars/face1.jpg'}
              alt={profile?.user.name || 'John Doe'}
              width={40}
              height={40}
              className="w-10 h-10 rounded-full border-[3px] border-[#2274a5] object-cover"
              fallbackText="J"
            />
          </button>

          {openMenu === 'profile' && (
            <div className="absolute end-0 top-full mt-2 w-[200px] bg-white dark:bg-[#2b3047] rounded-md shadow-xl border border-[#dee2e6] dark:border-[#3a405c] overflow-hidden z-50">
              <div className="px-4 py-3 border-b border-[#dee2e6] dark:border-[#3a405c]">
                <p className="text-sm font-semibold text-[#222d33] dark:text-white leading-tight">
                  {profile?.user.name || 'John Doe'}
                </p>
                <span className="text-xs text-[#6d6b77] dark:text-[#a0a5ba]">
                  {profile?.user.role || 'Admin'}
                </span>
              </div>
              <ul className="py-1 list-none m-0">
                <li>
                  <Link
                    to="/user/detail"
                    onClick={() => setOpenMenu(null)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm text-[#222d33] dark:text-white hover:bg-[#f6f9fc] dark:hover:bg-white/5 transition-colors"
                  >
                    <i className="bi bi-person-circle" /> My Profile
                  </Link>
                </li>
                <li>
                  <Link
                    to="/chat"
                    onClick={() => setOpenMenu(null)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm text-[#222d33] dark:text-white hover:bg-[#f6f9fc] dark:hover:bg-white/5 transition-colors"
                  >
                    <i className="bi bi-chat-dots" /> Messages
                  </Link>
                </li>
                <li>
                  <Link
                    to="/email"
                    onClick={() => setOpenMenu(null)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm text-[#222d33] dark:text-white hover:bg-[#f6f9fc] dark:hover:bg-white/5 transition-colors"
                  >
                    <i className="bi bi-bell" /> Notifications
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      navigate('/pages/about-us');
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-[#222d33] dark:text-white hover:bg-[#f6f9fc] dark:hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <i className="bi bi-gear" /> Settings
                  </button>
                </li>
              </ul>
              <div className="border-t border-[#dee2e6] dark:border-[#3a405c]">
                <Link
                  to="/login"
                  onClick={() => setOpenMenu(null)}
                  className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-[#e83f6f] hover:bg-[#fad9e2]/30 transition-colors"
                >
                  <i className="bi bi-power" /> Logout
                </Link>
              </div>
            </div>
          )}
        </li>
      </ul>
    </header>
  );
}
