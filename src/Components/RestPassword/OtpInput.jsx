import { useRef } from "react";
import { Box, TextField } from "@mui/material";
import { CODE_LENGTH, fieldSx } from "../../pages/ResetPassword/constants";

export default function OtpInput({ digits, setDigits }) {
  const refs = useRef([]);
  const focusAt = (i) => refs.current[i]?.focus();

  const handleChange = (i, e) => {
    const v = e.target.value.replace(/\D/g, "").slice(-1);
    if (!v) return;
    const next = [...digits];
    next[i] = v;
    setDigits(next);
    if (i < CODE_LENGTH - 1) focusAt(i + 1);
  };

  const handleKeyDown = (i, e) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      const next = [...digits];
      if (digits[i]) {
        next[i] = "";
        setDigits(next);
      } else if (i > 0) {
        next[i - 1] = "";
        setDigits(next);
        focusAt(i - 1);
      }
    } else if (e.key === "ArrowLeft" && i > 0) {
      focusAt(i - 1);
    } else if (e.key === "ArrowRight" && i < CODE_LENGTH - 1) {
      focusAt(i + 1);
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const text = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, CODE_LENGTH);
    if (!text) return;
    setDigits(Array.from({ length: CODE_LENGTH }, (_, i) => text[i] ?? ""));
    focusAt(Math.min(text.length, CODE_LENGTH - 1));
  };

  return (
    <Box className="flex justify-center gap-2 sm:gap-3">
      {digits.map((digit, i) => (
        <TextField
          key={i}
          value={digit}
          inputRef={(el) => (refs.current[i] = el)}
          onChange={(e) => handleChange(i, e)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={handlePaste}
          onFocus={(e) => e.target.select()}
          className="w-14 sm:w-16"
          sx={{
            ...fieldSx,
            "& .MuiOutlinedInput-input": {
              textAlign: "center",
              fontWeight: 700,
              fontSize: { xs: "1.1rem", sm: "1.25rem" },
              color: "#1b2233",
              padding: { xs: "12px 0", sm: "14px 0" },
            },
          }}
          slotProps={{
            htmlInput: {
              inputMode: "numeric",
              autoComplete: i === 0 ? "one-time-code" : "off",
              maxLength: 1,
              "aria-label": `Digit ${i + 1}`,
            },
          }}
        />
      ))}
    </Box>
  );
}