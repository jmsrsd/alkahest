import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import illustrationYourApplicationWasSent from '../../assets/resume/illustration_your_application_was_sent.png';
import Layout from '../common/Layout';

export default function ResumeApplyJobPageSuccess() {
  return (
    <Layout prefersDark={false}>
      <div className="w-full h-screen flex flex-col items-center justify-center">
        <Box className="pt-12 pb-24 gap-6 flex flex-col h-full items-center justify-center">
          <img
            src={illustrationYourApplicationWasSent.src}
            className="w-[256px]"
          />
          <Typography>{`🎉 Your application was sent!`}</Typography>
          <Typography>{`Congratulations! You've taken the first step towards a rewarding career at Alkahest.`}</Typography>
          <Typography>{`We look forward to learning more about you during the application process.`}</Typography>
        </Box>
      </div>
    </Layout>
  );
}
