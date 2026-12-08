'use server';

import { createSessionClient } from '@/config/appwrite';
import { cookies } from 'next/headers';

async function checkAuth() {
  const sessionCookie = cookies().get('appwrite-session');

  if (!sessionCookie) {
    return { isAuthenticated: false, user: null };
  }

  const { account } = await createSessionClient(sessionCookie.value);
  const accountUser = await account.get();

  return {
    isAuthenticated: true,
    user: {
      $id: accountUser.$id,
      name: accountUser.name,
      email: accountUser.email,
    },
  };
}

export default checkAuth;
