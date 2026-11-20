import Veracross from '@groton/authjs-veracross-provider';
import NextAuth from 'next-auth';

//import Google from 'next-auth/providers/google';

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    /*Google,*/ Veracross({
      name: 'Groton School',
      style: {
        brandColor: '#a6093d',
        logo: 'https://assets.groton.org/seal.svg'
      }
    })
  ]
});
