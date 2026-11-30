export const CODE_LENGTH = 4;
export const RESEND_SECONDS = 60;

export const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px",
    backgroundColor: "#eef0fb",
    "& fieldset": { border: "none" },
    "&.Mui-focused fieldset": { border: "2px solid #0f6b5a" },
  },
};

export const requirements = [
  { key: "length", label: "8+ chars", test: (p) => p.length >= 8 },
  { key: "upper", label: "Uppercase", test: (p) => /[A-Z]/.test(p) },
  {
    key: "numSym",
    label: "Number & Symbol",
    test: (p) => /\d/.test(p) && /[^A-Za-z0-9]/.test(p),
  },
];

export const strengthMap = {
  1: { label: "Weak", color: "#e5484d" },
  2: { label: "Medium", color: "#f5a623" },
  3: { label: "Strong", color: "#0f6b5a" },
};

export const formatTime = (s) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;