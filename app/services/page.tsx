import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Services',
  description: 'CERAK Ventures services: power tool rentals, key cutting, and refrigeration parts from ¼ to 20 HP.',
}

const tools = [
  { name: 'Angle Grinder', period: 'From GH₵ 15/day' },
  { name: 'Electric Drill', period: 'From GH₵ 12/day' },
  { name: 'Jigsaw', period: 'From GH₵ 18/day' },
  { name: 'Circular Saw', period: 'From GH₵ 20/day' },
  { name: 'Rotary Hammer', period: 'From GH₵ 25/day' },
  { name: 'Orbital Sander', period: 'From GH₵ 10/day' },
  { name: 'Heat Gun', period: 'From GH₵ 12/day' },
  { name: 'Tile Cutter', period: 'From GH₵ 30/day' },
]

const rentalPlans = [
  { plan: 'Daily', multiplier: '1×', note: 'Great for one-off jobs' },
  { plan: 'Weekly (7 days)', multiplier: '5× daily rate', note: 'Save 28% vs daily' },
  { plan: 'Monthly (30 days)', multiplier: '15× daily rate', note: 'Save 50% vs daily' },
]

const keyTypes = [
  { type: 'House Keys', desc: 'Standard door keys, deadbolt keys, padlock keys' },
  { type: 'Office Keys', desc: 'Master keys, security keys, filing cabinet keys' },
  { type: 'Gate & Padlock', desc: 'External gate keys, heavy-duty padlock duplicates' },
  { type: 'Mailbox & Locker', desc: 'Small key duplicates for mailboxes and lockers' },
]

const hpData = [
  {
    range: '¼ – 1 HP',
    label: 'Domestic',
    color: 'bg-green-50 border-green-200 text-green-800',
    badge: 'bg-green-100 text-green-700',
    apps: ['Household refrigerators', 'Small chest freezers', 'Counter-top coolers', 'Portable A/C units'],
    parts: ['Secop/Danfoss compressors', 'Start relays & capacitors', 'Thermostat controllers', 'Evaporator fans'],
  },
  {
    range: '1½ – 5 HP',
    label: 'Light Commercial',
    color: 'bg-blue-50 border-blue-200 text-blue-800',
    badge: 'bg-blue-100 text-blue-700',
    apps: ['Display cabinets & showcases', 'Small walk-in coolers', 'Ice cream cabinets', 'Supermarket shelving units'],
    parts: ['Copeland scroll compressors', 'Liquid line filter driers', 'Sight glasses & valves', 'Condensing units'],
  },
  {
    range: '6 – 10 HP',
    label: 'Medium Commercial',
    color: 'bg-indigo-50 border-indigo-200 text-indigo-800',
    badge: 'bg-indigo-100 text-indigo-700',
    apps: ['Restaurant cold rooms', 'Bakery & pastry coolers', 'Medical cold storage', 'Floral refrigeration'],
    parts: ['Bitzer semi-hermetic compressors', 'Shell & tube condensers', 'Expansion valves (TXV)', 'Pressure switches'],
  },
  {
    range: '11 – 20 HP',
    label: 'Heavy Industrial',
    color: 'bg-purple-50 border-purple-200 text-purple-800',
    badge: 'bg-purple-100 text-purple-700',
    apps: ['Large industrial cold rooms', 'Blast freezers', 'Pharmaceutical warehouses', 'Fish & meat processing'],
    parts: ['Carlyle/Copeland open-drive units', 'Large evaporative condensers', 'Oil separators', 'Suction accumulators'],
  },
]

