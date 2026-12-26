import {
  Box,
  List,
  ListItemButton,
  ListItemText,
  Paper,
  Divider,
  Typography,
  Chip,
  ListItemIcon,
} from "@mui/material";
import { Link, Outlet, useLocation } from "react-router";
import ProfileHeader from "./ProfileHeader";
import UseProfile from "./../../hooks/useProfile";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";

const Dot = ({ className }) => (
  <Box component="span" className={`size-2 rounded-full ${className}`} />
);

const NAV_ITEMS = [
  {
    label: "Personal Information",
    to: "/profile",
    icon: <PersonOutlineIcon fontSize="small" />,
    end: <Dot className="bg-slate-800" />,
  },
  {
    label: "Order History",
    to: "/profile/orders",
    icon: <ReceiptLongOutlinedIcon fontSize="small" />,
    end: (
      <Chip
        label="4 Orders"
        size="small"
        className="bg-indigo-100 text-slate-700 text-[11px] font-semibold"
      />
    ),
  },
  {
    label: "Saved Addresses",
    to: "/profile/addresses",
    icon: <LocationOnOutlinedIcon fontSize="small" />,
    end: (
      <Typography variant="caption" className="text-slate-500">
        2
      </Typography>
    ),
  },
  {
    label: "Payment Methods",
    to: "/profile/payments",
    icon: <CreditCardOutlinedIcon fontSize="small" />,
    end: (
      <Typography variant="caption" className="text-slate-500">
        Visa •• 4242
      </Typography>
    ),
  },
  {
    label: "Two-Factor Security",
    to: "/profile/security",
    icon: <VerifiedUserOutlinedIcon fontSize="small" />,
    end: <Dot className="bg-emerald-500" />,
  },
];

function NavItem({ item, selected }) {
  return (
    <ListItemButton
      component={Link}
      to={item.to}
      selected={selected}
      className="rounded-lg mx-2 my-0.5 py-1.5"
    >
      <ListItemIcon className="min-w-8 text-slate-600">{item.icon}</ListItemIcon>
      <ListItemText
        primary={item.label}
        slotProps={{ primary: { className: "!text-sm !font-medium !text-slate-700" } }}
      />
      {item.end}
    </ListItemButton>
  );
}

export default function ProfileLayout() {
  const { data } = UseProfile();
  const { pathname } = useLocation();

  return (
    <Box
    className='pt-20'
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "280px 1fr" },
        gap: 2,
        py: 4,
        pt: { xs: 12, md: 20,lg:30 },
      }}
    >
      <Paper component="aside" variant="outlined" className="self-start">
        <ProfileHeader user={data} />
        <Divider />
        <List disablePadding className="py-2">
          {NAV_ITEMS.map((item) => (
            <NavItem key={item.to} item={item} selected={pathname === item.to} />
          ))}
        </List>
      </Paper>

      <Paper>
        <Outlet />
      </Paper>
    </Box>
  );
}