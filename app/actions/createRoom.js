
'use server';

import { createAdminClient } from '@/config/appwrite';
import checkAuth from './checkAuth';
import { ID } from 'node-appwrite';
import { InputFile } from 'node-appwrite/file';
import { revalidatePath } from 'next/cache';

async function createRoom(previousState, formData) {
  try {
    // Check authentication
    const { user } = await checkAuth();

    if (!user) {
      return {
        error: 'You must be logged in to create a room',
      };
    }

    // Get databases and storage instances
    const { databases, storage } = await createAdminClient();

    // Uploading image
    let imageID = null;

    const image = formData.get('image');

    if (image && image.size > 0 && image.name) {
      try {
        // Convert uploaded File to InputFile
        const fileBuffer = Buffer.from(await image.arrayBuffer());

        // Upload image
        const response = await storage.createFile({
          bucketId: process.env.NEXT_PUBLIC_APPWRITE_ROOMS_STORAGE_BUCKET,
          fileId: ID.unique(),
          file: InputFile.fromBuffer(fileBuffer, image.name),
        });

        imageID = response.$id;

      } catch (error) {
        console.log('Error uploading image:', error);

        return {
          error: 'Error uploading image',
        };
      }
    }

    const roomData = {
      user_id: user.$id,
      name: formData.get('name'),
      description: formData.get('description'),
      address: formData.get('address'),
      availability: formData.get('availability'),
      price_per_hour: formData.get('price_per_hour'),
    };

    for (const attribute of ['location', 'sqft', 'amenities', 'capacity']) {
      const value = formData.get(attribute);

      if (typeof value === 'string' && value.trim()) {
        roomData[attribute] = value.trim();
      }
    }

    if (imageID) {
      roomData.image = imageID;
    }

    // Create room using TablesDB
    await databases.createRow({
      databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE,
      tableId: process.env.NEXT_PUBLIC_APPWRITE_TABLE_ROOMS,
      rowId: ID.unique(),
      data: roomData,
    });

    revalidatePath('/', 'layout');

    return {
      success: true,
    };

  } catch (error) {
    console.log('Failed to create room:', error);

    return {
      error: error.message || 'An unexpected error has occurred',
    };
  }
}

export default createRoom;
