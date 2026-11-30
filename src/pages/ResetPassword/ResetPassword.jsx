import { useState } from "react";
import {
  Link as RouterLink,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router";
import {
  Box,
  Button,
  Card,
  Chip,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import LockResetIcon from "@mui/icons-material/LockReset";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import useRestPassword from "../../hooks/useRestPassword";
import { CODE_LENGTH, fieldSx, formatTime } from "./constants";
import useResendTimer from "./useResendTimer";
import usePasswordStrength from "./usePasswordStrength";
import VerifiedBanner from './../../Components/RestPassword/VerifiedBanner';
import RequirementChips from './../../Components/RestPassword/RequirementChips';
import OtpInput from './../../Components/RestPassword/OtpInput';
import PasswordStrengthBar from './../../Components/RestPassword/PasswordStrengthBar';



export default function ResetPassword() {
  const navigate = useNavigate();
  const email = useLocation().state?.email;

  const [digits, setDigits] = useState(Array(CODE_LENGTH).fill(""));
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { secondsLeft, restart } = useResendTimer();
  const { met, score, strength } = usePasswordStrength(password);
  const { mutate: resetPassword, isPending: isSubmitting } = useRestPassword();

  if (!email) return <Navigate to="/forgotpassword" replace />;

  const code = digits.join("");
  const passwordsMatch = confirm.length > 0 && confirm === password;
  const showMismatch = confirm.length > 0 && confirm !== password;
  const canSubmit =
    code.length === CODE_LENGTH && score === 3 && passwordsMatch && !isSubmitting;

  const handleResend = () => {
    if (secondsLeft > 0) return;
    // TODO: استدعي endpoint إعادة إرسال الكود
    setDigits(Array(CODE_LENGTH).fill(""));
    restart();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    resetPassword(
      { email, code, newPassword: password },
      { onSuccess: () => navigate("/login") }
    );
  };

  return (
    <Box className="flex min-h-screen items-center justify-center bg-[#f6f7ff] px-3 py-6 sm:px-4 sm:py-10">
      <Card
        component="form"
        onSubmit={handleSubmit}
        elevation={0}
        className="w-full max-w-120 rounded-2xl p-4 shadow-sm sm:p-8"
      >
        <VerifiedBanner />

        {/* Header */}
        <Box className="mb-6 flex flex-col items-center text-center">
          <Chip
            size="small"
            icon={<LockResetIcon className="text-sm!" />}
            label="VERIFY & RESET"
            className="mb-3 bg-[#e3e6fa] text-[10px] font-bold tracking-wide text-[#1b2233]"
          />
          <Typography
            variant="h4"
            component="h1"
            className="text-2xl font-extrabold text-[#1b2233] sm:text-3xl"
          >
            Set New Password
          </Typography>
          <Typography variant="body2" className="mt-2 text-slate-600">
            We sent a {CODE_LENGTH}-digit verification code to
          </Typography>
          <Typography
            variant="body2"
            className="max-w-full break-all font-bold text-[#1b2233]"
          >
            {email}
          </Typography>
        </Box>

        {/* Security code */}
        <Box className="mb-5">
          <Box className="mb-2 flex items-center justify-between">
            <Typography className="text-xs font-semibold text-[#1b2233]">
              Security Code
            </Typography>
            <Box className="flex items-center gap-1">
              <Box className="h-1.5 w-1.5 rounded-full bg-[#0f6b5a]" />
              <Typography className="text-[11px] font-semibold text-[#0f6b5a]">
                Auto-detected
              </Typography>
            </Box>
          </Box>

          <OtpInput digits={digits} setDigits={setDigits} />

          <Box className="mt-3 flex flex-wrap items-center justify-between gap-1">
            <Typography className="text-xs text-slate-600">
              Didn't receive the code?
            </Typography>
            {secondsLeft > 0 ? (
              <Typography className="text-[11px] text-slate-500">
                Resend code in{" "}
                <Box component="span" className="font-bold text-[#0f6b5a]">
                  {formatTime(secondsLeft)}
                </Box>
              </Typography>
            ) : (
              <Button
                size="small"
                onClick={handleResend}
                className="min-w-0 p-0 text-xs font-bold normal-case text-[#0f6b5a]"
              >
                Resend code
              </Button>
            )}
          </Box>
        </Box>

        <Box className="mb-5 border-t border-slate-200" />

        {/* New password */}
        <Box className="mb-3">
          <Typography
            component="label"
            htmlFor="new-password"
            className="mb-1.5 block text-xs font-semibold text-[#1b2233]"
          >
            New Password
          </Typography>
          <TextField
            id="new-password"
            fullWidth
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            sx={fieldSx}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      edge="end"
                      size="small"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? (
                        <VisibilityOffOutlinedIcon fontSize="small" />
                      ) : (
                        <VisibilityOutlinedIcon fontSize="small" />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>

        <PasswordStrengthBar strength={strength} score={score} />

        {/* Confirm password */}
        <Box className="mb-3">
          <Typography
            component="label"
            htmlFor="confirm-password"
            className="mb-1.5 block text-xs font-semibold text-[#1b2233]"
          >
            Confirm New Password
          </Typography>
          <TextField
            id="confirm-password"
            fullWidth
            type={showPassword ? "text" : "password"}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            autoComplete="new-password"
            error={showMismatch}
            helperText={showMismatch ? "Passwords do not match" : ""}
            sx={fieldSx}
            slotProps={{
              input: {
                endAdornment: passwordsMatch ? (
                  <InputAdornment position="end">
                    <CheckCircleIcon className="text-[#0f6b5a]" />
                  </InputAdornment>
                ) : null,
              },
            }}
          />
        </Box>

        <RequirementChips met={met} />

        <Button
          type="submit"
          fullWidth
          variant="contained"
          disableElevation
          disabled={!canSubmit}
          startIcon={<LockOutlinedIcon fontSize="small" />}
          className="rounded-xl bg-[#0f6b5a] py-3 text-sm font-bold normal-case text-white hover:bg-[#0b5748] disabled:bg-slate-200 disabled:text-slate-400"
        >
          {isSubmitting ? "Resetting..." : "Reset Password & Sign In"}
        </Button>

        <Box className="mt-4 flex justify-center">
          <Button
            component={RouterLink}
            to="/login"
            size="small"
            startIcon={<ArrowBackIcon fontSize="small" />}
            className="text-xs font-semibold normal-case text-slate-600 hover:bg-transparent hover:text-[#0f6b5a]"
          >
            Cancel and return to Login
          </Button>
        </Box>
      </Card>
    </Box>
  );
}