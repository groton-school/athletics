import { Veracross } from '@/lib/Veracross';

export async function getAccount(username: string) {
  return await Veracross.Data.PersonAccounts.list({ query: { username } });
}
