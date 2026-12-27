import { AlignmentType, Paragraph, ShadingType, TextRun, UnderlineType } from 'docx';
import { BODY_SIZE, FONT, WHITE_HEX } from './docxConstants';
import { hexColor } from './docxHelpers';
import { errorTypes } from '../../constants/tabValues';
import { GRAMMARCHECKER, SPELLCHECKER } from '../../constants/constants';
import { correctorDocxColors } from '../../../../const/StyleConstants';

const paragraphSpacing = { line: 320, after: 80 };

const toRuns = (runs) => runs.length > 0 ? runs : [new TextRun({ text: '' })];

const buildBodyFromTokens = (tokens, paragraphProps) => {
  if (!tokens) return [];
  const paragraphRuns = [[]];

  for (const token of tokens) {
    if (token.type === 'paragraphBreak') {
      paragraphRuns.push([]);
    } else if (token.type === 'lineBreak') {
      paragraphRuns.at(-1).push(new TextRun({ text: '', break: 1 }));
    } else if (token.corrected) {
      const color = hexColor(errorTypes[token.correction_type]?.color || WHITE_HEX);
      paragraphRuns.at(-1).push(new TextRun({
        text: token.text, font: FONT, size: BODY_SIZE,
        shading: { type: ShadingType.SOLID, color, fill: color },
        underline: { type: UnderlineType.SINGLE, color }
      }));
    } else {
      paragraphRuns.at(-1).push(new TextRun({ text: token.text, font: FONT, size: BODY_SIZE }));
    }
  }

  return paragraphRuns.map((runs) => new Paragraph({ ...paragraphProps, children: toRuns(runs) }));
};

const buildBodyFromHtml = (htmlString, paragraphProps) => {
  const container = document.createElement('div');

  return htmlString.split('\n').map((line) => {
    container.innerHTML = line;
    const runs = [];

    container.childNodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        if (node.textContent) runs.push(new TextRun({ text: node.textContent, font: FONT, size: BODY_SIZE }));
      } else if (node.nodeName === 'SPAN') {
        const color = correctorDocxColors[node.className];
        runs.push(color
          ? new TextRun({
            text: node.textContent, font: FONT, size: BODY_SIZE,
            shading: { type: ShadingType.SOLID, color, fill: color },
            underline: { type: UnderlineType.SINGLE, color }
          })
          : new TextRun({ text: node.textContent, font: FONT, size: BODY_SIZE })
        );
      }
    });

    return new Paragraph({ ...paragraphProps, children: toRuns(runs) });
  });
};

const buildBodyFromEditor = (editor, paragraphProps) => {
  const paragraphs = [];
  let currentRuns = [];

  const flushParagraph = () => {
    paragraphs.push(new Paragraph({ ...paragraphProps, children: toRuns(currentRuns) }));
    currentRuns = [];
  };

  editor.state.doc.forEach((node) => {
    if (node.type.name === 'paragraph') {
      node.forEach((inline) => {
        if (inline.type.name === 'hardBreak') {
          currentRuns.push(new TextRun({ text: '', break: 1 }));
          return;
        }
        if (inline.type.name !== 'text') return;

        const mark = inline.marks.find((m) => m.type.name === 'reactComponent');
        if (mark) {
          const color = hexColor(errorTypes[mark.attrs.errorType]?.color || WHITE_HEX);
          currentRuns.push(new TextRun({
            text: inline.text, font: FONT, size: BODY_SIZE,
            shading: { type: ShadingType.SOLID, color, fill: color },
            underline: { type: UnderlineType.SINGLE, color }
          }));
        } else {
          currentRuns.push(new TextRun({ text: inline.text, font: FONT, size: BODY_SIZE }));
        }
      });
      flushParagraph();
    }
  });

  return paragraphs;
};

// alignment: AlignmentType of the text paragraphs
// fromEditor: the text as it is now in the editor (with the accepted and rejected corrections), not as it was analysed
export const buildDocBody = (errorResponse, subTab, editor, { alignment = AlignmentType.BOTH, fromEditor = false } = {}) => {
  const paragraphProps = { alignment, spacing: paragraphSpacing };
  if (fromEditor) return buildBodyFromEditor(editor, paragraphProps);
  if (subTab === SPELLCHECKER) return buildBodyFromTokens(errorResponse?.speller, paragraphProps);
  if (subTab === GRAMMARCHECKER) return buildBodyFromTokens(errorResponse?.grammatika, paragraphProps);
  const html = errorResponse?.margitudLaused?.[subTab];
  if (html) return buildBodyFromHtml(html, paragraphProps);
  return buildBodyFromEditor(editor, paragraphProps);
};
