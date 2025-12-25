import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Search, CheckCircle, Zap } from 'lucide-react'
export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
          <section className="bg-linear-to-b from-gray-900 to-gray-800 text-white py-20">        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">
              Find the Perfect Industrial Valve
            </h1>
            <p className="text-xl text-neutral-300 mb-8">
              Compare specifications, prices, and suppliers from leading German manufacturers. 
              Get qualified quotes in minutes.
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/products">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                  Browse Products
                </Button>
              </Link>
              <Link href="/compare">
                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-neutral-900">
                  Compare Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose ValveCompare?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Comprehensive Database</h3>
              <p className="text-neutral-600">
                Access 1000+ products from verified German manufacturers
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Verified Suppliers</h3>
              <p className="text-neutral-600">
                All suppliers verified and from major trade fairs
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Quotes</h3>
              <p className="text-neutral-600">
                Get qualified quotes from multiple suppliers in 24 hours
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-neutral-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">1000+</div>
              <div className="text-neutral-600">Products</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">150+</div>
              <div className="text-neutral-600">Suppliers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-neutral-600">RFQs Processed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">24h</div>
              <div className="text-neutral-600">Avg Response Time</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Find Your Valve?</h2>
          <p className="text-xl mb-8">Start comparing products from verified German manufacturers</p>
          <Link href="/products">
            <Button size="lg" variant="secondary">
              Get Started Free
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}