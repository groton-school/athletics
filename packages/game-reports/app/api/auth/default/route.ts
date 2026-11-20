import { signIn } from '@/lib/auth';
import { handlers } from '@groton/authjs-default-signin';

export const { GET } = handlers({ signIn, providerId: 'veracross' });
