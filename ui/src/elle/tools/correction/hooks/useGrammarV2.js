import { useCallback } from 'react';
import { errorEmitter, loadingEmitter } from '../../../../App';
import { LoadingSpinnerEventType } from '../../../components/LoadingSpinner';
import { ErrorSnackbarEventType } from '../../../components/snackbar/ErrorSnackbar';
import { mapGrammarV2Response } from '../utils/grammarV2Mapper';

const GRAMMAR_V2_API_URL = 'https://api.tartunlp.ai/grammar/v2';
const GRAMMAR_V2_MAX_TEXT_LENGTH = 10000;
// without a timeout a hanging API would keep the full-page loader open until the browser gives up
const GRAMMAR_V2_TIMEOUT_MS = 60000;

// How the API corrects the text: each sentence on its own, or consecutive sentences together in segments of up to
// about 1000 tokens (the model then sees the context of each sentence). The response has the same format for both
export const CorrectionUnit = {
  SENTENCE: 'sentence',
  SEGMENT: 'segment'
};

const statusErrors = {
  413: ErrorSnackbarEventType.GRAMMAR_SENTENCE_TOO_LONG,
  422: ErrorSnackbarEventType.GRAMMAR_INVALID_TEXT,
  429: ErrorSnackbarEventType.TOO_MANY_REQUESTS,
  502: ErrorSnackbarEventType.GRAMMAR_MODEL_UNAVAILABLE,
  503: ErrorSnackbarEventType.GRAMMAR_MODEL_UNAVAILABLE
};

// Calls the TartuNLP grammar API directly from the browser (it allows CORS). Not done with useFetch, which would send
// the user's ELLE access token to the external API.
// Returns the corrector result ({ grammatika, grammatikaVead }), or null after showing an error snackbar.
export const useGrammarV2 = () => {
  const getGrammarV2Result = useCallback(async (text, correctionUnit = CorrectionUnit.SENTENCE) => {
    if (text.length > GRAMMAR_V2_MAX_TEXT_LENGTH) {
      errorEmitter.emit(ErrorSnackbarEventType.GRAMMAR_TEXT_TOO_LONG);
      return null;
    }

    // the editor separates lines inside a paragraph with \r, the API gets them as spaces (offsets stay the same)
    const apiText = text.replaceAll('\r', ' ');

    loadingEmitter.emit(LoadingSpinnerEventType.LOADER_START);
    try {
      let response;
      try {
        response = await fetch(GRAMMAR_V2_API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: apiText, language: 'et', correction_unit: correctionUnit }),
          signal: AbortSignal.timeout(GRAMMAR_V2_TIMEOUT_MS)
        });
      } catch {
        // network error or timeout
        errorEmitter.emit(navigator.onLine
          ? ErrorSnackbarEventType.GRAMMAR_MODEL_UNAVAILABLE
          : ErrorSnackbarEventType.NO_INTERNET_CONNECTION);
        return null;
      }

      if (!response.ok) {
        errorEmitter.emit(statusErrors[response.status] ?? ErrorSnackbarEventType.GENERIC_ERROR);
        return null;
      }

      try {
        // mapped onto the editor's own text, so line breaks inside a paragraph stay line breaks
        return mapGrammarV2Response(text, await response.json());
      } catch (e) {
        console.error('Could not process the grammar API response', e);
        errorEmitter.emit(ErrorSnackbarEventType.GENERIC_ERROR);
        return null;
      }
    } finally {
      loadingEmitter.emit(LoadingSpinnerEventType.LOADER_END);
    }
  }, []);

  return { getGrammarV2Result };
};
