import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about CERAK Ventures — who we are, what our name means, and our mission to bring affordable home goodies to everyone.',
}

const founders = [
  { letter: 'C', name: 'Chris', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  { letter: 'E', name: 'Erica', color: 'bg-pink-100 text-pink-700 border-pink-200' },
  { letter: 'R', name: 'Ray', color: 'bg-purple-100 text-purple-700 border-purple-200' },
  { letter: 'A', name: 'Ama', color: 'bg-amber-100 text-amber-700 border-amber-200' },
  { letter: 'K', name: 'Kwame', color: 'bg-brand-100 text-brand-700 border-brand-200' },
]

const values = [
  {
    title: 'Affordability First',
    desc: 'We believe quality home goods should be accessible to every family, regardless of budget. Every price we set reflects our commitment to value.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Community Trust',
    desc: 'Built by neighbors, for neighbors. We take pride in being a trusted partner to the families and businesses in our community.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: 'Wide Selection',
    desc: 'From baby food to refrigeration parts, beauty products to beverages — we curate a diverse range so you find what you need in one place.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    ),
  },
  {
    title: 'Quality Assurance',
    desc: 'Every product on our shelves has been carefully selected for quality and reliability. We stand behind what we sell.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
]

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-700 to-brand-900 text-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-sm font-medium mb-4">Our Story</span>
            <h1 className="text-4xl md:text-5xl font-extrabold">About CERAK Ventures</h1>
            <p className="mt-5 text-lg text-green-200 leading-relaxed">
              A family venture with a simple promise — bring quality home goods to your doorstep
              at prices that make sense.
            </p>
          </div>
        </div>
      </section>

      {/* CERAK Acronym */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-sm font-semibold mb-4">
                The Name
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-5">
                What Does CERAK Mean?
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                CERAK is not just a brand — it's a family. Our name is an acronym of the five
                founders who came together with a shared vision: to make quality home goods
                and services genuinely affordable for everyone.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Each letter represents a person and a commitment. Together, we built CERAK
                Ventures to be a business rooted in trust, community, and real value.
              </p>
              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-brand-600 hover:bg-brand-700 transition-colors shadow-md"
                >
                  Reach Out to Us
                </Link>
              </div>
            </div>

            {/* Founders cards */}
            <div className="grid grid-cols-5 gap-3">
              {founders.map((f) => (
                <div
                  key={f.letter}
                  className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 ${f.color} text-center`}
                >
                  <span className="text-3xl font-extrabold">{f.letter}</span>
                  <span className="text-xs font-semibold">{f.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 md:py-24 bg-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-sm font-semibold mb-4">
            Mission
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">Our Mission</h2>
          <div className="max-w-3xl mx-auto">
            <blockquote className="relative">
              <div className="text-7xl text-brand-200 font-serif absolute -top-6 -left-4 select-none">&ldquo;</div>
              <p className="text-xl md:text-2xl text-gray-700 font-medium leading-relaxed italic px-8">
                To be the most trusted and affordable neighborhood supplier of home goods,
                beauty products, beverages, and essential services — ensuring every family
                can access quality without compromise.
              </p>
              <div className="text-7xl text-brand-200 font-serif absolute -bottom-10 -right-4 select-none">&rdquo;</div>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-accent-100 text-accent-700 text-sm font-semibold mb-4">
              What We Stand For
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v) => (
              <div key={v.title} className="flex gap-5 p-6 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="w-12 h-12 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center flex-shrink-0">
                  {v.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{v.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
