import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { NovelProvider } from "@/context/NovelContext";
import Index from "./pages/Index";
import ChaptersPage from "./pages/ChaptersPage";
import ChapterReader from "./pages/ChapterReader";
import AdminLogin from "./pages/AdminLogin";
import AdminPanel from "./pages/AdminPanel";
import AdminMovieDetail from "./pages/AdminMovieDetail";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <NovelProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/movie/:id/chapters" element={<ChaptersPage />} />
            <Route path="/movie/:id/chapter/:chapterId" element={<ChapterReader />} />
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminPanel />} />
            <Route path="/admin/movie/:id" element={<AdminMovieDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </NovelProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
