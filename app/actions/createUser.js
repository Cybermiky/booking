'use server';
import { createAdminClient } from '@/config/appwrite';
import { ID } from 'node-appwrite';

async function createUser(previousState, formData) {
  const name = formData.get('name');
  const email = formData.get('email');
  const password = formData.get('password');
  const confirmPassword = formData.get('confirm-password');

  if (!email || !name || !password) {
    return {
      error: 'Please fill in all fields',
    };
  }

  if (password.length < 8) {
    return {
      error: 'Password must be at least 8 characters long',
    };
  }

  if (password !== confirmPassword) {
    return {
      error: 'Passwords do not match',
    };
  }

  try {
    // Get account instance
    const { account } = await createAdminClient();

    // Create user
    await account.create(ID.unique(), email, password, name);

    return {
      success: true,
    };
  } catch (error) {
    console.log('Registration Error: ', error);

    if (
      error instanceof Error &&
      error.message.startsWith('Missing required environment variable:')
    ) {
      return {
        error: `${error.message}. Copy .env.example to .env.local, add your Appwrite settings, and restart the dev server.`,
      };
    }

    return {
      error: 'Could not register user',
    };
  }
}

export default createUser;
