"use client";

import { useRouter } from "next/navigation";
import { useQuestStore } from "@/stores/useQuestStore";
import Button from "@/components/ui/Button";

export default function RegenerateButton() {
  const router = useRouter();
  const resetQuest = useQuestStore((s) => s.resetQuest);

  const handleRegenerate = () => {
    resetQuest();
    router.push("/onboarding");
  };

  return (
    <Button variant="secondary" size="sm" onClick={handleRegenerate}>
      New Quest
    </Button>
  );
}
