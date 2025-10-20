import Header from './components/Header';
import VideoSection from './components/VideoSection';
import HeroSection from './components/HeroSection';
import WhatIsKit from './components/WhatIsKit';
import LearningDifficulties from './components/LearningDifficulties';
import WhatYouReceive from './components/WhatYouReceive';
import TargetAudience from './components/TargetAudience';
import Testimonials from './components/Testimonials';
import KitPreview from './components/KitPreview';
import Pricing from './components/Pricing';
import HowToBuy from './components/HowToBuy';
import AboutProfessor from './components/AboutProfessor';
import Support from './components/Support';
import Guarantee from './components/Guarantee';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white font-poppins">
      <Header />
      <VideoSection />
      <HeroSection />
      <WhatIsKit />
      <LearningDifficulties />
      <WhatYouReceive />
      <TargetAudience />
      <Testimonials />
      <KitPreview />
      <Pricing />
      <HowToBuy />
      <AboutProfessor />
      <Support />
      <Guarantee />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
