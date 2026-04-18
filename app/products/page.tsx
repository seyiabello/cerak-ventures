import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Products',
  description: 'Browse CERAK Ventures products — housewares, baby food, beverages, refrigeration parts, beauty products, and laundry care.',
}

const sections = [
  {
    id: 'housewares',
    title: 'Housewares & Baby Food',
    desc: 'We import a carefully curated range of household items and trusted baby food brands to keep your home running smoothly.',
    badge: 'Imported',
    badgeColor: 'bg-blue-100 text-blue-700',
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
    items: [
      'Cookware sets (pots, pans, pressure cookers)',
      'Kitchen utensils & cutlery',
      'Storage containers & organizers',
      'Bedding, towels & bath accessories',
      'Infant formula & baby cereals',
      'Pureed baby meals & snacks',
      'Baby feeding sets & accessories',
    ],
  },
  {
    id: 'beverages',
    title: 'Beverages',
    desc: 'Stay refreshed with our wide retail selection of cold and ambient beverages — from everyday essentials to premium drinks.',
    badge: 'Retail',
    badgeColor: 'bg-cyan-100 text-cyan-700',
    iconBg: 'bg-cyan-50',
    iconColor: 'text-cyan-600',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15m-14.8-.5h14.8M5 21h14" />
      </svg>
    ),
    items: [
      'Carbonated soft drinks (cans & bottles)',
      'Natural fruit juices & nectars',
      'Bottled water & sparkling water',
      'Energy drinks & sports drinks',
      'Malt drinks',
      'Tea, coffee & hot beverage mixes',
      'Dairy drinks & flavoured milk',
    ],
  },
  {
    id: 'refrigeration',
    title: 'Refrigeration Parts',
    desc: 'Professional-grade refrigeration components for every scale of application — from home fridges to industrial cold rooms.',
    badge: '¼ – 20 HP',
    badgeColor: 'bg-indigo-100 text-indigo-700',
    iconBg: 'bg-indigo-50',
    iconColor: 'text-indigo-600',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
    items: [
      'Compressors: ¼ HP – 1 HP (domestic)',
      'Compressors: 1½ HP – 5 HP (light commercial)',
      'Compressors: 6 HP – 20 HP (heavy commercial)',
      'Condensers & evaporator coils',
      'Thermostatic expansion valves (TXV)',
      'Refrigerant gases & recovery tools',
      'Fan motors & capacitors',
      'Copper tubing & fittings',
    ],
    tableData: [
      { range: '¼ – 1 HP', use: 'Domestic fridges, small chest freezers' },
      { range: '1½ – 5 HP', use: 'Display cabinets, walk-in coolers (small)' },
      { range: '6 – 10 HP', use: 'Restaurant cold rooms, medium cold storage' },
      { range: '11 – 20 HP', use: 'Industrial cold rooms, large commercial units' },
    ],
  },
  {
    id: 'beauty',
    title: 'Wigs, Bags & Cosmetics',
    desc: 'Express yourself with our premium beauty collection — quality wigs, fashionable bags, and a full cosmetics range.',
    badge: 'Beauty & Fashion',
    badgeColor: 'bg-pink-100 text-pink-700',
    iconBg: 'bg-pink-50',
    iconColor: 'text-pink-600',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
      </svg>
    ),
    items: [
      'Human hair & synthetic wigs',
      'Lace front & full lace wigs',
      'Wig care & styling accessories',
      'Handbags, clutches & purses',
      'Backpacks & travel bags',
      'Foundations, concealers & primers',
      'Lipstick, gloss & lip liners',
      'Skincare: serums, moisturizers, sunscreen',
      'Eyeshadow palettes & mascara',
    ],
  },
  {
    id: 'laundry',
    title: 'Laundry Care & Toiletries',
    desc: 'Keep your home clean and your family fresh with our wide range of laundry and personal care products.',
    badge: 'Home Care',
    badgeColor: 'bg-purple-100 text-purple-700',
    iconBg: 'bg-purple-50',
    iconColor: 'text-purple-600',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
    items: [
      'Laundry detergents (powder & liquid)',
      'Fabric softeners & conditioners',
      'Stain removers & bleach',
      'Dishwashing liquid & tablets',
      'Multipurpose household cleaners',
      'Bar soaps & body washes',
      'Shampoos, conditioners & hair care',
      'Deodorants & antiperspirants',
      'Toothpaste, toothbrushes & oral care',
      'Sanitary pads & personal hygiene',
    ],
  },
]

export default function ProductsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-700 to-brand-900 text-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-sm font-medium mb-4">Our Range</span>
            <h1 className="text-4xl md:text-5xl font-extrabold">Our Products</h1>
            <p className="mt-5 text-lg text-green-200 leading-relaxed">
              Six categories of carefully selected products, all priced to keep your household
              budget in check.
            </p>
            {/* Jump links */}
            <div className="mt-6 flex flex-wrap gap-2">
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm text-white hover:bg-white/20 transition-colors"
                >
                  {s.title.split(' ')[0]}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product sections */}
      {sections.map((sec, idx) => (
        <section
          key={sec.id}
          id={sec.id}
          className={`py-16 md:py-20 ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
              {/* Info */}
              <div className="lg:col-span-2">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${sec.iconBg} ${sec.iconColor}`}>
                  {sec.icon}
                </div>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold mb-3 ${sec.badgeColor}`}>
                  {sec.badge}
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-4">{sec.title}</h2>
                <p className="text-gray-500 leading-relaxed">{sec.desc}</p>
                <div className="mt-6">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-brand-600 font-semibold hover:text-brand-700 transition-colors text-sm"
                  >
                    Enquire about stock
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                </div>
              </div>

              {/* Items */}
              <div className="lg:col-span-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">What We Stock</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {sec.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                      <svg className="w-5 h-5 text-brand-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>

                {/* Refrigeration HP table */}
                {sec.tableData && (
                  <div className="mt-8">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-3">Horsepower Guide</h3>
                    <div className="overflow-hidden rounded-xl border border-gray-200">
                      <table className="w-full text-sm">
                        <thead className="bg-indigo-50">
                          <tr>
                            <th className="px-4 py-3 text-left font-semibold text-indigo-700">HP Range</th>
                            <th className="px-4 py-3 text-left font-semibold text-indigo-700">Typical Application</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {sec.tableData.map((row) => (
                            <tr key={row.range} className="hover:bg-gray-50">
                              <td className="px-4 py-3 font-semibold text-gray-800">{row.range}</td>
                              <td className="px-4 py-3 text-gray-600">{row.use}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Bottom CTA */}
      <section className="py-16 bg-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-3">Can't find what you're looking for?</h2>
          <p className="text-gray-500 mb-6">Contact us and we'll do our best to source it for you.</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white bg-brand-600 hover:bg-brand-700 transition-colors shadow-md"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  )
}
