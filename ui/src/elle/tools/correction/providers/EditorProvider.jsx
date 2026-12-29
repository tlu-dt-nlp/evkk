import { createContext, useContext, useMemo, useRef, useState } from 'react';
import { useGetCorrectorResult } from '../../../hooks/service/ToolsService';
import { GRAMMARCHECKER } from '../constants/constants';
import { tabValueMap, ToggleButtonCategories } from '../constants/tabConfig';
import { useAnalytics } from '../../../context/AnalyticsContext';
import { useLanguageCheck } from '../../../hooks/useLanguageCheck';

export const EditorContext = createContext();

// getResult: optional function (text => result) replacing the default corrector request, e.g. for the test version
// hoverSync: hovering an error in the editor highlights it in the error list and vice versa
// errorTypeFilter: the error list has a dropdown for hiding error types, in the list and in the editor
export function EditorProvider({
  children,
  getResult = null,
  initialSubTab = ToggleButtonCategories[tabValueMap.CORRECTOR][0].value,
  hoverSync = false,
  errorTypeFilter = false
}) {
  const [hoveredErrorId, setHoveredErrorIdState] = useState(null);
  const [hiddenErrorTypes, setHiddenErrorTypes] = useState([]);
  const [editorValues, setEditorValues] = useState({
    text: '',
    content: '',
    initialText: '',
    selectedSubTab: initialSubTab,
    errorResponse: {},
    editor: null
  });
  const { getCorrectorResult } = useGetCorrectorResult();
  const { checkLanguage, cancelLanguageCheck, languageWarning } = useLanguageCheck();
  const { trackToolAnalyze } = useAnalytics();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const latestRequestIdRef = useRef(0);
  const pendingTextRef = useRef(null);

  const setText = newText => {
    setEditorValues(prev => ({ ...prev, text: newText }));
  };

  const setEditor = editor => {
    setEditorValues(prev => ({ ...prev, editor }));
  };

  const setSelectedSubTab = selectedSubTab => {
    setEditorValues(prev => ({ ...prev, selectedSubTab }));
  };

  const setErrorResponse = errorResponse => {
    // drop the result of any request still in flight
    latestRequestIdRef.current++;
    cancelLanguageCheck();
    pendingTextRef.current = null;
    setIsAnalyzing(false);
    setHoveredErrorIdState(null);
    setEditorValues(prev => ({ ...prev, errorResponse }));
  };

  const setHoveredErrorId = errorId => {
    if (hoverSync) setHoveredErrorIdState(errorId);
  };

  const setContent = content => {
    setEditorValues(prev => ({ ...prev, content }));
  };

  const isStale = requestId => requestId !== latestRequestIdRef.current;

  // track: count in analytics only when the user clicks btn, not on automatic re-analysis after a tab switch
  const analyzeText = async (textToAnalyze, { withLanguageCheck = false, track = false } = {}) => {
    const requestId = ++latestRequestIdRef.current;
    pendingTextRef.current = textToAnalyze;
    setIsAnalyzing(true);

    try {
      if (withLanguageCheck) {
        const canAnalyze = await checkLanguage(textToAnalyze);
        if (!canAnalyze || isStale(requestId)) return;
      } else {
        cancelLanguageCheck();
      }

      if (track) trackToolAnalyze('corrector');
      const result = getResult
        ? await getResult(textToAnalyze)
        : await getCorrectorResult({ tekst: textToAnalyze, model: GRAMMARCHECKER });
      if (isStale(requestId)) return;

      pendingTextRef.current = null;
      // on a failed request result is empty and useFetch has already shown the error snackbar
      if (result) {
        // error ids are text offsets, a new result can reuse the id of an error that was hovered
        setHoveredErrorIdState(null);
        setEditorValues(prev => ({ ...prev, initialText: textToAnalyze, errorResponse: result }));
      }
    } finally {
      if (!isStale(requestId)) setIsAnalyzing(false);
    }
  };

  const confirmLanguageWarning = async () => {
    if (!languageWarning) return;
    const { text } = languageWarning;
    cancelLanguageCheck();
    await analyzeText(text, { track: true });
  };

  const reanalyzeIfStale = async () => {
    const { text, initialText, errorResponse } = editorValues;
    const hasResults = Object.keys(errorResponse).length !== 0;
    if (!hasResults || text === initialText || text === pendingTextRef.current) return;
    await analyzeText(text);
  };

  const value = useMemo(
    () => ({
      editorValues,
      setEditorValues,
      setText,
      setEditor,
      setSelectedSubTab,
      setErrorResponse,
      setContent,
      analyzeText,
      reanalyzeIfStale,
      isAnalyzing,
      languageWarning,
      confirmLanguageWarning,
      cancelLanguageCheck,
      hoveredErrorId,
      setHoveredErrorId,
      errorTypeFilter,
      // without the filter nothing is ever hidden
      hiddenErrorTypes: errorTypeFilter ? hiddenErrorTypes : [],
      setHiddenErrorTypes
    }),
    [editorValues, getCorrectorResult, getResult, checkLanguage, cancelLanguageCheck, trackToolAnalyze, isAnalyzing,
      languageWarning, hoveredErrorId, hoverSync, errorTypeFilter, hiddenErrorTypes]
  );
  return (
    <EditorContext.Provider value={value}>
      {children}
    </EditorContext.Provider>
  );
}

export function useEditorContext(selector) {
  const context = useContext(EditorContext);

  if (!context) {
    throw new Error('useEditorContext must be used within EditorProvider');
  }

  const { editorValues, ...setters } = context;

  return {
    ...(selector ? selector(editorValues) : editorValues),
    ...setters
  };
}
