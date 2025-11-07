import React from 'react';
import { Box, Flex, VStack } from '@chakra-ui/react';
import StatArea from '../components/StatArea';
import KanbanBoard from '../components/KanbanBoard';
 

export default function Page() {
  return (
    <VStack gap={6} align="stretch">
      <StatArea />

      <KanbanBoard />
    </VStack>
  );
}
