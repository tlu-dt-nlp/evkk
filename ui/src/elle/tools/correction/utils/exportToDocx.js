import { AlignmentType, Document, Packer } from 'docx';
import { saveAs } from 'file-saver';
import { tabValueMap, ToggleButtonCategories } from '../constants/tabConfig';
import { errorMap } from '../constants/maps';
import { BODY_SIZE, FONT } from './docx/docxConstants';
import { spacer } from './docx/docxHelpers';
import { buildTitleBlock } from './docx/docxTitleBlock';
import {
  buildComplexityHeader,
  buildCorrectorHeader,
  buildTextLevelHeader,
  buildVocabularyHeader
} from './docx/docxHeaders';
import { buildDocBody } from './docx/docxBody';

// Which text the corrector test version downloads: the text as it was analysed, or as it is now in the editor, with
// the accepted corrections applied and the rejected ones unmarked
export const DocumentState = {
  INITIAL: 'initial',
  CURRENT: 'current'
};

export const documentStateLabels = {
  [DocumentState.INITIAL]: 'corrector_download_state_initial',
  [DocumentState.CURRENT]: 'corrector_download_state_current'
};

const headerBuilders = {
  [tabValueMap.CORRECTOR]: (subTab, errorResponse, t) => buildCorrectorHeader(subTab, errorResponse, t),
  [tabValueMap.CORRECTOR_TEST]: (subTab, errorResponse, t) => buildCorrectorHeader(subTab, errorResponse, t),
  [tabValueMap.PROFICIENCY_LEVEL]: (_, errorResponse, t) => buildTextLevelHeader(errorResponse, t),
  [tabValueMap.COMPLEXITY]: (_, errorResponse, t) => buildComplexityHeader(errorResponse, t),
  [tabValueMap.VOCABULARY]: (_, errorResponse, t) => buildVocabularyHeader(errorResponse, t)
};

// the error lists of the result with only the errors that are still marked in the editor (not accepted or rejected)
const withRemainingErrors = (editor, subTab, errorResponse) => {
  const errorKey = errorMap[subTab];
  const errorLists = errorResponse?.[errorKey];
  if (!errorLists) return errorResponse;

  const markedErrorIds = new Set();
  editor.state.doc.descendants(node => {
    if (!node.isText) return;
    node.marks
      .filter(mark => mark.type.name === 'reactComponent' && mark.attrs.errorId !== null)
      .forEach(mark => markedErrorIds.add(mark.attrs.errorId));
  });

  const remaining = Object.fromEntries(Object.entries(errorLists)
    .map(([type, errors]) => [type, (errors ?? []).filter(error => markedErrorIds.has(error.error_id))]));
  return { ...errorResponse, [errorKey]: remaining };
};

// documentState: only given by the corrector test version, see DocumentState
export const downloadAsDocx = (editor, mainTab, subTab, errorResponse, t, includeHeader = true, documentState = null) => {
  if (!editor) return;

  const isCurrentState = documentState === DocumentState.CURRENT;
  const headerResponse = isCurrentState ? withRemainingErrors(editor, subTab, errorResponse) : errorResponse;
  const headerParagraphs = includeHeader ? (headerBuilders[mainTab]?.(subTab, headerResponse, t) ?? []) : [];
  const subTabLabel = getSubTabLabel(subTab, t);
  const stateLabel = documentState ? t(documentStateLabels[documentState]) : null;
  const titleBlock = buildTitleBlock(stateLabel ? `${subTabLabel} (${stateLabel.toLowerCase()})` : subTabLabel);
  // justified text can leave wide gaps between words, the test version uses left alignment
  const alignment = mainTab === tabValueMap.CORRECTOR_TEST ? AlignmentType.LEFT : AlignmentType.BOTH;
  const bodyParagraphs = buildDocBody(errorResponse, subTab, editor, { alignment, fromEditor: isCurrentState });

  const doc = new Document({
    styles: {
      default: {
        document: { run: { font: FONT, size: BODY_SIZE } }
      }
    },
    sections: [
      {
        properties: { page: { margin: { top: 1080, bottom: 1080, left: 1080, right: 1080 } } },
        children: [...titleBlock, ...headerParagraphs, spacer(160), ...bodyParagraphs]
      }
    ]
  });

  const filenameLabel = stateLabel ? `${subTabLabel}_${stateLabel.replaceAll(' ', '-')}` : subTabLabel;
  const filename = `${filenameLabel}_${formatTimestamp()}.docx`;

  Packer.toBlob(doc).then((blob) => saveAs(blob, filename));
};

const formatTimestamp = () => {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}_${pad(now.getHours())}-${pad(now.getMinutes())}`;
};

const getSubTabLabel = (subTab, t) => {
  const textMap = Object.values(ToggleButtonCategories).flat().reduce((acc, { value, text }) => ({
    ...acc,
    [value]: text
  }), {});
  return t(textMap[subTab] ?? subTab);
};
