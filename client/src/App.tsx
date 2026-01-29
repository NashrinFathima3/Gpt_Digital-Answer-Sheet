import { Switch, Route, Redirect } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { queryClient } from "./lib/queryClient";

import LoginPage from "@/pages/login";
import AdminDashboardPage from "@/pages/admin/dashboard";
import AdminMastersPage from "@/pages/admin/masters";
import AdminUploadAllocatePage from "@/pages/admin/upload-allocate";
import TeacherDashboardPage from "@/pages/teacher/dashboard";
import TeacherEvaluatePage from "@/pages/teacher/evaluate";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => <Redirect to="/login" />} />
      <Route path="/login" component={LoginPage} />

      <Route path="/admin" component={() => <Redirect to="/admin/dashboard" />} />
      <Route path="/admin/dashboard" component={AdminDashboardPage} />
      <Route path="/admin/masters" component={AdminMastersPage} />
      <Route path="/admin/upload-allocate" component={AdminUploadAllocatePage} />

      <Route path="/teacher" component={() => <Redirect to="/teacher/dashboard" />} />
      <Route path="/teacher/dashboard" component={TeacherDashboardPage} />
      <Route path="/teacher/evaluate/:allocationId" component={TeacherEvaluatePage} />

      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
