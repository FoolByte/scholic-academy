'use client'
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  const isDatabaseError = error.message === 'DATABASE_CONNECTION_ERROR'

  return (
    <div>
      <h1>{isDatabaseError ? 'Server sedang tidak tersedia' : 'Terjadi kesalahan'}</h1>

      <button onClick={reset}>Coba lagi</button>
    </div>
  )
}
