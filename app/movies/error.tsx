'use client'
 
import { useEffect } from 'react'
 
export default function Error({ error, reset }: { error: Error & { digest?: string }, reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])
 
  return (
    <div className="text-center py-10">
      <h2 className="text-2xl font-bold mb-4">Something went wrong!</h2>
      <button
        className="bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg hover:bg-blue-700"
        onClick={() => reset()}
      >
        Try again
      </button>
    </div>
  )
}