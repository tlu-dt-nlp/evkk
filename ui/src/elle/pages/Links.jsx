import { Box, Typography } from '@mui/material';
import SingleLink from '../components/SingleLink';
import '@fontsource/exo-2/600.css';
import { IMAGES } from '../resources/images/link-images';
import { useTranslation } from 'react-i18next';
import ResponsiveDrawer from '../components/ResponsiveDrawer';
import './styles/Links.css';
import { HashFragmentRouteConstants, LinksDrawerList } from '../const/RouteConstants';

export default function Links() {
  const { t } = useTranslation();

  return (
    <div className="links">
      <ResponsiveDrawer lists={LinksDrawerList}>
        <Box className="text-justify">
          <Typography id={HashFragmentRouteConstants.LINKS_INTRODUCTION}>
            {t('links_introtext')}
          </Typography>
        </Box>

        <br /><br />

        <Box>
          <div id={HashFragmentRouteConstants.LINKS_DICTIONARIES} />
          <Typography variant="h3">
            {t('common_dictionaries')}
          </Typography>
        </Box>

        <SingleLink
          siteLink={'https://sonaveeb.ee/'}
          name={t('links.names.sonaveeb')}
          text={t('links.descriptions.sonaveeb')}
          image={IMAGES.sonaveeb}
          tags={[t('common.tags.concisedictionary'), t('common.tags.termdictionary')]} />

        <SingleLink
          siteLink={'https://sonaveeb.ee/lite'}
          name={t('links.names.keeleoppijasonaveeb')}
          text={t('links.descriptions.keeleoppijasonaveeb')}
          image={IMAGES.keeleoppija_sonaveeb}
          tags={[t('common.tags.languagelearningdictionary')]} />

        <SingleLink
          siteLink={'https://portaal.eki.ee/sonaraamatud.html'}
          name={t('links.names.ekisonaraamatud')}
          text={t('links.descriptions.ekisonaraamatud')}
          image={IMAGES.eki}
          tags={[t('common.tags.dictionaries'), t('common.tags.termdictionary'), t('common.tags.dialectdictionary'), t('common.tags.cognatelanguages')]} />

        <SingleLink
          siteLink={'https://glosbe.com/'}
          name={t('links.names.glosbe')}
          text={t('links.descriptions.glosbe')}
          image={IMAGES.glosbe}
          tags={[t('common.tags.translationdictionary')]} />

        <Box>
          <div id={HashFragmentRouteConstants.LINKS_TRANSLATION_TOOLS} />
          <Typography variant="h3">
            {t('common_translation_tools')}
          </Typography>
        </Box>

        <SingleLink
          siteLink={'https://tolkevarav.eki.ee/'}
          name={t('links.names.tolkevarav')}
          text={t('links.descriptions.tolkevarav')}
          image={IMAGES.eki}
          tags={[t('common.tags.translationapp'), t('common.tags.free')]} />

        <SingleLink
          siteLink={'https://masintolge.ut.ee/'}
          name={t('links.names.neurotolge')}
          text={t('links.descriptions.neurotolge')}
          image={IMAGES.neurotolge}
          tags={[t('common.tags.translationapp'), t('common.tags.textcorrector'), t('common.tags.free')]} />

        <SingleLink
          siteLink={'https://translate.tilde.com/#/'}
          name={t('links.names.tilde')}
          text={t('links.descriptions.tilde')}
          image={IMAGES.tilde}
          tags={[t('common.tags.translationapp'), t('common.tags.free'), t('common.tags.paidcontent')]} />

        <SingleLink
          siteLink={'https://translate.google.com/?sl=et&tl=en&op=translate'}
          name={t('links.names.googletranslate')}
          text={t('links.descriptions.googletranslate')}
          image={IMAGES.google_translate}
          tags={[t('common.tags.translationapp'), t('common.tags.free')]} />

        <SingleLink
          siteLink={'https://www.deepl.com/en/translator'}
          name={t('links.names.deepl')}
          text={t('links.descriptions.deepl')}
          image={IMAGES.deepl}
          tags={[t('common.tags.translationapp'), t('common.tags.free'), t('common.tags.paidcontent')]} />


        <Box>
          <div id={HashFragmentRouteConstants.LINKS_ESTONIAN_TEXTS} />
          <Typography variant="h3">
            {t('common_estonian_texts')}
          </Typography>
        </Box>

        <Box>
          <div id={HashFragmentRouteConstants.LINKS_MEDIA_TEXTS} />
          <Typography variant="h4">
            {t('links_media_texts')}
          </Typography>
        </Box>

        <SingleLink
          siteLink={'https://www.err.ee/'}
          name={t('links.names.erruudised')}
          text={t('links.descriptions.erruudised')}
          image={IMAGES.err_logo}
          tags={[t('common.tags.news'), t('common.tags.free')]} />

        <SingleLink
          siteLink={'https://www.kultuurileht.ee/'}
          name={t('links.names.kultuurileht')}
          text={t('links.descriptions.kultuurileht')}
          image={IMAGES.kultuurileht}
          tags={[t('common.tags.news'), t('common.tags.free')]} />

        <SingleLink
          siteLink={'https://www.ohtuleht.ee/'}
          name={t('links.names.ohtuleht')}
          text={t('links.descriptions.ohtuleht')}
          image={IMAGES.ohtuleht}
          tags={[t('common.tags.news'), t('common.tags.paidcontent')]} />

        <SingleLink
          siteLink={'https://www.postimees.ee/'}
          name={t('links.names.postimees')}
          text={t('links.descriptions.postimees')}
          image={IMAGES.postimees}
          tags={[t('common.tags.news'), t('common.tags.paidcontent'), t('common.tags.podcast')]} />

        <SingleLink
          siteLink={'https://www.delfi.ee/'}
          name={t('links.names.delfi')}
          text={t('links.descriptions.delfi')}
          image={IMAGES.delfi}
          tags={[t('common.tags.news'), t('common.tags.paidcontent'), t('common.tags.podcast')]} />

        <Box>
          <div id={HashFragmentRouteConstants.LINKS_LITERATURE} />
          <Typography variant="h4">
            {t('links_literature')}
          </Typography>
        </Box>

        <SingleLink
          siteLink={'https://www.digar.ee/arhiiv/et'}
          name={t('links.names.digar')}
          text={t('links.descriptions.digar')}
          image={IMAGES.digar}
          tags={[t('common.tags.books'), t('common.tags.magazines'), t('common.tags.archive'), t('common.tags.free')]} />

        <SingleLink
          siteLink={'https://www.digiraamat.ee/index/index/tab/free'}
          name={t('links.names.digiraamat')}
          text={t('links.descriptions.digiraamat')}
          image={IMAGES.digiraamat}
          tags={[t('common.tags.ebooks'), t('common.tags.emagazines'), t('common.tags.books'), t('common.tags.magazines'), t('common.tags.free'), t('common.tags.paidcontent')]} />

        <SingleLink
          siteLink={'https://www.kriso.ee/cgi-bin/shop/freeebooks.html'}
          name={t('links.names.krisostomus')}
          text={t('links.descriptions.krisostomus')}
          image={IMAGES.krisostomus}
          tags={[t('common.tags.ebooks'), t('common.tags.emagazines'), t('common.tags.books'), t('common.tags.magazines'), t('common.tags.free'), t('common.tags.paidcontent')]} />

        <SingleLink
          siteLink={'https://galerii.kirmus.ee/grafo/grupp.php?id=3'}
          name={t('links.names.grafo')}
          text={t('links.descriptions.grafo')}
          image={IMAGES.grafo}
          tags={[t('common.tags.books'), t('common.tags.free'), t('common.tags.archive'), t('common.tags.forkids')]} />

        <SingleLink
          siteLink={'https://kreutzwald.kirmus.ee/'}
          name={t('links.names.kreutzwaldisaj')}
          text={t('links.descriptions.kreutzwaldisaj')}
          image={IMAGES.kreuzwaldisajand}
          tags={[t('common.tags.books'), t('common.tags.ebooks'), t('common.tags.free'), t('common.tags.archive')]} />

        <Box>
          <div id={HashFragmentRouteConstants.LINKS_ACADEMIC_TEXTS} />
          <Typography variant="h4">
            {t('links_academic_texts')}
          </Typography>
        </Box>

        <SingleLink
          siteLink={'https://www.etera.ee/'}
          name={t('links.names.etera')}
          text={t('links.descriptions.etera')}
          image={IMAGES.etera}
          tags={[t('common.tags.theses'), t('common.tags.textbooks'), 'ajalehed', t('common.tags.magazines'), t('common.tags.books'), t('common.tags.free'), t('common.tags.archive')]} />

        <SingleLink
          siteLink={'https://digikogu.taltech.ee/'}
          name={t('links.names.taltech')}
          text={t('links.descriptions.taltech')}
          image={IMAGES.taltech}
          tags={[t('common.tags.theses'), t('common.tags.textbooks'), t('common.tags.magazines'), t('common.tags.free'), t('common.tags.archive')]} />

        <SingleLink
          siteLink={'https://dspace.ut.ee/'}
          name={'ADA'}
          text={t('links.descriptions.dspace')}
          image={IMAGES.tu}
          tags={[t('common.tags.theses'), t('common.tags.textbooks'), t('common.tags.books'), t('common.tags.magazines'), t('common.tags.free'), t('common.tags.archive')]} />

        <Box>
          <div id={HashFragmentRouteConstants.LINKS_AUDIOVISUAL_MEDIA} />
          <Typography variant="h3">
            {t('common_audiovisual_media')}
          </Typography>
        </Box>

        <Box>
          <div id={HashFragmentRouteConstants.LINKS_SERIES_FILMS_VIDEOS} />
          <Typography variant="h4">
            {t('links_series_films_videos')}
          </Typography>
        </Box>

        <SingleLink
          siteLink={'https://jupiter.err.ee/video'}
          name={t('links.names.jupiter')}
          text={t('links.descriptions.jupiter')}
          image={IMAGES.jupiter}
          tags={[t('common.tags.television'), t('common.tags.free'), t('common.tags.shows'), t('common.tags.series'), t('common.tags.films')]} />

        <SingleLink
          siteLink={'https://lasteekraan.err.ee/'}
          name={t('links.names.lasteekraan')}
          text={t('links.descriptions.lasteekraan')}
          image={IMAGES.lasteekraan}
          tags={[t('common.tags.free'), t('common.tags.forkids'), t('common.tags.audiobooks'), t('common.tags.shows'), t('common.tags.series'), t('common.tags.films')]} />

        <SingleLink
          siteLink={'https://arhiiv.err.ee/'}
          name={t('links.names.errarhiiv')}
          text={t('links.descriptions.errarhiiv')}
          image={IMAGES.err_arhiiv}
          tags={[t('common.tags.free'), t('common.tags.shows'), t('common.tags.series'), t('common.tags.films'), t('common.tags.archive')]} />

        <SingleLink
          siteLink={'https://arkaader.ee/landing/br/rHczO7kKnl'}
          name={t('links.names.arkaader')}
          text={t('links.descriptions.arkaader')}
          image={IMAGES.arkaader}
          tags={[t('common.tags.films'), t('common.tags.free'), t('common.tags.archive')]} />

        <SingleLink
          siteLink={'https://kanal2.postimees.ee/pluss/avaleht'}
          name={t('links.names.kanal2')}
          text={t('links.descriptions.kanal2')}
          image={IMAGES.kanal2}
          tags={[t('common.tags.television'), t('common.tags.films'), t('common.tags.shows'), t('common.tags.series'), t('common.tags.paidcontent')]} />

        <SingleLink
          siteLink={'https://play.tv3.ee/'}
          name={t('links.names.tv3play')}
          text={t('links.descriptions.tv3play')}
          image={IMAGES.tv3play}
          tags={[t('common.tags.series'), t('common.tags.shows'), t('common.tags.films'), t('common.tags.free')]} />

        <SingleLink
          siteLink={'https://go3.tv/'}
          name={t('links.names.go3')}
          text={t('links.descriptions.go3')}
          image={IMAGES.go3}
          tags={[t('common.tags.series'), t('common.tags.shows'), t('common.tags.films'), t('common.tags.videorental'), t('common.tags.paidcontent'), t('common.tags.television')]} />

        <Box>
          <div id={HashFragmentRouteConstants.LINKS_RADIO_AUDIO_PODCASTS} />
          <Typography variant="h4">
            {t('links_radio_audio_podcasts')}
          </Typography>
        </Box>

        <SingleLink
          siteLink={'https://r4.err.ee/1011175/keelekodi-urok-jestonskogo-jazyka'}
          name={t('links.names.keelekodi')}
          text={t('links.descriptions.keelekodi')}
          image={IMAGES.r4}
          tags={[t('common.tags.podcast')]} />

        <SingleLink
          siteLink={'https://podcastid.ee/'}
          name={t('links.names.eestiraadiojapodcastid')}
          text={t('links.descriptions.eestipodcastid')}
          image={IMAGES.podcastid}
          tags={[t('common.tags.podcast')]} />

        <SingleLink
          siteLink={'https://vikerraadio.err.ee/'}
          name={t('links.names.vikerraadio')}
          text={t('links.descriptions.vikerraadio')}
          image={IMAGES.vikerraadio}
          tags={[t('common.tags.radio')]} />

        <SingleLink
          siteLink={'https://r2.err.ee/'}
          name={t('links.names.raadiokaks')}
          text={t('links.descriptions.raadiokaks')}
          image={IMAGES.raadio2}
          tags={[t('common.tags.radio')]} />

        <SingleLink
          siteLink={'https://skyplus.sky.ee/'}
          name={t('links.names.skyplus')}
          text={t('links.descriptions.skyplus')}
          image={IMAGES.sky}
          tags={[t('common.tags.radio'), t('common.tags.news'), t('common.tags.podcast')]} />

        <SingleLink
          siteLink={'https://kuku.postimees.ee/'}
          name={t('links.names.kukuraadio')}
          text={t('links.descriptions.kukuraadio')}
          image={IMAGES.kukuraadio}
          tags={[t('common.tags.radio'), t('common.tags.news')]} />

        <SingleLink
          siteLink={'https://jupiter.err.ee/raadioteater'}
          name={t('links.names.raadioteater')}
          text={t('links.descriptions.raadioteater')}
          image={IMAGES.jupiter}
          tags={[t('common.tags.radioshow'), t('common.tags.serial')]} />

        <Box>
          <div id={HashFragmentRouteConstants.LINKS_LEARNING_RESOURCES} />
          <Typography variant="h3">
            {t('common_learning_resources')}
          </Typography>
        </Box>

        <Box>
          <div id={HashFragmentRouteConstants.LINKS_LANGUAGE_LEARNING_MATERIALS_AND_EXERCISES} />
          <Typography variant="h4">
            {t('links_language_learning_materials_and_exercises')}
          </Typography>
        </Box>

        <SingleLink
          siteLink={'https://sonaveeb.ee/learn'}
          name={t('links.names.sonaveebikeeleope')}
          text={t('links.descriptions.sonaveebikeeleope')}
          image={IMAGES.sonaveeb}
          tags={[t('common.tags.spelling'), t('common.tags.design'), t('common.tags.beginnerlanguagelearner'), t('common.tags.studymaterial'), t('common.tags.free')]} />

        <SingleLink
          siteLink={'https://eki.ee/teatmik/'}
          name={t('links.names.ekiteatmik')}
          text={t('links.descriptions.ekiteatmik')}
          image={IMAGES.eki}
          tags={[t('common.tags.studymaterial'), t('common.tags.spelling'), t('common.tags.design'), t('common.tags.free')]} />

        <SingleLink
          siteLink={'https://www.taskutark.ee/aine/eesti-keel/'}
          name={t('links.names.taskutark')}
          text={t('links.descriptions.taskutark')}
          image={IMAGES.taskutark}
          tags={[t('common.tags.studymaterial'), t('common.tags.exercise'), t('common.tags.spelling'), t('common.tags.design'), t('common.tags.free'), t('common.tags.paidcontent')]} />

        <SingleLink
          siteLink={'https://e-koolikott.ee/'}
          name={t('links.names.ekoolikott')}
          text={t('links.descriptions.ekoolikott')}
          image={IMAGES.ekoolikott}
          tags={[t('common.tags.studymaterial'), t('common.tags.exercise'), t('common.tags.free')]} />

        <SingleLink
          siteLink={'https://www.opiq.ee/Search/Kits?searchPhrase=&CurriculumGroup=&classcourse=&subject=Estonian&publishinghouse=&package=&language=&sortingorder=LanguageFirst'}
          name={t('links.names.opiq')}
          text={t('links.descriptions.opiq')}
          image={IMAGES.opiq}
          tags={[t('common.tags.textbooks'), t('common.tags.free'), t('common.tags.paidcontent'), t('common.tags.studymaterial'), t('common.tags.exercise')]} />

        <SingleLink
          siteLink={'https://eis.harno.ee/'}
          name={t('links.names.eisi')}
          text={t('links.descriptions.eisi')}
          image={IMAGES.eis}
          tags={[t('common.tags.exercise'), t('common.tags.free'), t('common.tags.exam')]} />

        <SingleLink
          siteLink={'http://web.meis.ee/testest/goto.php?target=root_1&client_id=integratsioon'}
          name={t('links.names.tasemetestid')}
          text={t('links.descriptions.tasemetestid')}
          image={IMAGES.eesti_k_tasemetestid}
          tags={[t('common.tags.exercise'), t('common.tags.free'), t('common.tags.exam')]} />

        <SingleLink
          siteLink={'http://keeleabi.eki.ee/?leht=11'}
          name={t('links.names.ekikeelenouande')}
          text={t('links.descriptions.ekikeelenouande')}
          image={IMAGES.eki}
          tags={[t('common.tags.exercise'), t('common.tags.free')]} />

        <SingleLink
          siteLink={'https://www.tandm.ee/harjutused/'}
          name={t('links.names.tandm')}
          text={t('links.descriptions.tandm')}
          image={IMAGES.tandm}
          tags={[t('common.tags.exercise'), t('common.tags.studymaterial'), t('common.tags.exam'), t('common.tags.free')]} />

        <SingleLink
          siteLink={'https://puskiniuulits-keel.weebly.com/'}
          name={t('links.names.puskiniuulits')}
          text={t('links.descriptions.puskiniuulits')}
          image={IMAGES.puskini_uulits}
          tags={[t('common.tags.studymaterial'), t('common.tags.free'), t('common.tags.computer')]} />

        <SingleLink
          siteLink={'https://www.nutilugemik.ee/'}
          name={t('links.names.nutilugemik')}
          text={t('links.descriptions.nutilugemik')}
          image={IMAGES.nutilugemik}
          tags={[t('common.tags.studymaterial'), t('common.tags.exercise'), t('common.tags.forkids'), t('common.tags.free')]} />

        <SingleLink
          siteLink={'https://eestikeel.eu/'}
          name={t('links.names.eestikeel')}
          text={t('links.descriptions.eestikeel')}
          image={IMAGES.eestikeel}
          tags={[t('common.tags.studymaterial'), t('common.tags.exercise'), t('common.tags.free')]} />

        <SingleLink
          siteLink={'https://kuulamineonkuld.ee/'}
          name={t('links.names.kuulamineonkuld')}
          text={t('links.descriptions.kuulamineonkuld')}
          image={IMAGES.raagimine_hobe_kuulamine_kuld}
          tags={[t('common.tags.studymaterial'), t('common.tags.exercise'), t('common.tags.forkids'), t('common.tags.free')]} />

        <Box>
          <div id={HashFragmentRouteConstants.LINKS_LANGUAGE_LEARNING_GAMES} />
          <Typography variant="h4">
            {t('links_language_learning_games')}
          </Typography>
        </Box>

        <SingleLink
          siteLink={'http://k44nuk.ee/'}
          name={t('links.names.kaanuk')}
          text={t('links.descriptions.kaanuk')}
          image={IMAGES.kaanuk}
          tags={[t('common.tags.game'), t('common.tags.computer'), t('common.tags.free')]} />

        <SingleLink
          siteLink={'https://play.google.com/store/apps/details?id=com.AblasAlpa.AlpaOnUnity&hl=en_US&gl=US'}
          name={t('links.names.alpakids')}
          text={t('links.descriptions.alpakids')}
          image={IMAGES.alpakids}
          tags={[t('common.tags.paidcontent'), t('common.tags.game'), t('common.tags.smartdevice'), t('common.tags.forkids')]} />

        <SingleLink
          siteLink={'http://www11.edu.fi/retki_viroon/'}
          name={t('links.names.retkeestisse')}
          text={t('links.descriptions.retkeestisse')}
          image={IMAGES.retkeestisse}
          tags={[t('common.tags.free'), t('common.tags.game'), t('common.tags.computer'), t('common.tags.exercise'), t('common.tags.forkids')]} />

        <SingleLink
          siteLink={'https://sonaveeb.ee/games'}
          name={t('links.names.sonaveebikeelemangud')}
          text={t('links.descriptions.sonaveebikeelemangud')}
          image={IMAGES.sonaveeb}
          tags={[t('common.tags.free'), t('common.tags.game'), t('common.tags.computer'), t('common.tags.smartdevice')]} />

        <SingleLink
          siteLink={'https://keeleressursid.ee/et/keelemangud'}
          name={t('links.names.keeleressmangud')}
          text={t('links.descriptions.keeleressmangud')}
          image={IMAGES.ekrk}
          tags={[t('common.tags.free'), t('common.tags.game'), t('common.tags.computer')]} />

        <Box>
          <div id={HashFragmentRouteConstants.LINKS_LEARNING_ENVIRONMENTS_AND_COURSES} />
          <Typography variant="h3">
            {t('common_learning_environments_and_courses')}
          </Typography>
        </Box>

        <Box>
          <div id={HashFragmentRouteConstants.LINKS_LANGUAGE_LEARNING_ENVIRONMENTS} />
          <Typography variant="h4">
            {t('links_language_learning_environments')}
          </Typography>
        </Box>

        <SingleLink
          siteLink={'https://keeleklikk.ee/'}
          name={t('links.names.keeleklikkjaKeeleteejaKeelelend')}
          text={t('links.descriptions.keeleklikk')}
          image={IMAGES.keelekliki_logo}
          tags={[t('common.tags.ecourse'), t('common.tags.free'), t('common.tags.languagelearningenvironment'), t('common.tags.computer'), t('common.tags.smartdevice')]} />

        <SingleLink
          siteLink={'https://speakly.me/'}
          name={t('links.names.speakly')}
          text={t('links.descriptions.speakly')}
          image={IMAGES.speakly}
          tags={[t('common.tags.paidcontent'), t('common.tags.languagelearningenvironment'), t('common.tags.computer'), t('common.tags.smartdevice')]} />

        <SingleLink
          siteLink={'https://www.huntlab.ee/reading/walktalk-a-new-approach-to-learning-estonian'}
          name={t('links.names.walktalk')}
          text={t('links.descriptions.walktalk')}
          image={IMAGES.walktalk}
          tags={[t('common.tags.paidcontent'), t('common.tags.smartdevice'), t('common.tags.languagelearningenvironment')]} />

        <SingleLink
          siteLink={'https://multikey.app/'}
          name={t('links.names.multikey')}
          text={t('links.descriptions.multikey')}
          image={IMAGES.multikey}
          tags={[t('common.tags.free'), t('common.tags.smartdevice'), t('common.tags.languagelearningenvironment'), t('common.tags.communication')]} />

        <SingleLink
          siteLink={'https://languagedrops.com/'}
          name={t('links.names.drops')}
          text={t('links.descriptions.drops')}
          image={IMAGES.drops}
          tags={[t('common.tags.free'), t('common.tags.paidcontent'), t('common.tags.smartdevice'), t('common.tags.computer'), t('common.tags.languagelearningenvironment')]} />

        <SingleLink
          siteLink={'https://www.facebook.com/groups/raagiminuga/?locale=et_EE'}
          name={t('links.names.raagiminuga')}
          text={t('links.descriptions.raagiminuga')}
          image={IMAGES.multikey}
          tags={[t('common.tags.communication'), t('common.tags.free')]} />

        <SingleLink
          siteLink={'https://koneravi.ee/'}
          name={t('links.names.koneravi')}
          text={t('links.descriptions.koneravi')}
          image={IMAGES.koneravi}
          tags={[t('common.tags.languagelearningenvironment'), t('common.tags.forkids'), t('common.tags.computer'), t('common.tags.free'), t('common.tags.paidcontent')]} />

        <Box>
          <div id={HashFragmentRouteConstants.LINKS_LANGUAGE_COURSES} />
          <Typography variant="h4">
            {t('links_language_courses')}
          </Typography>
        </Box>

        <SingleLink
          siteLink={'https://yleilmakool.ee/oppetoo/'}
          name={t('links.names.uleilmakool')}
          text={t('links.descriptions.uleilmakool')}
          image={IMAGES.yleilmakool}
          tags={[t('common.tags.ecourse'), t('common.tags.free'), t('common.tags.paidcontent'), t('common.tags.communication')]} />

        <SingleLink
          siteLink={'https://integratsioon.ee/eesti-keele-kohvikud'}
          name={t('links.names.keelekohv')}
          text={t('links.descriptions.keelekohv')}
          image={IMAGES.integratsioon_sa}
          tags={[t('common.tags.communication'), t('common.tags.free')]} />

        <SingleLink
          siteLink={'https://ekkm.estinst.ee/eesti-keele-ope-valismaal/'}
          name={t('links.names.estkeelkult')}
          text={t('links.descriptions.estkeelkult')}
          image={IMAGES.ekkm}
          tags={[t('common.tags.course')]} />

        <SingleLink
          siteLink={'https://www.tahela.com/'}
          name={t('links.names.tahela')}
          text={t('links.descriptions.tahela')}
          image={IMAGES.tahela}
          tags={[t('common.tags.ecourse'), t('common.tags.communication'), t('common.tags.paidcontent'), t('common.tags.free'), t('common.tags.studymaterial'), t('common.tags.exercise')]} />

        <SingleLink
          siteLink={'https://keeleweb2.ut.ee/'}
          name={t('links.names.eestikeelejakultuurikursused')}
          text={t('links.descriptions.eestikeelejakultuurikursused')}
          image={IMAGES.eesti_keele_kultuuri_kursused}
          tags={[t('common.tags.ecourse'), t('common.tags.studymaterial'), t('common.tags.exercise'), t('common.tags.free')]} />

        <Box>
          <div id={HashFragmentRouteConstants.LINKS_FOR_TEACHERS} />
          <Typography variant="h3">
            {t('common_for_teachers')}
          </Typography>
        </Box>

        <SingleLink
          siteLink={'https://leplanner.ee/et/'}
          name={t('links.names.leplanner')}
          text={t('links.descriptions.leplanner')}
          image={IMAGES.leplanner}
          tags={[t('common.tags.classroomscenarios')]} />

        <SingleLink
          siteLink={'https://haridustehnoloogid.ee/blog/'}
          name={t('links.names.ehtl')}
          text={t('links.descriptions.ehtl')}
          image={IMAGES.ehtl}
          tags={[t('common.tags.creatingexercises')]} />

        <SingleLink
          siteLink={'https://pghtl.wordpress.com/e-abimehed/'}
          name={t('links.names.pghtl')}
          text={t('links.descriptions.pghtl')}
          image={IMAGES.pghtl}
          tags={[t('common.tags.creatingexercises')]} />

        <SingleLink
          siteLink={'https://sonaveeb.ee/teacher-tools/#/home'}
          name={t('links.names.sonaveeboptooriistad')}
          text={t('links.descriptions.sonaveeboptooriistad')}
          image={IMAGES.sonaveeb}
          tags={[t('common.tags.languagelevels'), t('common.tags.levelassessment'), t('common.tags.estonianasasecondlanguage'), 'EKI']} />

        <SingleLink
          siteLink={'https://tekstiks.ee/'}
          name={t('links.names.tekstiks')}
          text={t('links.descriptions.tekstiks')}
          image={IMAGES.tekstiks}
          tags={[t('common.tags.creatingexercises')]} />

        <Box>
          <div id={HashFragmentRouteConstants.LINKS_ESTONIAN_LANGUAGE_CORPORA} />
          <Typography variant="h3">
            {t('common_estonian_language_corpora')}
          </Typography>
        </Box>

        <SingleLink
          siteLink={'https://korp.keeleressursid.ee/'}
          name={t('links.names.korp')}
          text={t('links.descriptions.korp')}
          image={IMAGES.korp}
          tags={[t('common.tags.corpusquery')]} />

        <SingleLink
          siteLink={'http://keeleveeb.ee/'}
          name={t('links.names.keeleveeb')}
          text={t('links.descriptions.keeleveeb')}
          image={IMAGES.keeleveeb}
          tags={[t('common.tags.concisedictionary'), t('common.tags.corpora'), t('common.tags.corpusquery'), t('common.tags.termdictionary')]} />

        <SingleLink
          siteLink={'https://skell.sketchengine.eu/#home'}
          name={t('links.names.skell')}
          text={t('links.descriptions.skell')}
          image={IMAGES.skell}
          tags={[t('common.tags.corpusquery'), t('common.tags.examplesentences'), t('common.tags.worddesign')]} />

        <SingleLink
          siteLink={'https://eki.ee/keeletehnoloogia/keelekorpused/'}
          name={t('links.names.ekikeelekogud')}
          text={t('links.descriptions.ekikeelekogud')}
          image={IMAGES.eki}
          tags={[t('common.tags.corpora')]} />
      </ResponsiveDrawer>
    </div>
  );
}
