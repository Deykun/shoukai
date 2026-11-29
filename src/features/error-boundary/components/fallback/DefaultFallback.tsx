import { resetDiagramStore } from "@/features/logic/stores/useDiagramStore";
import { useEffect } from "react";

export const DefaultFallback = () => {
  useEffect(() => {
    const wasReset = sessionStorage.getItem("fallback") === "fallback";
    if (wasReset) {
      return;
    }

    sessionStorage.setItem("fallback", "fallback");
    resetDiagramStore();
    window.location.reload();
  }, []);

  return <div>Error.</div>;
};
