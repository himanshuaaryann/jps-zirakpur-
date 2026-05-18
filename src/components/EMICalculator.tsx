import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, TrendingUp, DollarSign, IndianRupee } from 'lucide-react';

function formatINR(amount: number): string {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} L`;
  return `₹${amount.toLocaleString('en-IN')}`;
}

export default function EMICalculator() {
  const [propertyPrice, setPropertyPrice] = useState(5000000);
  const [downPayment, setDownPayment] = useState(1000000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const loanAmount = propertyPrice - downPayment;

  const calculateEMI = () => {
    const P = loanAmount;
    const r = interestRate / 12 / 100;
    const n = tenure * 12;
    if (r === 0) return P / n;
    return (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  };

  const emi = calculateEMI();
  const totalAmount = emi * tenure * 12;
  const totalInterest = totalAmount - loanAmount;
  const principalPercent = (loanAmount / totalAmount) * 100;
  const interestPercent = (totalInterest / totalAmount) * 100;

  const sliderClass = "w-full cursor-pointer";

  return (
    <section id="emi" className="py-24 bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-300 text-xs font-semibold tracking-widest uppercase mb-4"
          >
            <Calculator size={12} />
            Financial Planning
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            EMI{' '}
            <span className="italic text-blue-300">Calculator</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-blue-200/70 max-w-xl mx-auto"
          >
            Plan your home purchase with our interactive EMI calculator. Get instant calculations for your dream property.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left: Sliders */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="emi-glass rounded-3xl p-8"
          >
            <h3 className="text-xl font-bold text-blue-900 mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>
              Loan Parameters
            </h3>

            {/* Property Price */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-semibold text-slate-600">Property Price</label>
                <span className="text-blue-700 font-bold text-lg">{formatINR(propertyPrice)}</span>
              </div>
              <input
                type="range"
                className={sliderClass}
                min={1000000}
                max={50000000}
                step={100000}
                value={propertyPrice}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  setPropertyPrice(val);
                  if (downPayment > val * 0.9) setDownPayment(Math.round(val * 0.2));
                }}
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1.5">
                <span>₹10 L</span>
                <span>₹5 Cr</span>
              </div>
            </div>

            {/* Down Payment */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-semibold text-slate-600">Down Payment</label>
                <div className="text-right">
                  <span className="text-blue-700 font-bold text-lg">{formatINR(downPayment)}</span>
                  <span className="text-slate-400 text-xs ml-2">({Math.round((downPayment / propertyPrice) * 100)}%)</span>
                </div>
              </div>
              <input
                type="range"
                className={sliderClass}
                min={Math.round(propertyPrice * 0.1)}
                max={Math.round(propertyPrice * 0.7)}
                step={50000}
                value={downPayment}
                onChange={(e) => setDownPayment(parseInt(e.target.value))}
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1.5">
                <span>10%</span>
                <span>70%</span>
              </div>
            </div>

            {/* Interest Rate */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-semibold text-slate-600">Interest Rate (p.a.)</label>
                <span className="text-blue-700 font-bold text-lg">{interestRate.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                className={sliderClass}
                min={6}
                max={18}
                step={0.1}
                value={interestRate}
                onChange={(e) => setInterestRate(parseFloat(e.target.value))}
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1.5">
                <span>6%</span>
                <span>18%</span>
              </div>
            </div>

            {/* Tenure */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-semibold text-slate-600">Loan Tenure</label>
                <span className="text-blue-700 font-bold text-lg">{tenure} Years</span>
              </div>
              <input
                type="range"
                className={sliderClass}
                min={1}
                max={30}
                step={1}
                value={tenure}
                onChange={(e) => setTenure(parseInt(e.target.value))}
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1.5">
                <span>1 yr</span>
                <span>30 yrs</span>
              </div>
            </div>

            {/* Loan Amount */}
            <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
              <div className="flex justify-between items-center">
                <span className="text-slate-600 font-medium text-sm">Loan Amount</span>
                <span className="text-blue-700 font-bold text-xl">{formatINR(loanAmount)}</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Results */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            {/* Monthly EMI highlight */}
            <motion.div
              key={emi}
              initial={{ scale: 0.97 }}
              animate={{ scale: 1 }}
              className="glass rounded-3xl p-8 text-center"
            >
              <div className="text-blue-200/80 text-sm font-semibold uppercase tracking-widest mb-3">Monthly EMI</div>
              <div className="text-6xl font-bold text-white counter-number mb-2">
                {formatINR(Math.round(emi))}
              </div>
              <div className="text-blue-300/70 text-sm">/month for {tenure} years</div>

              {/* Mini donut chart */}
              <div className="mt-8 flex justify-center">
                <div className="relative w-40 h-40">
                  <svg viewBox="0 0 36 36" className="w-40 h-40 -rotate-90">
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3.5" />
                    {/* Principal */}
                    <circle
                      cx="18" cy="18" r="15.9"
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="3.5"
                      strokeDasharray={`${principalPercent} ${100 - principalPercent}`}
                      strokeLinecap="round"
                    />
                    {/* Interest */}
                    <circle
                      cx="18" cy="18" r="15.9"
                      fill="none"
                      stroke="#818cf8"
                      strokeWidth="3.5"
                      strokeDasharray={`${interestPercent} ${100 - interestPercent}`}
                      strokeDashoffset={`-${principalPercent}`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-white/60 text-xs">Loan</div>
                    <div className="text-white font-bold text-sm">{formatINR(loanAmount)}</div>
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div className="flex justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500" />
                  <span className="text-blue-200/70 text-xs">Principal</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-indigo-400" />
                  <span className="text-blue-200/70 text-xs">Interest</span>
                </div>
              </div>
            </motion.div>

            {/* Result cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: 'Total Principal', value: formatINR(loanAmount), icon: IndianRupee, color: 'from-blue-500 to-blue-600' },
                { label: 'Total Interest', value: formatINR(Math.round(totalInterest)), icon: TrendingUp, color: 'from-indigo-500 to-violet-600' },
                { label: 'Total Amount', value: formatINR(Math.round(totalAmount)), icon: DollarSign, color: 'from-sky-500 to-blue-600' },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ scale: 1.04 }}
                  className="glass rounded-2xl p-5 text-center"
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                    <item.icon size={18} className="text-white" />
                  </div>
                  <div className="text-white font-bold text-lg leading-tight">{item.value}</div>
                  <div className="text-blue-200/60 text-xs mt-1">{item.label}</div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(255,255,255,0.2)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                const el = document.querySelector('#contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="py-4 bg-white text-blue-700 font-bold rounded-2xl shadow-xl hover:bg-blue-50 transition-all duration-300 text-base"
            >
              Apply for Home Loan →
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
