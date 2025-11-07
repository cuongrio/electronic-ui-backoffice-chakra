'use client';
import React from 'react';
import {
  Box,
  VStack,
  HStack,
  Text,
  IconButton,
  Avatar, 
  Badge,
} from '@chakra-ui/react';
import {
  FiHome,
  FiCheckSquare,
  FiActivity,
  FiUsers,
  FiSettings,
} from 'react-icons/fi';

const items = [
  { icon: FiHome, label: 'Dashboard' },
  { icon: FiCheckSquare, label: 'Tasks' },
  { icon: FiActivity, label: 'Activity' },
  { icon: FiUsers, label: 'Customers' },
  { icon: FiSettings, label: 'Settings' },
];

export default function Sidebar() {
  return (
    <Box
      w="260px"
      bg="white"
      borderRight="1px solid"
      borderColor="gray.100"
      p={5}
    >
      <VStack align="start" gap={6}>
        <HStack gap={3} w="full">
          <Avatar.Root>
            <Avatar.Fallback name="Segun Adebayo" />
          </Avatar.Root>
          <Text fontWeight="bold">BizLink</Text>
        </HStack>

        <VStack align="stretch" gap={3} w="full">
          {items.map((it) => (
            <HStack
              key={it.label}
              gap={3}
              p={2}
              borderRadius="md"
              _hover={{ bg: 'gray.50' }}
            >
              <IconButton aria-label={it.label} size="sm" variant="ghost" />
              <it.icon /> <Text>{it.label}</Text>
            </HStack>
          ))}
        </VStack> 

        <Box>
          <Text fontSize="sm" color="gray.500" mb={2}>
            Projects
          </Text>
          <VStack align="start" gap={2}>
            <HStack>
              <Badge>●</Badge>
              <Text>BizConnect</Text>
            </HStack>
            <HStack>
              <Badge>●</Badge>
              <Text>Growth Hub</Text>
            </HStack>
          </VStack>
        </Box>
      </VStack>
    </Box>
  );
}
