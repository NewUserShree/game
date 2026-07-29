import React from 'react';
import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES } from '../../constants';

function LanguageSwitcher() {
  const { i18n } = useTranslation();

  return (
    <select
      className="gp-input"
      style={{ width: 'auto', padding: '6px 10px', fontSize: 13 }}
      value={i18n.language}
      onChange={(e) => i18n.changeLanguage(e.target.value)}
      aria-label="Select language"
    >
      {SUPPORTED_LANGUAGES.map((l) => (
        <option key={l.code} value={l.code}>
          {l.label}
        </option>
      ))}
    </select>
  );
}

export default LanguageSwitcher;
