import { Box, Paper, Stack, Typography, TextField, InputAdornment ,Button} from "@mui/material";
import UseProfile from "./../../hooks/useProfile";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import MailOutlineIcon from "@mui/icons-material/MailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";


function Field({ label, hint, className = "", children }) {
  return (
    <Stack spacing={0.75} className={className}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography component="label" className="text-xs font-semibold text-slate-700">
          {label}
        </Typography>
        {hint}
      </Stack>
      {children}
    </Stack>
  );
}

const inputSx = {
  "& .MuiOutlinedInput-root": { borderRadius: "10px", fontSize: 14 },
};

const endIcon = (icon) => ({
  input: {
    endAdornment: (
      <InputAdornment position="end" className="text-slate-400">
        {icon}
      </InputAdornment>
    ),
  },
});





export default function ProfileInfo() {
  const { data: user } = UseProfile();

  return (
    <Paper component="section" variant="outlined" className="rounded-2xl p-4 sm:p-6">
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={1.5}
        className="mb-6"
      >
        <Stack>
          <Typography variant="h6" className="font-bold text-slate-900">
            Personal Details
          </Typography>
          <Typography variant="body2" className="text-slate-500">
            Update your account contact credentials and fulfillment preferences.
          </Typography>
        </Stack>
      </Stack>

      <Stack component="form" spacing={3} key={user?.id}>
        <Box className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-5">
          <Field label="Full Name">
            <TextField
              size="small"
              defaultValue={user?.fullName}
              sx={inputSx}
              slotProps={endIcon(<BadgeOutlinedIcon fontSize="small" />)}
            />
          </Field>

          <Field label="Email Address">
            <TextField
              size="small"
              type="email"
              defaultValue={user?.email}
              sx={inputSx}
              slotProps={endIcon(<MailOutlineIcon fontSize="small" />)}
            />
          </Field>
          <Field label="Phone Number">
            <TextField
              size="small"
              type="tel"
              defaultValue={user?.phoneNumber}
              sx={inputSx}
              slotProps={endIcon(<PhoneOutlinedIcon fontSize="small" />)}
            />
          </Field>
        </Box>

        <Stack direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "stretch", sm: "center" }}
          spacing={2}>
             
          <Button
            type="submit"
            variant="contained"
            startIcon={<SaveOutlinedIcon />}
            className="bg-brand hover:bg-teal-900 normal-case font-semibold text-[14px] rounded-xl px-5 py-2 text-white mt-6"
          >
            Save Changes
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
}