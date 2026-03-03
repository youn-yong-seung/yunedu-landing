import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const faqs = [
  { q: '강사 섭외까지 얼마나 걸리나요?', a: '문의 접수 후 24시간 이내 담당 매니저가 연락드리며, 최적의 강사 옵션을 안내해 드립니다. 일반적으로 문의 후 3~5 영업일 내에 강사 확정이 완료됩니다.' },
  { q: '어떤 교육 분야를 지원하나요?', a: 'AI·디지털 전환, 리더십·조직문화, 마케팅·영업, 재무·ESG, HRD·교육기획, 데이터 분석, 글로벌 비즈니스, 커뮤니케이션 등 기업 교육 전 분야를 커버합니다. 특수 분야도 맞춤 강사 매칭이 가능합니다.' },
  { q: '최소 교육 인원 기준이 있나요?', a: '인원 제한이 없습니다. 임원 소그룹 세션(5인 이하)부터 전사 교육(1,000인 이상)까지 모두 가능합니다. 인원에 맞는 최적의 교육 방식으로 설계해 드립니다.' },
  { q: '온라인 / 비대면 강의도 가능한가요?', a: '물론입니다. 현장 출강, 온라인 실시간 강의, 블렌디드 러닝 등 귀사의 상황에 맞는 교육 방식을 선택하실 수 있습니다. 해외 법인 직원 대상 교육도 지원합니다.' },
  { q: '강사 프로필을 미리 확인할 수 있나요?', a: '네, 안내 단계에서 추천 강사의 상세 프로필(경력, 강의 이력, 주요 고객사, 수강 후기)을 제공해 드립니다. 필요 시 사전 미팅(30분 무료 상담)도 주선해 드립니다.' },
  { q: '교육 비용은 어떻게 책정되나요?', a: '강사 전문성, 교육 시간, 커리큘럼 커스터마이징 수준, 교육 인원에 따라 달라집니다. 문의 후 무료 견적서를 제공해 드리며, 투명한 가격 정책을 보장합니다.' },
  { q: '교육 효과를 어떻게 측정하나요?', a: '교육 전 역량 진단 → 교육 후 수료 평가 → 3개월 후 현업 적용도 조사 3단계 프로세스로 교육 효과를 측정합니다. 모든 결과는 상세 리포트로 제공됩니다.' },
];

function FaqItem({ faq, index }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className={`border rounded-xl overflow-hidden transition-all duration-200 ${
        open ? 'border-[#005051]/30 bg-[#005051]/3' : 'border-gray-200 bg-white hover:border-gray-300'
      }`}
    >
      <button className="w-full flex items-center justify-between px-6 py-4 text-left" onClick={() => setOpen(!open)}>
        <span className={`font-semibold text-sm sm:text-base pr-4 transition-colors ${open ? 'text-[#005051]' : 'text-[#0d1117]'}`}>
          {faq.q}
        </span>
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className={`flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center transition-colors ${
            open ? 'border-[#005051] bg-[#005051]/8' : 'border-gray-300'
          }`}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 2v8M2 6h8" stroke={open ? '#005051' : '#999'} strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5">
              <div className="h-px bg-[#005051]/10 mb-4" />
              <p className="text-gray-500 text-sm leading-7">{faq.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: '-80px' });

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
  };

  return (
    <section id="faq" className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 32 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-[#005051] text-xs font-bold tracking-[0.3em] uppercase mb-3">FAQ</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0d1117] mb-4">자주 묻는 질문</h2>
          <p className="text-gray-500 text-base sm:text-lg">궁금한 점을 먼저 확인해보세요.</p>
        </motion.div>

        <div className="flex flex-col gap-2.5">
          {faqs.map((faq, i) => <FaqItem key={i} faq={faq} index={i} />)}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mt-12"
        >
          <p className="text-gray-400 text-sm mb-5">더 궁금한 점이 있으신가요?</p>
          <button
            onClick={() => scrollTo('contact')}
            className="bg-[#005051] hover:bg-[#006e6f] text-white font-bold px-10 py-4 rounded-xl text-sm transition-all duration-200 hover:shadow-lg hover:shadow-[#005051]/25"
          >
            무료 AX 진단 및 강사 추천 받기 →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
