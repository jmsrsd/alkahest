import CloseIcon from '@mui/icons-material/Close';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Container from '@mui/material/Container';
import DialogActions from '@mui/material/DialogActions';
import Divider from '@mui/material/Divider';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import React from 'react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/high-res.css';

import Layout from '../common/Layout';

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

function DualIconDatePicker({
  dateOfBirth,
  setDateOfBirth,
}: {
  dateOfBirth: Dayjs | null;
  setDateOfBirth: (value: Dayjs | null) => void;
}) {
  // Define a state variable to control the picker's visibility
  const [isOpen, setIsOpen] = React.useState(false);

  // 🎯 This is the function you can call to open the picker (the "open picker function")
  const openPicker = () => setIsOpen(true);

  // This is the function to close the picker, which you must pass to onClose/onAccept
  const closePicker = () => setIsOpen(false);

  return (
    <DatePicker
      className="w-full"
      name="job_dob"
      value={dateOfBirth}
      format="D MMMM YYYY"
      onChange={(newValue) => setDateOfBirth(newValue)}
      open={isOpen}
      onClose={closePicker}
      onOpen={openPicker}
      slotProps={{
        // 3. Pass the ref to the internal field slot
        field: {
          // The field ref is of type FieldRef<V>
          openPickerButtonPosition: 'start',
        },
        // 4. Add the custom icon to the left using startAdornment
        textField: {
          InputProps: {
            endAdornment: (
              <InputAdornment position="end" className="p-1">
                <IconButton
                  className="p-0"
                  onClick={openPicker} // Use the defined handler
                  edge="end"
                >
                  <KeyboardArrowDownIcon />
                </IconButton>
              </InputAdornment>
            ),
          },
        },
      }}
    />
  );
}

