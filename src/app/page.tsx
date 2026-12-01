import type { Metadata } from 'next';
import HomeClient from './HomeClient';

export const metadata: Metadata = {
  other: {
    'zap-site-verification': 'zap-verify-17b737af-016b-499b-a87b-49e56271eb9b',
    'owner-email': 'akkr1440@gmail.com',
  },
};

export default function Home() {
  return <HomeClient />;
}
