import { useState } from 'react';
import { motion } from 'framer-motion';
import { SafeImage } from '../components/SafeImage';

export function AboutUsPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h3 className="text-[1.5rem] font-semibold text-[#222d33] dark:text-white">About us</h3>

      <div className="silk-card overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        <SafeImage
          src="/images/about-us.jpg"
          alt="About Silk Admin"
          className="w-full h-72 lg:h-full object-cover"
        />
        <div className="p-7 sm:p-10 flex flex-col justify-center space-y-4">
          <h4 className="text-2xl font-semibold text-[#222d33] dark:text-white">
            Building Clarity Into Every Workflow
          </h4>
          <p className="text-[15px] leading-relaxed text-[#6d6b77] dark:text-[#c5c8d8]">
            Silk empowers product, operations, and analytics teams with a refined admin workspace designed for speed, accessibility, and effortless customization.
          </p>
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#dee2e6] dark:border-[#3a405c]">
            <div>
              <p className="text-2xl font-bold text-[#2274a5] tabular-nums">12K+</p>
              <span className="text-xs text-[#6d6b77]">Active Teams</span>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#32936f] tabular-nums">99.9%</p>
              <span className="text-xs text-[#6d6b77]">Uptime SLA</span>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#e83f6f] tabular-nums">40+</p>
              <span className="text-xs text-[#6d6b77]">UI Modules</span>
            </div>
          </div>
        </div>
      </div>

      <div className="silk-card overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        <div className="p-7 sm:p-10 flex flex-col justify-center space-y-3 order-2 lg:order-1">
          <h4 className="text-2xl font-semibold text-[#222d33] dark:text-white">Our Team</h4>
          <p className="text-[15px] leading-relaxed text-[#6d6b77] dark:text-[#c5c8d8]">
            Engineers, designers, and researchers working together to craft fast, dependable admin tooling with real-time light/dark mode and RTL support.
          </p>
        </div>
        <SafeImage
          src="/images/about-team.jpg"
          alt="Silk Team"
          className="w-full h-72 lg:h-full object-cover order-1 lg:order-2"
        />
      </div>
    </motion.div>
  );
}

const plans = [
  {
    name: 'Starter',
    price: '$29',
    unit: '/month',
    desc: 'For early-stage teams launching their first workspace.',
    features: ['5 team seats', 'Core analytics charts', 'Email & chat modules', 'Standard support'],
    cta: 'Get Started',
    featured: false,
  },
  {
    name: 'Professional',
    price: '$79',
    unit: '/month',
    desc: 'For growing operations needing deeper visibility.',
    features: ['25 team seats', 'Advanced ApexCharts suite', 'RTL & custom themes', 'Priority support'],
    cta: 'Start Free Trial',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    unit: '/quote',
    desc: 'Tailored governance, SLA, and integrations at scale.',
    features: ['Unlimited seats', 'Custom integrations', 'Dedicated onboarding', '24/7 SLA coverage'],
    cta: 'Contact Sales',
    featured: false,
  },
];

