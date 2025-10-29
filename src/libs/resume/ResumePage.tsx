import SearchIcon from '@mui/icons-material/Search';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import dayjs from 'dayjs';
import React from 'react';

import Layout from '../common/Layout';
import ResumeApplyJobDialog, {
  type AdminJobProfileInfoRequirements,
} from './ResumeApplyJobDialog';

export default function ResumePage() {
  const [dialogOpen, setDialogOpen] = React.useState(false);

  const handleDialogClickOpen = () => {
    setDialogOpen(true);
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
  };

  const handleDialogSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const formJson = Object.fromEntries(
      formData.entries(),
    ) as AdminJobProfileInfoRequirements;
    const email = formJson.email;
    console.log(email);
    handleDialogClose();
  };

  const [jobDetails, setJobDetails] = React.useState(function () {
    return [
      {
        active: true,
        name: 'Front End Developer',
        started: dayjs('2025-10-01').valueOf(),
        minimumSalary: 7000000,
        maximumSalary: 8000000,
      },
    ] satisfies {
      active: boolean;
      started: number;
      name: string;
      minimumSalary: number;
      maximumSalary: number;
    }[];
  });

  return (
    <Layout prefersDark={false}>
      <Box className="flex flex-col">
        <Box className="flex flex-row items-center p-6">
          <Box className="flex flex-1"></Box>
          <Box className="flex flex-none">
            <Avatar>{`A`}</Avatar>
          </Box>
        </Box>
        <Divider />
        <Box className="flex flex-col h-[calc(100vh-89px)] relative overflow-y-scroll w-full">
          <Box className="p-6 pb-0 pt-0 flex flex-row gap-6 absolute w-full">
            <Box className="w-[400px] h-[calc(100vh-(9rem-31px))] flex flex-col items-start sticky mt-6">
              <div className="w-full h-full relative overflow-y-scroll">
                <div className="absolute w-full flex flex-col gap-3 pb-12">
                  {Array(20)
                    .fill(0)
                    .map((e, i) => {
                      return (
                        <Card
                          variant="outlined"
                          className="flex flex-col p-6 gap-3"
                        >
                          <div key={i} className="flex flex-row gap-3">
                            <Card
                              variant="outlined"
                              className="aspect-square w-12"
                            ></Card>
                            <div className="flex flex-col">
                              <Typography>{`UX Designer`}</Typography>
                              <Typography>{`Alkahest`}</Typography>
                            </div>
                          </div>
                          <Typography>{`Jakarta Selatan`}</Typography>
                          <Typography>{`Rp7.000.000 - Rp15.000.000`}</Typography>
                        </Card>
                      );
                    })}
                </div>
              </div>
            </Box>
            <Box className="flex flex-1 flex-col items-center gap-6 pt-6 pb-12">
              <Card
                variant="outlined"
                className="w-full h-full flex flex-col pt-6"
              >
                <div className="flex flex-row items-start gap-6 w-full p-6 pt-0">
                  <Card
                    variant="outlined"
                    className="aspect-square w-12 flex flex-none"
                  ></Card>
                  <div className="flex flex-col gap-1 flex-1 items-start">
                    <div className="bg-red-400 p-3 py-1 rounded-lg">
                      <Typography>{`Full-Time`}</Typography>
                    </div>
                    <Typography>{`UX Designer`}</Typography>
                    <Typography>{`Alkahest`}</Typography>
                  </div>
                  <Button
                    variant="contained"
                    onClick={handleDialogClickOpen}
                    className="flex flex-none"
                  >
                    <Typography>{`Apply`}</Typography>
                  </Button>
                </div>
                <div className="px-6">
                  <Divider></Divider>
                </div>
                <div className="w-full h-full relative flex flex-col overflow-y-auto">
                  <div className="absolute w-full flex flex-col p-6 pb-12">
                    <Typography component="pre">
                      {[
                        `• Develop, test, and maintain responsive, high-performance web applications using modern front-end technologies.`,
                        `• Collaborate with UI/UX designers to translate wireframes and prototypes into functional code.`,
                        `• Integrate front-end components with APIs and backend services.`,
                        `• Ensure cross-browser compatibility and optimize applications for maximum speed and scalability.`,
                        `• Write clean, reusable, and maintainable code following best practices and coding standards.`,
                        `• Participate in code reviews, contributing to continuous improvement and knowledge sharing.`,
                        `• Troubleshoot and debug issues to improve usability and overall application quality.`,
                        `• Stay updated with emerging front-end technologies and propose innovative solutions.`,
                        `• Collaborate in Agile/Scrum ceremonies, contributing to sprint planning, estimation, and retrospectives.`,
                      ].join('\n')}
                    </Typography>
                  </div>
                </div>
              </Card>
            </Box>
          </Box>
        </Box>
      </Box>
      <ResumeApplyJobDialog
        {...{
          open: dialogOpen,
          handleClose: handleDialogClose,
          handleSubmit: handleDialogSubmit,
        }}
      />
    </Layout>
  );
}