export default function ResumeApplyJobPage() {
  const [dateOfBirth, setDateOfBirth] = React.useState<Dayjs | null>(
    dayjs('2022-04-17'),
  );

  const handleClose = () => {};

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const formJson = Object.fromEntries(
      formData.entries(),
    ) as AdminJobProfileInfoRequirements;
    const email = formJson.email;
    console.log(email);
    handleClose();
  };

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
    <Layout prefersDark={false}>
      <Container className="flex flex-col items-center h-[100vh] p-12 gap-6">
        <Card
          variant="outlined"
          className="relative flex flex-1 flex-col pt-6 w-[700px]"
        >
          <div className="flex flex-row p-6 pt-0 gap-3">
            <div className="flex flex-none aspect-square flex-col items-center justify-center">
              <Button
                variant="contained"
                onClick={handleClose}
                className="min-w-0 w-7 h-7 border border-black bg-white p-0"
              >
                <CloseIcon htmlColor="#000000" />
              </Button>
            </div>
            <div className="flex flex-1 pl-0 flex-row items-center">
              <Typography className="flex flex-1">{`Job Opening`}</Typography>
              <Typography
                variant="caption"
                className="flex flex-none"
              >{`ℹ️ This field required to fill`}</Typography>
            </div>
          </div>
          <Typography className="px-6">{`* Required`}</Typography>

          <div className="relative h-full overflow-y-auto flex flex-col">
            <form
              onSubmit={handleSubmit}
              id="subscription-form"
              className="absolute p-6 pb-12 w-full"
            >
              <div className="flex flex-col gap-3 items-start">
                <Typography>{`Photo Profile`}</Typography>
                <div className="w-32 rounded-full aspect-square bg-blue-500"></div>
                <Button variant="outlined">{`Take a Picture`}</Button>
              </div>
              <InputLabel
                className="pb-3 pt-6"
                htmlFor="job_name"
              >{`Full name*`}</InputLabel>
              <TextField
                placeholder="Enter your full name"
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
                htmlFor="job_dob"
              >{`Date of Birth*`}</InputLabel>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DualIconDatePicker
                  dateOfBirth={dateOfBirth}
                  setDateOfBirth={setDateOfBirth}
                />
              </LocalizationProvider>
              <FormControl className="pt-6" required>
                <FormLabel id="demo-row-radio-buttons-group-label">
                  {`Pronoun (gender)`}
                </FormLabel>
                <RadioGroup
                  row
                  aria-labelledby="demo-row-radio-buttons-group-label"
                  name="row-radio-buttons-group"
                >
                  <FormControlLabel
                    value="female"
                    control={<Radio />}
                    label="She/her (Female)"
                  />
                  <FormControlLabel
                    value="male"
                    control={<Radio />}
                    label="He/him (Male)"
                  />
                </RadioGroup>
              </FormControl>
              <InputLabel
                className="pb-3 pt-6"
                htmlFor="job_type"
              >{`Domicile*`}</InputLabel>
              <Select
                displayEmpty
                value=""
                required
                id="job_type"
                name="job_type"
                fullWidth
              >
                <MenuItem value="">{`Choose your domicile`}</MenuItem>
                <MenuItem value="Full-time">{`Full-time`}</MenuItem>
                <MenuItem value="Contract">{`Contract`}</MenuItem>
                <MenuItem value="Part-time">{`Part-time`}</MenuItem>
                <MenuItem value="Internship">{`Internship`}</MenuItem>
                <MenuItem value="Freelance">{`Freelance`}</MenuItem>
              </Select>
              <InputLabel
                className="pb-3 pt-6"
                htmlFor="job_phone"
              >{`Phone number*`}</InputLabel>
              <PhoneInput
                enableSearch
                searchPlaceholder="Search"
                inputClass="w-full min-w-full min-h-full min-h-full h-full max-h-full"
                containerClass="h-14"
                buttonClass="aspect-square"
              />
              <style>
                {`
.react-tel-input > .flag-dropdown > .country-list > .search  {
  width: calc(100%-2rem);
  display: flex;
  flex-direction: row;
  padding-right: calc(var(--spacing) * 3);
  height: 42px;
  align-items: center;
  border-radius: var(--radius-lg);
  border-style: var(--tw-border-style);
  border-width: 1px;
  margin: calc(var(--spacing) * 3);
}

.react-tel-input > .flag-dropdown > .country-list > .search > span {
  align-items: center;
  justify-content: center;
  display: flex;
  flex-direction: row;
}

.react-tel-input > .flag-dropdown > .country-list > .search > input {
  width: 100%;
  height: 100%;
  --tw-border-style: none;
  border-style: none;
  padding: calc(var(--spacing) * 0);
}
                `}
              </style>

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
                    onClick={() =>
                      handleProfileInfoChange('fullName', 'mandatory')
                    }
                  >{`Mandatory`}</Button>
                  <Button
                    variant={
                      profileInfoRequirements.fullName === 'optional'
                        ? 'contained'
                        : 'outlined'
                    }
                    onClick={() =>
                      handleProfileInfoChange('fullName', 'optional')
                    }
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
                    onClick={() =>
                      handleProfileInfoChange('photoProfile', 'off')
                    }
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
                    onClick={() =>
                      handleProfileInfoChange('gender', 'mandatory')
                    }
                  >{`Mandatory`}</Button>
                  <Button
                    variant={
                      profileInfoRequirements.gender === 'optional'
                        ? 'contained'
                        : 'outlined'
                    }
                    onClick={() =>
                      handleProfileInfoChange('gender', 'optional')
                    }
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
                    onClick={() =>
                      handleProfileInfoChange('domicile', 'mandatory')
                    }
                  >{`Mandatory`}</Button>
                  <Button
                    variant={
                      profileInfoRequirements.domicile === 'optional'
                        ? 'contained'
                        : 'outlined'
                    }
                    onClick={() =>
                      handleProfileInfoChange('domicile', 'optional')
                    }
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
                    onClick={() =>
                      handleProfileInfoChange('email', 'mandatory')
                    }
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
                    onClick={() =>
                      handleProfileInfoChange('phoneNumber', 'off')
                    }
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
                    onClick={() =>
                      handleProfileInfoChange('linkedinLink', 'off')
                    }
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
                    onClick={() =>
                      handleProfileInfoChange('dateOfBirth', 'off')
                    }
                  >{`Off`}</Button>
                </div>
              </Card>
            </form>
          </div>
        </Card>
        <DialogActions className="flex flex-none w-[700px] m-0 p-0">
          <Button
            fullWidth
            type="submit"
            form="subscription-form"
            variant="contained"
          >
            {`Submit`}
          </Button>
        </DialogActions>
      </Container>
    </Layout>
  );
}
