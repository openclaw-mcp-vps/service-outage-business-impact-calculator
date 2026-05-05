export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Infrastructure Monitoring
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Calculate the Real Cost of{' '}
          <span className="text-[#58a6ff]">Service Outages</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Map your AWS, GCP, and Azure dependencies. Get instant revenue-impact calculations when they go down — and automate your SLA credit claims.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Start Free Trial — $79/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { stat: '$2.3M', label: 'Avg. annual outage cost for mid-size SaaS' },
            { stat: '73%', label: 'Of SLA credits go unclaimed without automation' },
            { stat: '< 60s', label: 'To detect and quantify a new outage impact' },
          ].map((item) => (
            <div key={item.stat} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="text-3xl font-extrabold text-[#58a6ff] mb-2">{item.stat}</div>
              <div className="text-sm text-[#8b949e]">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features strip */}
      <section className="bg-[#161b22] border-y border-[#30363d] py-14">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Dependency Mapping', desc: 'Connect AWS, GCP, Azure, Stripe, Twilio and 40+ providers in minutes.' },
            { title: 'Real-Time Outage Feed', desc: 'Polls official status pages every 60 seconds and correlates incidents to your stack.' },
            { title: 'SLA Credit Automation', desc: 'Generates pre-filled credit request emails with incident timestamps and revenue data.' },
          ].map((f) => (
            <div key={f.title}>
              <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-extrabold text-white mb-4">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-10">One plan. Everything included. Cancel anytime.</p>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8">
          <div className="text-[#58a6ff] font-bold text-sm uppercase tracking-widest mb-4">Pro</div>
          <div className="text-5xl font-extrabold text-white mb-1">$79</div>
          <div className="text-[#8b949e] text-sm mb-8">per month, billed monthly</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited cloud service dependencies',
              'Real-time outage monitoring (60s polling)',
              'Automated revenue-impact calculations',
              'SLA credit request automation',
              'Slack & email alerts',
              'Up to 10 team members',
              'Priority support',
            ].map((feat) => (
              <li key={feat} className="flex items-start gap-3 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold mt-0.5">✓</span>
                {feat}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-4 rounded-lg text-lg transition-colors"
          >
            Get Started
          </a>
          <p className="text-xs text-[#8b949e] mt-4">14-day free trial. No credit card required.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-extrabold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: 'How does the revenue impact calculation work?',
              a: 'You enter your MRR and the percentage of revenue dependent on each cloud service. When an outage occurs, we multiply the outage duration by your hourly revenue exposure for that service to give you a real dollar figure.',
            },
            {
              q: 'Which cloud providers and services do you support?',
              a: 'We support AWS, Google Cloud, Azure, Cloudflare, Stripe, Twilio, GitHub, Datadog, PagerDuty, and 30+ more. Any provider with a public status page can be added manually.',
            },
            {
              q: 'How does SLA credit automation work?',
              a: 'After an outage, we generate a pre-filled credit request using the provider\'s SLA terms, your account details, and the verified incident timestamps. You review and send with one click.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-3">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] py-8 text-center text-xs text-[#8b949e]">
        © {new Date().getFullYear()} OutageCost. All rights reserved.
      </footer>
    </main>
  )
}
