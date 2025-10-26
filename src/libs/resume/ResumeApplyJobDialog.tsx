import CloseIcon from '@mui/icons-material/Close';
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
import React from 'react';

export type AdminJobProfileInfoRequirements = {
  fullName: string;
  photoProfile: string;
  gender: string;
  domicile: string;
  email: string;
  phoneNumber: string;
  linkedinLink: string;
  dateOfBirth: string;
};

export default function ResumeApplyJobDialog(props: {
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
  } satisfies AdminJobProfileInfoRequirements);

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
        <div className="flex flex-none aspect-square flex-col items-center justify-center">
          <Button
            variant="contained"
            onClick={handleClose}
            className="min-w-0 w-7 h-7 border border-black bg-white p-0"
          >
            <CloseIcon htmlColor="#000000" />
          </Button>
        </div>
        <DialogTitle className="flex flex-1 pl-0 flex-row items-center">
          <Typography className="flex flex-1">{`Job Opening`}</Typography>
          <Typography
            variant="caption"
            className="flex flex-none"
          >{`ℹ️ This field required to fill`}</Typography>
        </DialogTitle>
      </div>
      <DialogContent>
        <form onSubmit={handleSubmit} id="subscription-form">
          <Typography>{`* Required`}</Typography>
          <InputLabel
            className="pb-3 pt-6"
            htmlFor="job_name"
          >{`Job Name*`}</InputLabel>
          <TextField
            placeholder="Ex. Front End Engineer"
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
            required
            id="job_candidate_number"
            name="job_candidate_number"
            type="number"
            fullWidth
            variant="outlined"
          />
          <InputLabel
            className="pb-3 pt-6"
            htmlFor="job_email"
          >{`Email*`}</InputLabel>
          <TextField
            placeholder="Enter your email address"
            required
            id="job_email"
            name="job_email"
            type="text"
            fullWidth
            variant="outlined"
          />
          <InputLabel
            className="pb-3 pt-6"
            htmlFor="job_link_linkedin"
          >{`Link Linkedin*`}</InputLabel>
          <TextField
            placeholder="https://linkedin.com/in/username"
            required
            id="job_link_linkedin"
            name="job_link_linkedin"
            type="text"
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
        <Button
          fullWidth
          type="submit"
          form="subscription-form"
          variant="contained"
        >
          {`Submit`}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
