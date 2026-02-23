import React from "react";
import { Badge, Button, Card, CardBody, CardHeader, Chip, Progress, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";

export default function Datamanagement() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section>
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
  {/* Connectors Summary */}
  <Card className="lg:col-span-1 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
  <CardHeader className="p-5 flex items-center justify-between">
  <h4 className="text-[var(--color-text)] font-semibold">Connectors</h4>
  <Badge color="success" content="24">
  <span className="text-sm text-[var(--color-text)]">Active</span>
  </Badge>
  </CardHeader>
  <CardBody className="px-5 pb-5 pt-0 space-y-3">
  <div className="flex items-center gap-2">
  <Chip className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">ERP</Chip>
  <Chip className="rounded-xl bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">HRIS</Chip>
  <Chip className="rounded-xl bg-[var(--color-accent)]/20 text-[var(--color-accent)]">Cloud</Chip>
  </div>
  <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Add connector</Button>
  </CardBody>
  </Card>

  {/* Connector Types Table */}
  <Card className="lg:col-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl overflow-hidden">
  <CardHeader className="p-5">
  <h4 className="text-[var(--color-text)] font-semibold">Connector Types</h4>
  </CardHeader>
  <CardBody className="p-0">
  <Table aria-label="Connector types" className="bg-transparent">
  <TableHeader>
  <TableColumn className="text-[var(--color-text)]">TYPE</TableColumn>
  <TableColumn className="text-[var(--color-text)]">PROVIDERS</TableColumn>
  <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
  </TableHeader>
  <TableBody>
  {[
  {type: 'ERP', prov: 'SAP, Oracle', status: 'Available'},
  {type: 'Data Lake', prov: 'S3, ADLS', status: 'Available'},
  {type: 'HRIS', prov: 'Workday', status: 'Beta'}
  ].map((r, i) => (
  <TableRow key={i}>
  <TableCell className="text-[var(--color-text)]">{r.type}</TableCell>
  <TableCell className="text-[var(--color-text)]">{r.prov}</TableCell>
  <TableCell className="text-[var(--color-text)]">{r.status}</TableCell>
  </TableRow>
  ))}
  </TableBody>
  </Table>
  </CardBody>
  </Card>
  </div>
  </section>
  <section>
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
  {/* Pipelines Table */}
  <Card className="lg:col-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl overflow-hidden">
  <CardHeader className="p-5 flex items-center justify-between">
  <h4 className="text-[var(--color-text)] font-semibold">Ingestion Pipelines</h4>
  <Button size="sm" className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]">Refresh</Button>
  </CardHeader>
  <CardBody className="p-0">
  <Table aria-label="Pipelines" className="bg-transparent">
  <TableHeader>
  <TableColumn className="text-[var(--color-text)]">NAME</TableColumn>
  <TableColumn className="text-[var(--color-text)]">SCHEDULE</TableColumn>
  <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
  <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
  </TableHeader>
  <TableBody>
  {[
  {n: 'SAP CO₂', s: '15m', st: 'Running'},
  {n: 'ADLS Energy', s: 'Hourly', st: 'Paused'},
  {n: 'S3 Waste', s: 'Daily', st: 'Running'}
  ].map((r, i) => (
  <TableRow key={i}>
  <TableCell className="text-[var(--color-text)]">{r.n}</TableCell>
  <TableCell className="text-[var(--color-text)]">{r.s}</TableCell>
  <TableCell className="text-[var(--color-text)]">
  {r.st === 'Running' ? <Badge color="success">Running</Badge> : <Badge color="warning">Paused</Badge>}
  </TableCell>
  <TableCell className="text-[var(--color-text)]">
  <div className="flex gap-2">
  <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">View</Button>
  <Button size="sm" className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]">Filter</Button>
  </div>
  </TableCell>
  </TableRow>
  ))}
  </TableBody>
  </Table>
  </CardBody>
  </Card>

  {/* Quality Summary */}
  <Card className="lg:col-span-1 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
  <CardHeader className="p-5">
  <h4 className="text-[var(--color-text)] font-semibold">Data Quality</h4>
  </CardHeader>
  <CardBody className="px-5 pb-5 pt-0 space-y-3">
  <p className="text-sm text-[var(--color-text)]/80">Open Issues</p>
  <Progress value={35} className="max-w-full" classNames={{ indicator: "bg-[var(--color-accent)] rounded-lg", track: "bg-[var(--color-border)] rounded-lg" }} />
  <div className="flex gap-2">
  <Chip className="rounded-xl bg-[var(--color-accent)]/20 text-[var(--color-accent)]">Validation</Chip>
  <Chip className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">Completeness</Chip>
  </div>
  </CardBody>
  </Card>
  </div>
  </section>

      </div>
    </div>
  );
}
