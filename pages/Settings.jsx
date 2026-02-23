import React from "react";
import { Avatar, Button, Card, CardBody, CardHeader, Chip, Input } from "@heroui/react";

export default function Settings() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section>
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
  {/* Org Profile */}
  <Card className="lg:col-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
  <CardHeader className="p-5 flex items-center gap-3">
  <Avatar className="w-8 h-8"/>
  <h4 className="text-[var(--color-text)] font-semibold">Organization Profile</h4>
  </CardHeader>
  <CardBody className="p-5 pt-0 grid grid-cols-1 md:grid-cols-2 gap-4">
  <Input label="Organization Name" value="EcoSync" classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)]" }} />
  <Input label="Contact Email" type="email" placeholder="admin@ecosync.com" classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)]" }} />
  <div className="md:col-span-2 flex justify-end">
  <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Save changes</Button>
  </div>
  </CardBody>
  </Card>

  {/* Quick Links */}
  <Card className="lg:col-span-1 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
  <CardHeader className="p-5">
  <h4 className="text-[var(--color-text)] font-semibold">Quick Links</h4>
  </CardHeader>
  <CardBody className="p-5 pt-0 space-y-3">
  <Button className="w-full rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]">Users & Roles</Button>
  <Button className="w-full rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]">Integrations</Button>
  <div className="pt-2 flex gap-2 flex-wrap">
  <Chip className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">SAML</Chip>
  <Chip className="rounded-xl bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">SCIM</Chip>
  </div>
  </CardBody>
  </Card>
  </div>
  </section>
      </div>
    </div>
  );
}
