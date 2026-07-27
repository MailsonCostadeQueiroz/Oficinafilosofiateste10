import StudentLogin from "./pages/StudentLogin";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Momento1 from "./pages/Momento1";
import Momento1Video1 from "./pages/Momento1Video1";
import Momento1Video2 from "./pages/Momento1Video2";
import Momento1Video3 from "./pages/Momento1Video3";
import Momento1Reflexao from "./pages/Momento1Reflexao";
import Momento1Conclusao from "./pages/Momento1Conclusao";
import Momento2 from "./pages/Momento2";
import Momento2Conclusao from "./pages/Momento2Conclusao";
import Momento3 from "./pages/Momento3";
import Momento3Heidegger from "./pages/Momento3Heidegger";
import Momento3Levy from "./pages/Momento3Levy";
import Momento3Bauman from "./pages/Momento3Bauman";
import Momento3Conclusao from "./pages/Momento3Conclusao";
import Momento4 from "./pages/Momento4";
import Momento4Padlet from "./pages/Momento4Padlet";
import Momento4Video from "./pages/Momento4Video";
import Momento4Conclusao from "./pages/Momento4Conclusao";
import Professor from "./pages/Professor";
import ExportData from "./pages/ExportData";
import Statistics from "./pages/Statistics";
import NotificationPreferences from "./pages/NotificationPreferences";
import Apresentacao from "./pages/Apresentacao";
import Objetivo from "./pages/Objetivo";
import Conclusao from "./pages/Conclusao";
import ProfessorDashboard from "./pages/ProfessorDashboard";
import DirectAccess from "./pages/DirectAccess";
import ProfessorLogin from "./pages/ProfessorLogin";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={StudentLogin} />
	<Route path={"/home"} component={Home} />
      <Route path={"/apresentacao"} component={Apresentacao} />
      <Route path={"/objetivo"} component={Objetivo} />
      <Route path={"/conclusao"} component={Conclusao} />
      <Route path={"/momento1"} component={Momento1} />
      <Route path={"/momento1-video1"} component={Momento1Video1} />
      <Route path={"/momento1-video2"} component={Momento1Video2} />
      <Route path={"/momento1-video3"} component={Momento1Video3} />
      <Route path={"/momento1-reflexao"} component={Momento1Reflexao} />
      <Route path={"/momento1-conclusao"} component={Momento1Conclusao} />
      <Route path={"/momento2"} component={Momento2} />
      <Route path={"/momento2-conclusao"} component={Momento2Conclusao} />
      <Route path={"/momento3"} component={Momento3} />
      <Route path={"/momento3-heidegger"} component={Momento3Heidegger} />
      <Route path={"/momento3-levy"} component={Momento3Levy} />
      <Route path={"/momento3-bauman"} component={Momento3Bauman} />
      <Route path={"/momento3-conclusao"} component={Momento3Conclusao} />
      <Route path={"/momento4"} component={Momento4} />
      <Route path={"/momento4-padlet"} component={Momento4Padlet} />
      <Route path={"/momento4-video"} component={Momento4Video} />
      <Route path={"/momento4-conclusao"} component={Momento4Conclusao} />
      <Route path={"/professor"} component={Professor} />
      <Route path={"/professor-dashboard"} component={ProfessorDashboard} />
      <Route path={"/acesso-direto"} component={DirectAccess} />
      <Route path={"/export-data"} component={ExportData} />
      <Route path={"/statistics"} component={Statistics} />
      <Route path={"/notification-preferences"} component={NotificationPreferences} />
      <Route path={"/404"} component={NotFound} />
<Route path={"/professor-login"} component={ProfessorLogin} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
