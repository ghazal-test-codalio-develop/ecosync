import React from "react";
import { AdjustmentsHorizontalIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, CardHeader, Chip, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Input, Select, SelectItem, Tab, Tabs } from "@heroui/react";

export default function Analytics() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="w-full">
      {/* Filter Bar */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center">
      <div className="flex-1">
      <Input
      aria-label="Search analytics"
      placeholder="Search dashboards and KPIs"
      classNames={{
      base: "w-full",
      inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60"
      }}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <Select label="Time range" selectedKeys={["last_30"]} classNames={{ trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12", label: "text-[var(--color-text)]" }}>
      <SelectItem key="last_7">Last 7 days</SelectItem>
      <SelectItem key="last_30">Last 30 days</SelectItem>
      <SelectItem key="qtd">Quarter to date</SelectItem>
      </Select>
      <Select label="Region" selectedKeys={["all"]} classNames={{ trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12", label: "text-[var(--color-text)]" }}>
      <SelectItem key="all">All</SelectItem>
      <SelectItem key="na">North America</SelectItem>
      <SelectItem key="eu">Europe</SelectItem>
      </Select>
      </div>
      <div className="flex items-center gap-2">
      <Dropdown>
      <DropdownTrigger>
      <Button className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]">
      <AdjustmentsHorizontalIcon className="w-4 h-4 mr-2 text-[var(--color-text)]" />More Filters
      </Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="More filters" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[220px]" }}>
      <DropdownItem key="scope1" className="text-[var(--color-text)]">Scope 1</DropdownItem>
      <DropdownItem key="scope2" className="text-[var(--color-text)]">Scope 2</DropdownItem>
      <DropdownItem key="scope3" className="text-[var(--color-text)]">Scope 3</DropdownItem>
      </DropdownMenu>
      </Dropdown>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Apply</Button>
      </div>
      </CardBody>
      </Card>

      {/* Tabs & Overview */}
      <Tabs
      classNames={{
      tabList: "bg-[var(--color-surface)]/60 rounded-xl p-1 border border-[var(--color-border)]",
      cursor: "bg-[var(--color-primary)] rounded-lg",
      tab: "rounded-lg text-[var(--color-text)]",
      tabContent: "group-data-[selected=true]:text-[var(--color-text)]"
      }}
      >
      <Tab key="overview" title="Overview">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-4">
      {["Energy", "Emissions", "Waste"].map((cat, i) => (
      <Card key={i} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 flex items-center justify-between">
      <h4 className="text-[var(--color-text)] font-semibold">{cat}</h4>
      <Chip className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">Trending</Chip>
      </CardHeader>
      <CardBody className="px-5 pb-5 pt-0">
      <p className="text-sm text-[var(--color-text)]/80">Top drivers and anomalies across {cat.toLowerCase()} this period.</p>
      <div className="pt-3">
      <Button size="sm" className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]">Open details</Button>
      </div>
      </CardBody>
      </Card>
      ))}
      </div>
      </Tab>
      <Tab key="benchmarks" title="Benchmarks">
      <div className="py-6">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6">
      <p className="text-sm text-[var(--color-text)]/80">Compare against peers by industry and region. Upload custom cohorts to refine benchmarks.</p>
      </CardBody>
      </Card>
      </div>
      </Tab>
      </Tabs>
      </section>
      </div>
    </div>
  );
}
