"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { StepIndicator } from "@/miniapp/components/booking/StepIndicator";
import { useBookingStore } from "@/miniapp/stores/bookingStore";
import { useTelegram } from "@/miniapp/telegram/TelegramProvider";

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { step, goBack } = useBookingStore();
  const tg = useTelegram();

  useEffect(() => {
    if (!tg) return;
    tg.backButton.show();
    const handler = () => {
      if (pathname?.endsWith("/select-branch")) {
        router.push("/miniapp");
      } else if (pathname?.endsWith("/select-service")) {
        goBack();
        router.push("/miniapp/booking/select-branch");
      } else if (pathname?.endsWith("/select-doctor")) {
        goBack();
        router.push("/miniapp/booking/select-service");
      } else if (pathname?.endsWith("/select-slot")) {
        goBack();
        router.push("/miniapp/booking/select-doctor");
      } else if (pathname?.endsWith("/confirm")) {
        goBack();
        router.push("/miniapp/booking/select-slot");
      } else if (pathname?.endsWith("/success")) {
        router.push("/miniapp");
      } else if (pathname?.endsWith("/urgent")) {
        router.push("/miniapp");
      } else {
        goBack();
        router.push("/miniapp");
      }
    };
    tg.backButton.onClick(handler);
    return () => tg.backButton.hide();
  }, [tg, pathname, goBack, router]);

  const showStepIndicator =
    !pathname?.endsWith("/success") && !pathname?.endsWith("/urgent");

  return (
    <div className="miniapp-page">
      {showStepIndicator && <StepIndicator currentStep={step} />}
      {children}
    </div>
  );
}
