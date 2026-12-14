import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, FormControl, InputLabel, ListItemText, MenuItem, OutlinedInput, Select } from '@mui/material';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import { CorrectorErrorCircle } from '../../../../const/StyleConstants';
import { errorTypes } from '../../constants/tabValues';
import { useEditorContext } from '../../providers/EditorProvider';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  className: 'error-type-filter-menu',
  // the default 'selectedMenu' focuses the last selected item, which scrolls the menu to the end when all are selected
  variant: 'menu',
  slotProps: {
    paper: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 250
      }
    }
  }
};

// The theme (StyleConstants) makes every InputLabel a static label above the field; this restores MUI's own
// small outlined label, which sits inside the field and moves into the border gap when there is a value
const outlinedLabelStyle = {
  position: 'absolute',
  top: 0,
  left: 0,
  transformOrigin: 'top left',
  transform: 'translate(14px, 9px) scale(1)',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  maxWidth: 'calc(100% - 24px)',
  contain: 'none',
  pointerEvents: 'none',
  '&.MuiInputLabel-shrink': {
    transform: 'translate(14px, -9px) scale(0.75)',
    maxWidth: 'calc(133% - 32px)'
  }
};

// Dropdown for hiding and showing error types (EditorProvider errorTypeFilter). types: the error types in the result
// Built like MUI's "multiple select with checkmarks" example
export default function ErrorTypeFilter({ types }) {
  const { t } = useTranslation();
  const { hiddenErrorTypes, setHiddenErrorTypes, setHoveredErrorId } = useEditorContext(() => ({}));

  const labelId = useId();

  const label = t('corrector_error_type_filter_label');
  const getTypeLabel = type => t(errorTypes[type]?.label ?? type);
  const shownTypes = types.filter(type => !hiddenErrorTypes.includes(type));

  const handleChange = event => {
    const { value } = event.target;
    // on autofill the value is a comma-separated string
    const selected = typeof value === 'string' ? value.split(',') : value;
    // a hidden mark loses its mouse leave handler, so a hover on it would stay
    setHoveredErrorId(null);
    // types that are not in the current result keep their state
    setHiddenErrorTypes([
      ...hiddenErrorTypes.filter(type => !types.includes(type)),
      ...types.filter(type => !selected.includes(type))
    ]);
  };

  return (
    <FormControl size="small" className="error-type-filter">
      <InputLabel id={labelId} sx={outlinedLabelStyle}>{label}</InputLabel>
      <Select
        labelId={labelId}
        multiple
        value={shownTypes}
        onChange={handleChange}
        input={<OutlinedInput label={label} />}
        renderValue={selected => selected.map(getTypeLabel).join(', ')}
        MenuProps={MenuProps}
      >
        {types.map(type => {
          const isSelected = shownTypes.includes(type);
          const SelectionIcon = isSelected ? CheckBoxIcon : CheckBoxOutlineBlankIcon;

          return (
            <MenuItem key={type} value={type}>
              <SelectionIcon
                fontSize="small"
                color={isSelected ? 'primary' : 'action'}
                style={{ marginRight: 8, padding: 9, boxSizing: 'content-box' }}
              />
              <Box sx={{ ...CorrectorErrorCircle(errorTypes[type]?.color), marginRight: '0.75em', flexShrink: 0 }} />
              <ListItemText primary={getTypeLabel(type)} />
            </MenuItem>
          );
        })}
      </Select>
    </FormControl>
  );
}
