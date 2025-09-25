import { useEffect, useState } from "react";
import { LoginForm } from "@/components/auth/LoginForm";
import { SignupForm } from "@/components/auth/SignupForm";
import { Dashboard } from "@/components/dashboard/Dashboard";
import { Calendar, Clock, Users, Shield } from "lucide-react";

type AppState = "landing" | "login" | "signup" | "dashboard";

const Index = () => {
  const [currentState, setCurrentState] = useState<AppState>("landing");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (token) {
      setIsAuthenticated(true);
      setCurrentState("dashboard");
    }
  }, []);

  const handleAuthSuccess = () => {
    setCurrentState("dashboard");
  };

  const handleLogout = () => {
    setCurrentState("landing");
  };

  // Landing Page
  if (currentState === "landing") {
    return (
      <div className="min-h-screen bg-gradient-subtle">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 py-20 lg:py-32">
            <div className="text-center space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-bold tracking-tight">
                  <span className="bg-gradient-primary bg-clip-text text-transparent">
                    Smart Appointment
                  </span>
                  <br />
                  Manager
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Streamline your scheduling, manage appointments efficiently, and never miss another booking with our intelligent reminder system.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setCurrentState("signup")}
                  className="bg-gradient-primary text-white px-8 py-4 rounded-lg font-semibold shadow-lg hover:shadow-glow transition-all duration-300 hover:scale-105"
                >
                  Get Started Free
                </button>
                <button
                  onClick={() => setCurrentState("login")}
                  className="border-2 border-brand-primary text-brand-primary px-8 py-4 rounded-lg font-semibold hover:bg-brand-primary hover:text-white transition-all duration-300"
                >
                  Sign In
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Why Choose Our Platform?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Built for modern businesses and service providers who value efficiency and customer satisfaction.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold">Easy Scheduling</h3>
                <p className="text-muted-foreground">
                  Intuitive booking interface that makes scheduling appointments effortless.
                </p>
              </div>
              
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold">Smart Reminders</h3>
                <p className="text-muted-foreground">
                  Automated reminder system to reduce no-shows and keep everyone on track.
                </p>
              </div>
              
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold">Client Management</h3>
                <p className="text-muted-foreground">
                  Comprehensive dashboard to manage all your appointments and client information.
                </p>
              </div>
              
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold">Secure & Reliable</h3>
                <p className="text-muted-foreground">
                  Enterprise-grade security to protect your data and ensure reliability.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Authentication States
  if (currentState === "login") {
    return (
      <div className="min-h-screen bg-gradient-subtle flex items-center justify-center p-6">
        <LoginForm
          onSuccess={handleAuthSuccess}
          onToggleSignup={() => setCurrentState("signup")}
        />
      </div>
    );
  }

  if (currentState === "signup") {
    return (
      <div className="min-h-screen bg-gradient-subtle flex items-center justify-center p-6">
        <SignupForm
          onSuccess={handleAuthSuccess}
          onToggleLogin={() => setCurrentState("login")}
        />
      </div>
    );
  }

  // Dashboard State
  if (currentState === "dashboard") {
    return <Dashboard onLogout={handleLogout} />;
  }

  return null;
};

export default Index;
