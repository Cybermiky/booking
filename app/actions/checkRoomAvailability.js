
import { createAdminClient } from '@/config/appwrite';
import { Query } from 'node-appwrite';
import { DateTime } from 'luxon';

// Convert a date string to a Luxon DateTime object in UTC
function toUTCDateTime(dateString) {
  return DateTime.fromISO(dateString, { zone: 'utc' }).toUTC();
}

// Check for overlapping date ranges
function dateRangesOverlap(checkInA, checkOutA, checkInB, checkOutB) {
  return checkInA < checkOutB && checkOutA > checkInB;
}

async function checkRoomAvailability(roomId, checkIn, checkOut) {
  try {
    const { databases } = await createAdminClient();

    const checkInDateTime = toUTCDateTime(checkIn);
    const checkOutDateTime = toUTCDateTime(checkOut);

    // Validate the supplied dates
    if (
      !checkInDateTime.isValid ||
      !checkOutDateTime.isValid ||
      checkInDateTime >= checkOutDateTime
    ) {
      return { error: 'Invalid check-in or check-out date' };
    }

    const pageSize = 100;
    let offset = 0;

    while (true) {
      const { rows: bookings } = await databases.listRows({
        databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE,
        tableId: process.env.NEXT_PUBLIC_APPWRITE_TABLE_BOOKINGS,
        queries: [
          Query.equal('room_id', roomId),
          Query.limit(pageSize),
          Query.offset(offset),
        ],
      });

      for (const booking of bookings) {
        const bookingCheckInDateTime = toUTCDateTime(booking.check_in);
        const bookingCheckOutDateTime = toUTCDateTime(booking.check_out);

        if (
          !bookingCheckInDateTime.isValid ||
          !bookingCheckOutDateTime.isValid
        ) {
          console.error('A booking contains an invalid date:', booking.$id);
          continue;
        }

        if (
          dateRangesOverlap(
            checkInDateTime,
            checkOutDateTime,
            bookingCheckInDateTime,
            bookingCheckOutDateTime
          )
        ) {
          return false;
        }
      }

      if (bookings.length < pageSize) {
        return true;
      }

      offset += bookings.length;
    }
  } catch (error) {
    console.log('Failed to check availability', error);
    return {
      error: 'Failed to check availability',
    };
  }
}

export default checkRoomAvailability;
