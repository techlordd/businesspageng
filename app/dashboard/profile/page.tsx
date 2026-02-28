import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import ProfileForm from "@/components/ProfileForm";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);
  const userId = (session as any).uid as string;

  const business = await prisma.business.findUnique({ where: { userId } });

  return (
    <div className="rounded-2xl border p-6">
      <h1 className="text-xl font-semibold">Business Profile</h1>
      <p className="mt-2 text-slate-600">This information appears on your public one-page website.</p>
      <div className="mt-6">
        <ProfileForm initial={business} />
      </div>
    </div>
  );
}
