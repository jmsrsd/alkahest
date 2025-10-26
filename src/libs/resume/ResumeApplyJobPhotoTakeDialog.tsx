import ChevronRightIcon from '@mui/icons-material/ChevronRight';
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

import illustrationFingerposeOne from '../../assets/resume/illustration_fingerpose_one.png';
import illustrationFingerposeThree from '../../assets/resume/illustration_fingerpose_three.png';
import illustrationFingerposeTwo from '../../assets/resume/illustration_fingerpose_two.png';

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

export default function ResumeApplyJobPhotoTakeDialog(props: {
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
        <div className="flex flex-col w-full items-start p-6">
          <DialogTitle className="p-0 flex flex-1">{`Raise Your Hand to Capture`}</DialogTitle>
          <Typography>{`We'll take the photo once your hand pose is detected`}</Typography>
        </div>

        <IconButton
          className="flex flex-none aspect-square"
          onClick={handleClose}
        >
          <CloseIcon />
        </IconButton>
      </div>
      <DialogContent>
        <div className="mx-auto w-[600px] aspect-6/4 bg-blue-200"></div>
        <Typography className="pt-6">{`To take a picture, follow the hand poses in the order shown below. The system will automatically capture the image once the final pose is detected.`}</Typography>
        <div className="w-full flex flex-row items-center justify-center gap-6">
          <img
            className="w-14 aspect-square"
            src={illustrationFingerposeThree.src}
          />
          <ChevronRightIcon />
          <img
            className="w-14 aspect-square"
            src={illustrationFingerposeTwo.src}
          />
          <ChevronRightIcon />

          <img
            className="w-14 aspect-square"
            src={illustrationFingerposeOne.src}
          />
        </div>
      </DialogContent>
      <DialogActions></DialogActions>
    </Dialog>
  );
}
