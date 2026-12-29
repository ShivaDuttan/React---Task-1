import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { silkMenu, type MenuItem } from '../../data/menu';
import { useTheme } from '../../context/ThemeContext';
import { SafeImage } from '../SafeImage';

export function Sidebar() {
  const { pathname } = useLocation();
  const {
    t,
    dir,
    sidebarCollapsed,
    setSidebarCollapsed,
    mobileSidebarOpen,
    setMobileSidebarOpen,
  } = useTheme();
  const [hovered, setHovered] = useState(false);
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});

  // Auto-open submenu containing current route
  useEffect(() => {
    silkMenu.forEach((item) => {
      if (item.children?.some((child) => child.route === pathname)) {
        setOpenMenus((prev) => ({ ...prev, [item.label]: true }));
      }
    });
    setMobileSidebarOpen(false);
  }, [pathname, setMobileSidebarOpen]);

  const isNarrow = sidebarCollapsed && !hovered;

  const toggleSubmenu = (item: MenuItem) => {
    setOpenMenus((prev) => ({ ...prev, [item.label]: !prev[item.label] }));
  };

  const isActive = (route?: string) => {
    if (!route) return false;
    if (route === '/') return pathname === '/';
    return pathname === route;
  };

  const hasActiveChild = (item: MenuItem) =>
    item.children?.some((c) => isActive(c.route)) ?? false;

  const sidePosition = dir === 'rtl' ? 'right-0' : 'left-0';
  const mobileTransform = mobileSidebarOpen
    ? 'translate-x-0'
    : dir === 'rtl'
    ? 'translate-x-full xl:translate-x-0'
    : '-translate-x-full xl:translate-x-0';

  return (
    <>
      {/* Mobile / Tablet backdrop */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-[998] bg-black/40 xl:hidden transition-opacity"
          onClick={() => setMobileSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        onMouseEnter={() => sidebarCollapsed && setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`fixed top-0 bottom-0 ${sidePosition} z-[999] flex flex-col bg-[#222d33] dark:bg-[#2b3047] text-white transition-all duration-300 ease-in-out ${mobileTransform}`}
        style={{ width: isNarrow ? '4rem' : '16.25rem' }}
        aria-label="Sidebar Navigation"
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between h-[72px] px-4 shrink-0">
          <Link
            to="/"
            className="flex items-center gap-2.5 overflow-hidden whitespace-nowrap"
          >
            <SafeImage
              src="/images/slick-icon.png"
              alt="Silk icon"
              width={30}
              height={30}
              className="w-[30px] h-[30px] shrink-0 object-contain"
              fallbackText="S"
            />
            {!isNarrow && (
              <SafeImage
                src="/images/logo-white.png"
                alt="Silk"
                width={93}
                height={34}
                className="h-[30px] w-auto object-contain transition-opacity duration-200"
                fallbackText="SILK"
              />
            )}
          </Link>

          <button
            type="button"
            onClick={() => {
              if (window.innerWidth < 1200) {
                setMobileSidebarOpen(false);
              } else {
                setSidebarCollapsed((prev) => !prev);
                setHovered(false);
              }
            }}
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={`text-white/90 hover:text-white p-1 rounded transition-colors cursor-pointer ${
              isNarrow ? 'hidden' : 'inline-flex items-center justify-center'
            }`}
          >
            <i className="bi bi-list text-xl leading-none" />
          </button>
        </div>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden sl-scrollbar pb-6">
          {/* Profile Section */}
          <div
            className={`flex items-center gap-3.5 py-3.5 mb-5 border-y-2 border-white/10 transition-all duration-200 ${
              isNarrow ? 'justify-center px-2' : 'px-5'
            }`}
          >
            <div className="shrink-0">
              <SafeImage
                src="/images/avatars/face1.jpg"
                alt="Jane Doe"
                width={50}
                height={50}
                className={`rounded-full border-2 border-white object-cover transition-all duration-200 ${
                  isNarrow ? 'w-8 h-8' : 'w-[50px] h-[50px]'
                }`}
                fallbackText="J"
              />
            </div>
            {!isNarrow && (
              <div className="min-w-0">
                <h6 className="text-white text-sm font-semibold leading-tight truncate">
                  {t('Jane Doe')}
                </h6>
                <div className="text-xs text-white/75 mt-0.5 text-start">
                  {t('Online')}
                </div>
              </div>
            )}
          </div>

          {/* Menu List */}
          <nav className="px-2.5">
            <ul className="space-y-1 p-0 m-0 list-none">
              {silkMenu.map((item) => {
                const isOpen = !!openMenus[item.label];
                const active = isActive(item.route) || hasActiveChild(item);

                if (item.children) {
                  return (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => toggleSubmenu(item)}
                        className={`w-full flex items-center gap-2.5 rounded-md py-2 px-3.5 text-[15px] text-white/95 hover:text-white hover:bg-white/10 transition-colors cursor-pointer relative whitespace-nowrap ${
                          active ? 'bg-white/10 text-white' : ''
                        } ${isNarrow ? 'justify-center px-2' : ''}`}
                      >
                        <i className={`${item.icon} text-lg w-5 text-center shrink-0`} />
                        {!isNarrow && (
                          <>
                            <span className="truncate flex-1 text-start">
                              {t(item.label)}
                            </span>
                            <i
                              className={`bi bi-chevron-right text-xs transition-transform duration-200 shrink-0 ${
                                isOpen
                                  ? dir === 'rtl'
                                    ? '-rotate-90'
                                    : 'rotate-90'
                                  : dir === 'rtl'
                                  ? 'rotate-180'
                                  : ''
                              }`}
                            />
                          </>
                        )}
                      </button>

                      {/* Animated Submenu */}
                      <div
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${
                          isOpen && !isNarrow ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'
                        }`}
                      >
                        <ul className="mt-1 space-y-0.5 ps-5 pe-0 list-none">
                          {item.children.map((child) => {
                            const childActive = isActive(child.route);
                            return (
                              <li key={child.route}>
                                <Link
                                  to={child.route}
                                  className={`flex items-center gap-2 rounded-md py-1.5 px-3 text-[14px] transition-colors whitespace-nowrap ${
                                    childActive
                                      ? 'bg-white/10 text-white font-medium'
                                      : 'text-white/80 hover:text-white hover:bg-white/10'
                                  }`}
                                >
                                  <i className="bi bi-dot text-lg leading-none shrink-0" />
                                  <span className="truncate">{t(child.label)}</span>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </li>
                  );
                }

                return (
                  <li key={item.label}>
                    <Link
                      to={item.route || '/'}
                      className={`flex items-center gap-2.5 rounded-md py-2 px-3.5 text-[15px] transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-white/10 text-white font-medium'
                          : 'text-white/95 hover:text-white hover:bg-white/10'
                      } ${isNarrow ? 'justify-center px-2' : ''}`}
                    >
                      <i className={`${item.icon} text-lg w-5 text-center shrink-0`} />
                      {!isNarrow && <span className="truncate">{t(item.label)}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </aside>
    </>
  );
}
