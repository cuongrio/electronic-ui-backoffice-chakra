import { Metadata, Viewport } from 'next/types';
import '../styles/globals.css';
import { AppProviders } from './providers';

type RootLayoutProps = {
  children: React.ReactNode;
};

export const metadata: Metadata = {
  title: 'Profile Data Platform',
  description:
    'Profile Data Platform for managing user profiles and data efficiently.',
  keywords: 'profile, data, platform, management, user profiles',
  applicationName: 'Profile Data Platform',
  appleWebApp: {
    capable: true,
    title: 'Profile Data Platform',
    statusBarStyle: 'default',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FFFFFF',
};

const RootLayout = ({ children }: RootLayoutProps) => {
  return (
    <html lang="en">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
};

export default RootLayout;
