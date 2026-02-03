// app/(root)/page.tsx
import { UserButton } from "@clerk/nextjs";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">Welcome 🎉</h1>
      <UserButton afterSignOutUrl="/sign-in" />
    </div>
  );
}
