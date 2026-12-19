import { scope as impersonation } from '@delegated-token/authjs-veracross-impersonation/provider/scope';
import { Provider } from '@delegated-token/veracross';
import { scope as athleticFeeds } from './athletic-feeds.js';
import { scope as gameReports } from './game-reports.js';

// configure delegated access scopes and start service
let scope: string[] = [];
switch (process.env.SERVICE) {
  case 'athletic-feeds':
    scope = athleticFeeds;
    break;
  case 'game-reports':
    scope = [...new Set([...gameReports, ...impersonation])];
    break;
}
const service = await Provider.service({
  scope: scope.join(' ')
});
service.listen(process.env.PORT);
