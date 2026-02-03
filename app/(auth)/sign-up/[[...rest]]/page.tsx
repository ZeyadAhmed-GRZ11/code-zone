// app/(auth)/sign-up/[[...sign-up]]/page.tsx
"use client";

import { SignUp, SignedIn, SignedOut, RedirectToUserProfile } from "@clerk/nextjs";

export default function Page() {
  return (
    <>
      <SignedOut>
        <div className="flex min-h-screen items-center justify-center">
          <SignUp
            routing="path"
            path="/sign-up"
            signInUrl="/sign-in"
            fallbackRedirectUrl="/"
          />
        </div>
      </SignedOut>

      <SignedIn>
        <RedirectToUserProfile />
      </SignedIn>
    </>
  );
}
