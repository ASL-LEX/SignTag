import { Box, Grid, Typography } from '@mui/material';
import { VideoViewProps, VideoEntryView } from './VideoView.component';
import { AssignTagMutation } from '../graphql/tag/tag';
import { useTranslation } from 'react-i18next';

export interface EntryViewProps extends Omit<VideoViewProps, 'url'> {
  entry: Pick<NonNullable<AssignTagMutation['assignTag']>['entry'], 'signedUrl' | 'contentType' | 'signlabRecording'>;
  showCue?: boolean;
}

export const EntryView: React.FC<EntryViewProps> = (props) => {
  if (props.showCue) {
    return <ShowWithCue {...props} />;
  }
  return getEntryView(props);
};


interface GetEntryViewProps extends Omit<VideoViewProps, 'url'> {
  entry: Pick<NonNullable<AssignTagMutation['assignTag']>['entry'], 'signedUrl' | 'contentType'>
}

const getEntryView = (props: GetEntryViewProps) => {
  if (props.entry.contentType.startsWith('video/')) {
    return <VideoEntryView {...props} url={props.entry.signedUrl} />;
  }
  if (props.entry.contentType.startsWith('image/')) {
    return <ImageEntryView {...props} />;
  }
  console.error('Unknown entry type');
  return <p>Placeholder</p>;
};

const ImageEntryView: React.FC<GetEntryViewProps> = (props) => {
  return (
    <Box sx={{ maxWidth: props.width }}>
      <img src={props.entry.signedUrl} width="100%" />
    </Box>
  );
};

const ShowWithCue: React.FC<EntryViewProps> = (props) => {
  const { t } = useTranslation();
  const originalCue = props.entry.signlabRecording?.tag.entry;

  return (
    <Grid container>
      <Grid size={2}>
        <Typography variant="body1">{t('components.tagView.originalCue')}</Typography>
      </Grid>
      <Grid size={10}>{originalCue ? getEntryView({ ...props, entry: originalCue }) : <></>}</Grid>
      <Grid size={2}>
        <Typography variant="body1">{t('components.tagView.responseToCue')}</Typography>
      </Grid>
      <Grid size={10}>{getEntryView({ ...props })}</Grid>
    </Grid>
  );
};
