import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Index from "./pages/Index";
import HealthPrediction from "./pages/HealthPrediction";
import NutritionPage from "./pages/Nutrition";
import ChatbotAssistant from "./pages/ChatbotAssistant";
import EmergencyPage from "./pages/Emergency";
import NotFound from "./pages/NotFound";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

const queryClient = new QueryClient();

// Protected route component
const ProtectedRoute = ({ element }) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  return isLoggedIn ? element : <Navigate to="/login" />;
};

const App = () => (
  <BrowserRouter>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/" element={<ProtectedRoute element={<Index />} />} />
          <Route path="/prediction" element={<ProtectedRoute element={<HealthPrediction />} />} />
          <Route path="/nutrition" element={<ProtectedRoute element={<NutritionPage />} />} />
          <Route path="/chatbot" element={<ProtectedRoute element={<ChatbotAssistant />} />} />
          <Route path="/emergency" element={<ProtectedRoute element={<EmergencyPage />} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Toaster />
        <Sonner />
      </TooltipProvider>
    </QueryClientProvider>
  </BrowserRouter>
);

export default App;