import React from "react";
import { Cog6ToothIcon, FireIcon, MagnifyingGlassIcon, StarIcon } from "@heroicons/react/24/outline";
import { Avatar, Badge, Button, Card, CardBody, CardHeader, Chip, Image, Input } from "@heroui/react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] p-1 shadow-primary">
      <div className="relative rounded-3xl bg-[var(--color-background)]/60 backdrop-blur-md">
      <Card className="bg-transparent border border-[var(--color-border)] rounded-3xl">
      <CardBody className="px-6 sm:px-10 py-12 flex flex-col gap-8 items-center text-center">
      <div className="space-y-4 max-w-3xl">
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--color-text)]">Executive-Clarity ESG Platform</h1>
      <p className="text-base md:text-lg text-[var(--color-text)]/80">
      Unify data, automate reporting, and surface real-time sustainability insights that drive action.
      </p>
      </div>

      <div className="w-full max-w-xl flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-center">
      <Input
      aria-label="Search features"
      placeholder="Search ESG metrics, reports, connectors..."
      classNames={{
      base: "w-full",
      inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60"
      }}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      />
      <Link to="/dashboard" className="shrink-0">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] px-6 py-2 font-semibold hover:opacity-90 transition">Explore Dashboard</Button>
      </Link>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
      <Chip className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">Automated Reporting</Chip>
      <Chip className="rounded-xl bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">Audit-Ready Ledger</Chip>
      <Chip className="rounded-xl bg-[var(--color-accent)]/20 text-[var(--color-accent)]">Actionable Nudges</Chip>
      </div>
      </CardBody>
      </Card>
      </div>
      </section>
  <section className="w-full">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Value Props */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl hover:shadow-[var(--color-primary)]/20 transition-shadow">
      <CardHeader className="flex items-center gap-3 p-5">
      <FireIcon className="w-6 h-6 text-[var(--color-accent)]" />
      <h3 className="text-lg font-semibold text-[var(--color-text)]">Real-time Insights</h3>
      </CardHeader>
      <CardBody className="px-5 pb-5 pt-0">
      <p className="text-sm text-[var(--color-text)]/80">Live KPIs and alerts keep leaders ahead of emerging ESG risks and opportunities.</p>
      <div className="mt-4 flex gap-2">
      <Chip className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">Streaming</Chip>
      <Chip className="rounded-xl bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">Benchmarking</Chip>
      </div>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl hover:shadow-[var(--color-primary)]/20 transition-shadow">
      <CardHeader className="flex items-center gap-3 p-5">
      <Cog6ToothIcon className="w-6 h-6 text-[var(--color-secondary-light)]" />
      <h3 className="text-lg font-semibold text-[var(--color-text)]">Automated Compliance</h3>
      </CardHeader>
      <CardBody className="px-5 pb-5 pt-0">
      <p className="text-sm text-[var(--color-text)]/80">Map frameworks, validate sources, and export audit-grade documentation in clicks.</p>
      <div className="mt-4 flex gap-2">
      <Chip className="rounded-xl bg-[var(--color-accent)]/20 text-[var(--color-accent)]">CSRD</Chip>
      <Chip className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">SEC</Chip>
      </div>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl hover:shadow-[var(--color-primary)]/20 transition-shadow">
      <CardHeader className="flex items-center gap-3 p-5">
      <StarIcon className="w-6 h-6 text-[var(--color-primary-light)]" />
      <h3 className="text-lg font-semibold text-[var(--color-text)]">Drive Outcomes</h3>
      </CardHeader>
      <CardBody className="px-5 pb-5 pt-0">
      <p className="text-sm text-[var(--color-text)]/80">Turn insights into nudges and tasks with impact tracking across teams.</p>
      <div className="mt-4 flex gap-2">
      <Chip className="rounded-xl bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">Nudges</Chip>
      <Chip className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">Tasks</Chip>
      </div>
      </CardBody>
      </Card>
      </div>

      {/* Trust Bar */}
      <div className="max-w-7xl mx-auto mt-6">
      <Card className="bg-[var(--color-background)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="flex flex-col md:flex-row items-center justify-between gap-4 p-5">
      <div className="flex items-center gap-3">
      <Badge color="success" content="99.9%" className="text-xs">
      <span className="text-sm font-semibold text-[var(--color-text)]">Uptime</span>
      </Badge>
      <p className="text-sm text-[var(--color-text)]/80">Enterprise security & SLAs</p>
      </div>
      <div className="flex items-center gap-3">
      <Avatar className="w-7 h-7" src="https://picsum.photos/seed/p1/80/80" />
      <Avatar className="w-7 h-7" src="https://picsum.photos/seed/p2/80/80" />
      <Avatar className="w-7 h-7" src="https://picsum.photos/seed/p3/80/80" />
      <Chip className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">Trusted by teams</Chip>
      </div>
      </CardBody>
      </Card>
      </div>
      </section>
  <section className="w-full">
  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
  <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl overflow-hidden">
  <CardHeader className="flex items-center justify-between p-5">
  <h3 className="text-lg font-semibold text-[var(--color-text)]">Live Dashboard Preview</h3>
  <Badge color="success" content="LIVE">
  <span className="text-sm text-[var(--color-text)]">Stream</span>
  </Badge>
  </CardHeader>
  <CardBody className="p-0">
  <Image
  removeWrapper
  src="https://pixabay.com/get/g1f69055c88984934f21c8a45e68ca4867ecab8568b90952e2dad21957b162f6f97e275632397277073a14f56b5a3231f_640.jpg"
  alt="Dashboard preview"
  className="w-full h-80 object-cover"
  />
  </CardBody>
  </Card>

  <Card className="bg-[var(--color-background)] border border-[var(--color-border)] rounded-2xl flex">
  <CardBody className="p-6 flex flex-col justify-center gap-4">
  <h3 className="text-2xl font-bold text-[var(--color-text)]">From telemetry to action, instantly</h3>
  <p className="text-sm text-[var(--color-text)]/80">Track emissions, energy, and engagement with streaming updates. Spot anomalies with automatic alerts and drill into ledger-backed provenance.</p>
  <div className="flex flex-wrap gap-2 mt-2">
  <Badge color="primary" className="rounded-md">Scopes 1-3</Badge>
  <Badge color="secondary" className="rounded-md">Energy</Badge>
  <Badge color="warning" className="rounded-md">Waste</Badge>
  </div>
  <div className="pt-2">
  <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] px-5">See more insights</Button>
  </div>
  </CardBody>
  </Card>
  </div>
  </section>
  <section className="w-full">
  <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
  <CardBody className="p-6 flex flex-col md:flex-row items-center gap-4 md:gap-6">
  <div className="flex-1">
  <h3 className="text-xl font-semibold text-[var(--color-text)]">Start your sustainability journey</h3>
  <p className="text-sm text-[var(--color-text)]/80 mt-1">Connect your systems and see value in days, not months.</p>
  </div>
  <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
  <Input
  aria-label="Work email"
  placeholder="Work email"
  type="email"
  classNames={{
  base: "min-w-[240px]",
  inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
  input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60"
  }}
  />
  <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] px-6 font-semibold">Request demo</Button>
  </div>
  </CardBody>
  </Card>
  </section>
      </div>
    </div>
  );
}
