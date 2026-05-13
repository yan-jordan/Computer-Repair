'use client' // Error boundaries must be Client Components
 
import { useEffect } from 'react'
import * as Sentry from "@sentry/nextjs"

export default function ErrorPage({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string }
  unstable_retry: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error)
    Sentry.captureException(error)
  }, [error])
 
  return (
    <div className='text-2xl m-auto flex flex-col justify-center items-center text-white font-bold bg-red-400 py-34 px-10 rounded-full'>
      <h2 className='text-white'>Something went wrong</h2>
      <button 
        onClick={
          // Attempt to recover by re-fetching and re-rendering the segment
          () => unstable_retry()
        }
      >
        Try again
      </button>
    </div>
  )
}