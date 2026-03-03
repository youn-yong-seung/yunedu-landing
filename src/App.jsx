import GNB from './components/GNB';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import Services from './components/Services';
import Process from './components/Process';
import Instructors from './components/Instructors';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

// 전환 흐름: 문제 제기(Pain) → 해결책(Service) → 프로세스 신뢰(Process)
//            → 전문가 그룹(Instructors) → FAQ → 행동 유도(Contact)
export default function App() {
  return (
    <div className="bg-white min-h-screen overflow-x-hidden">
      <GNB />
      <Hero />
      <PainPoints />
      <Services />
      <Process />
      <Instructors />
      <FAQ />
      <ContactForm />
      <Footer />
    </div>
  );
}
