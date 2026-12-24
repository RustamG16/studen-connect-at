import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigationType } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import AppShell from "@/components/layout/AppShell";
import IntentRunner from "@/components/layout/IntentRunner";
import ProtectedRoute from "@/components/layout/ProtectedRoute";
import { isDemo } from "@/data/store";
import { scrollToTop } from "@/lib/scroll";

/* Public pages */
const Index = lazy(() => import("./pages/Index"));
const Services = lazy(() => import("./pages/Services"));
const Bonuses = lazy(() => import("./pages/Bonuses"));
const LegalHelp = lazy(() => import("./pages/LegalHelp"));
const HowItWorks = lazy(() => import("./pages/HowItWorks"));
const FirstWeeks = lazy(() => import("./pages/FirstWeeks"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Contact = lazy(() => import("./pages/Contact"));
const Legal = lazy(() => import("./pages/Legal"));
const ForRealtors = lazy(() => import("./pages/ForRealtors"));
const Roommates = lazy(() => import("./pages/Roommates"));
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const ForUniversities = lazy(() => import("./pages/ForUniversities"));
const NotFound = lazy(() => import("./pages/NotFound"));
/* Flats and feed */
const Flats = lazy(() => import("./pages/Flats"));
const FlatDetail = lazy(() => import("./pages/FlatDetail"));
const Feed = lazy(() => import("./pages/Feed"));
/* Student app */
const Overview = lazy(() => import("./pages/dashboard/Overview"));
const MyBonuses = lazy(() => import("./pages/dashboard/MyBonuses"));
const MyFlats = lazy(() => import("./pages/dashboard/MyFlats"));
const MyServices = lazy(() => import("./pages/dashboard/MyServices"));
const Checklist = lazy(() => import("./pages/dashboard/Checklist"));
const Help = lazy(() => import("./pages/dashboard/Help"));
const Settings = lazy(() => import("./pages/dashboard/Settings"));
const RoommatesDeck = lazy(() => import("./pages/dashboard/RoommatesDeck"));
const RoommateProfile = lazy(() => import("./pages/dashboard/RoommateProfile"));
const Matches = lazy(() => import("./pages/dashboard/Matches"));
const Group = lazy(() => import("./pages/dashboard/Group"));
/* Realtor area */
const RealtorHome = lazy(() => import("./pages/realtor/RealtorHome"));
const FlatForm = lazy(() => import("./pages/realtor/FlatForm"));
const PostsList = lazy(() => import("./pages/realtor/PostsList"));
const PostForm = lazy(() => import("./pages/realtor/PostForm"));

/** Scroll to top on PUSH navigation only; back and forward keep the browser's own restoration. */
const ScrollToTop = () => {
  const { pathname } = useLocation();
  const navType = useNavigationType();
  useEffect(() => {
    if (navType === "PUSH") scrollToTop();
  }, [pathname, navType]);
  return null;
};

/** A reset link that lands elsewhere (redirect address not allowed in Supabase) still reaches the form. */
const Recovery = () => {
  const { recovering } = useAuth();
  const { pathname } = useLocation();
  return recovering && pathname !== "/reset-password" ? <Navigate to="/reset-password" replace /> : null;
};

const redirects: [string, string][] = [
  ["/housing", "/flats"],
  ["/find-buddy", "/roommates"],
  ["/blog", "/feed"],
  ["/dashboard/buddy", "/dashboard/roommates"],
  ["/dashboard/documents", "/dashboard/checklist"],
  ["/dashboard/support", "/dashboard/help"],
  ["/dashboard/housing", "/dashboard/flats"],
];

const App = () => (
  <TooltipProvider>
    <AuthProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename={import.meta.env.BASE_URL} future={{ v7_startTransition: false, v7_relativeSplatPath: true }}>
        <ScrollToTop />
        <IntentRunner />
        <Recovery />
        <Suspense fallback={<div className="min-h-screen bg-background" />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/services" element={<Services />} />
            <Route path="/bonuses" element={<Bonuses />} />
            <Route path="/flats" element={<Flats />} />
            <Route path="/flats/:id" element={<FlatDetail />} />
            <Route path="/feed" element={<Feed />} />
            <Route path="/roommates" element={<Roommates />} />
            <Route path="/for-realtors" element={<ForRealtors />} />
            <Route path="/for-universities" element={<ForUniversities />} />
            <Route path="/legal-help" element={<LegalHelp />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/first-weeks" element={<FirstWeeks />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/legal" element={<Legal />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            {!isDemo && <Route path="/reset-password" element={<ResetPassword />} />}

            <Route element={<ProtectedRoute role="student"><AppShell area="student" /></ProtectedRoute>}>
              <Route path="/dashboard" element={<Overview />} />
              <Route path="/dashboard/bonuses" element={<MyBonuses />} />
              <Route path="/dashboard/flats" element={<MyFlats />} />
              <Route path="/dashboard/services" element={<MyServices />} />
              <Route path="/dashboard/checklist" element={<Checklist />} />
              <Route path="/dashboard/help" element={<Help />} />
              <Route path="/dashboard/settings" element={<Settings />} />
              <Route path="/dashboard/roommates" element={<RoommatesDeck />} />
              <Route path="/dashboard/roommates/profile" element={<RoommateProfile />} />
              <Route path="/dashboard/roommates/matches" element={<Matches />} />
              <Route path="/dashboard/roommates/group" element={<Group />} />
            </Route>

            <Route element={<ProtectedRoute role="realtor"><AppShell area="realtor" /></ProtectedRoute>}>
              <Route path="/realtor" element={<RealtorHome />} />
              <Route path="/realtor/flats/new" element={<FlatForm />} />
              <Route path="/realtor/flats/:id/edit" element={<FlatForm />} />
              <Route path="/realtor/posts" element={<PostsList />} />
              <Route path="/realtor/posts/new" element={<PostForm />} />
              <Route path="/realtor/posts/:id/edit" element={<PostForm />} />
            </Route>

            {redirects.map(([from, to]) => (
              <Route key={from} path={from} element={<Navigate to={to} replace />} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  </TooltipProvider>
);

export default App;
