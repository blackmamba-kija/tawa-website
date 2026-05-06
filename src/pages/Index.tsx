import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import DestinationsSection from "@/components/DestinationsSection";
import ExclusiveSafarisSection from "@/components/ExclusiveSafarisSection";
import StatsSection from "@/components/StatsSection";
import NewsSection from "@/components/NewsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import NewsletterSection from "@/components/NewsletterSection";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

import NewsMarquee from "@/components/NewsMarquee";
import VisitorTracker from "@/components/VisitorTracker";
import { useHomeData } from "@/hooks/useHomeData";
import { useEffect, useState } from "react";
import { api } from "@/api";

const Index = () => {
  const { data: homeData, loading, error } = useHomeData();
  const [pageData, setPageData] = useState<any>(null);

  useEffect(() => {
    // Fetch optional page structure
    api.getPage('home')
      .then(res => setPageData(res.data))
      .catch(err => {
        console.log("Page structure fallback active (No custom layout defined)");
        setPageData(null);
      });
  }, []);

  if (loading && !homeData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-muted-foreground animate-pulse">Loading TAWA Experiences...</p>
        </div>
      </div>
    );
  }

  const renderSection = (section: any, index: number) => {
    const key = `section-${index}`;
    switch (section.type) {
      case 'hero':
        return (
          <div key={key}>
            <HeroSection {...section.data} />
            <NewsMarquee announcements={homeData?.announcements} />
          </div>
        );
      case 'about':
        return <AboutSection key={key} {...section.data} />;
      case 'stats':
        return <StatsSection key={key} {...section.data} />;
      case 'destinations':
        return <DestinationsSection key={key} destinations={homeData?.featured_destinations} />;
      case 'news':
        return <NewsSection key={key} news={homeData?.news} />;
      case 'visitor_stats':
        return <VisitorTracker key={key} />;
      case 'testimonials':
        return <TestimonialsSection key={key} />;
      case 'newsletter':
        return <NewsletterSection key={key} />;
      case 'rich_text':
        return (
          <section key={key} className="section-padding bg-background">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose dark:prose-invert prose-lg" dangerouslySetInnerHTML={{ __html: section.data.content }} />
          </section>
        );
      case 'management':
        return null; // Management section removed from homepage
      default:
        return null;
    }
  };

  const sliders = [...(homeData?.sliders ?? [])];

  // Surface Featured Destinations on the Hero Carousel if they have an image
  if (homeData?.featured_destinations) {
    homeData.featured_destinations.forEach((dest: any) => {
      // Avoid duplication if already linked manually
      const isAlreadyLinked = sliders.some(s => s.destination?.id === dest.id);
      if (!isAlreadyLinked && dest.image) {
        sliders.push({
          id: `dest-${dest.id}`,
          type: 'image',
          image_path: dest.image,
          title: dest.name,
          subtitle: dest.description || dest.highlight,
          destination: {
            id: dest.id,
            name: dest.name
          }
        });
      }
    });
  }

  const exclusiveDestinations = homeData?.featured_destinations?.filter((d: any) =>
    (d.tours && d.tours.some((t: any) => t.is_exclusive === true || t.is_exclusive === 1)) || d.is_featured
  ).slice(0, 6); // Increase to show more variety on homepage

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <Navbar />

      {/* Dynamic Content or Static Fallback */}
      {pageData && pageData.content ? (
        pageData.content.map((section: any, idx: number) => renderSection(section, idx))
      ) : (
        <>
          <HeroSection sliders={sliders} />
          <NewsMarquee announcements={homeData?.announcements} />
          <ExclusiveSafarisSection destinations={exclusiveDestinations || homeData?.featured_destinations?.slice(0, 3)} />
          <AboutSection
            title={homeData?.about?.title}
            content={homeData?.about?.content}
            image_1={homeData?.about?.image_1}
            image_1_slider={homeData?.about?.image_1_slider}
            image_2={homeData?.about?.image_2}
            image_3={homeData?.about?.image_3}
          />
          <StatsSection />
          <VisitorTracker />
          <NewsSection news={homeData?.news} />
          <DestinationsSection destinations={homeData?.featured_destinations} />
          <TestimonialsSection />
          <NewsletterSection />
        </>
      )}

      {/* Connection Failure / Offline Mode feedback */}
      {(error || !navigator.onLine) && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[2000] w-[90%] max-w-md bg-destructive/10 backdrop-blur-md text-destructive border border-destructive/20 p-4 rounded-2xl shadow-2xl flex items-center gap-4 animate-in fade-in zoom-in duration-300">
          <div className="bg-destructive text-destructive-foreground w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-black text-xl shadow-lg">!</div>
          <div className="flex flex-col">
            <span className="font-black uppercase tracking-wider text-xs">Offline Mode</span>
            <span className="text-sm font-medium opacity-90 leading-tight">You're viewing cached content. Reconnect for real-time updates.</span>
          </div>
        </div>
      )}

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Index;
