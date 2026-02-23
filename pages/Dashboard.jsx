import React from "react";
import { Badge, Button, Card, CardBody, CardHeader, Chip, Progress, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tooltip } from "@heroui/react";

export default function Dashboard() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {[{
  title: 'Emissions (tCO₂e)', value: '12,450', change: '-4.2%', color: 'var(--color-primary)'
  },{
  title: 'Renewables (%)', value: '38%', change: '+6.1%', color: 'var(--color-secondary)'
  },{
  title: 'Waste Diverted', value: '72%', change: '+3.8%', color: 'var(--color-accent)'
  },{
  title: 'Data Freshness', value: '98%', change: '+1.3%', color: 'var(--color-primary)'
  }].map((kpi, idx) => (
  <Card key={idx} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
  <CardHeader className="flex flex-col gap-1 p-5">
  <span className="text-sm text-[var(--color-text)]/70">{kpi.title}</span>
  <div className="flex items-end justify-between">
  <span className="text-2xl font-bold text-[var(--color-text)]">{kpi.value}</span>
  <Chip className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)] text-xs">{kpi.change}</Chip>
  </div>
  </CardHeader>
  <CardBody className="pt-0 px-5 pb-5">
  <Tooltip content={<span className="text-[var(--color-text)]">Progress vs target</span>}>
  <div>
  <Progress aria-label="KPI progress" value={75} className="max-w-full" classNames={{ indicator: `bg-[${kpi.color}] rounded-lg`, track: "bg-[var(--color-border)] rounded-lg" }} />
  </div>
  </Tooltip>
  </CardBody>
  </Card>
  ))}
  </div>
  </section>

  <section>
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
  {/* Widget grid */}
  <div className="grid grid-cols-1 gap-6 lg:col-span-2">
  {[1,2,3,4].map((w) => (
  <Card key={w} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
  <CardHeader className="flex items-center justify-between p-5">
  <h4 className="text-[var(--color-text)] font-semibold">Widget {w}</h4>
  <div className="flex items-center gap-2">
  <Chip className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">Live</Chip>
  <Button size="sm" className="rounded-xl bg-[var(--color-background)] text-[var(--color-text)] border border-[var(--color-border)]">Details</Button>
  </div>
  </CardHeader>
  <CardBody className="p-5 pt-0">
  <p className="text-sm text-[var(--color-text)]/80">Quick preview of KPI trends and anomalies surfaced by EcoSync.</p>
  </CardBody>
  </Card>
  ))}
  </div>

  {/* Activity stream */}
  <div className="lg:col-span-1">
  <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl overflow-hidden">
  <CardHeader className="p-5">
  <h4 className="text-[var(--color-text)] font-semibold">Realtime Activity</h4>
  </CardHeader>
  <CardBody className="p-0">
  <Table aria-label="Activity stream" className="bg-transparent">
  <TableHeader>
  <TableColumn className="text-[var(--color-text)]">TIME</TableColumn>
  <TableColumn className="text-[var(--color-text)]">EVENT</TableColumn>
  <TableColumn className="text-[var(--color-text)]">SEVERITY</TableColumn>
  </TableHeader>
  <TableBody>
  {[
  {t: '09:24', e: 'Connector refresh (SAP)', s: 'Low'},
  {t: '09:18', e: 'New task created', s: 'Med'},
  {t: '09:02', e: 'Anomaly detected: Scope 2', s: 'High'}
  ].map((r, i) => (
  <TableRow key={i}>
  <TableCell className="text-[var(--color-text)]">{r.t}</TableCell>
  <TableCell className="text-[var(--color-text)]">{r.e}</TableCell>
  <TableCell className="text-[var(--color-text)]">
  {r.s === 'High' ? (
  <Badge color="danger">High</Badge>
  ) : r.s === 'Med' ? (
  <Badge color="warning">Medium</Badge>
  ) : (
  <Badge color="success">Low</Badge>
  )}
  </TableCell>
  </TableRow>
  ))}
  </TableBody>
  </Table>
  </CardBody>
  </Card>
  </div>
  </div>
  </section>
  <section>
  <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
  <CardHeader className="flex items-center justify-between p-5">
  <h4 className="text-[var(--color-text)] font-semibold">Notifications</h4>
  <Button size="sm" className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]">Mark all read</Button>
  </CardHeader>
  <CardBody className="p-0 divide-y divide-[var(--color-border)]">
  {[{t: 'Report generated: CSRD Q2', c: 'success'}, {t: 'Connector error: S3 ingest', c: 'danger'}, {t: 'Task completed: Scope 3 review', c: 'primary'}].map((n, i) => (
  <div key={i} className="flex items-center justify-between p-5">
  <div className="flex items-center gap-3">
  <Badge color={n.c} content=" ">
  <span className="text-sm text-[var(--color-text)]">{n.t}</span>
  </Badge>
  </div>
  <div className="flex items-center gap-2">
  <Button size="sm" className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]">View</Button>
  <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Dismiss</Button>
  </div>
  </div>
  ))}
  </CardBody>
  </Card>
  </section>
      </div>
    </div>
  );
}
