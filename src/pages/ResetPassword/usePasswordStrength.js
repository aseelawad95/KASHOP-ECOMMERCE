import { requirements, strengthMap } from "./constants";

export default function usePasswordStrength(password) {
  const met = requirements.map((r) => r.test(password));
  const score = met.filter(Boolean).length;
  const strength = password ? strengthMap[Math.max(score, 1)] : null;

  return { met, score, strength };
}