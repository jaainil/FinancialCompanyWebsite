import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Testimonials from "@/pages/Testimonials";
import Contact from "@/pages/Contact";
import StockMarket from "@/pages/services/StockMarket";
import PMS from "@/pages/services/PMS";
import MutualFunds from "@/pages/services/MutualFunds";
import ETFs from "@/pages/services/ETFs";
import LifeInsurance from "@/pages/services/LifeInsurance";
import HealthInsurance from "@/pages/services/HealthInsurance";
import GeneralInsurance from "@/pages/services/GeneralInsurance";
import Retirement from "@/pages/services/Retirement";
import FixedDeposits from "@/pages/services/FixedDeposits";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/testimonials" component={Testimonials} />
      <Route path="/contact" component={Contact} />
      <Route path="/services/stock-market" component={StockMarket} />
      <Route path="/services/pms" component={PMS} />
      <Route path="/services/mutual-funds" component={MutualFunds} />
      <Route path="/services/etfs" component={ETFs} />
      <Route path="/services/life-insurance" component={LifeInsurance} />
      <Route path="/services/health-insurance" component={HealthInsurance} />
      <Route path="/services/general-insurance" component={GeneralInsurance} />
      <Route path="/services/retirement" component={Retirement} />
      <Route path="/services/fixed-deposits" component={FixedDeposits} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="darp-theme">
        <TooltipProvider>
          <Navigation />
          <Toaster />
          <Router />
          <Footer />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
