import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Logo from './Logo';

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  return (
    <footer className="mt-10 bg-hero text-[#FFF8EE]">
      <div className="container-x grid gap-10 py-12 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm text-[#FFF8EE]/75">{t('footer.about')}</p>
        </div>
        <div>
          <h2 className="font-sans text-sm font-bold uppercase tracking-wider text-accent">{t('footer.links')}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:underline" to="/restaurants">{t('nav.restaurants')}</Link></li>
            <li><Link className="hover:underline" to="/how-it-works">{t('nav.how')}</Link></li>
            <li><Link className="hover:underline" to="/about">{t('nav.about')}</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="font-sans text-sm font-bold uppercase tracking-wider text-accent">{t('footer.company')}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:underline" to="/partner">{t('nav.partner')}</Link></li>
            <li><Link className="hover:underline" to="/contact">{t('nav.contact')}</Link></li>
            <li><Link className="hover:underline" to="/login">{t('nav.login')}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-1 py-5 text-xs text-[#FFF8EE]/70 sm:flex-row sm:justify-between">
          <span>{t('footer.rights', { year })}</span>
          <span>{t('footer.demoNote')}</span>
        </div>
      </div>
    </footer>
  );
}
