import { useMemo, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, CalendarClock, FileUp, Layers3, UserPlus, CheckCircle2, Clock } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

type UploadBundle = {
  id: string;
  subject: string;
  group: string;
  totalSheets: number;
  uploaded: number;
};

type AllocationRow = {
  id: string;
  teacher: string;
  subject: string;
  bundleSize: number;
  deadline: string;
  status: "Not started" | "In progress" | "Completed";
};

export default function AdminUploadAllocatePage() {
  const [subject, setSubject] = useState("CS501 - Compiler Design");
  const [group, setGroup] = useState("CSE-A");
  const [teacher, setTeacher] = useState("Dr. A. Kumar");
  const [deadline, setDeadline] = useState("2026-02-03");
  const [bundleSize, setBundleSize] = useState("12");

  const uploads = useMemo<UploadBundle[]>(
    () => [
      { id: "u1", subject: "CS501 - Compiler Design", group: "CSE-A", totalSheets: 60, uploaded: 60 },
      { id: "u2", subject: "EC401 - DSP", group: "ECE-B", totalSheets: 58, uploaded: 48 },
      { id: "u3", subject: "ME303 - Thermodynamics", group: "ME-A", totalSheets: 60, uploaded: 60 },
    ],
    [],
  );

  const [allocations, setAllocations] = useState<AllocationRow[]>(() => [
    {
      id: "a1",
      teacher: "Dr. A. Kumar",
      subject: "CS501 - Compiler Design",
      bundleSize: 12,
      deadline: "Feb 03, 2026",
      status: "In progress",
    },
    {
      id: "a2",
      teacher: "Ms. R. Priya",
      subject: "EC401 - DSP",
      bundleSize: 10,
      deadline: "Feb 01, 2026",
      status: "Completed",
    },
    {
      id: "a3",
      teacher: "Mr. S. Naveen",
      subject: "ME303 - Thermodynamics",
      bundleSize: 12,
      deadline: "Feb 05, 2026",
      status: "Not started",
    },
  ]);

  function addAllocation() {
    const size = Number(bundleSize);
    if (!Number.isFinite(size) || size <= 0) return;

    const prettyDeadline = new Date(deadline + "T00:00:00").toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "2-digit",
    });

    setAllocations((prev) => [
      {
        id: `a${Date.now()}`,
        teacher,
        subject,
        bundleSize: size,
        deadline: prettyDeadline,
        status: "Not started",
      },
      ...prev,
    ]);
  }

  const uploadPct = (u: UploadBundle) => Math.round((u.uploaded / u.totalSheets) * 100);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/70 backdrop-blur" data-testid="header-upload-allocate">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
          <div>
            <div
              className="font-serif text-lg tracking-tight"
              data-testid="text-upload-allocate-title"
            >
              Upload & Allocate
            </div>
            <div className="text-xs text-muted-foreground" data-testid="text-upload-allocate-subtitle">
              Upload scanned sheets per subject and allocate bundles to teachers with deadlines.
            </div>
          </div>

          <Link href="/admin/dashboard">
            <Button variant="secondary" data-testid="button-back-dashboard">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back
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
          <Card className="md:col-span-5 shadow-[var(--shadow-sm)]" data-testid="card-upload">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <FileUp className="h-4 w-4 text-primary" /> Upload scans
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                <div className="grid gap-2">
                  <Label>Subject</Label>
                  <Select value={subject} onValueChange={setSubject}>
                    <SelectTrigger data-testid="select-upload-subject">
                      <SelectValue placeholder="Select subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CS501 - Compiler Design" data-testid="option-sub-cs501">
                        CS501 - Compiler Design
                      </SelectItem>
                      <SelectItem value="EC401 - DSP" data-testid="option-sub-ec401">
                        EC401 - DSP
                      </SelectItem>
                      <SelectItem value="ME303 - Thermodynamics" data-testid="option-sub-me303">
                        ME303 - Thermodynamics
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-2">
                  <Label>Student group</Label>
                  <Select value={group} onValueChange={setGroup}>
                    <SelectTrigger data-testid="select-upload-group">
                      <SelectValue placeholder="Select group" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CSE-A" data-testid="option-group-cse-a">
                        CSE-A
                      </SelectItem>
                      <SelectItem value="ECE-B" data-testid="option-group-ece-b">
                        ECE-B
                      </SelectItem>
                      <SelectItem value="ME-A" data-testid="option-group-me-a">
                        ME-A
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="file-upload">Scanned bundle (PDF/images)</Label>
                  <Input id="file-upload" type="file" data-testid="input-upload-file" />
                  <div className="text-xs text-muted-foreground" data-testid="text-upload-note">
                    Mock upload only in this prototype. In the full app, files are stored securely and
                    linked to subject + group.
                  </div>
                </div>

                <Button data-testid="button-upload">
                  <FileUp className="mr-2 h-4 w-4" /> Upload
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-7 shadow-[var(--shadow-sm)]" data-testid="card-allocate">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <UserPlus className="h-4 w-4 text-primary" /> Allocate bundles
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                <div className="grid gap-2">
                  <Label>Teacher</Label>
                  <Select value={teacher} onValueChange={setTeacher}>
                    <SelectTrigger data-testid="select-alloc-teacher">
                      <SelectValue placeholder="Select teacher" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Dr. A. Kumar" data-testid="option-teacher-kumar">
                        Dr. A. Kumar
                      </SelectItem>
                      <SelectItem value="Ms. R. Priya" data-testid="option-teacher-priya">
                        Ms. R. Priya
                      </SelectItem>
                      <SelectItem value="Mr. S. Naveen" data-testid="option-teacher-naveen">
                        Mr. S. Naveen
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-2">
                  <Label>Subject</Label>
                  <Select value={subject} onValueChange={setSubject}>
                    <SelectTrigger data-testid="select-alloc-subject">
                      <SelectValue placeholder="Select subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CS501 - Compiler Design" data-testid="option-alloc-cs501">
                        CS501 - Compiler Design
                      </SelectItem>
                      <SelectItem value="EC401 - DSP" data-testid="option-alloc-ec401">
                        EC401 - DSP
                      </SelectItem>
                      <SelectItem value="ME303 - Thermodynamics" data-testid="option-alloc-me303">
                        ME303 - Thermodynamics
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="alloc-size">Bundle size</Label>
                  <Input
                    id="alloc-size"
                    value={bundleSize}
                    onChange={(e) => setBundleSize(e.target.value)}
                    inputMode="numeric"
                    placeholder="12"
                    data-testid="input-alloc-size"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="alloc-deadline">Deadline</Label>
                  <Input
                    id="alloc-deadline"
                    type="date"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    data-testid="input-alloc-deadline"
                  />
                </div>

                <Button onClick={addAllocation} className="group" data-testid="button-add-allocation">
                  <Layers3 className="mr-2 h-4 w-4" /> Create allocation
                  <CalendarClock className="ml-2 h-4 w-4 opacity-80" />
                </Button>

                <div className="rounded-xl border bg-muted/25 p-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2 font-medium text-foreground" data-testid="text-rule-title">
                    Allocation rules (prototype)
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-5" data-testid="list-rules">
                    <li data-testid="rule-1">A sheet can be allocated once (no duplicates).</li>
                    <li data-testid="rule-2">Deadlines are visible in the teacher dashboard.</li>
                    <li data-testid="rule-3">Evaluation time is captured per sheet.</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-12 shadow-[var(--shadow-sm)]" data-testid="card-uploads-status">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Clock className="h-4 w-4 text-primary" /> Upload status
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                <div className="rounded-xl border bg-card" data-testid="table-uploads">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Subject</TableHead>
                        <TableHead>Group</TableHead>
                        <TableHead className="text-right">Total</TableHead>
                        <TableHead className="text-right">Uploaded</TableHead>
                        <TableHead className="text-right">Progress</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {uploads.map((u) => (
                        <TableRow key={u.id} data-testid={`row-upload-${u.id}`}>
                          <TableCell data-testid={`text-upload-subject-${u.id}`}>{u.subject}</TableCell>
                          <TableCell data-testid={`text-upload-group-${u.id}`}>{u.group}</TableCell>
                          <TableCell className="text-right font-mono" data-testid={`text-upload-total-${u.id}`}>
                            {u.totalSheets}
                          </TableCell>
                          <TableCell className="text-right font-mono" data-testid={`text-uploaded-${u.id}`}>
                            {u.uploaded}
                          </TableCell>
                          <TableCell className="text-right" data-testid={`cell-upload-progress-${u.id}`}>
                            <div className="flex items-center justify-end gap-3">
                              <Progress value={uploadPct(u)} className="w-40" data-testid={`progress-upload-${u.id}`} />
                              <Badge variant={uploadPct(u) === 100 ? "default" : "secondary"} data-testid={`badge-upload-${u.id}`}>
                                {uploadPct(u)}%
                              </Badge>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                <div className="rounded-xl border bg-card" data-testid="table-allocations">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Teacher</TableHead>
                        <TableHead>Subject</TableHead>
                        <TableHead className="text-right">Bundle</TableHead>
                        <TableHead>Deadline</TableHead>
                        <TableHead className="text-right">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {allocations.map((a) => (
                        <TableRow key={a.id} data-testid={`row-alloc-${a.id}`}>
                          <TableCell className="font-medium" data-testid={`text-alloc-teacher-${a.id}`}>
                            {a.teacher}
                          </TableCell>
                          <TableCell data-testid={`text-alloc-subject-${a.id}`}>{a.subject}</TableCell>
                          <TableCell className="text-right font-mono" data-testid={`text-alloc-bundle-${a.id}`}>
                            {a.bundleSize}
                          </TableCell>
                          <TableCell data-testid={`text-alloc-deadline-${a.id}`}>{a.deadline}</TableCell>
                          <TableCell className="text-right">
                            <Badge
                              variant={a.status === "Completed" ? "default" : a.status === "In progress" ? "secondary" : "destructive"}
                              data-testid={`badge-alloc-status-${a.id}`}
                            >
                              {a.status === "Completed" ? (
                                <span className="inline-flex items-center gap-2">
                                  <CheckCircle2 className="h-4 w-4" /> Completed
                                </span>
                              ) : a.status === "In progress" ? (
                                <span className="inline-flex items-center gap-2">
                                  <Clock className="h-4 w-4" /> In progress
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-2">
                                  <Clock className="h-4 w-4" /> Not started
                                </span>
                              )}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  );
}
