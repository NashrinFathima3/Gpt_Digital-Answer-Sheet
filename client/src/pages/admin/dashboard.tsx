import { useMemo } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  BarChart3,
  BookOpen,
  CalendarDays,
  FileStack,
  Users,
  ArrowRight,
  Clock,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type TeacherWorkload = {
  id: string;
  name: string;
  dept: string;
  allocated: number;
  evaluated: number;
  due: string;
};

export default function AdminDashboardPage() {
  const summary = useMemo(
    () => ({
      departments: 6,
      subjects: 24,
      totalSheets: 420,
      allocatedSheets: 312,
      evaluatedSheets: 198,
      avgTimeMin: 7.4,
    }),
    [],
  );

  const completion = Math.round((summary.evaluatedSheets / summary.allocatedSheets) * 100);

  const teacherRows: TeacherWorkload[] = useMemo(
    () => [
      {
        id: "t1",
        name: "Dr. A. Kumar",
        dept: "CSE",
        allocated: 48,
        evaluated: 31,
        due: "Feb 03, 2026",
      },
      {
        id: "t2",
        name: "Ms. R. Priya",
        dept: "ECE",
        allocated: 36,
        evaluated: 28,
        due: "Feb 01, 2026",
      },
      {
        id: "t3",
        name: "Mr. S. Naveen",
        dept: "ME",
        allocated: 24,
        evaluated: 9,
        due: "Feb 05, 2026",
      },
    ],
    [],
  );

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/70 backdrop-blur" data-testid="header-admin">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
          <div>
            <div className="font-serif text-lg tracking-tight" data-testid="text-admin-title">
              Admin Dashboard
            </div>
            <div className="text-xs text-muted-foreground" data-testid="text-admin-subtitle">
              Allocation overview, completion progress, and teacher workload.
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/admin/masters">
              <Button variant="secondary" data-testid="button-open-masters">
                <BookOpen className="mr-2 h-4 w-4" /> Masters
              </Button>
            </Link>
            <Link href="/admin/upload-allocate">
              <Button data-testid="button-open-upload-allocate">
                <FileStack className="mr-2 h-4 w-4" /> Upload & Allocate
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 md:px-6">
        <motion.div
          className="grid gap-4 md:grid-cols-12"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="md:col-span-4 shadow-[var(--shadow-xs)]" data-testid="card-kpi-depts">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Users className="h-4 w-4 text-primary" /> Departments
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-semibold" data-testid="text-kpi-depts">
                {summary.departments}
              </div>
              <div className="mt-1 text-xs text-muted-foreground" data-testid="text-kpi-depts-sub">
                Active departments in current cycle
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-4 shadow-[var(--shadow-xs)]" data-testid="card-kpi-subjects">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <BookOpen className="h-4 w-4 text-primary" /> Subjects
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-semibold" data-testid="text-kpi-subjects">
                {summary.subjects}
              </div>
              <div className="mt-1 text-xs text-muted-foreground" data-testid="text-kpi-subjects-sub">
                UG/PG across semesters
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-4 shadow-[var(--shadow-xs)]" data-testid="card-kpi-sheets">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <FileStack className="h-4 w-4 text-primary" /> Answer sheets
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-semibold" data-testid="text-kpi-sheets">
                {summary.totalSheets}
              </div>
              <div className="mt-1 text-xs text-muted-foreground" data-testid="text-kpi-sheets-sub">
                Scanned sheets uploaded this cycle
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-7 shadow-[var(--shadow-sm)]" data-testid="card-progress">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <BarChart3 className="h-4 w-4 text-primary" /> Completion progress
                </div>
                <Badge variant="secondary" data-testid="badge-progress">
                  {completion}%
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                <div className="grid gap-1">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span data-testid="text-progress-allocated">Allocated: {summary.allocatedSheets}</span>
                    <span data-testid="text-progress-evaluated">Evaluated: {summary.evaluatedSheets}</span>
                  </div>
                  <Progress value={completion} data-testid="progress-completion" />
                </div>

                <div className="grid gap-2 rounded-xl border bg-muted/30 p-3" data-testid="panel-audit">
                  <div className="flex items-center gap-2 text-xs font-medium">
                    <Clock className="h-4 w-4 text-primary" /> Audit snapshot
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="rounded-lg border bg-card p-2" data-testid="stat-avg-time">
                      <div className="text-muted-foreground">Avg time / sheet</div>
                      <div className="font-mono text-sm text-foreground">{summary.avgTimeMin} min</div>
                    </div>
                    <div className="rounded-lg border bg-card p-2" data-testid="stat-pending">
                      <div className="text-muted-foreground">Pending (allocated)</div>
                      <div className="font-mono text-sm text-foreground">
                        {summary.allocatedSheets - summary.evaluatedSheets}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-5 shadow-[var(--shadow-sm)]" data-testid="card-next-actions">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <CalendarDays className="h-4 w-4 text-primary" /> Next actions
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 text-sm">
                <div className="rounded-xl border bg-card p-3" data-testid="todo-1">
                  <div className="font-medium">Allocate remaining bundles</div>
                  <div className="text-xs text-muted-foreground">108 sheets are uploaded but not allocated yet.</div>
                </div>
                <div className="rounded-xl border bg-card p-3" data-testid="todo-2">
                  <div className="font-medium">Review near-due teachers</div>
                  <div className="text-xs text-muted-foreground">2 teachers have deadlines in the next 48 hours.</div>
                </div>
                <Link href="/admin/upload-allocate">
                  <Button className="w-full group" data-testid="button-go-allocate">
                    Go to Upload & Allocate
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-12 shadow-[var(--shadow-sm)]" data-testid="card-workload">
            <CardHeader className="pb-2">
              <div className="text-sm font-medium" data-testid="text-workload-title">
                Teacher workload
              </div>
              <div className="text-xs text-muted-foreground" data-testid="text-workload-subtitle">
                Allocation status and completion per teacher (mock data).
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-xl border bg-card" data-testid="table-wrap">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Teacher</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead className="text-right">Allocated</TableHead>
                      <TableHead className="text-right">Evaluated</TableHead>
                      <TableHead>Deadline</TableHead>
                      <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {teacherRows.map((t) => {
                      const pct = Math.round((t.evaluated / t.allocated) * 100);
                      const status = pct >= 90 ? "On track" : pct >= 60 ? "In progress" : "At risk";
                      return (
                        <TableRow key={t.id} data-testid={`row-teacher-${t.id}`}>
                          <TableCell className="font-medium" data-testid={`text-teacher-${t.id}`}>
                            {t.name}
                          </TableCell>
                          <TableCell data-testid={`text-dept-${t.id}`}>{t.dept}</TableCell>
                          <TableCell className="text-right font-mono" data-testid={`text-alloc-${t.id}`}>
                            {t.allocated}
                          </TableCell>
                          <TableCell className="text-right font-mono" data-testid={`text-eval-${t.id}`}>
                            {t.evaluated}
                          </TableCell>
                          <TableCell data-testid={`text-due-${t.id}`}>{t.due}</TableCell>
                          <TableCell className="text-right">
                            <Badge
                              variant={status === "On track" ? "default" : status === "In progress" ? "secondary" : "destructive"}
                              data-testid={`badge-status-${t.id}`}
                            >
                              {status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  );
}
