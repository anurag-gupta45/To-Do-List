import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ThemeProvider from "@/components/theme/ThemeProvider";
import ThemeControls from "@/components/theme/ThemeControls";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import SignIn from "@/pages/SignIn";
import SignUp from "@/pages/SignUp";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <div className="min-h-screen flex flex-col">
              <header className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-14 items-center justify-between">
                  <a href="/" className="flex items-center gap-2 font-bold tracking-tight">
                    <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">TaskFlow</span>
                  </a>
                  <div className="flex items-center gap-3">
                    <div className="hidden sm:block text-xs text-muted-foreground">Local-first</div>
                    <HeaderUserArea />
                    <ThemeControls />
                  </div>
                </div>
              </header>
              <div className="flex-1">
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/signin" element={<SignIn />} />
                  <Route path="/signup" element={<SignUp />} />
                  {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </div>
              <footer className="border-t bg-background/50">
                <div className="container py-6 text-xs text-muted-foreground">© TaskFlow</div>
              </footer>
            </div>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

function HeaderUserArea() {
  const { user, signOut } = useAuth();
  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <a href="/signin" className="text-sm text-muted-foreground hover:text-foreground">Sign in</a>
        <a href="/signup" className="text-sm text-primary hover:underline underline-offset-4">Sign up</a>
      </div>
    );
  }
  const initials = user.name
    .split(" ")
    .map((s) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <button onClick={signOut} className="flex items-center gap-2 text-sm">
      <span className="inline-flex size-7 items-center justify-center rounded-full bg-primary/15 text-primary font-medium">
        {initials}
      </span>
      <span className="hidden sm:block text-muted-foreground">Sign out</span>
    </button>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
