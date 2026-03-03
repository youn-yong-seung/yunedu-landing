import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const educationAreas = [
  'AI / 디지털 전환', '리더십 / 조직문화', '마케팅 / 영업',
  '재무 / ESG', 'HRD / 교육기획', '데이터 분석',
  '글로벌 비즈니스', '커뮤니케이션', '기타 (직접 입력)',
];

const inputClass =
  'w-full bg-white border border-gray-200 focus:border-[#005051] focus:ring-2 focus:ring-[#005051]/10 rounded-lg px-4 py-3 text-[#0d1117] text-sm placeholder-gray-300 outline-none transition-all duration-200';

const InputField = ({ label, required, children }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-sm font-semibold text-gray-700">
      {label}{required && <span className="text-[#CC9965] ml-0.5">*</span>}
    </label>
    {children}
  </div>
);

export default function ContactForm() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [submitted, setSubmitted] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [form, setForm] = useState({
    company: '', name: '', phone: '', email: '',
    area: '', headcount: '', date: '', message: '',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); if (!agreed) return; setSubmitted(true); };

  return (
    <section id="contact" className="py-24 bg-[#f5f9f9] border-t border-gray-100">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <span className="inline-block text-[#005051] text-xs font-bold tracking-[0.3em] uppercase mb-3">
            Contact Us
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0d1117] mb-4">
            무료 AX 진단 및 강사 추천 신청
          </h2>
          <p className="text-gray-500 text-base sm:text-lg">
            아래 양식을 작성해 주시면 24시간 내에 연락드립니다.
            <br />
            <span className="text-[#CC9965] font-semibold">무료 상담</span>이니 부담 없이 문의해 주세요.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 sm:p-10"
        >
          {submitted ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-14">
              <div className="w-16 h-16 bg-[#005051]/10 rounded-full flex items-center justify-center mx-auto mb-5">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M5 14l7 7L23 7" stroke="#005051" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="text-[#0d1117] text-2xl font-black mb-2">문의 신청 완료!</h3>
              <p className="text-gray-500 leading-relaxed text-sm">
                소중한 문의 감사합니다.<br />
                담당 매니저가 <span className="text-[#005051] font-semibold">24시간 이내</span>에 연락드리겠습니다.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField label="회사명" required><input name="company" type="text" placeholder="(주)YUN솔루션" className={inputClass} value={form.company} onChange={handleChange} required /></InputField>
                <InputField label="담당자명" required><input name="name" type="text" placeholder="홍길동" className={inputClass} value={form.name} onChange={handleChange} required /></InputField>
                <InputField label="연락처" required><input name="phone" type="tel" placeholder="010-0000-0000" className={inputClass} value={form.phone} onChange={handleChange} required /></InputField>
                <InputField label="이메일" required><input name="email" type="email" placeholder="example@company.com" className={inputClass} value={form.email} onChange={handleChange} required /></InputField>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField label="교육 분야" required>
                  <select name="area" className={`${inputClass} cursor-pointer`} value={form.area} onChange={handleChange} required>
                    <option value="" disabled>분야를 선택하세요</option>
                    {educationAreas.map((a) => <option key={a} value={a}>{a}</option>)}
                  </select>
                </InputField>
                <InputField label="교육 예정 인원"><input name="headcount" type="text" placeholder="예: 30명" className={inputClass} value={form.headcount} onChange={handleChange} /></InputField>
              </div>

              <InputField label="교육 희망 일시">
                <input name="date" type="text" placeholder="예: 2025년 3월 중순 / 협의 가능" className={inputClass} value={form.date} onChange={handleChange} />
              </InputField>

              <InputField label="문의 내용">
                <textarea name="message" rows={4} placeholder="교육 목적, 특이사항, 원하시는 강의 스타일 등 자유롭게 작성해 주세요." className={`${inputClass} resize-none`} value={form.message} onChange={handleChange} />
              </InputField>

              <label className="flex items-start gap-3 cursor-pointer group mt-1">
                <div
                  className={`mt-0.5 w-5 h-5 rounded-md border flex-shrink-0 flex items-center justify-center transition-all duration-200 ${agreed ? 'bg-[#005051] border-[#005051]' : 'border-gray-300 hover:border-[#005051]/50'}`}
                  onClick={() => setAgreed(!agreed)}
                >
                  {agreed && <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M2 5.5l2.5 2.5 4.5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                </div>
                <span className="text-gray-500 text-sm">
                  <span className="text-gray-700 font-medium">개인정보 수집 및 이용에 동의합니다.</span>
                  <span className="text-gray-400 ml-1 text-xs">(상담 목적으로만 사용됩니다)</span>
                  <span className="text-[#CC9965]"> *</span>
                </span>
              </label>

              <button
                type="submit"
                disabled={!agreed}
                className={`w-full py-4 rounded-xl font-bold text-base transition-all duration-200 mt-1 ${
                  agreed
                    ? 'bg-[#005051] hover:bg-[#006e6f] text-white hover:shadow-lg hover:shadow-[#005051]/25 hover:scale-[1.01]'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                무료 AX 진단 신청하기 →
              </button>

              <p className="text-center text-gray-400 text-xs">24시간 내 답변 보장 · 강요 없는 편안한 상담</p>
            </form>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="grid grid-cols-3 gap-3 mt-6"
        >
          {[{ icon: '🔒', text: '개인정보 보호' }, { icon: '⚡', text: '24시간 내 답변' }, { icon: '✅', text: '무료 상담' }].map((b) => (
            <div key={b.text} className="flex items-center justify-center gap-2 bg-white border border-gray-200 rounded-xl py-3 px-2">
              <span>{b.icon}</span>
              <span className="text-gray-500 text-xs font-medium">{b.text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
