import { Archive, Footprints, HeartHandshake, LayoutDashboard, Trees } from 'lucide-react';
import type { Language } from '../api/types';
import type { Translations } from '../i18n/translations';

interface HeaderBarProps {
  language: Language;
  t: Translations;
  onLanguageChange: (language: Language) => void;
  disabled?: boolean;
}

export function HeaderBar({ language, t, onLanguageChange, disabled = false }: HeaderBarProps) {
  const nav = language === 'hi' ? ['आज', 'सैर', 'परिवार', 'पुराने रिकॉर्ड'] : ['Today', 'Walking zone', 'Family', 'Replay'];
  const items = [
    { id: 'main-content', Icon: LayoutDashboard }, { id: 'walking-zone', Icon: Footprints },
    { id: 'family-title', Icon: HeartHandshake }, { id: 'history-label', Icon: Archive },
  ];
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="flex min-w-0 items-center gap-2.5">
          <div
            className="brand-mark"
            aria-hidden="true"
          >
            <Trees className="h-6 w-6" strokeWidth={2.2} />
          </div>
          <div className="min-w-0">
            <h1 className="brand-name">{t.appName}</h1>
            <p className="brand-subtitle">{language === 'hi' ? 'Sahaara' : 'सहारा'}</p>
          </div>
        </div>

        <nav className="site-nav" aria-label={language === 'hi' ? 'मुख्य नेविगेशन' : 'Main navigation'}>
          {items.map(({ id, Icon }, index) => (
            <a key={id} href={`#${id}`}><Icon size={19} aria-hidden="true" />{nav[index]}</a>
          ))}
        </nav>
        <div
          role="group"
          aria-label={t.languageSwitchLabel}
          className="language-switch"
        >
          <button
            type="button"
            disabled={disabled}
            aria-pressed={language === 'hi'}
            onClick={() => onLanguageChange('hi')}
            lang="hi"
            className={`min-h-12 rounded-lg px-3 text-base font-semibold transition-colors ${
              language === 'hi'
                ? 'bg-brand text-white'
                : 'text-ink hover:bg-surface disabled:opacity-60'
            }`}
          >
            {t.hindiLabel}
          </button>
          <button
            type="button"
            disabled={disabled}
            aria-pressed={language === 'en'}
            onClick={() => onLanguageChange('en')}
            lang="en"
            className={`min-h-12 rounded-lg px-3 text-base font-semibold transition-colors ${
              language === 'en'
                ? 'bg-brand text-white'
                : 'text-ink hover:bg-surface disabled:opacity-60'
            }`}
          >
            {t.englishLabel}
          </button>
        </div>
      </div>
    </header>
  );
}
