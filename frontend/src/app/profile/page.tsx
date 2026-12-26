import { Suspense } from "react";
import { ProfilePage } from "@/components/pages/profile";

export default function Profile() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[70svh] w-full bg-[#f2f2f2]">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[270px_1fr] lg:px-8">
            <div className="h-96 animate-pulse rounded-2xl bg-white/80" />
            <div className="h-130 animate-pulse rounded-2xl bg-white" />
          </div>
        </div>
      }
    >
      <ProfilePage />
    </Suspense>
  );
}
