import Hero from '@/components/landing/Hero';
import FeaturedJobs from '@/components/landing/FeaturedJobs';
import TopCompanies from '@/components/landing/TopCompanies';
import Categories from '@/components/landing/Categories';
import Statistics from '@/components/landing/Statistics';
import HowItWorks from '@/components/landing/HowItWorks';
import Testimonials from '@/components/landing/Testimonials';
import FAQ from '@/components/landing/FAQ';
import Newsletter from '@/components/landing/Newsletter';
import CTABanner from '@/components/landing/CTABanner';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedJobs />
        <TopCompanies />
        <Categories />
        <Statistics />
        <HowItWorks />
        <Testimonials />
        <FAQ />
        <Newsletter />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}

