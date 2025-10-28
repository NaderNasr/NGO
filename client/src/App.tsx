import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import OurBoard from "@/pages/OurBoard";
import OurApproach from "@/pages/OurApproach";
import BecomeAnAngel from "@/pages/BecomeAnAngel";
import MissionPartners from "@/pages/MissionPartners";
import Corporations from "@/pages/Corporations";
import ContactUs from "@/pages/ContactUs";
import DonateUSA from "@/pages/DonateUSA";
import DonateJordan from "@/pages/DonateJordan";
import NotFound from "@/pages/not-found";
import TermsOfUse from "@/pages/TermsOfUse";
import PrivacyNotice  from "@/pages/PrivacyNotice";


function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/our-board" component={OurBoard} />
      <Route path="/our-approach" component={OurApproach} />
      <Route path="/become-an-angel" component={BecomeAnAngel} />
      <Route path="/mission-partners" component={MissionPartners} />
      <Route path="/corporations" component={Corporations} />
      <Route path="/contact-us" component={ContactUs} />
      <Route path="/donate-usa" component={DonateUSA} />
      <Route path="/donate-jordan" component={DonateJordan} />
      <Route path="/terms-of-use" component={TermsOfUse} />
      <Route path="/privacy-notice" component={PrivacyNotice} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
