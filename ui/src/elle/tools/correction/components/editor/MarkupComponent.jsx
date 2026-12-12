import { useState } from 'react';
import { MarkViewContent } from '@tiptap/react';
import Tooltip from '@mui/material/Tooltip';
import { styled } from '@mui/material/styles';
import './styles/CorrectorInput.css';
import { errorTypes } from '../../constants/tabValues';
import SingleError from '../errors/SingleError';
import { useEditorContext } from '../../providers/EditorProvider';

const WhiteTooltip = styled(({ className, ...props }) => (
  <Tooltip
    {...props}
    classes={{ popper: className }}
    slotProps={{
      popper: {
        modifiers: [
          {
            name: 'offset',
            options: {
              offset: [0, -8]
            }
          }
        ]
      }
    }}
  />
))(() => ({
  [`& .MuiTooltip-tooltip`]: {
    backgroundColor: '#fff',
    border: '1px solid #eee',
    padding: 0,
    boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.2)'
  },
  [`& .MuiTooltip-arrow:before`]: {
    color: '#fff'
  }
}));

export default function MarkupComponent(props) {
  const { initialText, correctedText, errorType, errorId, classValue } = props.HTMLAttributes;
  // not rendered to HTML (see MarkComponentExtension), read from the mark itself
  const { shortExplanation, longExplanation } = props.mark?.attrs ?? {};

  const [isClosed, setIsClosed] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { hoveredErrorId, setHoveredErrorId, hiddenErrorTypes } = useEditorContext(() => ({}));
  const isHovered = hoveredErrorId !== null && hoveredErrorId === errorId;
  // a hidden error type (EditorProvider errorTypeFilter) is shown as plain text, the mark itself stays in the document
  const isHiddenType = hiddenErrorTypes.includes(errorType);

  const error = {
    text: initialText,
    corrected_text: correctedText,
    correction_type: errorType,
    error_id: errorId,
    short_explanation: shortExplanation,
    long_explanation: longExplanation
  };

  const hasError = initialText && correctedText;
  const canOpen = hasError && !isClosed && !isHiddenType;

  const handleSingleErrorClose = () => {
    setIsClosed(true);
    setIsOpen(false);
  };

  return (
    <WhiteTooltip
      title={<SingleError error={error} onClose={handleSingleErrorClose} />}
      enterTouchDelay={0}
      leaveTouchDelay={3000}
      arrow
      placement="top"
      open={canOpen && isOpen}
      onOpen={() => setIsOpen(true)}
      onClose={() => setIsOpen(false)}
    >
      <span className="markup-component-content" tabIndex={isHiddenType ? -1 : 0}>
        <span
          className={isHiddenType
            ? 'mark-view-content-wrapper-hidden'
            : `mark-view-content-wrapper ${classValue}${isHovered ? ' error-hover-highlight' : ''}`}
          style={isHiddenType ? undefined : { backgroundColor: errorTypes[errorType]?.color }}
          onMouseEnter={isHiddenType ? undefined : () => setHoveredErrorId(errorId)}
          onMouseLeave={isHiddenType ? undefined : () => setHoveredErrorId(null)}
        >
          <MarkViewContent />
        </span>
      </span>
    </WhiteTooltip>
  );
}
