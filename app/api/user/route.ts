import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export async function POST() {
  const { userId } = await auth();
  const user = await currentUser();

  if (!userId || !user) {
    return new Response("Unauthorized", { status: 401 });
  }

  await prisma.user.create({
    data: {
      clerkId: userId,
      name: user.firstName ?? "",
      username: user.username ?? "",
      email: user.emailAddresses[0].emailAddress,
      password: "", // Password not needed with Clerk authentication
    },
  });

  return Response.json({ success: true });
}
