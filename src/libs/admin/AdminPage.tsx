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

import illustrationNoJobOpeningAvailable from '../../assets/admin/illustration_no_job_opening_available.png';
import Layout from '../common/Layout';
import AdminCreateJobDialog, {
  type AdminJobProfileInfoRequirements,
} from './AdminCreateJobDialog';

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
          <Box className="flex flex-1">
            <Typography>{`Job List`}</Typography>
          </Box>
          <Box className="flex flex-none">
            <Avatar>{`A`}</Avatar>
          </Box>
        </Box>
        <Divider />
        <Box className="flex flex-col h-[calc(100vh-88px)] relative overflow-y-scroll w-full">
          <Box className="p-6 pt-0 flex flex-row gap-6 absolute w-full">
            <Box className="flex flex-1 flex-col items-center gap-6">
              <Box className="sticky top-0 pt-6 bg-white w-full">
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Search by job details"
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <SearchIcon />
                        </InputAdornment>
                      ),
                    },
                  }}
                ></TextField>
              </Box>
              {jobDetails.length < 1 ? (
                <Box className="pt-12 pb-24 gap-6 flex flex-col h-full items-center justify-center">
                  <img
                    src={illustrationNoJobOpeningAvailable.src}
                    className="w-[309px]"
                  />
                  <Typography>{`No job openings avaiable`}</Typography>
                  <Typography>{`Create a job opening now and start the candidate process`}</Typography>
                  <Button
                    variant="contained"
                    onClick={handleDialogClickOpen}
                  >{`Create a new job`}</Button>
                </Box>
              ) : (
                jobDetails.map((e, i) => {
                  return (
                    <Card
                      key={i}
                      className="w-full p-6 flex flex-col items-start"
                    >
                      <div className="flex flex-row gap-3">
                        <Card variant="outlined">
                          {e.active ? `Active` : `Inactive`}
                        </Card>
                        <Card variant="outlined">
                          {`started on ${dayjs(e.started).format('D MMM YYYY')}`}
                        </Card>
                      </div>
                      <div className="flex flex-row w-full">
                        <div className="flex flex-col flex-1">
                          <Typography>{e.name}</Typography>
                          <Typography>{`Rp${e.minimumSalary} - Rp${e.maximumSalary}`}</Typography>
                        </div>
                        <Button
                          variant="outlined"
                          className="flex flex-none"
                        >{`Manage Job`}</Button>
                      </div>
                    </Card>
                  );
                })
              )}
            </Box>
            <Box className="w-[300px] bg-blue-200 h-fit flex flex-col items-start p-6 rounded-lg gap-1 sticky top-6">
              <Typography variant="body1">{`Recruit the best candidates`}</Typography>
              <Typography variant="caption">{`Create jobs, invite, and hire with ease`}</Typography>
              <Box className="pt-5 w-full">
                <Button
                  variant="contained"
                  fullWidth
                  onClick={handleDialogClickOpen}
                >{`Create a new job`}</Button>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
      <AdminCreateJobDialog
        {...{
          open: dialogOpen,
          handleClose: handleDialogClose,
          handleSubmit: handleDialogSubmit,
        }}
      />
    </Layout>
  );
}
