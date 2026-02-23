import React from "react";
import { Badge, Button, Card, CardBody, CardHeader, Chip, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";

export default function Actions() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section>
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
  {/* Campaign Overview */}
  <Card className="lg:col-span-1 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
  <CardHeader className="p-5 flex items-center justify-between">
  <h4 className="text-[var(--color-text)] font-semibold">Campaigns</h4>
  <Chip className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">3 active</Chip>
  </CardHeader>
  <CardBody className="px-5 pb-5 pt-0 space-y-3">
  <p className="text-sm text-[var(--color-text)]/80">Drive measurable outcomes with targeted nudges.</p>
  <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Create campaign</Button>
  </CardBody>
  </Card>

  {/* Active Nudges */}
  <Card className="lg:col-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl overflow-hidden">
  <CardHeader className="p-5 flex items-center justify-between">
  <h4 className="text-[var(--color-text)] font-semibold">Active Nudges</h4>
  <Button size="sm" className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]">Pause all</Button>
  </CardHeader>
  <CardBody className="p-0">
  <Table aria-label="Active nudges" className="bg-transparent">
  <TableHeader>
  <TableColumn className="text-[var(--color-text)]">NAME</TableColumn>
  <TableColumn className="text-[var(--color-text)]">AUDIENCE</TableColumn>
  <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
  <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
  </TableHeader>
  <TableBody>
  {[
  {n: 'Reduce idle time', a: 'Ops', s: 'Running'},
  {n: 'Optimize HVAC', a: 'Facilities', s: 'Running'}
  ].map((r, i) => (
  <TableRow key={i}>
  <TableCell className="text-[var(--color-text)]">{r.n}</TableCell>
  <TableCell className="text-[var(--color-text)]">{r.a}</TableCell>
  <TableCell className="text-[var(--color-text)]"><Badge color="success">{r.s}</Badge></TableCell>
  <TableCell className="text-[var(--color-text)]">
  <div className="flex gap-2">
  <Button size="sm" className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]">Pause</Button>
  <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">View</Button>
  </div>
  </TableCell>
  </TableRow>
  ))}
  </TableBody>
  </Table>
  </CardBody>
  </Card>

  {/* Tasks List */}
  <Card className="lg:col-span-3 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl overflow-hidden">
  <CardHeader className="p-5 flex items-center justify-between">
  <h4 className="text-[var(--color-text)] font-semibold">Tasks</h4>
  <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">New task</Button>
  </CardHeader>
  <CardBody className="p-0">
  <Table aria-label="Tasks" className="bg-transparent">
  <TableHeader>
  <TableColumn className="text-[var(--color-text)]">TASK</TableColumn>
  <TableColumn className="text-[var(--color-text)]">OWNER</TableColumn>
  <TableColumn className="text-[var(--color-text)]">DUE</TableColumn>
  <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
  </TableHeader>
  <TableBody>
  {[
  {t: 'Scope 3 review', o: 'Mia', d: 'Fri'},
  {t: 'Energy audit', o: 'Liam', d: 'Next Mon'}
  ].map((r, i) => (
  <TableRow key={i}>
  <TableCell className="text-[var(--color-text)]">{r.t}</TableCell>
  <TableCell className="text-[var(--color-text)]">{r.o}</TableCell>
  <TableCell className="text-[var(--color-text)]">{r.d}</TableCell>
  <TableCell className="text-[var(--color-text)]">
  <div className="flex gap-2">
  <Button size="sm" className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]">Complete</Button>
  <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">View</Button>
  </div>
  </TableCell>
  </TableRow>
  ))}
  </TableBody>
  </Table>
  </CardBody>
  </Card>
  </div>
  </section>
      </div>
    </div>
  );
}
