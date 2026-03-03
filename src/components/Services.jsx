import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const services = [
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7">
        <path d="M8 30V14l12-8 12 8v16" stroke="#005051" strokeWidth="1.8" strokeLinejoin="round" />
        <rect x="14" y="20" width="6" height="10" rx="1" stroke="#005051" strokeWidth="1.8" />
        <rect x="24" y="16" width="5" height="5" rx="1" fill="#005051" fillOpacity="0.15" stroke="#005051" strokeWidth="1.8" />
        <path d="M4 30h32" stroke="#005051" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    tag: '1:1 AX 로드맵',
    title: '귀사만의 워크플로우를 분석한\n1:1 AX 로드맵 수립',
    desc: '조직 구조와 업무 프로세스를 심층 분석하여, "남의 교육"이 아닌 귀사에만 적용되는 AX 전환 커리큘럼을 설계합니다. 일반 강의와 근본적으로 다릅니다.',
    highlight: '"귀사에만 맞는 AX 전략"',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7">
        <circle cx="16" cy="13" r="6" stroke="#005051" strokeWidth="1.8" />
        <path d="M6 34c0-5.523 4.477-10 10-10" stroke="#005051" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="30" cy="26" r="7" fill="#005051" fillOpacity="0.08" stroke="#005051" strokeWidth="1.8" />
        <path d="M27 26l2 2 4-4" stroke="#005051" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M30 19v-3M30 33v-3" stroke="#005051" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      </svg>
    ),
    tag: '이론가 배제',
    title: '현업에서 AI 성과를 낸\n실무진 직강 (이론가 배제)',
    desc: '강단에만 있던 강사는 없습니다. YUN EDU의 강사는 실제 기업에서 AI로 성과를 낸 현업 전문가입니다. 이론이 아닌 재현 가능한 성공 사례를 직접 전달합니다.',
    highlight: '"현업 검증된 AX 실행 노하우"',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7">
        <circle cx="20" cy="20" r="14" stroke="#005051" strokeWidth="1.8" strokeDasharray="3 3" />
        <circle cx="20" cy="20" r="7" fill="#005051" fillOpacity="0.08" stroke="#005051" strokeWidth="1.8" />
        <path d="M20 13v7l5 3" stroke="#005051" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    tag: '24h 매칭',
    title: 'AX 전문 컨설턴트가 선별하는\n24시간 초정밀 강사 매칭',
    desc: '단순 DB 검색이 아닙니다. AX 전문 컨설턴트가 귀사의 업종·규모·전환 단계를 분석하여 가장 적합한 강사를 직접 선별합니다. 24시간 내 결과를 드립니다.',
    highlight: '"컨설턴트가 직접 선별"',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7">
        <path d="M6 28l8-8 5 5 8-10 7 7" stroke="#005051" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="4" y="6" width="32" height="28" rx="3" stroke="#005051" strokeWidth="1.8" />
        <rect x="10" y="10" width="8" height="4" rx="1" fill="#005051" fillOpacity="0.12" stroke="#005051" strokeWidth="1.5" />
      </svg>
    ),
    tag: 'AX 성과 보고서',
    title: '교육 후 성과를 데이터로 증명하는\nAX 성과 보고서 제공',
    desc: '교육은 끝이 아닌 시작입니다. 사전 역량 진단부터 현업 적용도까지, 교육 효과를 정량 데이터로 증명합니다. 다음 예산 확보를 위한 내부 보고 자료로도 활용됩니다.',
    highlight: '"예산 근거가 되는 성과 증명"',
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-[#005051] text-xs font-bold tracking-[0.3em] uppercase mb-3">
            Our Solution
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0d1117] mb-4">
            문제를 정확히 아는 팀이
            <br />
            <span className="text-[#CC9965]">해결책도 정확히 설계합니다</span>
          </h2>
          <p className="text-gray-500 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            일반 강의 플랫폼과 다릅니다.
            YUN EDU는 AX 전환의 전 과정을 책임집니다.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {services.map((svc, i) => (
            <motion.div
              key={svc.tag}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
              className="group bg-white border border-gray-200 hover:border-[#005051]/30 rounded-2xl p-7 transition-all duration-300 hover:shadow-xl hover:shadow-[#005051]/8 hover:-translate-y-0.5"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-[#005051]/7 rounded-xl flex items-center justify-center flex-shrink-0">
                  {svc.icon}
                </div>
                <div>
                  <span className="inline-block text-[10px] font-bold text-[#CC9965] bg-[#CC9965]/10 border border-[#CC9965]/20 px-2.5 py-1 rounded-full mb-1.5">
                    {svc.tag}
                  </span>
                  <h3 className="text-[#0d1117] font-black text-base leading-snug whitespace-pre-line">
                    {svc.title}
                  </h3>
                </div>
              </div>

              <p className="text-gray-500 text-sm leading-relaxed mb-4">{svc.desc}</p>

              <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                <span className="w-1 h-1 bg-[#CC9965] rounded-full" />
                <span className="text-[#CC9965] text-xs font-semibold">{svc.highlight}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-center mt-12"
        >
          <button
            onClick={() => scrollTo('contact')}
            className="bg-[#005051] hover:bg-[#006e6f] text-white font-bold px-10 py-4 rounded-xl text-sm transition-all duration-200 hover:shadow-lg hover:shadow-[#005051]/25 hover:scale-[1.02]"
          >
            무료 AX 진단 및 강사 추천 받기 →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
