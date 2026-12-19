'use server';

import { Veracross } from '@delegated-token/veracross';

export async function getEvent(event_id: number) {
  return await Veracross.Data.Events.Athletics.read({
    event_id
  });
}
