import { motion } from 'framer-motion';

const stats = [
  { value: '500+', label: '기업 파트너사' },
  { value: '200+', label: '검증된 AX 전문 강사' },
  { value: '98%', label: '교육 만족도' },
];

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
  };

  return (
    <section className="relative bg-white overflow-hidden pt-20">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[500px] bg-[#005051]/4 rounded-full blur-[130px] -translate-y-1/3 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#CC9965]/5 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center py-20 md:py-28">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-[#005051]/8 border border-[#005051]/15 rounded-full px-4 py-1.5 mb-8"
        >
          <span className="w-1.5 h-1.5 bg-[#005051] rounded-full animate-pulse" />
          <span className="text-[#005051] text-xs font-semibold tracking-wide">
            검증된 AX 전문 강사진 · 500+ 기업 납품 실적
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-black text-[#0d1117] leading-[1.1] mb-6 tracking-tight"
        >
          기업 AX 교육,
          <br />
          현업 전문가가{' '}
          <span className="text-[#CC9965]">직접</span> 설계합니다
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-gray-500 text-base sm:text-lg md:text-xl max-w-xl mx-auto mb-3 leading-relaxed"
        >
          이론 강의가 아닌, 실제 업무 프로세스를 바꾸는 AX 전환 교육.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto mb-10"
        >
          AX 전문 컨설턴트가{' '}
          <span className="text-[#CC9965] font-semibold">24시간 내</span> 귀사 맞춤 강사를 선별합니다.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <button
            onClick={() => scrollTo('contact')}
            className="w-full sm:w-auto bg-[#005051] hover:bg-[#006e6f] text-white font-bold px-9 py-4 rounded-xl text-base transition-all duration-200 hover:shadow-lg hover:shadow-[#005051]/25 hover:scale-[1.02]"
          >
            무료 AX 진단 및 강사 추천 받기
          </button>
          <button
            onClick={() => scrollTo('process')}
            className="w-full sm:w-auto border border-gray-200 hover:border-[#005051]/40 text-gray-500 hover:text-[#005051] font-medium px-9 py-4 rounded-xl text-base transition-all duration-200 bg-white hover:bg-[#005051]/4"
          >
            진행 방식 보기
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-14 flex justify-center gap-10 sm:gap-16"
        >
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl sm:text-3xl font-black text-[#005051]">{s.value}</div>
              <div className="text-gray-400 text-xs sm:text-sm mt-1 font-medium">{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Dashboard Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="mt-14 relative"
        >
          {/* Browser chrome */}
          <div className="bg-gray-100 rounded-t-2xl px-4 py-3 flex items-center gap-2 border border-gray-200 border-b-0">
            <span className="w-3 h-3 bg-red-400 rounded-full" />
            <span className="w-3 h-3 bg-yellow-400 rounded-full" />
            <span className="w-3 h-3 bg-green-400 rounded-full" />
            <div className="flex-1 ml-3 bg-white rounded-md px-4 py-1 text-xs text-gray-400 text-left border border-gray-200">
              yunedu.com/ax-matching
            </div>
          </div>
          {/* Content */}
          <div className="bg-white border border-gray-200 rounded-b-2xl shadow-2xl shadow-[#005051]/8 overflow-hidden">
            <div className="flex">
              {/* Sidebar */}
              <div className="w-44 bg-[#005051] hidden sm:flex flex-col py-5 flex-shrink-0">
                <div className="px-4 mb-6">
                  <span className="text-white font-bold text-sm">YUN EDU</span>
                  <span className="block text-[#CC9965] text-[10px] mt-0.5">AX 강사 플랫폼</span>
                </div>
                {['대시보드', 'AX 강사 매칭', '교육 일정', '성과 보고서', '문의 현황'].map((item, i) => (
                  <div key={item} className={`px-4 py-2.5 text-xs font-medium ${i === 1 ? 'bg-white/15 text-white' : 'text-white/55'}`}>
                    {item}
                  </div>
                ))}
              </div>
              {/* Main panel */}
              <div className="flex-1 p-5">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                  {[
                    { label: 'AX 매칭 완료', value: '24건', up: '+8%' },
                    { label: '매칭 성공률', value: '98%', up: '+2.1%' },
                    { label: '평균 응답 시간', value: '4.2h', up: '' },
                    { label: '교육 만족도', value: '4.9/5', up: '+0.1' },
                  ].map((card) => (
                    <div key={card.label} className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                      <div className="text-[10px] text-gray-400 mb-1">{card.label}</div>
                      <div className="text-lg font-black text-[#0d1117]">{card.value}</div>
                      {card.up && <div className="text-[10px] text-emerald-500 font-semibold mt-0.5">{card.up}</div>}
                    </div>
                  ))}
                </div>
                <div className="border border-gray-100 rounded-xl overflow-hidden">
                  <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-700">AX 강사 매칭 현황</span>
                    <span className="text-[10px] text-[#005051] font-semibold">전체보기 →</span>
                  </div>
                  {[
                    { name: '김지훈', area: 'AI 전략 / DX', status: '출강 확정', color: 'bg-emerald-100 text-emerald-700' },
                    { name: '박수연', area: '리더십 AX', status: '검토 중', color: 'bg-amber-100 text-amber-700' },
                    { name: '이동규', area: '마케팅 AI', status: '출강 확정', color: 'bg-emerald-100 text-emerald-700' },
                  ].map((row) => (
                    <div key={row.name} className="flex items-center justify-between px-4 py-3 border-b border-gray-50 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 bg-[#005051]/10 rounded-lg flex items-center justify-center text-[10px] font-bold text-[#005051]">
                          {row.name[0]}
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-gray-800">{row.name}</div>
                          <div className="text-[10px] text-gray-400">{row.area}</div>
                        </div>
                      </div>
                      <span className={`text-[10px] font-semibold px-2 py-1 rounded-full ${row.color}`}>
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent pointer-events-none rounded-b-2xl" />
        </motion.div>
      </div>
    </section>
  );
}
