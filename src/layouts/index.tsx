'use client';

import { Box, Flex, VStack } from '@chakra-ui/react';
import type { ReactNode } from 'react';

import Footer from './Footer';
import Header from './Header';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

type LayoutProps = {
  children: ReactNode;
};

const Layout = ({ children }: LayoutProps) => {
  return (
    <Flex minH="100vh">
      <Sidebar />

      <Box flex="1" p={6}>
        <Topbar />

        {children}
      </Box>
    </Flex>
  );
};

export default Layout;
