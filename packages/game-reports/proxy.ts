import { auth } from '@/lib/auth';
import { proxy } from '@groton/authjs-default-signin';

export default auth(proxy('/api/auth/default'));

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)']
};
