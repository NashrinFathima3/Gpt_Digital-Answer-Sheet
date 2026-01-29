import { useMemo, useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Shield,
  User,
  ArrowRight,
  BookOpen,
  Clock,
  FileCheck2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

const DEMO_ADMIN = { username: "admin", password: "admin123" };
const DEMO_TEACHER = { username: "teacher", password: "teacher123" };

function Pill({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div
      className="inline-flex items-center gap-2 rounded-full border bg-card/60 px-3 py-1 text-xs text-muted-foreground shadow-[var(--shadow-2xs)] backdrop-blur"
      data-testid={`pill-${label.replace(/\s+/g, "-").toLowerCase()}`}
    >
      <span className="text-foreground/80">{icon}</span>
      <span>{label}</span>
    </div>
  );
}

export default function LoginPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const [tab, setTab] = useState<"admin" | "teacher">("admin");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const demo = useMemo(() => (tab === "admin" ? DEMO_ADMIN : DEMO_TEACHER), [tab]);

  function onUseDemo() {
    setUsername(demo.username);
    setPassword(demo.password);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);

    await new Promise((r) => setTimeout(r, 450));

    const ok =
      (tab === "admin" && username === DEMO_ADMIN.username && password === DEMO_ADMIN.password) ||
      (tab === "teacher" &&
        username === DEMO_TEACHER.username &&
        password === DEMO_TEACHER.password);

    if (!ok) {
      setBusy(false);
      toast({
        title: "Login failed",
        description: "Use the demo credentials or enter the correct username and password.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Welcome",
      description: tab === "admin" ? "Signed in as Admin." : "Signed in as Teacher.",
    });

    setLocation(tab === "admin" ? "/admin/dashboard" : "/teacher/dashboard");
  }

  return (
    <div className="min-h-screen bg-background">
      <div
        className="relative overflow-hidden border-b bg-[radial-gradient(1100px_circle_at_20%_10%,hsl(var(--primary)/0.16),transparent_55%),radial-gradient(900px_circle_at_70%_20%,hsl(var(--accent)/0.14),transparent_60%)]"
        data-testid="section-hero"
      >
        <div className="paper-grid grain">
          <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3" data-testid="brand-row">
                <div
                  className="grid h-11 w-11 place-items-center rounded-2xl border bg-card shadow-[var(--shadow-xs)]"
                  data-testid="brand-mark"
                >
                  <GraduationCap className="h-6 w-6 text-primary" strokeWidth={1.8} />
                </div>
                <div>
                  <div
                    className="font-serif text-xl tracking-tight text-foreground"
                    data-testid="text-app-name"
                  >
                    Digital Answer Sheet Evaluation System
                  </div>
                  <div className="text-sm text-muted-foreground" data-testid="text-tagline">
                    DIGITAL ANSWER SHEET EVALUATION SYSTEM FOR EFFICIENT AND ERROR-FREE GRADING
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2" data-testid="row-pills">
                <Pill icon={<Shield className="h-4 w-4" />} label="Role-based access" />
                <Pill icon={<FileCheck2 className="h-4 w-4" />} label="No double evaluation" />
                <Pill icon={<Clock className="h-4 w-4" />} label="Time tracking" />
                <Pill icon={<BookOpen className="h-4 w-4" />} label="Academic masters" />
              </div>

              <div className="grid gap-8 md:grid-cols-12">
                <motion.div
                  className="md:col-span-7"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <h1
                    className="font-serif text-3xl leading-tight tracking-tight text-foreground md:text-4xl"
                    data-testid="text-hero-title"
                  >
                    Clean allocation. Precise grading. Full visibility.
                  </h1>
                  <p
                    className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base"
                    data-testid="text-hero-subtitle"
                  >
                    Assign scanned bundles to teachers with deadlines, validate marks entry, capture
                    justifications for low scores, and track completion across departments,
                    semesters, and subjects.
                  </p>
                </motion.div>

                <motion.div
                  className="md:col-span-5"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: "easeOut", delay: 0.05 }}
                >
                  <Card className="border bg-card/85 shadow-[var(--shadow-sm)] backdrop-blur">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between" data-testid="row-login-head">
                        <div>
                          <div className="text-sm font-medium" data-testid="text-login-title">
                            Sign in
                          </div>
                          <div
                            className="text-xs text-muted-foreground"
                            data-testid="text-login-hint"
                          >
                            Use demo accounts to preview the UI.
                          </div>
                        </div>
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          onClick={onUseDemo}
                          disabled={busy}
                          data-testid="button-use-demo"
                        >
                          Use demo
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <Tabs value={tab} onValueChange={(v) => setTab(v as any)}>
                        <TabsList className="grid w-full grid-cols-2" data-testid="tabs-role">
                          <TabsTrigger value="admin" data-testid="tab-admin">
                            <span className="inline-flex items-center gap-2">
                              <Shield className="h-4 w-4" /> Admin
                            </span>
                          </TabsTrigger>
                          <TabsTrigger value="teacher" data-testid="tab-teacher">
                            <span className="inline-flex items-center gap-2">
                              <User className="h-4 w-4" /> Teacher
                            </span>
                          </TabsTrigger>
                        </TabsList>

                        <TabsContent value="admin" className="mt-4" data-testid="panel-admin">
                          <form className="grid gap-4" onSubmit={onSubmit}>
                            <div className="grid gap-2">
                              <Label htmlFor="admin-username">Username</Label>
                              <Input
                                id="admin-username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="admin"
                                autoComplete="username"
                                data-testid="input-admin-username"
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="admin-password">Password</Label>
                              <Input
                                id="admin-password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="admin123"
                                autoComplete="current-password"
                                data-testid="input-admin-password"
                              />
                            </div>
                            <Button
                              type="submit"
                              className="group"
                              disabled={busy}
                              data-testid="button-login-admin"
                            >
                              <span>Continue</span>
                              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                            </Button>
                          </form>
                        </TabsContent>

                        <TabsContent value="teacher" className="mt-4" data-testid="panel-teacher">
                          <form className="grid gap-4" onSubmit={onSubmit}>
                            <div className="grid gap-2">
                              <Label htmlFor="teacher-username">Username</Label>
                              <Input
                                id="teacher-username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="teacher"
                                autoComplete="username"
                                data-testid="input-teacher-username"
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="teacher-password">Password</Label>
                              <Input
                                id="teacher-password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="teacher123"
                                autoComplete="current-password"
                                data-testid="input-teacher-password"
                              />
                            </div>
                            <Button
                              type="submit"
                              className="group"
                              disabled={busy}
                              data-testid="button-login-teacher"
                            >
                              <span>Continue</span>
                              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                            </Button>
                          </form>
                        </TabsContent>
                      </Tabs>

                      <div
                        className="mt-4 rounded-xl border bg-muted/40 p-3 text-xs text-muted-foreground"
                        data-testid="box-demo-credentials"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="font-medium text-foreground" data-testid="text-demo-title">
                              Demo credentials
                            </div>
                            <div data-testid="text-demo-admin">Admin: admin / admin123</div>
                            <div data-testid="text-demo-teacher">Teacher: teacher / teacher123</div>
                          </div>
                          <div
                            className="rounded-lg border bg-card px-2 py-1 font-mono text-[11px] text-foreground/80"
                            data-testid="badge-demo"
                          >
                            mockup
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <div className="grid gap-4 md:grid-cols-3" data-testid="grid-features">
          <Card className="shadow-[var(--shadow-xs)]" data-testid="card-feature-1">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div
                  className="grid h-10 w-10 place-items-center rounded-xl border bg-card"
                  data-testid="icon-feature-1"
                >
                  <FileCheck2 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-medium" data-testid="text-feature-1-title">
                    Allocation integrity
                  </div>
                  <div className="text-xs text-muted-foreground" data-testid="text-feature-1-desc">
                    Bundles assigned once. Status tracked end-to-end.
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-[var(--shadow-xs)]" data-testid="card-feature-2">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div
                  className="grid h-10 w-10 place-items-center rounded-xl border bg-card"
                  data-testid="icon-feature-2"
                >
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-medium" data-testid="text-feature-2-title">
                    Evaluation time\n                  </div>
                  <div className="text-xs text-muted-foreground" data-testid="text-feature-2-desc">
                    Per-sheet timing for audit and workload analysis.
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-[var(--shadow-xs)]" data-testid="card-feature-3">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div
                  className="grid h-10 w-10 place-items-center rounded-xl border bg-card"
                  data-testid="icon-feature-3"
                >
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-medium" data-testid="text-feature-3-title">
                    Marks validation
                  </div>
                  <div className="text-xs text-muted-foreground" data-testid="text-feature-3-desc">
                    Prevent out-of-range marks and require justification.
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
