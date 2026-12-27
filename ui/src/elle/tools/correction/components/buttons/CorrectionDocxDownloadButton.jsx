import './CorrectionDocxDownloadButton.css';
import DownloadIcon from '@mui/icons-material/Download';
import { Box, Button, Checkbox, Divider, FormControlLabel, Popover, Tooltip, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useEditorContext } from '../../providers/EditorProvider';
import { tabValueMap, ToggleButtonCategories } from '../../constants/tabConfig';
import { DocumentState, documentStateLabels, downloadAsDocx } from '../../utils/exportToDocx';
import { DefaultButtonStyle5px } from '../../../../const/StyleConstants';
import { useAnalytics } from '../../../../context/AnalyticsContext';

export default function CorrectionDocxDownloadButton({ tab }) {
  const { t } = useTranslation();
  const { trackEvent } = useAnalytics();

  const { editor, errorResponse, selectedSubTab } = useEditorContext((state) => ({
    editor: state.editor,
    errorResponse: state.errorResponse,
    selectedSubTab: state.selectedSubTab
  }));

  const hasResults = errorResponse && Object.keys(errorResponse).length > 0;

  // the test version has only one view, so instead of the views it offers the text as analysed and as it is now
  const isTestVersion = tab === tabValueMap.CORRECTOR_TEST;
  const options = isTestVersion
    ? Object.values(DocumentState).map(state => ({ value: state, text: documentStateLabels[state] }))
    : (ToggleButtonCategories[tab] ?? []);
  const getDefaultSelection = () => {
    if (isTestVersion) return [DocumentState.CURRENT];
    return selectedSubTab ? [selectedSubTab] : [];
  };

  const [anchorEl, setAnchorEl] = useState(null);
  const [selected, setSelected] = useState(getDefaultSelection);
  const [includeHeader, setIncludeHeader] = useState(true);

  useEffect(() => {
    if (selectedSubTab && !isTestVersion) setSelected([selectedSubTab]);
  }, [selectedSubTab]);

  const handleOpen = (e) => {
    if (!hasResults) return;
    setSelected(getDefaultSelection());
    setIncludeHeader(true);
    setAnchorEl(e.currentTarget);
  };

  const handleClose = () => setAnchorEl(null);

  const handleToggle = (value) => {
    setSelected((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const handleDownload = () => {
    if (isTestVersion) {
      selected.forEach((state) => {
        downloadAsDocx(editor, tab, selectedSubTab, errorResponse, t, includeHeader, state);
      });
      trackEvent('Download', 'export', `correction-test-docx-[${selected.join(',')}]-summary:${includeHeader}`);
    } else {
      selected.forEach((subTab) => {
        downloadAsDocx(editor, tab, subTab, errorResponse, t, includeHeader);
      });
      trackEvent('Download', 'export', `correction-docx-[${selected.join(',')}]-summary:${includeHeader}`);
    }
    handleClose();
  };

  const open = Boolean(anchorEl);

  return (
    <>
      <Tooltip title={t('corrector_download_docx_hover')} placement="top">
        <DownloadIcon
          onClick={handleOpen}
          className={`download-icon${hasResults ? '' : ' disabled'}`}
        />
      </Tooltip>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Box className="download-popover-box">
          <Typography variant="subtitle2" className="download-popover-title">
            {t(isTestVersion ? 'corrector_download_select_state' : 'corrector_download_select_views')}
          </Typography>
          <Box className="download-checkbox-list">
            {options.map((btn) => (
              <FormControlLabel
                key={btn.value}
                control={
                  <Checkbox
                    size="small"
                    checked={selected.includes(btn.value)}
                    onChange={() => handleToggle(btn.value)}
                  />
                }
                label={t(btn.text)}
              />
            ))}
          </Box>
          <Divider className="download-divider" />
          <FormControlLabel
            control={
              <Checkbox
                size="small"
                checked={includeHeader}
                onChange={(e) => setIncludeHeader(e.target.checked)}
              />
            }
            label={t('corrector_download_include_summary')}
          />
          <Button
            sx={DefaultButtonStyle5px}
            variant="contained"
            fullWidth
            disabled={selected.length === 0}
            onClick={handleDownload}
          >
            {t('corrector_download_docx_button')}
          </Button>
        </Box>
      </Popover>
    </>
  );
}
