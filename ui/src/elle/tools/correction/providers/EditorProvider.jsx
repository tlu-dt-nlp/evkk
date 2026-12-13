import { createContext, useContext, useMemo, useRef, useState } from 'react';
import { useGetCorrectorResult } from '../../../hooks/service/ToolsService';
import { GRAMMARCHECKER } from '../constants/constants';
import { tabValueMap, ToggleButtonCategories } from '../constants/tabConfig';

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
    pendingTextRef.current = null;
    setHoveredErrorIdState(null);
    setEditorValues(prev => ({ ...prev, errorResponse }));
  };

  const setHoveredErrorId = errorId => {
    if (hoverSync) setHoveredErrorIdState(errorId);
  };

  const setContent = content => {
    setEditorValues(prev => ({ ...prev, content }));
  };

  const analyzeText = async textToAnalyze => {
    const requestId = ++latestRequestIdRef.current;
    pendingTextRef.current = textToAnalyze;
    const result = getResult
      ? await getResult(textToAnalyze)
      : await getCorrectorResult({ tekst: textToAnalyze, model: GRAMMARCHECKER });

    // a newer request has been sent, this response is stale
    if (requestId !== latestRequestIdRef.current) return;
    pendingTextRef.current = null;

    // failed request, useFetch has already shown the error snackbar
    if (!result) return;
    // error ids are text offsets, a new result can reuse the id of an error that was hovered
    setHoveredErrorIdState(null);
    setEditorValues(prev => ({ ...prev, initialText: textToAnalyze, errorResponse: result }));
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
      hoveredErrorId,
      setHoveredErrorId,
      errorTypeFilter,
      // without the filter nothing is ever hidden
      hiddenErrorTypes: errorTypeFilter ? hiddenErrorTypes : [],
      setHiddenErrorTypes
    }),
    [editorValues, getCorrectorResult, getResult, hoveredErrorId, hoverSync, errorTypeFilter, hiddenErrorTypes]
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
