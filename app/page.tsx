import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import About from "@/components/About";
import Courses from "@/components/Courses";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import ContactForm from "@/components/ContactForm";
import MobileBar from "@/components/MobileBar";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <Features />
        <About />
        <Courses />
        <Gallery />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
      <ChatBot />
      <MobileBar />
    </>
  );
}
