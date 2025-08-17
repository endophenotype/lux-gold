import { useCallback } from "react";

export function useScrollToElement(id: string): () => void {
  return useCallback(() => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  }, [id]);
}