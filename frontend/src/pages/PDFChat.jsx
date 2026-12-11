
import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

const PDFChat = () => {
  const [file, setFile] = useState(null)
  const [documentInfo, setDocumentInfo] = useState(null)
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [sources, setSources] = useState([])
  const [uploading, setUploading] = useState(false)
  const [asking, setAsking] = useState(false)
  const [error, setError] = useState('')

  const API_URL = 'http://localhost:3000/pdf-chat'

  const handleUpload = async (e) => {
    e.preventDefault()

    if (!file) {
      setError('Please select a PDF file.')
      return
    }

    setUploading(true)
    setError('')
    setAnswer('')
    setSources([])
    setDocumentInfo(null)

    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch(`${API_URL}/upload`, {
        method: 'POST',
        body: formData
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'PDF upload failed')
      }

      setDocumentInfo(data)
    } catch (err) {
      setError(err.message || 'Unable to upload PDF.')
    } finally {
      setUploading(false)
    }
  }

  const handleAsk = async (e) => {
    e.preventDefault()

    if (!question.trim()) {
      setError('Please enter a question.')
      return
    }

    if (!documentInfo) {
      setError('Please upload a PDF first.')
      return
    }

    setAsking(true)
    setError('')
    setAnswer('')
    setSources([])

    try {
      const response = await fetch(`${API_URL}/ask`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ question })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to answer question')
      }

      setAnswer(data.answer)
      setSources(data.sources || [])
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setAsking(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-blue-500 text-white rounded-xl p-6 mb-6">
        <h1 className="text-3xl font-bold">AI PDF Chatbot</h1>
        <p className="mt-2">
          Upload a PDF and ask questions about its contents.
        </p>
      </div>

      <div className="bg-white border rounded-xl shadow-sm p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">1. Upload PDF</h2>

        <form onSubmit={handleUpload}>
          <input
            type="file"
            accept="application/pdf,.pdf"
            onChange={(e) => {
              setFile(e.target.files[0] || null)
              setDocumentInfo(null)
              setError('')
            }}
            className="block w-full border rounded-lg p-3 mb-4"
          />

          <Button type="submit" disabled={uploading || !file}>
            {uploading ? 'Uploading...' : 'Upload PDF'}
          </Button>
        </form>

        {documentInfo && (
          <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="font-semibold text-green-700">
              PDF uploaded successfully!
            </p>
            <p>File: {documentInfo.filename}</p>
            <p>Total pages: {documentInfo.totalPages}</p>
            <p>Total chunks: {documentInfo.totalChunks}</p>
          </div>
        )}
      </div>

      <div className="bg-white border rounded-xl shadow-sm p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">2. Ask Your PDF</h2>

        <form onSubmit={handleAsk}>
          <Textarea
            rows={4}
            placeholder="Ask something about your uploaded PDF..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />

          <Button
            type="submit"
            disabled={asking || !documentInfo}
            className="mt-4"
          >
            {asking ? 'Thinking...' : 'Ask AI'}
          </Button>
        </form>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 mb-6">
          {error}
        </div>
      )}

      {answer && (
        <div className="bg-white border rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4">AI Answer</h2>

          <div className="prose max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {answer}
            </ReactMarkdown>
          </div>

          {sources.length > 0 && (
            <div className="mt-6 border-t pt-4">
              <h3 className="font-semibold mb-2">Sources</h3>

              {sources.map((source, index) => (
                <p key={index} className="text-sm text-gray-600">
                  {source.filename} - Page {source.pageNumber}
                </p>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default PDFChat
