import { Box, Typography } from '@mui/material';
import SingleLinkedResourceList from './SingleLinkedResourceList';
import { conferences_workshops, publications, theses, media_coverage } from '../../const/PublicationsAndGrantsConstants';
import { useTranslation } from 'react-i18next';
import '../styles/Publications.css';
import { HashFragmentRouteConstants } from '../../const/RouteConstants';

export default function Publications() {
  const { t } = useTranslation();

  const translateList = list => list.map(item => ({
    ...item,
    id: item.content,
    content: t(item.content),
    href: item.hrefKey ? t(item.hrefKey) : item.href
  }));

  return (
    <Box className="publications-container">
      <Typography>{t('common_publications_intro')}</Typography>

      <Box>
        <Typography
          id={HashFragmentRouteConstants.PUBLICATIONS_GRADUATION_PAPERS}
          variant="h4"
        >
          {t('common_graduation_papers')}
        </Typography>
      </Box>
      <SingleLinkedResourceList list={translateList(theses)} />

      <Box>
        <Typography
          id={HashFragmentRouteConstants.PUBLICATIONS_CONFERENCES_AND_WORKSHOPS}
          variant="h4"
        >
          {t('common_conferences_and_workshops')}
        </Typography>
      </Box>
      <SingleLinkedResourceList list={translateList(conferences_workshops)} />

      <Box>
        <Typography
          id={HashFragmentRouteConstants.PUBLICATIONS_ARTICLES}
          variant="h4"
        >
          {t('common_articles')}
        </Typography>
      </Box>
      <SingleLinkedResourceList list={translateList(publications)} />

      <Box>
        <Typography
          id={HashFragmentRouteConstants.PUBLICATIONS_MEDIA_COVERAGE}
          variant="h4"
        >
          {t('common_media_coverage')}
        </Typography>
      </Box>
      <SingleLinkedResourceList list={translateList(media_coverage)} />
    </Box>
  );
}
