import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Header from '@/components/Header';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Features />
    </div>
  );
}
