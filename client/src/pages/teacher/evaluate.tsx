import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useRoute } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  Timer,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

type Sheet = {
  id: string;
  rollNo: string;
  fileName: string;
  maxMarks: number;
};

type EvalState = {
  marks: string;
  justification: string;
  startedAtMs: number;
  elapsedMs: number;
  submitted: boolean;
  submittedAt?: string;
};

function formatMs(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, "0")}`;
}

export default function TeacherEvaluatePage() {
  const { toast } = useToast();
  const [, params] = useRoute("/teacher/evaluate/:allocationId");
  const allocationId = params?.allocationId || "a1";

  const allocation = useMemo(
    () => ({
      allocationId,
      subject: allocationId === "a3" ? "ME303 - Thermodynamics" : "CS501 - Compiler Design",
      group: allocationId === "a3" ? "ME-A" : "CSE-A",
      maxMarks: 100,
      deadline: allocationId === "a3" ? "Feb 05, 2026" : "Feb 03, 2026",
      teacher: "Teacher",
    }),
    [allocationId],
  );

  const sheets = useMemo<Sheet[]>(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: `${allocationId}-sheet-${i + 1}`,
        rollNo: `22${allocationId.toUpperCase()}${String(i + 1).padStart(2, "0")}`,
        fileName: `AnswerSheet_${allocation.subject.replace(/\s+/g, "_")}_${i + 1}.pdf`,
        maxMarks: allocation.maxMarks,
      })),
    [allocationId, allocation.maxMarks, allocation.subject],
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const active = sheets[activeIndex];

  const [evals, setEvals] = useState<Record<string, EvalState>>(() => {
    const initial: Record<string, EvalState> = {};
    for (const s of sheets) {
      initial[s.id] = {
        marks: "",
        justification: "",
        startedAtMs: Date.now(),
        elapsedMs: 0,
        submitted: false,
      };
    }
    return initial;
  });

  const tickRef = useRef<number | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      setEvals((prev) => {
        const cur = prev[active.id];
        if (!cur || cur.submitted) return prev;
        return {
          ...prev,
          [active.id]: { ...cur, elapsedMs: Date.now() - cur.startedAtMs },
        };
      });
    }, 1000);

    tickRef.current = id;
    return () => {
      window.clearInterval(id);
      tickRef.current = null;
    };
  }, [active.id]);

  useEffect(() => {
    setEvals((prev) => {
      const cur = prev[active.id];
      if (!cur) return prev;
      if (cur.startedAtMs) return prev;
      return { ...prev, [active.id]: { ...cur, startedAtMs: Date.now() } };
    });
  }, [active.id]);

  const completed = Object.values(evals).filter((e) => e.submitted).length;
  const total = sheets.length;
  const pct = Math.round((completed / total) * 100);

  function setMarks(value: string) {
    setEvals((prev) => ({
      ...prev,
      [active.id]: { ...prev[active.id], marks: value },
    }));
  }

  function setJustification(value: string) {
    setEvals((prev) => ({
      ...prev,
      [active.id]: { ...prev[active.id], justification: value },
    }));
  }

  function go(delta: number) {
    setActiveIndex((i) => Math.min(Math.max(0, i + delta), total - 1));
  }

  function validateCurrent() {
    const cur = evals[active.id];
    if (!cur) return { ok: false, message: "Invalid sheet" };
    if (cur.submitted) return { ok: false, message: "This sheet is already evaluated." };

    const marksNum = Number(cur.marks);
    if (!Number.isFinite(marksNum)) return { ok: false, message: "Enter valid marks." };
    if (marksNum < 0) return { ok: false, message: "Marks cannot be negative." };
    if (marksNum > active.maxMarks) return { ok: false, message: `Marks cannot exceed ${active.maxMarks}.` };

    const lowThreshold = Math.max(0, Math.floor(active.maxMarks * 0.2));
    const needsJustification = marksNum === 0 || marksNum <= lowThreshold;
    if (needsJustification && cur.justification.trim().length < 10) {
      return {
        ok: false,
        message: "Justification is required for low/zero marks (min 10 characters).",
      };
    }

    return { ok: true as const };
  }

  function submitCurrent() {
    const v = validateCurrent();
    if (!v.ok) {
      toast({ title: "Cannot submit", description: v.message, variant: "destructive" });
      return;
    }

    setEvals((prev) => {
      const cur = prev[active.id];
      const submittedAt = new Date().toLocaleString();
      return {
        ...prev,
        [active.id]: {
          ...cur,
          submitted: true,
          submittedAt,
          elapsedMs: cur.submitted ? cur.elapsedMs : Date.now() - cur.startedAtMs,
        },
      };
    });

    toast({
      title: "Evaluation saved",
      description: `Sheet ${activeIndex + 1} marked evaluated.`,
    });

    if (activeIndex < total - 1) go(1);
  }

  const cur = evals[active.id];
  const marksNum = Number(cur?.marks);
  const lowThreshold = Math.max(0, Math.floor(active.maxMarks * 0.2));
  const showJustification =
    cur && !cur.submitted && Number.isFinite(marksNum) && (marksNum === 0 || marksNum <= lowThreshold);

  const isOver = Number.isFinite(marksNum) && marksNum > active.maxMarks;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/70 backdrop-blur" data-testid="header-evaluate">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
          <div className="flex items-center gap-3">
            <Link href="/teacher/dashboard">
              <Button variant="secondary" data-testid="button-back-teacher">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
            </Link>
            <div>
              <div className="font-serif text-lg tracking-tight" data-testid="text-eval-title">
                Evaluation
              </div>
              <div className="text-xs text-muted-foreground" data-testid="text-eval-subtitle">
                {allocation.subject} \u2022 {allocation.group} \u2022 Deadline {allocation.deadline}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="secondary" data-testid="badge-eval-progress">
              {completed}/{total} evaluated
            </Badge>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 md:px-6">
        <motion.div
          className="grid gap-4 md:grid-cols-12"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <Card className="md:col-span-7 shadow-[var(--shadow-sm)]" data-testid="card-viewer">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <FileText className="h-4 w-4 text-primary" /> Sheet viewer
                </div>
                <Badge variant={cur?.submitted ? "default" : "secondary"} data-testid="badge-sheet-status">
                  {cur?.submitted ? (
                    <span className="inline-flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4" /> Evaluated
                    </span>
                  ) : (
                    "Pending"
                  )}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                <div className="rounded-xl border bg-muted/25 p-3 text-xs" data-testid="panel-sheet-meta">
                  <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
                    <div data-testid="text-rollno">
                      <div className="text-muted-foreground">Roll no</div>
                      <div className="font-mono text-foreground">{active.rollNo}</div>
                    </div>
                    <div data-testid="text-file">
                      <div className="text-muted-foreground">File</div>
                      <div className="truncate font-mono text-foreground">{active.fileName}</div>
                    </div>
                    <div data-testid="text-max">
                      <div className="text-muted-foreground">Max</div>
                      <div className="font-mono text-foreground">{active.maxMarks}</div>
                    </div>
                    <div data-testid="text-timer">
                      <div className="text-muted-foreground">Time</div>
                      <div className="inline-flex items-center gap-2 font-mono text-foreground">
                        <Timer className="h-4 w-4 text-primary" /> {formatMs(cur?.elapsedMs ?? 0)}
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className="relative aspect-[4/5] overflow-hidden rounded-xl border bg-[linear-gradient(180deg,hsl(var(--background)),hsl(var(--muted)/0.45))]"
                  data-testid="viewer-frame"
                >
                  <div className="absolute inset-0 grid place-items-center">
                    <div className="max-w-sm rounded-2xl border bg-card/80 p-4 text-center shadow-[var(--shadow-sm)] backdrop-blur">
                      <div className="text-sm font-medium" data-testid="text-viewer-placeholder-title">
                        Scanned answer sheet preview
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground" data-testid="text-viewer-placeholder-desc">
                        In the full app, this area shows the PDF/images with pan/zoom.
                      </div>
                      <div className="mt-3 rounded-xl border bg-muted/30 p-3 text-left text-xs">
                        <div className="font-medium">Suggested viewer controls</div>
                        <ul className="mt-2 list-disc space-y-1 pl-5">
                          <li>Zoom in/out</li>
                          <li>Rotate pages</li>
                          <li>Page thumbnails</li>
                          <li>Keyboard navigation</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="absolute left-3 top-3 rounded-lg border bg-card px-2 py-1 text-xs" data-testid="badge-sheet-index">
                    Sheet {activeIndex + 1} of {total}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2" data-testid="row-nav">
                  <Button
                    variant="secondary"
                    onClick={() => go(-1)}
                    disabled={activeIndex === 0}
                    data-testid="button-prev"
                  >
                    <ChevronLeft className="mr-2 h-4 w-4" /> Previous
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => go(1)}
                    disabled={activeIndex === total - 1}
                    data-testid="button-next"
                  >
                    Next <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-5 shadow-[var(--shadow-sm)]" data-testid="card-entry">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium" data-testid="text-entry-title">
                  Marks entry
                </div>
                <Badge variant="secondary" data-testid="badge-max-marks">
                  Max {active.maxMarks}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                <div className="grid gap-2">
                  <label className="text-sm font-medium" htmlFor="marks">
                    Marks
                  </label>
                  <Input
                    id="marks"
                    value={cur?.marks ?? ""}
                    onChange={(e) => setMarks(e.target.value)}
                    inputMode="numeric"
                    placeholder="e.g., 78"
                    disabled={cur?.submitted}
                    data-testid="input-marks"
                  />
                  {isOver ? (
                    <div className="flex items-center gap-2 text-xs text-destructive" data-testid="error-over-max">
                      <AlertTriangle className="h-4 w-4" /> Cannot exceed {active.maxMarks}
                    </div>
                  ) : null}
                </div>

                {showJustification ? (
                  <div className="grid gap-2" data-testid="field-justification">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium" htmlFor="justification">
                        Justification (required)
                      </label>
                      <Badge variant="secondary" data-testid="badge-justification-trigger">
                        Low/zero marks
                      </Badge>
                    </div>
                    <Textarea
                      id="justification"
                      value={cur?.justification ?? ""}
                      onChange={(e) => setJustification(e.target.value)}
                      placeholder="Brief reason for low/zero marks (min 10 characters)"
                      disabled={cur?.submitted}
                      data-testid="input-justification"
                    />
                  </div>
                ) : (
                  <div className="rounded-xl border bg-muted/25 p-3 text-xs text-muted-foreground" data-testid="hint-justification">
                    Justification becomes mandatory when marks are 0 or \u2264 {lowThreshold}.
                  </div>
                )}

                <Separator />

                <div className="grid gap-2" data-testid="panel-audit">
                  <div className="text-xs font-medium">Audit</div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="rounded-xl border bg-card p-3" data-testid="audit-time">
                      <div className="text-muted-foreground">Time on this sheet</div>
                      <div className="font-mono text-foreground">{formatMs(cur?.elapsedMs ?? 0)}</div>
                    </div>
                    <div className="rounded-xl border bg-card p-3" data-testid="audit-status">
                      <div className="text-muted-foreground">Status</div>
                      <div className="font-mono text-foreground">{cur?.submitted ? "Evaluated" : "Pending"}</div>
                    </div>
                  </div>
                  {cur?.submittedAt ? (
                    <div className="rounded-xl border bg-card p-3 text-xs" data-testid="audit-submitted">
                      <div className="text-muted-foreground">Evaluated on</div>
                      <div className="font-mono text-foreground">{cur.submittedAt}</div>
                    </div>
                  ) : null}
                </div>

                <Button
                  onClick={submitCurrent}
                  disabled={cur?.submitted}
                  className="group"
                  data-testid="button-submit-evaluation"
                >
                  <CheckCircle2 className="mr-2 h-4 w-4" /> Submit evaluation
                </Button>

                <Link href="/teacher/dashboard">
                  <Button variant="secondary" data-testid="button-back-dashboard">
                    Back to dashboard
                  </Button>
                </Link>

                <div className="rounded-xl border bg-muted/25 p-3 text-xs text-muted-foreground" data-testid="note-prototype">
                  Prototype note: Data is stored in memory only. In the full system, evaluations are
                  persisted securely and double evaluation is enforced server-side.
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-12 shadow-[var(--shadow-xs)]" data-testid="card-progress-footer">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm">
                  <div className="font-medium" data-testid="text-footer-title">
                    Bundle progress
                  </div>
                  <div className="text-xs text-muted-foreground" data-testid="text-footer-sub">
                    Prevents double evaluation by locking submitted sheets in this bundle.
                  </div>
                </div>
                <Badge variant="secondary" data-testid="badge-footer-pct">
                  {pct}%
                </Badge>
              </div>
              <div className="mt-3" data-testid="footer-progress-bar">
                <Progress value={pct} />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  );
}
