import { useState } from "react";
import { isConfidential, detectType } from "./index";

export function useConfidentialCheck() {
  const [warning, setWarning] = useState<string | null>(null);

  function check(value: string, fieldName?: string) {
    if (isConfidential(value, fieldName)) {
      const t = detectType(value, fieldName);
      setWarning(t ? `Detected ${t}` : "Confidential data detected");
      return true;
    }
    setWarning(null);
    return false;
  }

  return { warning, check };
}
