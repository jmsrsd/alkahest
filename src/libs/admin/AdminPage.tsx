import SearchIcon from '@mui/icons-material/Search';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import illustrationNoJobOpeningAvailable from '../../assets/admin/illustration_no_job_opening_available.png';
import Layout from '../common/Layout';

export default function AdminPage() {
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
        <Box className="p-6 flex flex-row gap-6 h-[calc(100vh-88px)]">
          <Box className="flex flex-1 flex-col items-center gap-6">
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
            <Box className="gap-6 flex flex-col h-full items-center justify-center">
              <img
                src={illustrationNoJobOpeningAvailable.src}
                className="w-[309px]"
              />
              <Typography>{`No job openings avaiable`}</Typography>
              <Typography>{`Create a job opening now and start the candidate process`}</Typography>
              <Button variant="contained">{`Create a new job`}</Button>
            </Box>
          </Box>
          <Box className="w-[300px] bg-blue-200 h-fit flex flex-col items-start p-6 rounded-lg gap-1">
            <Typography variant="body1">{`Recruit the best candidates`}</Typography>
            <Typography variant="caption">{`Create jobs, invite, and hire with ease`}</Typography>
            <Box className="pt-5 w-full">
              <Button
                variant="contained"
                fullWidth
              >{`Create a new job`}</Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </Layout>
  );
}
