

import {
  Client,
  Account,
  Storage,
  TablesDB,
} from 'node-appwrite';

function getRequiredEnv(name) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

// Admin Client
const createAdminClient = async () => {
  const client = new Client()
    .setEndpoint(getRequiredEnv('NEXT_PUBLIC_APPWRITE_ENDPOINT'))
    .setProject(getRequiredEnv('NEXT_PUBLIC_APPWRITE_PROJECT'))
    .setKey(getRequiredEnv('APPWRITE_API_KEY'));

  return {
    get account() {
      return new Account(client);
    },
    get databases() {
      return new TablesDB(client);
    },
    get storage() {
      return new Storage(client);
    },
  };
};

// Session Client
const createSessionClient = async (session) => {
  const client = new Client()
    .setEndpoint(getRequiredEnv('NEXT_PUBLIC_APPWRITE_ENDPOINT'))
    .setProject(getRequiredEnv('NEXT_PUBLIC_APPWRITE_PROJECT'))
    .setSession(session);

  return {
    get account() {
      return new Account(client);
    },
    get databases() {
      return new TablesDB(client);
    },
  };
};

export { createAdminClient, createSessionClient };
