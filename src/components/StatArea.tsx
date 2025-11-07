'use client'
import React from 'react'
import { Box, HStack, Text } from '@chakra-ui/react'
import { Bar } from 'react-chartjs-2';
import 'chart.js/auto'

export default function StatArea() {
  const barData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    datasets: [
      {
        label: 'New customers',
        data: [3, 6, 9, 4, 8],
        backgroundColor: 'rgba(0,0,0,0.6)'
      }
    ]
  }

  const doughnutData = {
    labels: ['Success', 'Other'],
    datasets: [
      {
        data: [68, 32],
        backgroundColor: ['#2D3748', '#E6E6E6'],
        cutout: '80%'
      }
    ]
  }

  return (
    <HStack gap={6} align="center">
      <Box flex="1" bg="white" p={4} borderRadius="md" boxShadow="sm">
        <Text fontSize="sm" color="gray.500">New customers</Text>
        <Box mt={2} w="full" maxW="400px">
          <Bar data={barData} />
        </Box>
      </Box>

      <Box w="280px" bg="white" p={6} borderRadius="md" boxShadow="sm" textAlign="center">
        <Box w="140px" h="140px" mx="auto">
          <Bar data={doughnutData as any} />
        </Box>
        <Text mt={3} fontSize="lg" fontWeight="bold">68%</Text>
        <Text fontSize="sm" color="gray.500">Successful deals</Text>
      </Box>

      <Box w="160px" bg="white" p={4} borderRadius="md" boxShadow="sm">
        <Text fontSize="sm" color="gray.500">Tasks in progress</Text>
        <Text fontSize="2xl" fontWeight="bold">53</Text>
      </Box>

      <Box w="160px" bg="white" p={4} borderRadius="md" boxShadow="sm">
        <Text fontSize="sm" color="gray.500">Prepayments</Text>
        <Text fontSize="2xl" fontWeight="bold">$15,890</Text>
      </Box>
    </HStack>
  )
}