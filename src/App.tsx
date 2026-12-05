import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
const Index = lazy(() => import("./pages/Index"));
const CourseDetails = lazy(() => import("./pages/CourseDetails"));
const LecturesModules = lazy(() => import("./pages/LecturesModules"));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const FAQ = lazy(() => import("./pages/FAQ"));
const RegisterNow = lazy(() => import("./pages/RegisterNow"));
const EnglishMedium = lazy(() => import("./pages/EnglishMedium"));
const FreeSession = lazy(() => import("./pages/FreeSession"));
const Webinars1 = lazy(() => import("./pages/Webinars1"));
const Webinars2 = lazy(() => import("./pages/Webinars2"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Policies = lazy(() => import("./pages/Policies"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={<div className="min-h-screen bg-background" role="status" aria-label="Loading page" />} >
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/course-details" element={<CourseDetails />} />
          <Route path="/lectures-modules" element={<LecturesModules />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/register-now" element={<RegisterNow />} />
          <Route path="/english" element={<EnglishMedium />} />
          <Route path="/webinar" element={<FreeSession />} />
          <Route path="/webinars1" element={<Webinars1 />} />
          <Route path="/webinars2" element={<Webinars2 />} />
          <Route path="/free-session" element={<Navigate to="/webinar" replace />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/policies" element={<Policies />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
