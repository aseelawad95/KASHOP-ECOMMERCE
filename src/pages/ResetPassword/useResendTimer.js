import { useEffect, useState } from "react";
import { RESEND_SECONDS } from "./constants";

export default function useResendTimer() {
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const restart = () => setSecondsLeft(RESEND_SECONDS);

  return { secondsLeft, restart };
}