import Parent from '@/components/Parent'
import Count from '@/hooks/Count'
import SendMessage from '@/SendMessage'
import SocketDemo from '@/SocketDemo'
import { StudentContext } from '@/StudentContext'
import React from 'react'

const About = () => {
    let StudentName="Student"
  return (
    <div>
      <SendMessage/>
      <SocketDemo/>
        <StudentContext.Provider value={StudentName}>
            <Parent/>
        </StudentContext.Provider>
       
        <Count/>
    </div>
  )
}

export default About