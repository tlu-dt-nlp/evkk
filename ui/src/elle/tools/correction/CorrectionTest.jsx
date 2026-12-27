import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink } from 'react-router-dom';
import { Alert, Box, Button } from '@mui/material';
import { EditorProvider } from './providers/EditorProvider';
import './Correction.css';
import { tabValueMap } from './constants/tabConfig';
import { GRAMMARCHECKER } from './constants/constants';
import { RouteConstants } from '../../const/RouteConstants';
import { CorrectionUnit, useGrammarV2 } from './hooks/useGrammarV2';
import CorrectorInput from './components/editor/CorrectorInput';
import CorrectorButton from './components/buttons/CorrectorButton';
import CorrectionInfoIcon from './components/info/CorrectionInfoIcon';
import ErrorAccordion from './components/errors/ErrorAccordion';
import CorrectionUnitSwitch from './components/buttons/CorrectionUnitSwitch';

// Test version of the corrector: only the grammar checker, using the TartuNLP grammar API v2 with error explanations
export default function CorrectionTest() {
  const { t } = useTranslation();
  const { getGrammarV2Result } = useGrammarV2();
  // applies from the next analysis
  const [correctionUnit, setCorrectionUnit] = useState(CorrectionUnit.SENTENCE);
  const getResult = useCallback(text => getGrammarV2Result(text, correctionUnit), [getGrammarV2Result, correctionUnit]);

  return (
    <EditorProvider getResult={getResult} initialSubTab={GRAMMARCHECKER} hoverSync errorTypeFilter>
      <Box className="global-page-content-container">
        <div className="global-page-content-container-inner correction-container-inner">
          <Box className="correction-tab-context-wrapper">
            <Alert
              severity="info"
              className="correction-test-alert"
              action={
                <Button
                  component={RouterLink}
                  to={`/${RouteConstants.CORRECTOR}`}
                  variant="text"
                  sx={{ fontWeight: 'bold' }}
                >
                  {t('corrector_test_version_main_corrector_link')}
                </Button>
              }
            >
              {t('corrector_test_version_text')}
            </Alert>
            <Box className="correction-layout">
              {/* no sub-tab buttons (the grammar checker is the only one), instead the switch for the correction unit */}
              <div className="correction-button-group">
                <CorrectionUnitSwitch value={correctionUnit} onChange={setCorrectionUnit} />
                <CorrectionInfoIcon fixedHeight>
                  {t('corrector_test_version_info')}
                </CorrectionInfoIcon>
              </div>
              <div className="correction-input-group correction-input-group-split-scroll">
                <div className="correction-input-group-inner">
                  <CorrectorInput tab={tabValueMap.CORRECTOR_TEST} />
                  <CorrectorButton analyticsLabel="corrector-test" />
                </div>
                <div className="correction-input-group-inner correction-results-scroll">
                  <div className="correction-results-scroll-content">
                    <ErrorAccordion />
                  </div>
                </div>
              </div>
            </Box>
          </Box>
        </div>
      </Box>
    </EditorProvider>
  );
}
