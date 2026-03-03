import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const instructors = [
  {
    name: '김지훈',
    title: 'AI 전략 / 디지털 전환',
    company: '前 삼성SDS 수석연구원',
    bio: '15년 현업 경험 기반 AI 도입 전략 설계 및 DX 로드맵 수립 전문가',
    tags: ['AI 전략', 'DX 컨설팅', 'ChatGPT 활용'],
    bg: 'bg-[#005051]',
    initial: '김',
    lectures: 142,
  },
  {
    name: '박수연',
    title: '리더십 / 조직문화',
    company: '前 LG그룹 HR 임원',
    bio: '글로벌 기업 임원 경험을 바탕으로 한 실전 리더십 및 조직 혁신 전문가',
    tags: ['리더십', '조직문화', 'MBO'],
    bg: 'bg-rose-600',
    initial: '박',
    lectures: 98,
  },
  {
    name: '이동규',
    title: '마케팅 / 브랜드 전략',
    company: '前 제일기획 크리에이티브 디렉터',
    bio: '대기업·스타트업 브랜딩 100여 건 수행. 데이터 기반 마케팅 설계 전문가',
    tags: ['브랜드 전략', '디지털 마케팅', 'CRM'],
    bg: 'bg-[#CC9965]',
    initial: '이',
    lectures: 75,
  },
  {
    name: '최혜린',
    title: '재무 / ESG 경영',
    company: '前 딜로이트 파트너',
    bio: 'CFO 출신 재무 전략가. ESG 공시 및 지속가능경영 실무 적용 특화',
    tags: ['재무 전략', 'ESG', '투자 분석'],
    bg: 'bg-emerald-600',
    initial: '최',
    lectures: 61,
  },
  {
    name: '정민석',
    title: 'HRD / 교육 기획',
    company: '前 포스코 HRD 센터장',
    bio: '대규모 조직의 인재개발 전략 수립 및 교육 체계 설계 20년 전문가',
    tags: ['HRD 전략', '교육기획', '역량 모델링'],
    bg: 'bg-violet-600',
    initial: '정',
    lectures: 119,
  },
  {
    name: '한소영',
    title: '데이터 분석 / 통계',
    company: '前 카카오 데이터 사이언티스트',
    bio: 'SQL·Python 실무 데이터 분석 및 의사결정 기반 데이터 리터러시 교육 전문',
    tags: ['데이터 분석', 'Python', 'BI'],
    bg: 'bg-sky-600',
    initial: '한',
    lectures: 87,
  },
];

function InstructorCard({ inst, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group bg-white border border-gray-200 hover:border-[#005051]/30 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#005051]/8 hover:-translate-y-0.5"
    >
      <div className="p-6 pb-0">
        <div className="flex items-start gap-4">
          <div className={`relative w-14 h-14 rounded-xl ${inst.bg} flex-shrink-0 flex items-center justify-center shadow-md`}>
            <span className="text-white text-xl font-black">{inst.initial}</span>
            <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-[#0d1117] font-bold text-base">{inst.name}</h3>
            <p className="text-[#005051] text-xs font-semibold mt-0.5">{inst.title}</p>
            <p className="text-gray-400 text-xs mt-0.5 truncate">{inst.company}</p>
          </div>
        </div>
        <div className="mt-4 h-px bg-gray-100" />
      </div>

      <div className="px-6 py-4">
        <p className="text-gray-600 text-sm leading-relaxed">{inst.bio}</p>
      </div>

      <div className="px-6 pb-5 flex flex-wrap gap-1.5">
        {inst.tags.map((tag) => (
          <span key={tag} className="text-[10px] font-semibold text-[#005051] bg-[#005051]/8 border border-[#005051]/15 px-2.5 py-1 rounded-full">
            {tag}
          </span>
        ))}
      </div>

      <div className="px-6 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
        <span className="text-gray-400 text-xs">강의 이력</span>
        <span className="text-[#0d1117] text-xs font-bold">{inst.lectures}회+</span>
      </div>
    </motion.div>
  );
}

export default function Instructors() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: '-80px' });

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
  };

  return (
    <section id="instructors" className="py-24 bg-[#f5f9f9] border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 32 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-[#005051] text-xs font-bold tracking-[0.3em] uppercase mb-3">
            Expert Instructors
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0d1117] mb-4">
            현업 최고의 전문가들이
            <br />
            <span className="text-[#CC9965]">직접 설계하는 실무 최적화 교육</span>
          </h2>
          <p className="text-gray-500 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            YUN EDU의 강사진은 강단 위의 이론가가 아닙니다.
            각 분야 최전선에서 성과를 만들어온 현업 최고 전문가들입니다.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {instructors.map((inst, i) => (
            <InstructorCard key={inst.name} inst={inst} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-center mt-10"
        >
          <p className="text-gray-400 text-sm mb-6">이 외에도 200+ 전문 강사가 대기 중입니다.</p>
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
