'use client';
import React from 'react';
import {
  HStack,
  Input,
  IconButton,
  Button,
  Spacer,
  Avatar,
  AvatarGroup,
} from '@chakra-ui/react';
import { FiFilter, FiPlus } from 'react-icons/fi';

export default function Topbar() {
  return (
    <HStack gap={4} mb={4}>
      <Input placeholder="Search customer..." size="md" maxW="480px" />
      <IconButton aria-label="filter">
        <FiFilter />
      </IconButton>
      <Spacer />
      <HStack gap={3}>
        <Button variant="ghost">Sort by</Button>
        <Button variant="ghost">Filters</Button>
        <Button colorScheme="blackAlpha">
          <FiPlus /> Add customer
        </Button>

        <AvatarGroup>
          <Avatar.Root>
            <Avatar.Fallback name="Segun Adebayo" />
          </Avatar.Root>
        </AvatarGroup>
      </HStack>
    </HStack>
  );
}
