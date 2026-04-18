import Link from 'next/link'

export default function CallToAction() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden bg-gradient-to-br from-accent-500 to-accent-600 rounded-3xl px-8 py-14 md:px-14 md:py-20 text-center text-white shadow-xl">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white/5 translate-y-1/2 -translate-x-1/2" />

          <div className="relative">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm font-medium mb-5">
              Ready to Save?
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
              Quality Products at <br className="hidden sm:block" />
              Prices You'll Love
            </h2>
            <p className="mt-5 text-lg text-orange-100 max-w-xl mx-auto">
              Visit us in-store or get in touch today. CERAK Ventures is your one-stop destination
              for home essentials, beauty, beverages, and more.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 justify-center">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-accent-600 bg-white hover:bg-orange-50 transition-colors shadow-md active:scale-95 text-lg"
              >
                Browse Products
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-white bg-white/15 border border-white/30 hover:bg-white/25 transition-colors active:scale-95 text-lg"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
