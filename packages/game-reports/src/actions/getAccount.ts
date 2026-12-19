import { Veracross } from '@delegated-token/veracross';

export async function getAccount(username: string) {
  return await Veracross.Data.PersonAccounts.list({ query: { username } });
}
