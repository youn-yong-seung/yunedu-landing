import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const audiences = [
  {
    badge: 'C-Level / 경영진',
    badgeColor: 'bg-[#003a3b] text-white',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6">
        <path d="M16 4l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6z" stroke="#CC9965" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
    headline: '전략 없는 AI 도입은\n비용일 뿐입니다.',
    body: '경쟁사보다 늦은 AX 전환은 단순한 지연이 아닙니다. 시장 지위의 영구적 손실을 의미합니다. AI를 도입했지만 조직 문화와 프로세스가 바뀌지 않았다면, 귀사는 비싼 실험을 하고 있는 것입니다.',
    checks: [
      'AI 툴 구독료는 나가는데 생산성은 그대로',
      '팀원들의 AI 활용 수준이 제각각',
      '전사 AX 로드맵이 없거나 형식적으로만 존재',
    ],
  },
  {
    badge: 'HRD / 교육 담당자',
    badgeColor: 'bg-[#CC9965] text-white',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6">
        <rect x="4" y="8" width="24" height="18" rx="2" stroke="#CC9965" strokeWidth="1.5" />
        <path d="M10 14h12M10 19h8" stroke="#CC9965" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M16 4v4" stroke="#CC9965" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    headline: '개인용 GPT 사용은\nAX가 아닙니다.',
    body: '실제 업무 프로세스를 바꾸지 못하면 AI는 비싼 장난감일 뿐입니다. "강의 1회 진행"으로 끝나는 교육은 효과 측정도, 재적용도 불가능합니다. 담당자는 예산은 썼지만 성과는 없는 상황을 반복하게 됩니다.',
    checks: [
      'ChatGPT 기초 교육 → 3주 후 아무도 안 씀',
      '강사마다 다른 내용, 조직 맥락 없는 이론 강의',
      '교육 효과 측정 불가 → 다음 예산 확보 불가',
    ],
  },
];

const stats = [
  { value: '77%', label: '기업의 AI 도입 실패율', sub: '(McKinsey 2024)' },
  { value: '18%', label: 'AI 교육 후 실무 적용률', sub: '(국내 HRD 평균)' },
  { value: '3배', label: 'AX 전환 기업의 생산성 차이', sub: '(비전환 기업 대비)' },
];

export default function PainPoints() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: '-80px' });
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: '-60px' });

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
  };

  return (
    <section className="py-24 bg-[#f5f9f9] border-t border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 32 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 bg-[#CC9965]/12 border border-[#CC9965]/30 text-[#CC9965] text-xs font-bold tracking-[0.25em] uppercase px-4 py-1.5 rounded-full mb-5">
            <span className="w-1.5 h-1.5 bg-[#CC9965] rounded-full animate-pulse" />
            AX 전환 현실 진단
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-black text-[#0d1117] leading-[1.15] mb-5">
            귀사의 조직은 AI를{' '}
            <span className="relative">
              <span className="text-[#005051]">'사용'</span>
            </span>
            합니까,
            <br />
            아니면{' '}
            <span className="relative">
              <span className="text-[#CC9965]">'구경'</span>
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#CC9965]/40 rounded" />
            </span>
            만 하고 있습니까?
          </h2>

          <p className="text-gray-500 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            전 세계 기업의 77%가 AI 도입에 실패합니다.
            <br />
            이유는 하나입니다. <span className="text-[#0d1117] font-semibold">전략 없는 교육, 맥락 없는 강의.</span>
          </p>
        </motion.div>

        {/* Audience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
          {audiences.map((aud, i) => (
            <motion.div
              key={aud.badge}
              initial={{ opacity: 0, y: 40 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.15 + i * 0.12 }}
              className="group relative bg-white rounded-2xl border border-gray-200 hover:border-[#CC9965]/40 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#CC9965]/8"
            >
              {/* Gold left accent bar */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#CC9965] to-[#b8834e]" />

              <div className="p-7 pl-9">
                {/* Badge */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-[#005051]/8 rounded-xl flex items-center justify-center">
                    {aud.icon}
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${aud.badgeColor}`}>
                    {aud.badge}
                  </span>
                </div>

                {/* Headline */}
                <h3 className="text-[#0d1117] text-xl font-black leading-snug mb-3 whitespace-pre-line">
                  {aud.headline}
                </h3>

                {/* Body */}
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{aud.body}</p>

                {/* Checklist */}
                <div className="flex flex-col gap-2.5">
                  {aud.checks.map((check, j) => (
                    <div key={j} className="flex items-start gap-2.5">
                      <span className="flex-shrink-0 w-5 h-5 bg-[#CC9965]/10 rounded-full flex items-center justify-center mt-0.5">
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M2 5l2 2 4-4" stroke="#CC9965" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span className="text-gray-600 text-sm">{check}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 24 }}
          animate={statsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="bg-[#003a3b] rounded-2xl px-8 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 mb-10"
        >
          {stats.map((s, i) => (
            <div
              key={i}
              className={`text-center ${i < stats.length - 1 ? 'sm:border-r sm:border-white/10' : ''}`}
            >
              <div className="text-3xl sm:text-4xl font-black text-[#CC9965] mb-1">{s.value}</div>
              <div className="text-white/80 text-sm font-medium">{s.label}</div>
              <div className="text-white/30 text-xs mt-0.5">{s.sub}</div>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={statsInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center"
        >
          <p className="text-gray-400 text-sm mb-5">
            귀사의 AX 전환 수준을 무료로 진단해 드립니다.
          </p>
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
