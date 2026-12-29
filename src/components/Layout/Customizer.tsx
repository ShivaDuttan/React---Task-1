import { useTheme } from '../../context/ThemeContext';
import type { LangCode } from '../../data/translations';

export function Customizer() {
  const {
    theme,
    setTheme,
    dir,
    setDir,
    lang,
    setLang,
    customizerOpen,
    setCustomizerOpen,
  } = useTheme();

  return (
    <>
      {/* Fixed green Template Settings button */}
      <button
        type="button"
        onClick={() => setCustomizerOpen(true)}
        aria-label="Open Template Settings"
        className={`fixed top-[40%] ${
          dir === 'rtl' ? 'left-0 rounded-r-md' : 'right-0 rounded-l-md'
        } z-[95] w-[50px] h-[50px] bg-[#32936f] hover:bg-[#27785a] text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer`}
      >
        <i className="bi bi-gear text-2xl leading-none" />
      </button>

      {/* Offcanvas Customizer Panel */}
      {customizerOpen && (
        <div
          className="fixed inset-0 z-[1050] bg-black/20"
          onClick={() => setCustomizerOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 ${
          dir === 'rtl' ? 'left-0' : 'right-0'
        } z-[1055] w-[360px] max-w-[90vw] bg-white dark:bg-[#2b3047] shadow-2xl border-s border-[#dee2e6] dark:border-[#3a405c] flex flex-col transition-transform duration-300 ease-in-out ${
          customizerOpen
            ? 'translate-x-0'
            : dir === 'rtl'
            ? '-translate-x-full'
            : 'translate-x-full'
        }`}
        aria-label="Template Settings"
      >
        <div className="flex items-start justify-between p-6 border-b border-[#e9ecef] dark:border-[#3a405c]">
          <div>
            <h5 className="text-lg font-semibold text-[#222d33] dark:text-white mb-1">
              Template Settings
            </h5>
            <p className="text-sm text-[#6d6b77] dark:text-[#c5c8d8] m-0">
              Customize the look and behavior of the admin panel in real time.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCustomizerOpen(false)}
            aria-label="Close Template Settings"
            className="text-[#6d6b77] hover:text-[#222d33] dark:hover:text-white p-1 rounded cursor-pointer"
          >
            <i className="bi bi-x-lg text-base" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {/* Theme Mode */}
          <div className="rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-[#ecf2f9] dark:bg-[#21273e] p-5">
            <h6 className="text-sm font-semibold text-[#222d33] dark:text-white mb-1">
              Theme Mode
            </h6>
            <p className="text-sm text-[#6d6b77] dark:text-[#c5c8d8] mb-3.5">
              Switch between Light and Dark themes for a personalized interface.
            </p>
            <div className="flex items-center gap-5">
              <label className="inline-flex items-center gap-2 text-sm text-[#222d33] dark:text-white cursor-pointer">
                <input
                  type="radio"
                  name="silkTheme"
                  checked={theme === 'light'}
                  onChange={() => setTheme('light')}
                  className="accent-[#2274a5] w-4 h-4"
                />
                Light
              </label>
              <label className="inline-flex items-center gap-2 text-sm text-[#222d33] dark:text-white cursor-pointer">
                <input
                  type="radio"
                  name="silkTheme"
                  checked={theme === 'dark'}
                  onChange={() => setTheme('dark')}
                  className="accent-[#2274a5] w-4 h-4"
                />
                Dark
              </label>
            </div>
          </div>

          {/* Direction */}
          <div className="rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-[#ecf2f9] dark:bg-[#21273e] p-5">
            <h6 className="text-sm font-semibold text-[#222d33] dark:text-white mb-1">
              Directional
            </h6>
            <p className="text-sm text-[#6d6b77] dark:text-[#c5c8d8] mb-3.5">
              Choose between Left-to-Right (LTR) or Right-to-Left (RTL) layout.
            </p>
            <div className="flex items-center gap-5">
              <label className="inline-flex items-center gap-2 text-sm text-[#222d33] dark:text-white cursor-pointer">
                <input
                  type="radio"
                  name="silkDir"
                  checked={dir === 'ltr'}
                  onChange={() => setDir('ltr')}
                  className="accent-[#2274a5] w-4 h-4"
                />
                LTR
              </label>
              <label className="inline-flex items-center gap-2 text-sm text-[#222d33] dark:text-white cursor-pointer">
                <input
                  type="radio"
                  name="silkDir"
                  checked={dir === 'rtl'}
                  onChange={() => setDir('rtl')}
                  className="accent-[#2274a5] w-4 h-4"
                />
                RTL
              </label>
            </div>
          </div>

          {/* Language */}
          <div className="rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-[#ecf2f9] dark:bg-[#21273e] p-5">
            <h6 className="text-sm font-semibold text-[#222d33] dark:text-white mb-1">
              Language
            </h6>
            <p className="text-sm text-[#6d6b77] dark:text-[#c5c8d8] mb-3.5">
              Select your preferred language for the admin interface.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              {([
                ['en', 'English'],
                ['fr', 'Français'],
                ['ar', 'العربية'],
              ] as [LangCode, string][]).map(([code, label]) => (
                <label
                  key={code}
                  className="inline-flex items-center gap-2 text-sm text-[#222d33] dark:text-white cursor-pointer"
                >
                  <input
                    type="radio"
                    name="silkLang"
                    checked={lang === code}
                    onChange={() => setLang(code)}
                    className="accent-[#2274a5] w-4 h-4"
                  />
                  {label}
                </label>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
