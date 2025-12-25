import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function Navbar() {
  return (
    <nav className="bg-white border-b border-neutral-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            ValveCompare
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/products" className="text-neutral-700 hover:text-blue-600 transition-colors">
              Products
            </Link>
            <Link href="/compare" className="text-neutral-700 hover:text-blue-600 transition-colors">
              Compare
            </Link>
            <Link href="/suppliers" className="text-neutral-700 hover:text-blue-600 transition-colors">
              Suppliers
            </Link>
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
              Request Quote
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}