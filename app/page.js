import Link from "next/link";

function Navbar() {
  return (
    <nav className="glass fixed top-0 w-full z-50 px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <span className="text-2xl">🩻</span>
          <span className="gradient-text">RadStudy AI</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
          <a href="#features" className="hover:text-white transition">Features</a>
          <a href="#pricing" className="hover:text-white transition">Pricing</a>
          <a href="#faq" className="hover:text-white transition">FAQ</a>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/study" className="btn-secondary text-sm py-2 px-4">
            Try Free
          </Link>
          <Link href="/study" className="btn-primary text-sm py-2 px-4">
            Start Studying →
          </Link>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
      <div className="absolute top-40 right-1/4 w-80 h-80 bg-cyan-600/20 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <div className="inline-block mb-6 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium">
          🎓 Built by a rad tech student, for rad tech students
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          Your AI-Powered<br />
          <span className="gradient-text">Radiology Study Partner</span>
        </h1>

        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Stop memorizing, start understanding. Our AI tutor explains radiology concepts
          in plain English, generates practice questions tailored to your weak spots,
          and gets you ready for the ARRT® exam.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link href="/study" className="btn-primary text-lg px-8 py-4">
            🚀 Start Studying Free
          </Link>
          <Link href="/quiz" className="btn-secondary text-lg px-8 py-4">
            📝 Practice Questions
          </Link>
        </div>

        <div className="flex items-center justify-center gap-8 text-sm text-gray-500">
          <span className="flex items-center gap-2">✅ No credit card required</span>
          <span className="flex items-center gap-2">✅ AI-powered explanations</span>
          <span className="flex items-center gap-2">✅ ARRT® exam aligned</span>
        </div>
      </div>
    </section>
  );
}