export function PricingPage() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="text-center max-w-xl mx-auto">
        <h3 className="text-[1.75rem] font-semibold text-[#222d33] dark:text-white mb-2">
          Simple, Transparent Pricing
        </h3>
        <p className="text-[15px] text-[#6d6b77] dark:text-[#c5c8d8]">
          Choose the plan that fits your team size and reporting workflow.
        </p>
        {selected && (
          <p className="text-sm font-medium text-[#32936f] mt-2">
            Selected plan: {selected}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`silk-card p-7 flex flex-col ${
              p.featured ? 'border-2 border-[#2274a5]' : ''
            }`}
          >
            <h4 className="text-xl font-semibold text-[#222d33] dark:text-white mb-1">{p.name}</h4>
            <p className="text-sm text-[#6d6b77] dark:text-[#a0a5ba] mb-5">{p.desc}</p>
            <div className="flex items-baseline gap-1 mb-6 tabular-nums">
              <span className="text-4xl font-bold text-[#222d33] dark:text-white">{p.price}</span>
              <span className="text-sm text-[#6d6b77]">{p.unit}</span>
            </div>
            <button
              type="button"
              onClick={() => setSelected(p.name)}
              className={`w-full py-2.5 text-sm font-medium rounded-md mb-6 transition-colors cursor-pointer ${
                p.featured
                  ? 'btn-silk-primary'
                  : 'border border-[#2274a5] text-[#2274a5] hover:bg-[#2274a5] hover:text-white'
              }`}
            >
              {p.cta}
            </button>
            <ul className="space-y-2.5 list-none m-0 p-0 mt-auto">
              {p.features.map((feat) => (
                <li key={feat} className="flex items-center gap-2.5 text-sm text-[#6d6b77] dark:text-[#c5c8d8]">
                  <i className="bi bi-check-lg text-[#2274a5] text-base" />
                  {feat}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

const faqs = [
  {
    q: 'How do I switch between Light and Dark mode?',
    a: 'Click the green gear button on the edge of the screen to open Template Settings and select Light or Dark mode at any time.',
  },
  {
    q: 'Does Silk support Right-to-Left (RTL) layouts?',
    a: 'Yes. In Template Settings, toggle Directional between LTR and RTL or choose Arabic under Language to flip the entire interface automatically.',
  },
  {
    q: 'How can I customize the dashboard widgets?',
    a: 'Widgets are modular React components backed by clean JSON data files so you can rearrange, extend, or connect them to any API effortlessly.',
  },
  {
    q: 'Is multi-language support available?',
    a: 'Yes, the template includes English, French, and Arabic translations that update navigation and greeting strings instantly.',
  },
];

export function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 max-w-3xl">
      <h3 className="text-[1.5rem] font-semibold text-[#222d33] dark:text-white">
        Frequently Asked Questions
      </h3>
      <div className="silk-card divide-y divide-[#dee2e6] dark:divide-[#3a405c] overflow-hidden">
        {faqs.map((item, idx) => (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-start font-semibold text-[#222d33] dark:text-white hover:bg-[#f6f9fc] dark:hover:bg-white/[0.03] cursor-pointer"
            >
              <span>{item.q}</span>
              <i
                className={`bi bi-chevron-down text-sm transition-transform duration-200 ${
                  openIdx === idx ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openIdx === idx && (
              <div className="px-6 pb-5 text-sm leading-relaxed text-[#6d6b77] dark:text-[#c5c8d8]">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function ContactUsPage() {
  const [sent, setSent] = useState(false);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 max-w-3xl">
      <h3 className="text-[1.5rem] font-semibold text-[#222d33] dark:text-white">Contact us</h3>
      <div className="silk-card p-7">
        {sent ? (
          <div className="text-center py-8 space-y-3">
            <i className="bi bi-check-circle text-4xl text-[#32936f]" />
            <h4 className="text-lg font-semibold text-[#222d33] dark:text-white">Message Sent!</h4>
            <p className="text-sm text-[#6d6b77] dark:text-[#c5c8d8]">
              Thank you for reaching out. Our team will reply shortly.
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="px-5 py-2 text-sm font-medium rounded-md btn-silk-primary cursor-pointer"
            >
              Send Another
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#222d33] dark:text-white mb-1">Full Name</label>
                <input required className="w-full h-10 px-3 text-sm rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-white dark:bg-[#21273e] text-[#222d33] dark:text-white" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#222d33] dark:text-white mb-1">Email</label>
                <input type="email" required className="w-full h-10 px-3 text-sm rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-white dark:bg-[#21273e] text-[#222d33] dark:text-white" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#222d33] dark:text-white mb-1">Subject</label>
              <input required className="w-full h-10 px-3 text-sm rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-white dark:bg-[#21273e] text-[#222d33] dark:text-white" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#222d33] dark:text-white mb-1">Message</label>
              <textarea required rows={5} className="w-full p-3 text-sm rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-white dark:bg-[#21273e] text-[#222d33] dark:text-white" />
            </div>
            <button type="submit" className="px-6 py-2.5 text-sm font-medium rounded-md btn-silk-primary cursor-pointer">
              Send Message
            </button>
          </form>
        )}
      </div>
    </motion.div>
  );
}

export function BlankPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <h3 className="text-[1.5rem] font-semibold text-[#222d33] dark:text-white">Blank Page</h3>
      <div className="silk-card p-10 text-center text-sm text-[#6d6b77] dark:text-[#c5c8d8]">
        Start building your custom page content here.
      </div>
    </motion.div>
  );
}
