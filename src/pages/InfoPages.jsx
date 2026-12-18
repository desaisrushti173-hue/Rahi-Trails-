import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, ShieldCheck, HeartHandshake, Mail, Phone, MapPin, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';
import heroRatnagiri from '../assets/images/hero-ratnagiri.jpg';

export function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="rounded-3xl overflow-hidden relative h-64 sm:h-80 shadow-elevated">
        <img
          src={heroRatnagiri}
          alt="Ratnagiri Konkan Coast"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#064B50]/90 via-[#064B50]/50 to-transparent flex items-end p-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#F4C76B]">
              About RAHITrails
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mt-1">
              Every Rahi Needs a Local.
            </h1>
          </div>
        </div>
      </div>

      <div className="rounded-3xl bg-white border border-[#064B50]/10 p-8 shadow-card space-y-5">
        <h2 className="font-heading text-2xl font-bold text-[#064B50]">
          Why We Built RAHITrails for Ratnagiri
        </h2>
        <p className="text-sm sm:text-base text-[#183438]/85 leading-relaxed">
          <strong>Rahi</strong> means a traveller. When visitors arrive in Ratnagiri, they often
          see the beaches and forts on the map — yet miss the living history, Konkani folklore,
          and quiet viewpoints that only a resident knows. At the same time, knowledgeable local
          college students, teachers, and history enthusiasts in Ratnagiri look for meaningful
          part-time earning opportunities.
        </p>
        <p className="text-sm sm:text-base text-[#183438]/85 leading-relaxed">
          RAHITrails bridges that gap with a focused, transparent tourist guide booking platform.
          We intentionally focus <strong>solely on local guide discovery and booking</strong> —
          no hotels, no transport upsells, no distractions.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4">
          {[
            {
              title: 'Hyperlocal Focus',
              desc: 'Tailored to Ratnagiri’s coastline, sea forts, heritage palaces, and spiritual trails.',
              icon: Compass,
            },
            {
              title: 'Vetted Community',
              desc: 'Every guide profile is reviewed by our Admin team before going live.',
              icon: ShieldCheck,
            },
            {
              title: 'Fair Local Income',
              desc: 'Part-time flexibility with clear ₹ hourly and half-day rates.',
              icon: HeartHandshake,
            },
          ].map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.title}
                className="rounded-2xl bg-[#FFF9EF] border border-[#064B50]/10 p-5 space-y-2"
              >
                <Icon className="h-6 w-6 text-[#F28C28]" />
                <h3 className="font-heading font-bold text-[#064B50]">{c.title}</h3>
                <p className="text-xs text-[#183438]/80 leading-relaxed">{c.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function ContactPage() {
  const { showToast } = useApp();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      showToast('Please fill in all fields.', 'error');
      return;
    }
    setSent(true);
    showToast('Thank you! Your message has been received by our Ratnagiri team.', 'success');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-5">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F28C28]">
            Get in Touch
          </span>
          <h1 className="font-heading text-3xl font-extrabold text-[#064B50]">
            Contact RAHITrails Ratnagiri
          </h1>
          <p className="text-sm text-[#183438]/80 leading-relaxed">
            Questions about guide verification, group trails, or feedback on your Ratnagiri
            experience? Reach out to our local coordination hub.
          </p>

          <div className="space-y-3 text-sm text-[#064B50]">
            <p className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-[#F28C28]" />
              <span>Maruti Mandir Circle, Ratnagiri, Maharashtra 415612</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-[#0D8585]" />
              <span>hello@rahitrails.in</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-[#0D8585]" />
              <span>+91 2352 224 890</span>
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-white border border-[#064B50]/10 p-6 sm:p-8 shadow-card space-y-4"
        >
          {sent && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs font-semibold text-emerald-700">
              Message received! Our local team will get back to you shortly.
            </div>
          )}
          <div>
            <label className="block text-xs font-bold text-[#064B50] mb-1">Your Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#064B50] mb-1">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#064B50] mb-1">Message</label>
            <textarea
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full rounded-2xl border border-[#064B50]/20 bg-[#FFF9EF] p-3.5 text-sm"
            />
          </div>
          <button
            type="submit"
            className="cta-shimmer hover:after:animate-shimmer w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#F28C28] px-5 py-3 text-sm font-bold text-white shadow-glow hover:bg-[#df7b18] transition"
          >
            <Send className="h-4 w-4" />
            <span>Send Message</span>
          </button>
        </form>
      </div>
    </div>
  );
}

export function LegalPage({ type }) {
  const isTerms = type === 'terms';
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="rounded-3xl bg-white border border-[#064B50]/10 p-8 shadow-card space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#0D8585]">
          RAHITrails Policy
        </span>
        <h1 className="font-heading text-3xl font-extrabold text-[#064B50]">
          {isTerms ? 'Terms and Conditions' : 'Privacy Policy'}
        </h1>
        {isTerms ? (
          <div className="space-y-3 text-sm text-[#183438]/85 leading-relaxed">
            <p>
              RAHITrails operates strictly as a hyperlocal tourist guide discovery and slot
              booking platform in Ratnagiri, Maharashtra. We do not provide hotel bookings, food
              delivery, or transport rentals.
            </p>
            <p>
              Local guides act as independent part-time hosts and must undergo Admin Verification
              before listing availability. Travellers and guides agree to honour confirmed
              timeslots or cancel with fair notice.
            </p>
          </div>
        ) : (
          <div className="space-y-3 text-sm text-[#183438]/85 leading-relaxed">
            <p>
              Your traveller registration details, booking requests, and saved guide preferences
              in this frontend demo are stored locally in your browser’s <code>localStorage</code>.
            </p>
            <p>
              Guide identity verification documents are collected solely for trust and safety
              verification by authorized platform administrators.
            </p>
          </div>
        )}
        <div className="pt-4">
          <Link to="/" className="text-sm font-bold text-[#F28C28] hover:underline">
            ← Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
