import { Firestore } from '@google-cloud/firestore';
import { FirestoreAdapter } from '@groton/authjs-firestore-adapter';
import Veracross from '@groton/authjs-veracross-provider';
import NextAuth from 'next-auth';

//import Google from 'next-auth/providers/google';

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [Veracross],
  // using database solely so sessions can be expired remotely
  adapter: FirestoreAdapter({
    db: new Firestore({
      databaseId: process.env.DATABASE_ID,
      password: process.env.AUTH_ENCRYPT_PASSWORD,
      salt: process.env.AUTH_ENCRYPT_SALT
    })
  })
});
