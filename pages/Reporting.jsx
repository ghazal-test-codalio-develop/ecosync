import React from "react";
import { Badge, Button, Card, CardBody, CardHeader, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";

export default function Reporting() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section>
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
  {/* Templates Grid */}
  <div className="lg:col-span-1 grid grid-cols-1 gap-4">
  {["CSRD", "SEC", "Custom"].map((t, i) => (
  <Card key={i} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
  <CardHeader className="p-5 flex items-center justify-between">
  <h4 className="text-[var(--color-text)] font-semibold">{t} Template</h4>
  <Badge color="primary" content="New"/>
  </CardHeader>
  <CardBody className="px-5 pb-5 pt-0">
  <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Use template</Button>
  </CardBody>
  </Card>
  ))}
  </div>

  {/* Generated Reports Table */}
  <Card className="lg:col-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl overflow-hidden">
  <CardHeader className="p-5 flex items-center justify-between">
  <h4 className="text-[var(--color-text)] font-semibold">Generated Reports</h4>
  <Button size="sm" className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]">Refresh</Button>
  </CardHeader>
  <CardBody className="p-0">
  <Table aria-label="Generated reports" className="bg-transparent">
  <TableHeader>
  <TableColumn className="text-[var(--color-text)]">NAME</TableColumn>
  <TableColumn className="text-[var(--color-text)]">DATE</TableColumn>
  <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
  <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
  </TableHeader>
  <TableBody>
  {[
  {n: 'CSRD Q2', d: '2026-02-10', s: 'Ready'},
  {n: 'SEC 10-K ESG', d: '2026-01-28', s: 'Ready'}
  ].map((r, i) => (
  <TableRow key={i}>
  <TableCell className="text-[var(--color-text)]">{r.n}</TableCell>
  <TableCell className="text-[var(--color-text)]">{r.d}</TableCell>
  <TableCell className="text-[var(--color-text)]"><Badge color="success">{r.s}</Badge></TableCell>
  <TableCell className="text-[var(--color-text)]">
  <div className="flex gap-2">
  <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Download</Button>
  <Button size="sm" className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]">Share</Button>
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
