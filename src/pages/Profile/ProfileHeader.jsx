import { Stack,Badge ,Avatar,Typography} from "@mui/material";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";

export default function ProfileHeader({user}) {
  return (
    <Stack direction="row" alignItems="center" spacing={2.5} className="p-4 gap-2">
      <Badge
        overlap="circular"
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        badgeContent={
          <VerifiedUserIcon className="text-white text-[14px] bg-teal-700 rounded-full p-0.5" />
        }
      >
        <Avatar src={user?.avatar} alt={user?.fullName} className="size-12" />
      </Badge>
      <Stack className="min-w-0">
        <Typography className="font-bold text-slate-900 truncate">
          {user?.fullName}
        </Typography>
        <Typography variant="caption" className="text-slate-500 truncate">
          {user?.email}
        </Typography>
        
      </Stack>
    </Stack>
  )
}
