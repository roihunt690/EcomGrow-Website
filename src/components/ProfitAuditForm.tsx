import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

export function ProfitAuditForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', storeUrl: '', country: '', revenue: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }));

  if (submitted) {
    return (
      <div className="text-center py-12">
        <CheckCircle size={48} className="text-[#059669] mx-auto mb-4" />
        <h3 className="text-xl font-700 text-[#0B1F33] mb-2">Request Received</h3>
        <p className="text-[#5E7F99] text-sm">Our marketplace analysts will review your store and reach out within 24 hours.</p>
      </div>
    );
  }

  const inputClass = "w-full border border-[#E6ECF2] rounded-lg px-4 py-3 text-sm text-[#0B1F33] focus:outline-none focus:border-[#0B1F33] bg-white transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-600 text-[#0B1F33] mb-1">Name</label>
          <input required className={inputClass} placeholder="Your name" value={form.name} onChange={set('name')} />
        </div>
        <div>
          <label className="block text-sm font-600 text-[#0B1F33] mb-1">Email</label>
          <input required type="email" className={inputClass} placeholder="you@company.com" value={form.email} onChange={set('email')} />
        </div>
      </div>
      <div>
        <label className="block text-sm font-600 text-[#0B1F33] mb-1">Store URL</label>
        <input className={inputClass} placeholder="https://www.amazon.com/your-store" value={form.storeUrl} onChange={set('storeUrl')} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-600 text-[#0B1F33] mb-1">Country / Marketplace</label>
          <select className={inputClass} value={form.country} onChange={set('country')}>
            <option value="">Select country</option>
            <option>United States</option><option>United Kingdom</option><option>Germany</option>
            <option>Japan</option><option>India</option><option>Canada</option>
            <option>France</option><option>Italy</option><option>Spain</option>
            <option>Australia</option><option>UAE</option><option>Saudi Arabia</option>
            <option>Mexico</option><option>Netherlands</option><option>Brazil</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-600 text-[#0B1F33] mb-1">Monthly Revenue</label>
          <select className={inputClass} value={form.revenue} onChange={set('revenue')}>
            <option value="">Select range</option>
            <option>Under $5,000</option><option>$5,000 – $20,000</option>
            <option>$20,000 – $100,000</option><option>$100,000 – $500,000</option>
            <option>Over $500,000</option>
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-600 text-[#0B1F33] mb-1">Message</label>
        <textarea rows={3} className={inputClass} placeholder="Describe your current challenges or goals..." value={form.message} onChange={set('message')} />
      </div>
      <button type="submit" className="w-full bg-[#0B1F33] text-white font-600 py-3 rounded-lg hover:bg-[#113A63] transition-colors flex items-center justify-center gap-2">
        <Send size={16} />
        Request Profit Audit
      </button>
    </form>
  );
}
