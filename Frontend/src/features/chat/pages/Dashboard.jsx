import React from 'react'
import { useChat } from '../hooks/useChat';
import { useEffect } from 'react';

const Dashboard = () => {

    const chat = useChat();
    useEffect(() => {
      chat.initializeSocketConnection();
    }, [])
    
  return (
    <div>Dashboard</div>
  )
}

export default Dashboard