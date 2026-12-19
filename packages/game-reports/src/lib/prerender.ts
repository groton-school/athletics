import { PortalPageProps } from '@groton/nextjs-veracross-portal';

export const prerender = JSON.stringify({
  portal: {
    name: 'Portal',
    school: 'Groton School',
    color: '#a6093d',
    url: 'https://portals.groton.org'
  },
  background: 'https://assets.groton.org/campus.jpg'
});
