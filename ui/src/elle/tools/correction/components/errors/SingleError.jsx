import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, IconButton, Paper } from '@mui/material';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import { useEditorContext } from '../../providers/EditorProvider';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

export default function SingleError({
                                        error,
                                        onClose = null
                                      }) {
  const { t } = useTranslation();
  const [isLongExplanationShown, setIsLongExplanationShown] = useState(false);
  const { editor, hoveredErrorId, setHoveredErrorId } = useEditorContext(state => ({
    editor: state.editor
  }));
  // the same component is shown in the editor's tooltip (with onClose), hover sync is only for the error list
  const isInList = onClose === null;
  const isHovered = isInList && hoveredErrorId !== null && hoveredErrorId === error.error_id;

  const handleChange = (isAcceptSelected = false) => {
    onClose?.();
    // the error's card and mark disappear under the pointer, so their mouse leave never fires
    setHoveredErrorId(null);
    if (!editor) return;

    requestAnimationFrame(() => {
      let markFrom = null;
      let markTo = null;

      editor.state.doc.descendants((node, pos) => {
        if (node.isText) {
          const mark = node.marks.find(m =>
            m.type.name === 'reactComponent' && m.attrs.errorId === error.error_id
          );
          if (mark) {
            markFrom = pos;
            markTo = pos + node.nodeSize;
            return false;
          }
        }
      });

      if (markFrom === null) return;

      editor.chain().command(({ tr }) => {
        const markType = editor.schema.marks.reactComponent;
        tr.removeMark(markFrom, markTo, markType);
        if (isAcceptSelected) {
          tr.replaceWith(markFrom, markTo, editor.schema.text(error.corrected_text));
        }
        return true;
      }).run();
    });
  };

  return (
    <Paper
      className={`correction-single-error-tooltip p-2 d-flex flex-column gap-1${isHovered ? ' error-hover-highlight' : ''}`}
      onMouseEnter={isInList ? () => setHoveredErrorId(error.error_id) : undefined}
      onMouseLeave={isInList ? () => setHoveredErrorId(null) : undefined}
    >
      <div className="correction-single-error">
        <span className="corrector-error-word">
          {error.text}
        </span>
        <KeyboardArrowRightIcon fontStyle="small" />
        <strong>{error.corrected_text}</strong>
      </div>
      {error.short_explanation && (
        <div className="correction-single-error-explanation">
          <span>{error.short_explanation}</span>
          {isLongExplanationShown && error.long_explanation && (
            <span className="correction-single-error-explanation-long">{error.long_explanation}</span>
          )}
          {error.long_explanation && (
            <Button
              className="correction-single-error-explanation-toggle"
              size="small"
              variant="text"
              onClick={() => setIsLongExplanationShown(isShown => !isShown)}
            >
              {t(isLongExplanationShown ? 'corrector_explanation_show_less' : 'corrector_explanation_show_more')}
            </Button>
          )}
        </div>
      )}
      <span className="fix-pair d-flex gap-1">
        <IconButton
          className="corrector-error-icon-button"
          color="success"
          onClick={() => handleChange(true)}
        >
          <CheckCircleIcon fontSize="medium" />
        </IconButton>
        <IconButton
          className="corrector-error-icon-button"
          color="error"
          onClick={() => handleChange(false)}
        >
          <CancelIcon fontSize="medium" />
        </IconButton>
      </span>
    </Paper>
  );
}
