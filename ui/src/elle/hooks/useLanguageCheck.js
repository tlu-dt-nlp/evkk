import { useCallback, useRef, useState } from 'react';
import { useGetLanguageDetection } from './service/ToolsService';

const ESTONIAN_LANGUAGE_CODE = 'et';
const MIN_PROBABILITY = 0.5;

const isNonEstonian = detection => Boolean(detection?.keel)
  && detection.keel !== ESTONIAN_LANGUAGE_CODE
  && detection.toenaosus >= MIN_PROBABILITY;

export const useLanguageCheck = () => {
  const { getLanguageDetection } = useGetLanguageDetection();
  const [languageWarning, setLanguageWarning] = useState(null);
  const [isCheckingLanguage, setIsCheckingLanguage] = useState(false);
  const latestCheckRef = useRef(0);

  // Returns true if the text can be used: it is Estonian, too short to tell, or detection failed.
  // Returns false if the warning was opened, or the check was cancelled or replaced by a newer one.
  const checkLanguage = useCallback(async text => {
    const checkId = ++latestCheckRef.current;
    setIsCheckingLanguage(true);
    const detection = await getLanguageDetection({ tekst: text });
    if (checkId !== latestCheckRef.current) return false;

    setIsCheckingLanguage(false);
    if (!isNonEstonian(detection)) return true;

    setLanguageWarning({ language: detection.keel, text });
    return false;
  }, [getLanguageDetection]);

  // closes the warning and ignores the result of a check still in flight
  const cancelLanguageCheck = useCallback(() => {
    latestCheckRef.current++;
    setIsCheckingLanguage(false);
    setLanguageWarning(null);
  }, []);

  return { checkLanguage, cancelLanguageCheck, languageWarning, isCheckingLanguage };
};
