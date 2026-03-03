const footerLinks = [
  { title: '서비스', links: ['맞춤형 교육 설계', '전문 강사 매칭', '교육 효과 측정', '기업 교육 컨설팅'] },
  { title: '강의 분야', links: ['AI / 디지털 전환', '리더십 / 조직문화', '마케팅 / 영업', 'HRD / 교육기획'] },
  { title: '회사 정보', links: ['회사 소개', '강사 지원', '파트너 제휴', '채용 정보'] },
];

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#003a3b]">
      {/* CTA Banner */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-white text-2xl sm:text-3xl font-black mb-1.5">
                지금 바로 무료 상담을 신청하세요.
              </h3>
              <p className="text-white/50 text-sm">
                귀사에 최적화된 교육 솔루션을 24시간 내에 제안해 드립니다.
              </p>
            </div>
            <button
              onClick={() => scrollTo('contact')}
              className="flex-shrink-0 bg-[#CC9965] hover:bg-[#d4ab7a] text-white font-bold px-8 py-4 rounded-xl text-sm transition-all duration-200 hover:shadow-lg hover:shadow-[#CC9965]/30"
            >
              무료 AX 진단 및 강사 추천 받기 →
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#CC9965] rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-black">YE</span>
              </div>
              <span className="text-xl font-black text-white">
                YUN<span className="text-[#CC9965]">EDU</span>
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-6 max-w-xs">
              기업 교육 담당자를 위한 원스톱 강사 섭외 플랫폼.
              현업 최고의 전문가들이 귀사의 교육을 직접 설계합니다.
            </p>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="text-white font-bold text-sm mb-4">{section.title}</h4>
              <ul className="flex flex-col gap-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <span className="text-white/40 hover:text-white/70 text-sm cursor-pointer transition-colors duration-200">
                      {link}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">© 2025 YUN EDU. All rights reserved.</p>
          <div className="flex gap-5">
            {['개인정보처리방침', '이용약관', '강사 지원'].map((item) => (
              <span key={item} className="text-white/30 hover:text-white/60 text-xs cursor-pointer transition-colors">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
