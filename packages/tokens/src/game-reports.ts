import { Veracross } from '@delegated-token/veracross';

export const scope = [
  Veracross.Data.PersonAccounts.LIST_SCOPE,
  Veracross.Data.Athletics.Coaches.LIST_SCOPE,
  Veracross.Data.Athletics.Teams.READ_SCOPE,
  Veracross.Data.Events.Athletics.LIST_SCOPE,
  Veracross.Data.Events.Athletics.READ_SCOPE,
  Veracross.Data.Events.AthleticsOpponents.LIST_SCOPE,
  Veracross.Data.Events.AthleticsScores.UPDATE_SCOPE
];