export default function ServicesPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-700 to-brand-900 text-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-sm font-medium mb-4">What We Do</span>
            <h1 className="text-4xl md:text-5xl font-extrabold">Our Services</h1>
            <p className="mt-5 text-lg text-green-200 leading-relaxed">
              Professional services designed to save you time and money — tool rentals,
              key cutting, and refrigeration expertise.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Tool Rentals', 'Key Cutting', 'Refrigeration'].map((s) => (
                <a
                  key={s}
                  href={`#${s.toLowerCase().replace(' ', '-')}`}
                  className="px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm text-white hover:bg-white/20 transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Power Tool Rentals */}
      <section id="tool-rentals" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            <div className="lg:col-span-1">
              <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
                </svg>
              </div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-amber-100 text-amber-700 mb-3">
                Available Daily
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-4">Power Tool Rentals</h2>
              <p className="text-gray-500 leading-relaxed mb-4">
                Why buy a tool you'll use once? Rent professional-grade power tools for your
                home renovation, building project, or repair job — and return them when you're done.
              </p>
              <p className="text-gray-500 leading-relaxed mb-6">
                All tools are cleaned, inspected, and safety-checked before every rental.
                A valid ID is required for rental.
              </p>
              <Link href="/contact" className="inline-flex items-center gap-2 text-brand-600 font-semibold hover:text-brand-700 text-sm transition-colors">
                Check availability →
              </Link>
            </div>
            <div className="lg:col-span-2 space-y-5">
              {/* Tool grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {tools.map((t) => (
                  <div key={t.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63" />
                        </svg>
                      </div>
                      <span className="text-sm font-semibold text-gray-800">{t.name}</span>
                    </div>
                    <span className="text-xs font-medium text-brand-600 bg-brand-50 px-2.5 py-1 rounded-full">{t.period}</span>
                  </div>
                ))}
              </div>
              {/* Rental plans */}
              <div className="mt-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-3">Rental Plans</h3>
                <div className="overflow-hidden rounded-xl border border-gray-200">
                  <table className="w-full text-sm">
                    <thead className="bg-amber-50">
                      <tr>
                        <th className="px-4 py-3 text-left font-semibold text-amber-800">Plan</th>
                        <th className="px-4 py-3 text-left font-semibold text-amber-800">Rate</th>
                        <th className="px-4 py-3 text-left font-semibold text-amber-800">Best For</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {rentalPlans.map((r) => (
                        <tr key={r.plan} className="hover:bg-gray-50">
                          <td className="px-4 py-3 font-semibold text-gray-800">{r.plan}</td>
                          <td className="px-4 py-3 text-gray-600">{r.multiplier}</td>
                          <td className="px-4 py-3 text-gray-500 italic">{r.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="bg-gray-100 h-px max-w-7xl mx-auto" />

      {/* Key Cutting */}
      <section id="key-cutting" className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            <div>
              <div className="w-16 h-16 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mb-4">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
                </svg>
              </div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-brand-100 text-brand-700 mb-3">
                Same-Day Service
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-4">Key Cutting</h2>
              <p className="text-gray-500 leading-relaxed mb-4">
                Precise, fast key duplication while you wait. Bring in your original key
                and we'll cut an accurate copy in minutes.
              </p>
              <p className="text-gray-500 leading-relaxed">
                We use professional-grade key cutting machines for accurate duplication.
                Bulk orders for landlords and property managers are welcome.
              </p>
            </div>
            <div className="lg:col-span-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">Key Types We Cut</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {keyTypes.map((k) => (
                  <div key={k.type} className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                      <svg className="w-5 h-5 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499" />
                      </svg>
                      <h4 className="font-bold text-gray-900">{k.type}</h4>
                    </div>
                    <p className="text-sm text-gray-500">{k.desc}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-5 bg-brand-50 rounded-xl border border-brand-100">
                <p className="text-sm text-brand-800 font-medium">
                  <strong>Note:</strong> Please bring the original key. We cannot cut keys without an original.
                  Vehicle transponder keys are not available at this time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Refrigeration Parts */}
      <section id="refrigeration" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 mx-auto">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
              </svg>
            </div>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-indigo-100 text-indigo-700 mb-3">
              ¼ – 20 Horsepower
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">Refrigeration Parts</h2>
            <p className="mt-3 text-gray-500 max-w-xl mx-auto">
              Whether you're fixing a home fridge or maintaining a commercial cold room, we carry the
              parts you need across the full horsepower spectrum.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {hpData.map((hp) => (
              <div key={hp.range} className={`rounded-2xl border-2 p-6 ${hp.color}`}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-extrabold">{hp.range}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${hp.badge}`}>
                    {hp.label}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider opacity-60 mb-2">Applications</p>
                    <ul className="space-y-1.5">
                      {hp.apps.map((a) => (
                        <li key={a} className="flex items-start gap-2 text-sm">
                          <svg className="w-4 h-4 flex-shrink-0 mt-0.5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider opacity-60 mb-2">Parts Available</p>
                    <ul className="space-y-1.5">
                      {hp.parts.map((p) => (
                        <li key={p} className="flex items-start gap-2 text-sm">
                          <svg className="w-4 h-4 flex-shrink-0 mt-0.5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <p className="text-gray-500 mb-4">Need a specific part not listed here?</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white bg-brand-600 hover:bg-brand-700 transition-colors shadow-md">
              Request a Part
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
