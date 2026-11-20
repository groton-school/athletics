import { getAccount } from '@/actions/getAccount';
import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';

export default function Page() {
  return (
    <Suspense>
      <Identifier />
    </Suspense>
  );
}

async function Identifier() {
  const session = await auth();
  if (session?.user && session.user.email) {
    const [account] = await getAccount(session.user.email);
    redirect(`/coaches/${account.person_id}`);
  }
  return <pre>{JSON.stringify(session, null, 2)}</pre>;
}
