import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Programs from "@/components/Programs";
import Impact from "@/components/Impact";
import Stories from "@/components/Stories";
import GetInvolved from "@/components/GetInvolved";
import Footer from "@/components/Footer";
import SDGs from "@/components/SDGs";
import Team from "@/components/Team";

const Index = () => {
  return (
    <div className="w-full">
      <Header />
      <main className="w-full">
        <Hero />
        <About />
        <Programs />
        <Impact />
        <Stories />
        <GetInvolved />
      </main>
      <SDGs />
      <Team />
      <Footer />
    </div>
  );
};

export default Index;
