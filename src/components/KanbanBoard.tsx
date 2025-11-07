'use client'
import React from 'react'
import { SimpleGrid, Box, Text, VStack, HStack, Badge, Button } from '@chakra-ui/react'

const columns = [
  { key: 'contacted', title: 'Contacted', count: 12 },
  { key: 'negotiation', title: 'Negotiation', count: 17 },
  { key: 'offer', title: 'Offer Sent', count: 13 },
  { key: 'closed', title: 'Deal Closed', count: 12 }
]

const sampleCards = [
  { title: 'ByteBridge', desc: 'Corporate and personal data protection...' , date: '18 Apr'},
  { title: 'SkillUp Hub', desc: 'Platform for professional development...', date: '09 Mar'},
  { title: 'FitLife Nutrition', desc: 'Nutritious food and nutraceuticals...', date: '10 Mar'},
  { title: 'CloudSphere', desc: 'Cloud services for data storage...', date: '24 Mar'}
]

export default function KanbanBoard(){
  return (
    <SimpleGrid columns={{ base: 1, md: 4 }} gap={4}>
      {columns.map((col) => (
        <Box key={col.key} bg="white" p={4} borderRadius="md" boxShadow="sm">
          <HStack mb={3}>
            <Text fontWeight="bold">{col.title}</Text>
            <Badge ml="auto">{col.count}</Badge>
          </HStack>

          <VStack gap={3} align="stretch">
            {sampleCards.map((c, idx) => (
              <Box key={idx} p={3} borderRadius="md" border="1px solid" borderColor="gray.100">
                <Text fontWeight="bold">{c.title}</Text>
                <Text fontSize="sm" color="gray.600">{c.desc}</Text>
                <HStack mt={2} justify="space-between">
                  <Badge>{c.date}</Badge>
                  <Button size="xs">...</Button>
                </HStack>
              </Box>
            ))}
          </VStack>
        </Box>
      ))}
    </SimpleGrid>
  )
}