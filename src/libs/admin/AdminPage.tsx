import CloseIcon from '@mui/icons-material/Close';
import SearchIcon from '@mui/icons-material/Search';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import dayjs from 'dayjs';
import React from 'react';

import illustrationNoJobOpeningAvailable from '../../assets/admin/illustration_no_job_opening_available.png';
import Layout from '../common/Layout';

function CreateNewJobDialog(props: {
  open: boolean;
  handleClose: () => void;
  handleSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}) {
  const { open, handleClose, handleSubmit } = props;

  const [profileInfoRequirements, setProfileInfoRequirements] = React.useState({
    fullName: 'mandatory',
    photoProfile: 'mandatory',
    gender: 'off',
    domicile: 'off',
    email: 'mandatory',
    phoneNumber: 'off',
    linkedinLink: 'off',
    dateOfBirth: 'off',
  });

  const handleProfileInfoChange = (
    field: string,
    value: 'mandatory' | 'optional' | 'off',
  ) => {
    setProfileInfoRequirements((prevState) => ({
      ...prevState,
      [field]: value,
    }));
  };

  return (
    <Dialog fullWidth maxWidth="md" open={open} onClose={handleClose}>
      <div className="flex flex-row">
        <DialogTitle className="flex flex-1">Job Opening</DialogTitle>
        <IconButton
          className="flex flex-none aspect-square"
          onClick={handleClose}
        >
          <CloseIcon />
        </IconButton>
      </div>
      <Divider />
      <DialogContent>
        <form onSubmit={handleSubmit} id="subscription-form">
          <InputLabel
            className="pb-3"
            htmlFor="job_name"
          >{`Job Name*`}</InputLabel>
          <TextField
            placeholder="Ex. Front End Engineer"
            autoFocus
            required
            id="job_name"
            name="job_name"
            type="text"
            fullWidth
            variant="outlined"
          />
          <InputLabel
            className="pb-3 pt-6"
            htmlFor="job_type"
          >{`Job Type*`}</InputLabel>
          <Select
            displayEmpty
            value=""
            required
            id="job_type"
            name="job_type"
            fullWidth
          >
            <MenuItem value="">{`Select job type`}</MenuItem>
            <MenuItem value="Full-time">{`Full-time`}</MenuItem>
            <MenuItem value="Contract">{`Contract`}</MenuItem>
            <MenuItem value="Part-time">{`Part-time`}</MenuItem>
            <MenuItem value="Internship">{`Internship`}</MenuItem>
            <MenuItem value="Freelance">{`Freelance`}</MenuItem>
          </Select>
          <InputLabel
            className="pb-3 pt-6"
            htmlFor="job_description"
          >{`Job Description*`}</InputLabel>
          <TextField
            placeholder="Ex."
            autoFocus
            required
            id="job_description"
            name="job_description"
            type="text"
            fullWidth
            multiline
            minRows={3}
            variant="outlined"
          />
          <InputLabel
            className="pb-3 pt-6"
            htmlFor="job_candidate_number"
          >{`Number of Candidate Needed*`}</InputLabel>
          <TextField
            placeholder="Ex. 2"
            autoFocus
            required
            id="job_candidate_number"
            name="job_candidate_number"
            type="number"
            fullWidth
            variant="outlined"
          />
          <div className="py-6 flex flex-row w-full">
            {Array(99)
              .fill(0)
              .map((e, i) => (
                <Divider
                  key={i}
                  className={`flex flex-1 ${i % 2 === 0 ? `` : `opacity-0`}`}
                />
              ))}
          </div>
          <InputLabel className="pb-3">{`Job Salary`}</InputLabel>
          <div className="pb-6 flex flex-row items-center">
            <div className="flex flex-1 flex-col">
              <InputLabel
                htmlFor="job_minimum_estimated_salary"
                className="pb-3"
              >{`Minimum Estimated Salary`}</InputLabel>
              <TextField
                placeholder="7.000.000"
                autoFocus
                required
                id="job_minimum_estimated_salary"
                name="job_minimum_estimated_salary"
                type="number"
                fullWidth
                variant="outlined"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">{`Rp`}</InputAdornment>
                    ),
                  },
                }}
              />
            </div>
            <div className="px-4">
              <Divider className="pt-8 flex flex-none w-4" />
            </div>

            <div className="flex flex-1 flex-col">
              <InputLabel
                htmlFor="job_maximum_estimated_salary"
                className="pb-3"
              >{`Maximum Estimated Salary`}</InputLabel>
              <TextField
                placeholder="8.000.000"
                autoFocus
                required
                id="job_maximum_estimated_salary"
                name="job_maximum_estimated_salary"
                type="number"
                fullWidth
                variant="outlined"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">{`Rp`}</InputAdornment>
                    ),
                  },
                }}
              />
            </div>
          </div>
          <Card
            id="job_card_profile_minimum_information_required"
            variant="outlined"
            className="w-full flex flex-col p-6"
          >
            <Typography className="pb-3">{`Minimum Profile Information Required`}</Typography>
            <div className="flex flex-row items-center gap-3 px-6 pt-3">
              <Typography className="flex flex-1">{`Full name`}</Typography>
              <Button
                variant={
                  profileInfoRequirements.fullName === 'mandatory'
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() => handleProfileInfoChange('fullName', 'mandatory')}
              >{`Mandatory`}</Button>
              <Button
                variant={
                  profileInfoRequirements.fullName === 'optional'
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() => handleProfileInfoChange('fullName', 'optional')}
                disabled
              >{`Optional`}</Button>
              <Button
                variant={
                  profileInfoRequirements.fullName === 'off'
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() => handleProfileInfoChange('fullName', 'off')}
                disabled
              >{`Off`}</Button>
            </div>
            <Divider className="pt-3" />
            <div className="flex flex-row items-center gap-3 px-6 pt-3">
              <Typography className="flex flex-1">{`Photo Profile`}</Typography>
              <Button
                variant={
                  profileInfoRequirements.photoProfile === 'mandatory'
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() =>
                  handleProfileInfoChange('photoProfile', 'mandatory')
                }
              >{`Mandatory`}</Button>
              <Button
                variant={
                  profileInfoRequirements.photoProfile === 'optional'
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() =>
                  handleProfileInfoChange('photoProfile', 'optional')
                }
                disabled
              >{`Optional`}</Button>
              <Button
                variant={
                  profileInfoRequirements.photoProfile === 'off'
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() => handleProfileInfoChange('photoProfile', 'off')}
                disabled
              >{`Off`}</Button>
            </div>
            <Divider className="pt-3" />
            <div className="flex flex-row items-center gap-3 px-6 pt-3">
              <Typography className="flex flex-1">{`Gender`}</Typography>
              <Button
                variant={
                  profileInfoRequirements.gender === 'mandatory'
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() => handleProfileInfoChange('gender', 'mandatory')}
              >{`Mandatory`}</Button>
              <Button
                variant={
                  profileInfoRequirements.gender === 'optional'
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() => handleProfileInfoChange('gender', 'optional')}
              >{`Optional`}</Button>
              <Button
                variant={
                  profileInfoRequirements.gender === 'off'
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() => handleProfileInfoChange('gender', 'off')}
              >{`Off`}</Button>
            </div>
            <Divider className="pt-3" />
            <div className="flex flex-row items-center gap-3 px-6 pt-3">
              <Typography className="flex flex-1">{`Domicile`}</Typography>
              <Button
                variant={
                  profileInfoRequirements.domicile === 'mandatory'
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() => handleProfileInfoChange('domicile', 'mandatory')}
              >{`Mandatory`}</Button>
              <Button
                variant={
                  profileInfoRequirements.domicile === 'optional'
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() => handleProfileInfoChange('domicile', 'optional')}
              >{`Optional`}</Button>
              <Button
                variant={
                  profileInfoRequirements.domicile === 'off'
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() => handleProfileInfoChange('domicile', 'off')}
              >{`Off`}</Button>
            </div>
            <Divider className="pt-3" />
            <div className="flex flex-row items-center gap-3 px-6 pt-3">
              <Typography className="flex flex-1">{`Email`}</Typography>
              <Button
                variant={
                  profileInfoRequirements.email === 'mandatory'
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() => handleProfileInfoChange('email', 'mandatory')}
              >{`Mandatory`}</Button>
              <Button
                variant={
                  profileInfoRequirements.email === 'optional'
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() => handleProfileInfoChange('email', 'optional')}
                disabled
              >{`Optional`}</Button>
              <Button
                variant={
                  profileInfoRequirements.email === 'off'
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() => handleProfileInfoChange('email', 'off')}
                disabled
              >{`Off`}</Button>
            </div>
            <Divider className="pt-3" />
            <div className="flex flex-row items-center gap-3 px-6 pt-3">
              <Typography className="flex flex-1">{`Phone Number`}</Typography>
              <Button
                variant={
                  profileInfoRequirements.phoneNumber === 'mandatory'
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() =>
                  handleProfileInfoChange('phoneNumber', 'mandatory')
                }
              >{`Mandatory`}</Button>
              <Button
                variant={
                  profileInfoRequirements.phoneNumber === 'optional'
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() =>
                  handleProfileInfoChange('phoneNumber', 'optional')
                }
              >{`Optional`}</Button>
              <Button
                variant={
                  profileInfoRequirements.phoneNumber === 'off'
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() => handleProfileInfoChange('phoneNumber', 'off')}
              >{`Off`}</Button>
            </div>
            <Divider className="pt-3" />
            <div className="flex flex-row items-center gap-3 px-6 pt-3">
              <Typography className="flex flex-1">{`Linkedin link`}</Typography>
              <Button
                variant={
                  profileInfoRequirements.linkedinLink === 'mandatory'
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() =>
                  handleProfileInfoChange('linkedinLink', 'mandatory')
                }
              >{`Mandatory`}</Button>
              <Button
                variant={
                  profileInfoRequirements.linkedinLink === 'optional'
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() =>
                  handleProfileInfoChange('linkedinLink', 'optional')
                }
              >{`Optional`}</Button>
              <Button
                variant={
                  profileInfoRequirements.linkedinLink === 'off'
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() => handleProfileInfoChange('linkedinLink', 'off')}
              >{`Off`}</Button>
            </div>
            <Divider className="pt-3" />
            <div className="flex flex-row items-center gap-3 px-6 pt-3">
              <Typography className="flex flex-1">{`Date of birth`}</Typography>
              <Button
                variant={
                  profileInfoRequirements.dateOfBirth === 'mandatory'
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() =>
                  handleProfileInfoChange('dateOfBirth', 'mandatory')
                }
              >{`Mandatory`}</Button>
              <Button
                variant={
                  profileInfoRequirements.dateOfBirth === 'optional'
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() =>
                  handleProfileInfoChange('dateOfBirth', 'optional')
                }
              >{`Optional`}</Button>
              <Button
                variant={
                  profileInfoRequirements.dateOfBirth === 'off'
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() => handleProfileInfoChange('dateOfBirth', 'off')}
              >{`Off`}</Button>
            </div>
          </Card>
        </form>
      </DialogContent>
      <DialogActions>
        <Button type="submit" form="subscription-form" variant="contained">
          Publish Job
        </Button>
      </DialogActions>
    </Dialog>
  );
}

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
    const formJson = Object.fromEntries((formData as any).entries());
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
      <CreateNewJobDialog
        {...{
          open: dialogOpen,
          handleClose: handleDialogClose,
          handleSubmit: handleDialogSubmit,
        }}
      />
    </Layout>
  );
}
