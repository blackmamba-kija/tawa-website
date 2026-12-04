import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import { lazy, Suspense } from "react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Lazy-loaded pages
const DestinationsList = lazy(() => import("./pages/Destinations"));
const DestinationDetail = lazy(() => import("./pages/DestinationDetail"));
const AboutTawa = lazy(() => import("./pages/AboutTawa"));
const ZonePage = lazy(() => import("./pages/ZonePage"));
const News = lazy(() => import("./pages/News"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Tourism = lazy(() => import("./pages/Tourism"));
const Investments = lazy(() => import("./pages/Investments"));
const Publications = lazy(() => import("./pages/Publications"));
const PublicationDetail = lazy(() => import("./pages/PublicationDetail"));
const Conservation = lazy(() => import("./pages/Conservation"));
const ZoosCategory = lazy(() => import("./pages/ZoosCategory"));
const NewsDetail = lazy(() => import("./pages/NewsDetail"));
const PlanVisit = lazy(() => import("./pages/PlanVisit"));
const Tariffs = lazy(() => import("./pages/Tariffs"));
const Rules = lazy(() => import("./pages/Rules"));
const Permits = lazy(() => import("./pages/Permits"));
const Login = lazy(() => import("./pages/Login"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const ManageAbout = lazy(() => import('./pages/ManageAbout'));
const ManageUsers = lazy(() => import('./pages/ManageUsers'));
const ManagePublications = lazy(() => import('./pages/ManagePublications'));
const InvestmentDetail = lazy(() => import("./pages/InvestmentDetail"));
const TourismDetail = lazy(() => import("./pages/TourismDetail"));


// Media Centre Pages
const NewsEvents = lazy(() => import("./pages/media-centre/NewsEvents"));
const Announcements = lazy(() => import("./pages/media-centre/Announcements"));
const PhotoGallery = lazy(() => import("./pages/media-centre/PhotoGallery"));
const VideoGallery = lazy(() => import("./pages/media-centre/VideoGallery"));
const AnnouncementDetail = lazy(() => import("./pages/media-centre/AnnouncementDetail"));
const Contact = lazy(() => import("./pages/Contact"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));


import ScrollToTopWrapper from "./components/ScrollToTopWrapper";
import Chatbot from "./components/Chatbot";
import InstallPwaPrompt from "./components/InstallPwaPrompt";

const queryClient = new QueryClient();

const AppContent = () => {
  const location = useLocation();
  const isAdminPage = location.pathname === '/admin-portal' || location.pathname.startsWith('/cms');

  return (
    <>
      <ScrollToTopWrapper>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/destinations" element={<DestinationsList />} />
            <Route path="/destinations/:id" element={<DestinationDetail />} />
            <Route path="/about" element={<AboutTawa />} />
            <Route path="/about/zones/:zoneId" element={<ZonePage />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:id" element={<NewsDetail />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/tourism" element={<Tourism />} />
            <Route path="/tourism/:slug" element={<TourismDetail />} />
            <Route path="/investments" element={<Investments />} />
            <Route path="/investments/:slug" element={<InvestmentDetail />} />
            <Route path="/publications" element={<Publications />} />
            <Route path="/publications/:id" element={<PublicationDetail />} />
            <Route path="/plan-visit" element={<PlanVisit />} />
            <Route path="/tariffs" element={<Tariffs />} />
            <Route path="/rules" element={<Rules />} />
            <Route path="/permits" element={<Permits />} />
            <Route path="/conservation" element={<Conservation />} />
            <Route path="/conservation/zoos/:type" element={<ZoosCategory />} />
            <Route path="/admin-portal" element={<Login />} />
            <Route path="/cms/dashboard" element={<AdminDashboard />} />
            <Route path="/cms/about" element={<ManageAbout />} />
            <Route path="/cms/users" element={<ManageUsers />} />
            <Route path="/cms/publications" element={<ManagePublications />} />

            {/* Media Centre Pages */}
            <Route path="/media-centre/news-events/:id" element={<NewsDetail />} />
            <Route path="/media-centre/news-events/*" element={<NewsDetail />} />
            <Route path="/media-centre/news-events" element={<NewsEvents />} />
            <Route path="/media-centre/announcements/:id" element={<AnnouncementDetail />} />
            <Route path="/media-centre/announcements" element={<Announcements />} />
            <Route path="/media-centre/photos" element={<PhotoGallery />} />
            <Route path="/media-centre/videos" element={<VideoGallery />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </ScrollToTopWrapper>
      {!isAdminPage && (
        <>
          <InstallPwaPrompt />
          <Chatbot />
        </>
      )}
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <AppContent />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);


export default App;
