import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, Moon, ShoppingBag, Sun, User, X } from 'lucide-react';
import Logo from './Logo';
import { LANGS, type Lang } from '../i18n';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/', key: 'home', end: true },
  { to: '/restaurants', key: 'restaurants' },
  { to: '/about', key: 'about' },
  { to: '/how-it-works', key: 'how' },
  { to: '/contact', key: 'contact' },
] as const;

function LangSwitch() {
  const { i18n, t } = useTranslation();
  const current = (i18n.resolvedLanguage ?? 'uz') as Lang;
  return (
    <div role="group" aria-label={t('nav.language')} className="flex rounded-full border border-line bg-surface p-0.5">
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => void i18n.changeLanguage(l)}
          aria-pressed={current === l}
          className={`rounded-full px-2.5 py-1 text-xs font-bold uppercase transition ${
            current === l ? 'bg-brand text-onbrand' : 'text-muted hover:text-ink'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export default function Navbar() {
  const { t } = useTranslation();
  const { theme, toggle } = useTheme();
  const { count, setOpen } = useCart();
  const { user, logout } = useAuth();
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setMenu(false), [pathname]);

  const themeBtn = (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === 'dark' ? t('nav.toLight') : t('nav.toDark')}
      className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface transition hover:border-brand"
    >
      {theme === 'dark' ? <Sun className="h-4 w-4 text-accent" /> : <Moon className="h-4 w-4" />}
    </button>
  );

  const cartBtn = (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label={`${t('nav.cart')} (${count})`}
      className="relative grid h-9 w-9 place-items-center rounded-full border border-line bg-surface transition hover:border-brand"
    >
      <ShoppingBag className="h-4 w-4" />
      {count > 0 && (
        <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-bold text-[#242424]">
          {count}
        </span>
      )}
    </button>
  );

  const authButtons = user ? (
    <>
      <Link to="/account" className="btn-ghost !px-3.5 !py-2">
        <User className="h-4 w-4" /> <span className="max-w-24 truncate">{user.name}</span>
      </Link>
      <button type="button" onClick={logout} className="btn-ghost !px-3.5 !py-2">
        {t('nav.logout')}
      </button>
    </>
  ) : (
    <>
      <Link to="/login" className="btn-ghost !px-4 !py-2">
        {t('nav.login')}
      </Link>
      <Link to="/signup" className="btn-primary !px-4 !py-2">
        {t('nav.signup')}
      </Link>
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page/85 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((l) => (
            <NavLink
              key={l.key}
              to={l.to}
              end={'end' in l}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                  isActive ? 'bg-brand/10 text-brand' : 'text-muted hover:text-ink'
                }`
              }
            >
              {t(`nav.${l.key}`)}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <LangSwitch />
          {themeBtn}
          {cartBtn}
          {authButtons}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          {cartBtn}
          {themeBtn}
          <button
            type="button"
            onClick={() => setMenu((v) => !v)}
            aria-expanded={menu}
            aria-label={t('nav.menu')}
            className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface"
          >
            {menu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menu && (
        <div className="animate-fadeUp border-t border-line bg-page lg:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {links.map((l) => (
              <NavLink
                key={l.key}
                to={l.to}
                end={'end' in l}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-base font-semibold ${isActive ? 'bg-brand/10 text-brand' : ''}`
                }
              >
                {t(`nav.${l.key}`)}
              </NavLink>
            ))}
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-4">
              <LangSwitch />
              <div className="flex flex-1 justify-end gap-2">{authButtons}</div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
