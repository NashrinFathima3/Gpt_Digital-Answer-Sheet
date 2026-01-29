import { useMemo } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { BookOpenCheck, Clock, FileText, ArrowRight, CalendarClock } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Assignment = {
  allocationId: string;
  subject: string;
  group: string;
  totalSheets: number;
  evaluated: number;
  deadline: string;
};

export default function TeacherDashboardPage() {
  const assignments = useMemo<Assignment[]>(
    () => [
      {
        allocationId: "a1",
        subject: "CS501 - Compiler Design",
        group: "CSE-A",
        totalSheets: 12,
        evaluated: 5,
        deadline: "Feb 03, 2026",
      },
      {
        allocationId: "a3",
        subject: "ME303 - Thermodynamics",
        group: "ME-A",
        totalSheets: 12,
        evaluated: 0,
        deadline: "Feb 05, 2026",
      },
    ],
    [],
  );

  const total = assignments.reduce((acc, a) => acc + a.totalSheets, 0);
  const done = assignments.reduce((acc, a) => acc + a.evaluated, 0);
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/70 backdrop-blur" data-testid="header-teacher">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
          <div>
            <div className="font-serif text-lg tracking-tight" data-testid="text-teacher-title">
              Teacher Dashboard
            </div>
            <div className="text-xs text-muted-foreground" data-testid="text-teacher-subtitle">
              Your assigned bundles, deadlines, and completion stats.
            </div>
          </div>

          <Link href="/login">
            <Button variant="secondary" data-testid="button-logout">
              Logout
            </Button>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 md:px-6">
        <motion.div
          className="grid gap-4 md:grid-cols-12"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <Card className="md:col-span-5 shadow-[var(--shadow-sm)]" data-testid="card-teacher-progress">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <BookOpenCheck className="h-4 w-4 text-primary" /> Overall completion
                </div>
                <Badge variant="secondary" data-testid="badge-teacher-overall">
                  {pct}%
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                <Progress value={pct} data-testid="progress-teacher-overall" />
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-xl border bg-card p-3" data-testid="stat-teacher-total">
                    <div className="text-muted-foreground">Total sheets</div>
                    <div className="font-mono text-lg text-foreground">{total}</div>
                  </div>
                  <div className="rounded-xl border bg-card p-3" data-testid="stat-teacher-done">
                    <div className="text-muted-foreground">Evaluated</div>
                    <div className="font-mono text-lg text-foreground">{done}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-7 shadow-[var(--shadow-sm)]" data-testid="card-teacher-deadlines">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <CalendarClock className="h-4 w-4 text-primary" /> Deadlines
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {assignments.map((a) => (
                  <div
                    key={a.allocationId}
                    className="rounded-xl border bg-card p-3"
                    data-testid={`card-deadline-${a.allocationId}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-medium" data-testid={`text-deadline-subject-${a.allocationId}`}>
                          {a.subject}
                        </div>
                        <div className="text-xs text-muted-foreground" data-testid={`text-deadline-group-${a.allocationId}`}>
                          {a.group}
                        </div>
                      </div>
                      <Badge variant="secondary" data-testid={`badge-deadline-${a.allocationId}`}>
                        {a.deadline}
                      </Badge>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="text-xs text-muted-foreground" data-testid={`text-deadline-progress-${a.allocationId}`}>
                        {a.evaluated} / {a.totalSheets} evaluated
                      </div>
                      <Link href={`/teacher/evaluate/${a.allocationId}`}>
                        <Button size="sm" className="group" data-testid={`button-open-eval-${a.allocationId}`}>
                          Open\n                          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-12 shadow-[var(--shadow-sm)]" data-testid="card-teacher-table">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <FileText className="h-4 w-4 text-primary" /> Assigned bundles
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-xl border bg-card" data-testid="table-assignments">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Subject</TableHead>
                      <TableHead>Group</TableHead>
                      <TableHead className="text-right">Sheets</TableHead>
                      <TableHead className="text-right">Done</TableHead>
                      <TableHead>Deadline</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {assignments.map((a) => {
                      const p = Math.round((a.evaluated / a.totalSheets) * 100);
                      return (
                        <TableRow key={a.allocationId} data-testid={`row-assign-${a.allocationId}`}>
                          <TableCell className="font-medium" data-testid={`text-subject-${a.allocationId}`}>
                            {a.subject}
                          </TableCell>
                          <TableCell data-testid={`text-group-${a.allocationId}`}>{a.group}</TableCell>
                          <TableCell className="text-right font-mono" data-testid={`text-total-${a.allocationId}`}>
                            {a.totalSheets}
                          </TableCell>
                          <TableCell className="text-right font-mono" data-testid={`text-done-${a.allocationId}`}>
                            {a.evaluated}
                          </TableCell>
                          <TableCell data-testid={`text-deadline-${a.allocationId}`}>{a.deadline}</TableCell>
                          <TableCell className="text-right">
                            <Link href={`/teacher/evaluate/${a.allocationId}`}>
                              <Button size="sm" className="group" data-testid={`button-evaluate-${a.allocationId}`}>
                                Evaluate
                                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                              </Button>
                            </Link>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>

              <div className="mt-3 rounded-xl border bg-muted/25 p-3 text-xs text-muted-foreground" data-testid="panel-rules-teacher">
                <div className="flex items-center gap-2 font-medium text-foreground">
                  <Clock className="h-4 w-4 text-primary" /> Rules
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li data-testid="teacher-rule-1">Marks cannot exceed max marks.</li>
                  <li data-testid="teacher-rule-2">Low/zero marks require justification.</li>
                  <li data-testid="teacher-rule-3">Once submitted, sheets are marked evaluated.</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  );
}
