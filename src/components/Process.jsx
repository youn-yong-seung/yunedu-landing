import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: '섭외 문의',
    desc: 'AX 교육 목표와 현재 조직 수준을 알려주세요. 맞춤 진단을 위한 짧은 상담으로 시작합니다.',
    color: '#005051',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9">
        <rect x="8" y="10" width="32" height="28" rx="4" stroke="white" strokeWidth="2" />
        <path d="M15 20h18M15 26h11" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <circle cx="36" cy="34" r="8" fill="white" fillOpacity="0.2" />
        <path d="M33 34l2 2 4-4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: '02',
    title: '안내',
    desc: 'AX 전문 컨설턴트가 귀사 맥락을 분석하여 24시간 내 최적 강사 옵션을 제안합니다.',
    color: '#CC9965',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9">
        <path d="M8 14a4 4 0 014-4h24a4 4 0 014 4v16a4 4 0 01-4 4H30l-6 6-6-6H12a4 4 0 01-4-4V14z" stroke="white" strokeWidth="2" />
        <path d="M16 22h16M16 28h9" stroke="white" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: '03',
    title: '강사 선택',
    desc: '현업 AX 성과자의 상세 프로필, 실제 구현 사례, 수강 후기를 검토 후 직접 선택하세요.',
    color: '#0d1117',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9">
        <circle cx="19" cy="16" r="7" stroke="white" strokeWidth="2" />
        <path d="M8 40c0-6.627 5.373-12 11-12" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <circle cx="34" cy="32" r="9" fill="white" fillOpacity="0.15" stroke="white" strokeWidth="2" />
        <path d="M30 32l3 3 6-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: '04',
    title: '출강',
    desc: '검증된 AX 실무 전문가가 직접 방문합니다. 교육 후 AX 성과 보고서까지 제공됩니다.',
    color: '#005051',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9">
        <rect x="6" y="22" width="36" height="22" rx="3" stroke="white" strokeWidth="2" />
        <path d="M14 22V16a10 10 0 0120 0v6" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <circle cx="24" cy="33" r="4" fill="white" fillOpacity="0.25" stroke="white" strokeWidth="1.8" />
        <path d="M24 29v4" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
];

function StepCard({ step, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.14, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center text-center"
    >
      {/* Number */}
      <div
        className="text-4xl font-black mb-3 leading-none"
        style={{ color: step.color, opacity: 0.25 }}
      >
        {step.number}
      </div>

      {/* Circle icon */}
      <div
        className="relative w-[100px] h-[100px] rounded-full flex items-center justify-center mb-5 shadow-lg"
        style={{ backgroundColor: step.color }}
      >
        {/* Outer ring */}
        <div
          className="absolute inset-[-6px] rounded-full border-2 border-dashed opacity-25"
          style={{ borderColor: step.color }}
        />
        {step.icon}

        {/* Number badge */}
        <div
          className="absolute -top-2 -right-1 w-7 h-7 bg-white rounded-full border-2 flex items-center justify-center shadow-md text-[11px] font-black"
          style={{ borderColor: step.color, color: step.color }}
        >
          {step.number.replace('0', '')}
        </div>
      </div>

      {/* Title */}
      <h3 className="text-[#0d1117] font-black text-lg mb-2.5">{step.title}</h3>

      {/* Desc */}
      <p className="text-gray-500 text-sm leading-6 max-w-[170px]">{step.desc}</p>
    </motion.div>
  );
}

function ConnectorArrow({ index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scaleX: 0 }}
      animate={inView ? { opacity: 1, scaleX: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.14 + 0.22, ease: 'easeOut' }}
      className="hidden lg:flex items-center justify-center w-16 flex-shrink-0 origin-left mt-[-12px]"
    >
      <svg width="64" height="28" viewBox="0 0 64 28" fill="none">
        <path
          d="M0 14 Q16 14 32 14 Q48 14 54 14"
          stroke="#005051"
          strokeOpacity="0.25"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <path
          d="M50 7l10 7-10 7"
          stroke="#005051"
          strokeOpacity="0.35"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
}

export default function Process() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: '-80px' });

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
  };

  return (
    <section id="process" className="py-24 bg-[#f5f9f9] border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 32 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#005051] text-xs font-bold tracking-[0.3em] uppercase mb-3">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0d1117] mb-4">
            문의부터 출강까지
            <br />
            <span className="text-[#CC9965]">AX 전문 컨설턴트가 초밀착 동행합니다</span>
          </h2>
          <p className="text-gray-500 text-base sm:text-lg max-w-xl mx-auto">
            단순 강사 소개가 아닙니다.
            각 단계마다 전문 컨설턴트가 귀사의 성공을 직접 챙깁니다.
          </p>
        </motion.div>

        {/* Steps — desktop: 가로, mobile: 세로 */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-0">
          {steps.map((step, i) => (
            <div key={step.number} className="flex flex-col lg:flex-row items-center">
              <StepCard step={step} index={i} />
              {i < steps.length - 1 && (
                <>
                  <ConnectorArrow index={i} />
                  {/* Mobile down arrow */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={titleInView ? { opacity: 1 } : {}}
                    transition={{ delay: i * 0.14 + 0.3 }}
                    className="lg:hidden my-3 text-[#005051] opacity-25"
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M10 4v12M4 10l6 6 6-6" stroke="#005051" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </motion.div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 bg-white border border-gray-200 rounded-2xl px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3 text-sm text-gray-500">
            <div className="w-8 h-8 bg-[#005051]/8 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4">
                <circle cx="10" cy="10" r="8" stroke="#005051" strokeWidth="1.5" />
                <path d="M10 7v3l2 2" stroke="#005051" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <span>
              <span className="text-[#0d1117] font-semibold">평균 3~5 영업일</span> 내 강사 확정.
              긴급 교육의 경우 <span className="text-[#CC9965] font-semibold">24시간 내 패스트트랙</span> 제공.
            </span>
          </div>
          <button
            onClick={() => scrollTo('contact')}
            className="flex-shrink-0 bg-[#005051] hover:bg-[#006e6f] text-white font-bold px-7 py-3 rounded-lg text-sm transition-all duration-200 hover:shadow-md"
          >
            무료 AX 진단 및 강사 추천 받기 →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
