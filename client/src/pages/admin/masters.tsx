import { useMemo, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Building2, GraduationCap, Layers, Plus, Trash2, ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

type CourseType = "UG" | "PG";

type Department = { id: string; code: string; name: string };
type Subject = {
  id: string;
  code: string;
  name: string;
  course: CourseType;
  year: string;
  sem: string;
  maxMarks: number;
  deptCode: string;
};

type StudentGroup = {
  id: string;
  name: string;
  deptCode: string;
  course: CourseType;
  year: string;
  sem: string;
  totalStudents: number;
};

export default function AdminMastersPage() {
  const [deptName, setDeptName] = useState("");
  const [deptCode, setDeptCode] = useState("");

  const [subCode, setSubCode] = useState("");
  const [subName, setSubName] = useState("");
  const [subCourse, setSubCourse] = useState<CourseType>("UG");
  const [subYear, setSubYear] = useState("2025-26");
  const [subSem, setSubSem] = useState("5");
  const [subMax, setSubMax] = useState("100");
  const [subDept, setSubDept] = useState("CSE");

  const [groupName, setGroupName] = useState("");
  const [groupDept, setGroupDept] = useState("CSE");
  const [groupCourse, setGroupCourse] = useState<CourseType>("UG");
  const [groupYear, setGroupYear] = useState("2025-26");
  const [groupSem, setGroupSem] = useState("5");
  const [groupTotal, setGroupTotal] = useState("60");

  const [departments, setDepartments] = useState<Department[]>(() => [
    { id: "d1", code: "CSE", name: "Computer Science & Engineering" },
    { id: "d2", code: "ECE", name: "Electronics & Communication" },
    { id: "d3", code: "ME", name: "Mechanical Engineering" },
  ]);

  const [subjects, setSubjects] = useState<Subject[]>(() => [
    {
      id: "s1",
      code: "CS501",
      name: "Compiler Design",
      course: "UG",
      year: "2025-26",
      sem: "5",
      maxMarks: 100,
      deptCode: "CSE",
    },
    {
      id: "s2",
      code: "EC401",
      name: "Digital Signal Processing",
      course: "UG",
      year: "2025-26",
      sem: "4",
      maxMarks: 100,
      deptCode: "ECE",
    },
  ]);

  const [groups, setGroups] = useState<StudentGroup[]>(() => [
    {
      id: "g1",
      name: "CSE-A",
      deptCode: "CSE",
      course: "UG",
      year: "2025-26",
      sem: "5",
      totalStudents: 60,
    },
    {
      id: "g2",
      name: "ECE-B",
      deptCode: "ECE",
      course: "UG",
      year: "2025-26",
      sem: "4",
      totalStudents: 58,
    },
  ]);

  const deptOptions = useMemo(() => departments.map((d) => d.code), [departments]);

  function addDepartment() {
    const code = deptCode.trim().toUpperCase();
    const name = deptName.trim();
    if (!code || !name) return;
    setDepartments((prev) => [{ id: `d${Date.now()}`, code, name }, ...prev]);
    setDeptCode("");
    setDeptName("");
  }

  function removeDepartment(id: string) {
    setDepartments((prev) => prev.filter((d) => d.id !== id));
  }

  function addSubject() {
    const code = subCode.trim().toUpperCase();
    const name = subName.trim();
    const maxMarks = Number(subMax);
    if (!code || !name || !Number.isFinite(maxMarks) || maxMarks <= 0) return;
    setSubjects((prev) => [
      {
        id: `s${Date.now()}`,
        code,
        name,
        course: subCourse,
        year: subYear,
        sem: subSem,
        maxMarks,
        deptCode: subDept,
      },
      ...prev,
    ]);
    setSubCode("");
    setSubName("");
  }

  function removeSubject(id: string) {
    setSubjects((prev) => prev.filter((s) => s.id !== id));
  }

  function addGroup() {
    const name = groupName.trim().toUpperCase();
    const totalStudents = Number(groupTotal);
    if (!name || !Number.isFinite(totalStudents) || totalStudents <= 0) return;
    setGroups((prev) => [
      {
        id: `g${Date.now()}`,
        name,
        deptCode: groupDept,
        course: groupCourse,
        year: groupYear,
        sem: groupSem,
        totalStudents,
      },
      ...prev,
    ]);
    setGroupName("");
  }

  function removeGroup(id: string) {
    setGroups((prev) => prev.filter((g) => g.id !== id));
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/70 backdrop-blur" data-testid="header-masters">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
          <div>
            <div className="font-serif text-lg tracking-tight" data-testid="text-masters-title">
              Academic Masters
            </div>
            <div className="text-xs text-muted-foreground" data-testid="text-masters-subtitle">
              Manage departments, subjects, and student groups (mock UI).\n            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/admin/dashboard">
              <Button variant="secondary" data-testid="button-back-admin">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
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
          transition={{ duration: 0.45 }}
        >
          <Card className="md:col-span-6 shadow-[var(--shadow-sm)]" data-testid="card-departments">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Building2 className="h-4 w-4 text-primary" /> Departments
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                <div className="grid gap-3 rounded-xl border bg-muted/25 p-3" data-testid="form-dept">
                  <div className="grid gap-2">
                    <Label htmlFor="dept-code">Department code</Label>
                    <Input
                      id="dept-code"
                      value={deptCode}
                      onChange={(e) => setDeptCode(e.target.value)}
                      placeholder="CSE"
                      data-testid="input-dept-code"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="dept-name">Department name</Label>
                    <Input
                      id="dept-name"
                      value={deptName}
                      onChange={(e) => setDeptName(e.target.value)}
                      placeholder="Computer Science & Engineering"
                      data-testid="input-dept-name"
                    />
                  </div>
                  <Button onClick={addDepartment} data-testid="button-add-dept">
                    <Plus className="mr-2 h-4 w-4" /> Add department
                  </Button>
                </div>

                <div className="rounded-xl border bg-card" data-testid="table-dept-wrap">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Code</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {departments.map((d) => (
                        <TableRow key={d.id} data-testid={`row-dept-${d.id}`}>
                          <TableCell className="font-mono" data-testid={`text-dept-code-${d.id}`}>
                            {d.code}
                          </TableCell>
                          <TableCell data-testid={`text-dept-name-${d.id}`}>{d.name}</TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => removeDepartment(d.id)}
                              data-testid={`button-remove-dept-${d.id}`}
                            >
                              <Trash2 className="mr-2 h-4 w-4" /> Remove
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-6 shadow-[var(--shadow-sm)]" data-testid="card-subjects">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <GraduationCap className="h-4 w-4 text-primary" /> Subjects
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                <div className="grid gap-3 rounded-xl border bg-muted/25 p-3" data-testid="form-subject">
                  <div className="grid gap-2">
                    <Label htmlFor="sub-code">Subject code</Label>
                    <Input
                      id="sub-code"
                      value={subCode}
                      onChange={(e) => setSubCode(e.target.value)}
                      placeholder="CS501"
                      data-testid="input-sub-code"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="sub-name">Subject name</Label>
                    <Input
                      id="sub-name"
                      value={subName}
                      onChange={(e) => setSubName(e.target.value)}
                      placeholder="Compiler Design"
                      data-testid="input-sub-name"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="grid gap-2">
                      <Label>Course</Label>
                      <Select value={subCourse} onValueChange={(v) => setSubCourse(v as CourseType)}>
                        <SelectTrigger data-testid="select-course">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="UG" data-testid="option-course-ug">UG</SelectItem>
                          <SelectItem value="PG" data-testid="option-course-pg">PG</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label>Department</Label>
                      <Select value={subDept} onValueChange={setSubDept}>
                        <SelectTrigger data-testid="select-sub-dept">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          {deptOptions.map((c) => (
                            <SelectItem key={c} value={c} data-testid={`option-sub-dept-${c}`}>
                              {c}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="grid gap-2">
                      <Label>Academic year</Label>
                      <Select value={subYear} onValueChange={setSubYear}>
                        <SelectTrigger data-testid="select-year">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2025-26" data-testid="option-year-2025">2025-26</SelectItem>
                          <SelectItem value="2024-25" data-testid="option-year-2024">2024-25</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label>Semester</Label>
                      <Select value={subSem} onValueChange={setSubSem}>
                        <SelectTrigger data-testid="select-sem">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          {Array.from({ length: 8 }, (_, i) => String(i + 1)).map((s) => (
                            <SelectItem key={s} value={s} data-testid={`option-sem-${s}`}>
                              {s}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="sub-max">Max marks</Label>
                      <Input
                        id="sub-max"
                        value={subMax}
                        onChange={(e) => setSubMax(e.target.value)}
                        placeholder="100"
                        inputMode="numeric"
                        data-testid="input-sub-max"
                      />
                    </div>
                  </div>

                  <Button onClick={addSubject} data-testid="button-add-subject">
                    <Plus className="mr-2 h-4 w-4" /> Add subject
                  </Button>
                </div>

                <div className="rounded-xl border bg-card" data-testid="table-subject-wrap">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Code</TableHead>
                        <TableHead>Subject</TableHead>
                        <TableHead>Course</TableHead>
                        <TableHead>Year</TableHead>
                        <TableHead>Sem</TableHead>
                        <TableHead className="text-right">Max</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {subjects.map((s) => (
                        <TableRow key={s.id} data-testid={`row-subject-${s.id}`}>
                          <TableCell className="font-mono" data-testid={`text-sub-code-${s.id}`}>
                            {s.code}
                          </TableCell>
                          <TableCell data-testid={`text-sub-name-${s.id}`}>{s.name}</TableCell>
                          <TableCell>
                            <Badge variant="secondary" data-testid={`badge-course-${s.id}`}>
                              {s.course}
                            </Badge>
                          </TableCell>
                          <TableCell data-testid={`text-sub-year-${s.id}`}>{s.year}</TableCell>
                          <TableCell data-testid={`text-sub-sem-${s.id}`}>{s.sem}</TableCell>
                          <TableCell className="text-right font-mono" data-testid={`text-sub-max-${s.id}`}>
                            {s.maxMarks}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => removeSubject(s.id)}
                              data-testid={`button-remove-sub-${s.id}`}
                            >
                              <Trash2 className="mr-2 h-4 w-4" /> Remove
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-12 shadow-[var(--shadow-sm)]" data-testid="card-groups">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Layers className="h-4 w-4 text-primary" /> Student groups
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                <div className="grid gap-3 rounded-xl border bg-muted/25 p-3" data-testid="form-group">
                  <div className="grid gap-2">
                    <Label htmlFor="group-name">Group name</Label>
                    <Input
                      id="group-name"
                      value={groupName}
                      onChange={(e) => setGroupName(e.target.value)}
                      placeholder="CSE-A"
                      data-testid="input-group-name"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
                    <div className="grid gap-2">
                      <Label>Department</Label>
                      <Select value={groupDept} onValueChange={setGroupDept}>
                        <SelectTrigger data-testid="select-group-dept">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          {deptOptions.map((c) => (
                            <SelectItem key={c} value={c} data-testid={`option-group-dept-${c}`}>
                              {c}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label>Course</Label>
                      <Select value={groupCourse} onValueChange={(v) => setGroupCourse(v as CourseType)}>
                        <SelectTrigger data-testid="select-group-course">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="UG" data-testid="option-group-course-ug">UG</SelectItem>
                          <SelectItem value="PG" data-testid="option-group-course-pg">PG</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label>Academic year</Label>
                      <Select value={groupYear} onValueChange={setGroupYear}>
                        <SelectTrigger data-testid="select-group-year">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2025-26" data-testid="option-group-year-2025">2025-26</SelectItem>
                          <SelectItem value="2024-25" data-testid="option-group-year-2024">2024-25</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label>Semester</Label>
                      <Select value={groupSem} onValueChange={setGroupSem}>
                        <SelectTrigger data-testid="select-group-sem">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          {Array.from({ length: 8 }, (_, i) => String(i + 1)).map((s) => (
                            <SelectItem key={s} value={s} data-testid={`option-group-sem-${s}`}>
                              {s}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="group-total">Total students</Label>
                      <Input
                        id="group-total"
                        value={groupTotal}
                        onChange={(e) => setGroupTotal(e.target.value)}
                        placeholder="60"
                        inputMode="numeric"
                        data-testid="input-group-total"
                      />
                    </div>
                  </div>

                  <Button onClick={addGroup} data-testid="button-add-group">
                    <Plus className="mr-2 h-4 w-4" /> Add group
                  </Button>

                  <div className="text-xs text-muted-foreground" data-testid="text-group-note">
                    Note: In the full system, groups are used to validate expected sheet counts.
                  </div>
                </div>

                <Separator />

                <div className="rounded-xl border bg-card" data-testid="table-group-wrap">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Group</TableHead>
                        <TableHead>Dept</TableHead>
                        <TableHead>Course</TableHead>
                        <TableHead>Year</TableHead>
                        <TableHead>Sem</TableHead>
                        <TableHead className="text-right">Students</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {groups.map((g) => (
                        <TableRow key={g.id} data-testid={`row-group-${g.id}`}>
                          <TableCell className="font-mono" data-testid={`text-group-name-${g.id}`}>
                            {g.name}
                          </TableCell>
                          <TableCell data-testid={`text-group-dept-${g.id}`}>{g.deptCode}</TableCell>
                          <TableCell>
                            <Badge variant="secondary" data-testid={`badge-group-course-${g.id}`}>
                              {g.course}
                            </Badge>
                          </TableCell>
                          <TableCell data-testid={`text-group-year-${g.id}`}>{g.year}</TableCell>
                          <TableCell data-testid={`text-group-sem-${g.id}`}>{g.sem}</TableCell>
                          <TableCell className="text-right font-mono" data-testid={`text-group-total-${g.id}`}>
                            {g.totalStudents}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => removeGroup(g.id)}
                              data-testid={`button-remove-group-${g.id}`}
                            >
                              <Trash2 className="mr-2 h-4 w-4" /> Remove
                            </Button>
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