function DemoPreview() {
  return (
    <section className="px-6 pb-20">
      <div className="max-w-4xl mx-auto">
        <div className="card p-0 overflow-hidden animate-pulse-glow">
          <div className="bg-surface-light/50 px-4 py-3 border-b border-gray-800 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/60" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <div className="w-3 h-3 rounded-full bg-green-500/60" />
            <span className="ml-3 text-sm text-gray-500">RadStudy AI — Tutor Chat</span>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex justify-end">
              <div className="chat-bubble-user">
                Can you explain kVp vs mAs and how they affect image quality?
              </div>
            </div>
            <div className="flex justify-start">
              <div className="chat-bubble-ai">
                <p className="mb-2"><strong>Great question! Let me break this down simply:</strong></p>
                <p className="mb-2"><strong>kVp (kilovoltage peak)</strong> controls the <em>energy/penetrating power</em> of the X-ray beam. Think of it as the &quot;power&quot; setting.</p>
                <ul className="list-disc pl-5 mb-2 text-sm">
                  <li>↑ kVp = more penetration, lower contrast (more gray tones)</li>
                  <li>↓ kVp = less penetration, higher contrast (more black & white)</li>
                  <li>Follows the <strong>15% rule</strong>: ↑ kVp by 15% ≈ doubling the exposure</li>
                </ul>
                <p className="mb-2"><strong>mAs (milliampere-seconds)</strong> controls the <em>quantity</em> of X-rays. Think of it as the &quot;amount&quot; setting.</p>
                <ul className="list-disc pl-5 mb-2 text-sm">
                  <li>↑ mAs = more photons, less noise (quantum mottle)</li>
                  <li>↓ mAs = fewer photons, more noise but less patient dose</li>
                  <li>Has a <strong>direct/linear</strong> relationship with dose</li>
                </ul>
                <p className="text-sm text-cyan-400">💡 Memory trick: &quot;kVp = quality, mAs = quantity&quot;</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    {
      icon: "🤖",
      title: "AI Tutor Chat",
      description: "Ask anything about radiology, positioning, physics, or patient care. Get clear explanations that adapt to your level — not textbook jargon.",
    },
    {
      icon: "📝",
      title: "Smart Practice Questions",
      description: "2,000+ ARRT®-aligned questions with AI-generated explanations. Know not just WHAT the answer is, but WHY.",
    },
    {
      icon: "🎯",
      title: "Weakness Targeting",
      description: "AI tracks your performance across topics and focuses your study time where it matters most. Stop reviewing what you already know.",
    },
    {
      icon: "⚡",
      title: "Instant Explanations",
      description: "Don't understand a concept? Ask the AI to explain it differently — with analogies, diagrams, or simpler terms. As many times as you need.",
    },
    {
      icon: "📊",
      title: "Progress Dashboard",
      description: "Track your readiness score across all ARRT® content areas. See exactly where you stand before exam day.",
    },
    {
      icon: "💪",
      title: "Built by a Student",
      description: "Created by a rad tech student who knows exactly what's confusing, what matters, and what the other study tools get wrong.",
    },
  ];

  return (
    <section id="features" className="px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Everything you need to <span className="gradient-text">ace the ARRT®</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Not just another question bank. An AI study partner that actually helps you understand the material.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div key={i} className="card">
              <div className="text-3xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Comparison() {
  return (
    <section className="px-6 py-20 bg-surface/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          Why students <span className="gradient-text">switch to RadStudy AI</span>
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="py-4 px-4 text-gray-400 font-medium">Feature</th>
                <th className="py-4 px-4 text-gray-400 font-medium">Traditional Prep</th>
                <th className="py-4 px-4 font-medium gradient-text">RadStudy AI</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                ["Price", "$50-55/mo", "$14.99/mo"],
                ["Explanations", "Static text", "AI-powered, adaptive"],
                ["Ask questions", "❌ Can't ask a book", "✅ Ask anything, anytime"],
                ["Personalized review", "❌ Same for everyone", "✅ Targets your weak spots"],
                ["Study style", "Passive reading", "Interactive conversation"],
                ["Explain differently", "❌ One explanation", "✅ Unlimited re-explanations"],
              ].map(([feature, trad, radstudy], i) => (
                <tr key={i} className="border-b border-gray-800/50">
                  <td className="py-3 px-4 font-medium">{feature}</td>
                  <td className="py-3 px-4 text-gray-500">{trad}</td>
                  <td className="py-3 px-4 text-emerald-400">{radstudy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Simple, <span className="gradient-text">student-friendly</span> pricing
          </h2>
          <p className="text-gray-400 text-lg">Half the price of competitors. All the features.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Free */}
          <div className="card text-center">
            <h3 className="text-xl font-bold mb-2">Free</h3>
            <div className="text-4xl font-extrabold mb-1">$0</div>
            <p className="text-gray-500 text-sm mb-6">forever</p>
            <ul className="text-left text-sm space-y-3 mb-8">
              <li className="flex items-start gap-2"><span className="text-emerald-400">✓</span> 10 practice questions/day</li>
              <li className="flex items-start gap-2"><span className="text-emerald-400">✓</span> 5 AI tutor messages/day</li>
              <li className="flex items-start gap-2"><span className="text-emerald-400">✓</span> Progress tracking</li>
              <li className="flex items-start gap-2 text-gray-600"><span>—</span> Limited topic coverage</li>
            </ul>
            <Link href="/study" className="btn-secondary w-full justify-center">
              Get Started
            </Link>
          </div>

          {/* Pro - Highlighted */}
          <div className="card text-center border-indigo-500 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-indigo-500 text-white text-xs font-bold rounded-full">
              MOST POPULAR
            </div>
            <h3 className="text-xl font-bold mb-2">Pro</h3>
            <div className="text-4xl font-extrabold mb-1 gradient-text">$14.99</div>
            <p className="text-gray-500 text-sm mb-6">/month</p>
            <ul className="text-left text-sm space-y-3 mb-8">
              <li className="flex items-start gap-2"><span className="text-emerald-400">✓</span> Unlimited practice questions</li>
              <li className="flex items-start gap-2"><span className="text-emerald-400">✓</span> Unlimited AI tutor</li>
              <li className="flex items-start gap-2"><span className="text-emerald-400">✓</span> All ARRT® topic areas</li>
              <li className="flex items-start gap-2"><span className="text-emerald-400">✓</span> Weakness targeting</li>
              <li className="flex items-start gap-2"><span className="text-emerald-400">✓</span> Mock exams</li>
              <li className="flex items-start gap-2"><span className="text-emerald-400">✓</span> Pass guarantee*</li>
            </ul>
            <Link href="/study" className="btn-primary w-full justify-center">
              Start Free Trial →
            </Link>
          </div>

          {/* Yearly */}
          <div className="card text-center">
            <h3 className="text-xl font-bold mb-2">Annual</h3>
            <div className="text-4xl font-extrabold mb-1">$99</div>
            <p className="text-gray-500 text-sm mb-6">/year (save 45%)</p>
            <ul className="text-left text-sm space-y-3 mb-8">
              <li className="flex items-start gap-2"><span className="text-emerald-400">✓</span> Everything in Pro</li>
              <li className="flex items-start gap-2"><span className="text-emerald-400">✓</span> Save $80/year</li>
              <li className="flex items-start gap-2"><span className="text-emerald-400">✓</span> Priority support</li>
              <li className="flex items-start gap-2"><span className="text-emerald-400">✓</span> Early access to new features</li>
            </ul>
            <Link href="/study" className="btn-secondary w-full justify-center">
              Get Annual
            </Link>
          </div>
        </div>

        <p className="text-center text-gray-600 text-xs mt-6">
          *Pass guarantee: If you use RadStudy AI Pro for 30+ days and don&rsquo;t pass the ARRT® exam, we extend your subscription free until you do.
        </p>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    {
      q: "Is RadStudy AI a replacement for my textbooks or classes?",
      a: "No — RadStudy AI is a supplement to your radiology program. It's designed to help you understand and retain the material you're already learning. For official exam requirements, always refer to the ARRT® Content Specifications.",
    },
    {
      q: "How does the AI tutor work?",
      a: "Ask any question about radiography, patient care, radiation physics, image production, or positioning. The AI provides instant, conversational explanations. If you don't understand, ask it to explain differently — it adapts to how YOU learn.",
    },
    {
      q: "Are the questions aligned with the ARRT® exam?",
      a: "Yes. Our questions are organized around the ARRT® Radiography Examination Content Specifications. However, RadStudy AI is not affiliated with or endorsed by ARRT®.",
    },
    {
      q: "Can I use this on my phone?",
      a: "Yes! RadStudy AI is a web app that works on any device — phone, tablet, or laptop. No app download needed.",
    },
  ];

  return (
    <section id="faq" className="px-6 py-20 bg-surface/50">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          Frequently asked <span className="gradient-text">questions</span>
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="card">
              <h3 className="font-bold mb-2">{faq.q}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-6 py-12 border-t border-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="text-xl">🩻</span>
            <span className="font-bold gradient-text">RadStudy AI</span>
          </div>
          <div className="text-xs text-gray-600 text-center max-w-2xl">
            RadStudy AI is not affiliated with, endorsed by, or sponsored by the American Registry of
            Radiologic Technologists® (ARRT®). ARRT® is a registered trademark of The American
            Registry of Radiologic Technologists®. This tool is for study purposes only. Consult your
            program&rsquo;s curriculum and the ARRT® Content Specifications for official exam requirements.
          </div>
          <div className="text-xs text-gray-600">
            © {new Date().getFullYear()} RadStudy AI
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <DemoPreview />
      <Features />
      <Comparison />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  );
}
