import ChevronRightIcon from '@mui/icons-material/ChevronRight';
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

import illustrationNoCandidateFound from '../../assets/admin/illustration_no_candidate_found.png';
import illustrationNoJobOpeningAvailable from '../../assets/admin/illustration_no_job_opening_available.png';
import Layout from '../common/Layout';
import AdminCreateJobDialog, {
  type AdminJobProfileInfoRequirements,
} from './AdminCreateJobDialog';
import AdminManageJobTable from './AdminManageJobTable';

export default function AdminPage() {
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
          <Box className="flex flex-1 flex-row gap-3 items-center">
            <Button variant="outlined">
              <Typography>{`Job List`}</Typography>
            </Button>
            <ChevronRightIcon />
            <Button variant="outlined">
              <Typography>{`Manage Candidate`}</Typography>
            </Button>
          </Box>
          <Box className="flex flex-none">
            <Avatar>{`A`}</Avatar>
          </Box>
        </Box>
        <Divider />
        <Box className="flex flex-col h-[calc(100vh-89px)] relative overflow-y-scroll w-full">
          <Box className="p-6 pt-0 flex flex-row gap-6 absolute w-full">
            <Box className="flex flex-1 flex-col items-center gap-6">
              <Box className="sticky top-0 pt-6 bg-white w-full">
                <Typography>{`Front End Developer`}</Typography>
              </Box>
              <Card
                variant="outlined"
                className="p-6 pb-12 w-full h-[calc(100vh-14rem)] flex flex-col items-center"
              >
                <div className="w-full h-full">
                  {true ? (
                    <Box className="pt-12 pb-24 gap-6 flex flex-col h-full items-center justify-center">
                      <img
                        src={illustrationNoCandidateFound.src}
                        className="w-[256px]"
                      />
                      <Typography>{`No candidates found`}</Typography>
                      <Typography>{`Share your job vacancies so that more candidates will apply.`}</Typography>
                    </Box>
                  ) : (
                    <AdminManageJobTable />
                  )}
                </div>
              </Card>
            </Box>
          </Box>
        </Box>
      </Box>
    </Layout>
  );
}
