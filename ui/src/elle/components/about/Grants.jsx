import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';
import SingleLinkedResourceList from './SingleLinkedResourceList';
import { grants } from '../../const/PublicationsAndGrantsConstants';

export default function Grants() {
  const { t } = useTranslation();

  const translatedGrants = grants.map(item => ({ ...item, id: item.content, content: t(item.content) }));

  return (
    <Box>
      <SingleLinkedResourceList list={translatedGrants}/>
    </Box>
  );
}
