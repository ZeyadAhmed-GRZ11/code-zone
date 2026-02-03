// app/page.tsx
import { getCurrentUser } from "@/lib/getCurrentUser";

export default async function HomePage() {
  const user = await getCurrentUser();

  if (!user) {
    return(
       <div>
           <a href="http://localhost:3000/sign-in"><p>Your Profile</p></a>
       </div>
    );
  }

  return (
    <div>
      <h1>Welcome {user.name}</h1>
      <p>Email: {user.email}</p>
    </div>
  );
}
