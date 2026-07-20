import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import NewsMarquee from "@/components/NewsMarquee";
import { useHomeData } from "@/hooks/useHomeData";
import { useEffect, useState, useMemo, Suspense, lazy } from "react";
import { api } from "@/api";

// Lazy load components that are below the fold
const AboutSection = lazy(() => import("@/components/AboutSection"));
const DestinationsSection = lazy(() => import("@/components/DestinationsSection"));
const ExclusiveSafarisSection = lazy(() => import("@/components/ExclusiveSafarisSection"));
const StatsSection = lazy(() => import("@/components/StatsSection"));
const NewsSection = lazy(() => import("@/components/NewsSection"));
const TestimonialsSection = lazy(() => import("@/components/TestimonialsSection"));
const NewsletterSection = lazy(() => import("@/components/NewsletterSection"));
const VisitorTracker = lazy(() => import("@/components/VisitorTracker"));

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

  // Memoize slider data to prevent unnecessary re-calculations
  const sliders = useMemo(() => {
    const baseSliders = [...(homeData?.sliders ?? [])];
    if (homeData?.featured_destinations) {
      homeData.featured_destinations.forEach((dest: any) => {
        const isAlreadyLinked = baseSliders.some(s => s.destination?.id === dest.id);
        if (!isAlreadyLinked && dest.image) {
          baseSliders.push({
            id: 1000 + dest.id,
            type: 'image',
            image_path: dest.image,
            title: dest.name,
            subtitle: dest.description || dest.highlight,
            destination: { id: dest.id, name: dest.name }
          } as any);
        }
      });
    }
    return baseSliders;
  }, [homeData?.sliders, homeData?.featured_destinations]);

  const exclusiveDestinations = useMemo(() => {
     return homeData?.featured_destinations?.filter((d: any) =>
      (d.tours && d.tours.some((t: any) => t.is_exclusive === true || t.is_exclusive === 1)) || d.is_featured
    );
  }, [homeData?.featured_destinations]);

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
            return null;
          default:
            return null;
        }
      };

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <Navbar />

      {/* Dynamic Content or Static Fallback */}
      <Suspense fallback={<div className="h-20 flex items-center justify-center"><div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div></div>}>
      {pageData && pageData.content ? (
        pageData.content.map((section: any, idx: number) => renderSection(section, idx))
      ) : (
        <>
          <HeroSection sliders={sliders} />
          <NewsMarquee announcements={homeData?.announcements} />
          <ExclusiveSafarisSection destinations={exclusiveDestinations || homeData?.featured_destinations} />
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
      </Suspense>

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
