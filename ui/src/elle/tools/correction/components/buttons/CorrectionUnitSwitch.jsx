import { Box, Tab, Tooltip } from '@mui/material';
import { useTranslation } from 'react-i18next';
import GenericTabs from '../../../../components/GenericTabs';
import { useAnalytics } from '../../../../context/AnalyticsContext';
import { CorrectionUnit } from '../../hooks/useGrammarV2';

const options = [
  {
    value: CorrectionUnit.SENTENCE,
    text: 'corrector_correction_unit_sentence',
    title: 'corrector_correction_unit_sentence_tooltip'
  },
  {
    value: CorrectionUnit.SEGMENT,
    text: 'corrector_correction_unit_segment',
    title: 'corrector_correction_unit_segment_tooltip'
  }
];

// Corrector test version: whether the grammar API corrects the text sentence by sentence or in segments.
// Looks like the main corrector's sub-tab buttons (CorrectorButtonGroup), which the test version does not have
export default function CorrectionUnitSwitch({ value, onChange }) {
  const { t } = useTranslation();
  const { trackEvent } = useAnalytics();

  const handleChange = (_, newValue) => {
    onChange(newValue);
    trackEvent('Correction', 'correction-unit-change', newValue);
  };

  return (
    <Box className="d-flex" sx={{ minWidth: 0 }}>
      <GenericTabs
        className="correction-toggle-button-group"
        value={value}
        handleChange={handleChange}
      >
        {options.map(option => (
          <Tab
            key={option.value}
            value={option.value}
            label={
              <Tooltip placement="top" title={t(option.title)}>
                <span>{t(option.text)}</span>
              </Tooltip>
            }
          />
        ))}
      </GenericTabs>
    </Box>
  );
}
