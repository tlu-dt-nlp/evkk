import { useMemo, useState } from 'react';
import Accordion from '@mui/material/Accordion';
import { CorrectorAccordionStyle, CorrectorErrorCircle } from '../../../../const/StyleConstants';
import AccordionSummary from '@mui/material/AccordionSummary';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Alert, Box } from '@mui/material';
import AccordionDetails from '@mui/material/AccordionDetails';
import { useTranslation } from 'react-i18next';
import { useEditorContext } from '../../providers/EditorProvider';
import SingleError from './SingleError';
import ErrorTypeFilter from './ErrorTypeFilter';
import { errorTypes } from '../../constants/tabValues';
import { errorMap } from '../../constants/maps';

export default function ErrorAccordion() {
  const { t } = useTranslation();
  const [expandedTypes, setExpandedTypes] = useState({});

  const {
    selectedSubTab,
    errorResponse,
    content,
    hoveredErrorId,
    errorTypeFilter,
    hiddenErrorTypes
  } = useEditorContext((state) => ({
    selectedSubTab: state.selectedSubTab,
    errorResponse: state.errorResponse,
    content: state.content
  }));

  // the errors still marked in the editor; matched by the whole attribute, a plain substring check would find
  // '5_marked' inside '15_marked'. Memoised, the list re-renders on every hover and the HTML can be long
  const markedErrorIds = useMemo(
    () => new Set([...content.matchAll(/errorid="([^"]*)"/gi)].map(match => match[1])),
    [content]
  );

  if (Object.keys(errorResponse).length === 0) {
    return (
      <Box className="corrector-right-inner">
        <Alert severity="info">{t('corrector_proofreading_gray_box')}</Alert>
      </Box>
    );
  }

  if (
    !errorResponse[errorMap[selectedSubTab]] ||
    Object.entries(errorResponse[errorMap[selectedSubTab]]).length === 0
  ) {
    return (
      <Box className="corrector-right-inner">
        <Alert severity="info">{t('corrector_proofreading_gray_box_no_errors')}</Alert>
      </Box>
    );
  }

  const errorTypeArrays = Object.entries(errorResponse[errorMap[selectedSubTab]]);

  const handleContentFilter = (errorList) => {
    return errorList.filter((value) => markedErrorIds.has(value.error_id));
  };

  const errorCount = errorTypeArrays.flatMap(([_, value]) => handleContentFilter(value)).length;

  const typeCounts = Object.fromEntries(
    errorTypeArrays
      .map(([type, errors]) => [type, handleContentFilter(errors).length])
      .filter(([, count]) => count > 0)
  );
  const resultTypes = Object.keys(typeCounts);
  // also shown while a type is hidden, otherwise it could not be shown again once only that type is left
  const isFilterShown = errorTypeFilter
    && (resultTypes.length > 1 || resultTypes.some(type => hiddenErrorTypes.includes(type)));
  const shownErrorCount = Object.entries(typeCounts)
    .filter(([type]) => !hiddenErrorTypes.includes(type))
    .reduce((sum, [, count]) => sum + count, 0);

  return (
    <div className="corrector-right">
      <Box className="corrector-right-header">
        <Box className="h4">
          {shownErrorCount === errorCount
            ? `${t('corrector_errors_in_total')}: ${errorCount}`
            : `${t('corrector_errors_shown')}: ${shownErrorCount} / ${errorCount}`}
        </Box>
        {isFilterShown && <ErrorTypeFilter types={resultTypes} />}
      </Box>
      {errorTypeArrays.map(([type, errors]) => {
        if (hiddenErrorTypes.includes(type)) return null;
        const filtered = handleContentFilter(errors);
        if (filtered.length === 0) return null;
        const isExpanded = !!expandedTypes[type];
        // the hovered error is not visible in a collapsed group, so its header is highlighted instead
        const isHeaderHighlighted = !isExpanded && hoveredErrorId !== null
          && filtered.some(error => error.error_id === hoveredErrorId);
        return (
          <Accordion
            key={type}
            square={true}
            sx={CorrectorAccordionStyle}
            expanded={isExpanded}
            onChange={(_, expanded) => setExpandedTypes(prev => ({ ...prev, [type]: expanded }))}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              className={isHeaderHighlighted ? 'error-hover-highlight' : ''}
            >
              <Box sx={CorrectorErrorCircle(errorTypes[type].color)} />
              {t(errorTypes[type].label)} ({filtered.length})
            </AccordionSummary>
            <AccordionDetails>
              <div className="d-flex gap-1 flex-column">
                {filtered.map((error) => (
                  <SingleError key={error.error_id} error={error} />
                ))}
              </div>
            </AccordionDetails>
          </Accordion>
        );
      })}
    </div>
  );
}
