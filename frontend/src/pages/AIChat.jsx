import React from 'react'
import {useState} from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import API from '../services/api'

 const AIChat = () => {
    const [prompt,setPrompt]=useState("")
    const [answer,setAnswer]=useState("")
    const handleSubmit=async(e)=>{
        e.preventDefault()
        if(!prompt.trim()) return;
        try{
            console.log(prompt);

            setAnswer("")
            const response=await API.post('ai/ask', {prompt})
            setAnswer(response.data.answer)

        } catch(error){
            setAnswer("something went wrong")
        }
    }
  return (
    <div>
        <h1>AI assistant</h1>
        <form onSubmit={handleSubmit}>
            <Textarea rows={4}value={prompt} onChange={(e)=>setPrompt(e.target.value)}/>
            <Button type='submit'>Ask AI</Button>
        </form>
        {answer && (
            <>
            <h1>AI response:</h1>
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{answer}</ReactMarkdown>
            </>
        )}
    </div>
  )
}

export default AIChat
