
'use server';

import { createSessionClient } from '@/config/appwrite';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

async function deleteRoom(roomId) {
  const sessionCookie = cookies().get('appwrite-session');

  if (!sessionCookie) {
    redirect('/login');
  }

  try {
    const { account, databases } = await createSessionClient(
      sessionCookie.value
    );

    // Get user's ID
    const user = await account.get();
    const userId = user.$id;

    // Fetch the specific room
    const room = await databases.getRow(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE,
      process.env.NEXT_PUBLIC_APPWRITE_TABLE_ROOMS,
      roomId
    );

    // Verify room ownership
    if (room.user_id !== userId) {
      return {
        error: 'You are not authorized to delete this room',
      };
    }

    // Delete the room
    await databases.deleteRow(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE,
      process.env.NEXT_PUBLIC_APPWRITE_TABLE_ROOMS,
      roomId
    );

    // Revalidate my rooms and all rooms
    revalidatePath('/rooms/my', 'layout');
    revalidatePath('/', 'layout');

    return {
      success: true,
    };

  } catch (error) {
    console.log('Failed to delete room', error);

    return {
      error: 'Failed to delete room',
    };
  }
}

export default deleteRoom;
