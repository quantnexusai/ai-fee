import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-paper-100 px-6">
      <div className="text-center">
        <p className="font-display text-[10rem] leading-none text-paper-300 mb-4">
          404
        </p>
        <h1 className="font-display text-display-sm text-ink-900 mb-3">
          Page not found
        </h1>
        <p className="font-body text-ink-400 mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/" className="btn-primary">
          go home
        </Link>
      </div>
    </div>
  )
}
