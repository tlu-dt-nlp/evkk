import ModalBase from '../ModalBase';
import TextUpload from '../../TextUpload';
import { Button, TextField } from '@mui/material';
import { DefaultButtonStyle } from '../../../const/StyleConstants';
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import { changeOwnTexts, queryStore } from '../../../store/QueryStore';
import { useAnalytics } from '../../../context/AnalyticsContext';
import { useLanguageCheck } from '../../../hooks/useLanguageCheck';
import LanguageWarningModal from '../LanguageWarningModal';

export default function OwnTextsModal({ isOpen, setIsOpen }) {

  const { t } = useTranslation();
  const [textInput, setTextInput] = useState('');
  const { trackEvent } = useAnalytics();
  const { checkLanguage, cancelLanguageCheck, languageWarning, isCheckingLanguage } = useLanguageCheck();

  useEffect(() => {
    // ownTexts is null in the initial store state
    setTextInput(queryStore.getState().ownTexts ?? '');
  }, []);

  // when the modal is closed during the check, the text must not be saved
  useEffect(() => {
    if (!isOpen) cancelLanguageCheck();
  }, [isOpen, cancelLanguageCheck]);

  const saveText = text => {
    trackEvent('Own text', 'save', 'own-text-modal');
    queryStore.dispatch(changeOwnTexts(text));
    setIsOpen(false);
  };

  const handleSubmit = async () => {
    if (await checkLanguage(textInput)) saveText(textInput);
  };

  const confirmLanguageWarning = () => {
    if (!languageWarning) return;
    const { text } = languageWarning;
    cancelLanguageCheck();
    saveText(text);
  };

  return (
    <ModalBase
      isOpen={isOpen}
      setIsOpen={setIsOpen}
      title="own_texts"
    >
      <TextField
        multiline
        rows={8}
        label={t('textupload_primary_modal_title')}
        value={textInput}
        onChange={e => setTextInput(e.target.value)}
        slotProps={{
          input: {
            readOnly: isCheckingLanguage,
            endAdornment: !isCheckingLanguage && <TextUpload sendTextFromFile={setTextInput} />
          }
        }}
      />
      <Button
        variant="contained"
        sx={DefaultButtonStyle}
        disabled={!textInput?.trim() || isCheckingLanguage}
        onClick={handleSubmit}
      >
        {t('textupload_primary_modal_save')}
      </Button>
      <LanguageWarningModal
        warning={languageWarning}
        confirmLabel="textupload_primary_modal_save"
        onConfirm={confirmLanguageWarning}
        onCancel={cancelLanguageCheck}
      />
    </ModalBase>
  );
}
