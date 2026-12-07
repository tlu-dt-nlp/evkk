import { useTranslation } from 'react-i18next';
import ConfirmationModal from './ConfirmationModal';

const getLanguageName = (languageCode, uiLanguage) => {
  try {
    return new Intl.DisplayNames([uiLanguage], { type: 'language' }).of(languageCode);
  } catch {
    return languageCode;
  }
};

export default function LanguageWarningModal({ warning, confirmLabel, onConfirm, onCancel }) {
  const { t, i18n } = useTranslation();
  if (!warning) return null;

  return (
    <ConfirmationModal
      isOpen
      setIsOpen={onCancel}
      title="language_warning_title"
      message={t('language_warning', { language: getLanguageName(warning.language, i18n.language) })}
      confirmLabel={confirmLabel}
      cancelLabel="common_cancel"
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  );
}
