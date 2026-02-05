import Link from 'next/link'
import { Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-paper-300 bg-paper-200/50">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="font-display text-2xl text-ink-900 tracking-tight">
              ai<span className="text-terracotta-500">fee</span>
            </Link>
            <p className="mt-3 text-sm text-ink-400 font-body leading-relaxed">
              Support the creators who inspire you. Simple donations, digital products, and community.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="label mb-4">platform</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-sm text-ink-500 hover:text-terracotta-600 transition-colors font-body">about</Link></li>
              <li><Link href="/dashboard" className="text-sm text-ink-500 hover:text-terracotta-600 transition-colors font-body">dashboard</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="label mb-4">resources</h4>
            <ul className="space-y-2">
              <li><a href="https://github.com/quantnexusai/ai-fee" target="_blank" rel="noopener noreferrer" className="text-sm text-ink-500 hover:text-terracotta-600 transition-colors font-body">github</a></li>
              <li><a href="https://github.com/quantnexusai/ai-fee/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener noreferrer" className="text-sm text-ink-500 hover:text-terracotta-600 transition-colors font-body">contributing</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="label mb-4">contact</h4>
            <ul className="space-y-2">
              <li><a href="mailto:ari@quantnexus.ai" className="text-sm text-ink-500 hover:text-terracotta-600 transition-colors font-body">ari@quantnexus.ai</a></li>
            </ul>
            <p className="mt-4 text-xs text-ink-300 font-body">
              Built with Next.js, Claude AI, Supabase & Vercel
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-paper-400 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-300 font-body">
            &copy; {new Date().getFullYear()} AiFee. MIT License.
          </p>
          <p className="text-xs text-ink-300 font-body flex items-center gap-1">
            made with <Heart className="h-3 w-3 text-terracotta-400" /> for creators everywhere
          </p>
        </div>
      </div>
    </footer>
  )
}
