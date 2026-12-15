import { Box, Paper, Typography, InputBase, Button } from "@mui/material";
import MarkEmailReadOutlinedIcon from "@mui/icons-material/MarkEmailReadOutlined";
import { useState } from "react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");

  const handleSubscribe = () => {
    if (!email.trim()) return;
    // TODO: send the email to the API
    setEmail("");
  };

  return (
    <Box className="w-full bg-page px-2 py-6">
      <Paper
        elevation={0}
        className="mx-auto w-full max-w-200 rounded-2xl border border-line bg-section px-6 pb-9 pt-10 shadow-sm"
      >
        <Box className="flex w-full flex-col items-center text-center">
          <MarkEmailReadOutlinedIcon className="text-[22px] text-brand" />

          <Typography
            variant="h4"
            component="h2"
            className="mt-2 text-[28px] font-bold leading-9 text-ink"
          >
            Join our member circle
          </Typography>

          <Typography
            component="p"
            className="mt-1 max-w-100 text-sm leading-5.5 text-muted"
          >
            Receive curated seasonal dispatches, intimate artisan interviews,
            and early access to numbered capsule editions.
          </Typography>

          <Box className="mt-6 flex w-full max-w-102.5 flex-col gap-2 sm:flex-row">
            <InputBase
              type="email"
              placeholder="Enter Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
              className="flex-1 rounded-lg border border-line bg-field text-ink"
              inputProps={{
                className: "h-9 px-4 py-0 text-sm placeholder:text-muted",
              }}
            />
            <Button
              variant="contained"
              onClick={handleSubscribe}
              disableElevation
              className="h-9 min-w-27 rounded-lg bg-brand px-6 text-sm font-semibold normal-case text-page hover:brightness-110"
            >
              Subscribe
            </Button>
          </Box>

          <Typography
            component="p"
            className="mt-3 text-[11px] font-semibold leading-4 text-muted"
          >
            No spam. Unsubscribe with a single click anytime.
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}