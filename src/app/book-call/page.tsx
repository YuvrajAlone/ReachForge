"use client";

import { InlineWidget } from "react-calendly";

export default function BookCallPage() {
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL!;

  return (
    <main className="booking-page">
      <section className="booking-widget">
        <InlineWidget
          url={`${calendlyUrl}?hide_event_type_details=1`}
          styles={{
            width: "100%",
            height: "100%",
            minWidth: "320px",
          }}
          pageSettings={{
            hideEventTypeDetails: true,
            backgroundColor: "0D0D12",
            textColor: "F5F5FF",
            primaryColor: "2115A8",
          }}
        />
      </section>
    </main>
  );
}
