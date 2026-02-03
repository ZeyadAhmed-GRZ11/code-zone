// app/(auth)/sign-in/[[...sign-in]]/page.tsx
"use client";

import {
  SignIn,
  SignedIn,
  SignedOut,
  RedirectToUserProfile,
} from "@clerk/nextjs";

export default function Page() {
  return (
    <>
      <SignedOut>
        <div className="flex min-h-screen items-center justify-center">
          <SignIn
            routing="path"
            path="/sign-in"
            signUpUrl="/sign-up"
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
