
'use server';

import { createSessionClient } from '@/config/appwrite';
import { cookies } from 'next/headers';
import { ID } from 'node-appwrite';
import { redirect } from 'next/navigation';
import checkAuth from './checkAuth';
import { revalidatePath } from 'next/cache';
import checkRoomAvailability from './checkRoomAvailability';
import { DateTime } from 'luxon';

async function bookRoom(previousState, formData) {
  const sessionCookie = cookies().get('appwrite-session');

  if (!sessionCookie) {
    redirect('/login');
  }

  try {
    const { databases } = await createSessionClient(sessionCookie.value);

    // Get user's ID
    const { user } = await checkAuth();

    if (!user) {
      return {
        error: 'You must be logged in to book a room',
      };
    }

    // Extract date and time from the formData
    const checkInDate = formData.get('check_in_date');
    const checkInTime = formData.get('check_in_time');
    const checkOutDate = formData.get('check_out_date');
    const checkOutTime = formData.get('check_out_time');
    const timeZone = formData.get('time_zone');
    const roomId = formData.get('room_id');

    if (
      ![checkInDate, checkInTime, checkOutDate, checkOutTime, timeZone, roomId]
        .every((value) => typeof value === 'string' && value.trim())
    ) {
      return { error: 'Enter valid check-in and check-out details' };
    }

    const checkInLocal = DateTime.fromISO(
      `${checkInDate}T${checkInTime}`,
      { zone: timeZone }
    );
    const checkOutLocal = DateTime.fromISO(
      `${checkOutDate}T${checkOutTime}`,
      { zone: timeZone }
    );

    if (
      !checkInLocal.isValid ||
      !checkOutLocal.isValid ||
      checkInLocal >= checkOutLocal
    ) {
      return { error: 'Check-out must be after check-in' };
    }

    const checkInDateTime = checkInLocal.toUTC().toISO();
    const checkOutDateTime = checkOutLocal.toUTC().toISO();

    // Check if room is available
    const isAvailable = await checkRoomAvailability(
      roomId,
      checkInDateTime,
      checkOutDateTime
    );

    if (isAvailable !== true) {
      return {
        error: isAvailable?.error || 'This room is already booked for the selected time',
      };
    }

    const bookingData = {
      check_in: checkInDateTime,
      check_out: checkOutDateTime,
      user_id: user.$id,
      room_id: roomId,
    };

    // Create booking
    await databases.createRow({
      databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE,
      tableId: process.env.NEXT_PUBLIC_APPWRITE_TABLE_BOOKINGS,
      rowId: ID.unique(),
      data: bookingData,
    });

    // Revalidate cache
    revalidatePath('/bookings', 'layout');

    return {
      success: true,
    };
  } catch (error) {
    console.log('Failed to book room', error);

    return {
      error: 'Something went wrong booking the room',
    };
  }
}

export default bookRoom;
