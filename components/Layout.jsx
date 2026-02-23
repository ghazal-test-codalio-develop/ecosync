
        import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarMenu, NavbarMenuItem, NavbarMenuToggle, Input, Button, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Avatar, Badge, Switch } from "@heroui/react";
import {
  HomeIcon,
  StarIcon,
  AdjustmentsHorizontalIcon,
  MapIcon,
  PaperAirplaneIcon,
  BookmarkIcon,
  Cog6ToothIcon,
  BellIcon,
  MagnifyingGlassIcon,
  UserCircleIcon
} from "@heroicons/react/24/outline";
        export default function Layout({ children }) {
  const [theme, setTheme] = useState('dark');
  const [search, setSearch] = useState('');

  useEffect(() => {
  if (theme === 'light') {
  document.documentElement.setAttribute('data-theme', 'light');
  } else {
  document.documentElement.removeAttribute('data-theme');
  }
  }, [theme]);

  const handleThemeToggle = (isSelected) => {
  setTheme(isSelected ? 'light' : 'dark');
  };
        return (
            <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] flex">
    {/* Sidebar */}
    <aside className="hidden md:flex md:flex-col w-64 bg-[var(--color-surface)] border-r border-[var(--color-border)] p-4 gap-4 sticky top-0 h-screen">
    <Link to="/" className="flex items-center gap-3 px-2 py-3 rounded-xl hover:bg-[var(--color-primary)]/10 transition-colors">
    <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)]/20 flex items-center justify-center">
    <HomeIcon className="w-5 h-5 text-[var(--color-primary)]" />
    </div>
    <span className="text-lg font-bold text-[var(--color-text)]">EcoSync</span>
    </Link>

    <nav className="flex-1 overflow-y-auto">
    <ul className="flex flex-col gap-1">
    <li>
    <NavLink to="/" exact activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary-light)]" className="flex items-center gap-3 px-3 py-2 rounded-xl transition-colors hover:bg-[var(--color-primary)]/10">
    <HomeIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)]">Home</span>
    </NavLink>
    </li>
    <li>
    <NavLink to="/dashboard" activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary-light)]" className="flex items-center gap-3 px-3 py-2 rounded-xl transition-colors hover:bg-[var(--color-primary)]/10">
    <StarIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)]">Dashboard</span>
    </NavLink>
    </li>
    <li>
    <NavLink to="/analytics" activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary-light)]" className="flex items-center gap-3 px-3 py-2 rounded-xl transition-colors hover:bg-[var(--color-primary)]/10">
    <AdjustmentsHorizontalIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)]">Analytics</span>
    </NavLink>
    </li>
    <li>
    <NavLink to="/data-management" activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary-light)]" className="flex items-center gap-3 px-3 py-2 rounded-xl transition-colors hover:bg-[var(--color-primary)]/10">
    <MapIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)]">Data Management</span>
    </NavLink>
    </li>
    <li>
    <NavLink to="/actions" activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary-light)]" className="flex items-center gap-3 px-3 py-2 rounded-xl transition-colors hover:bg-[var(--color-primary)]/10">
    <PaperAirplaneIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)]">Actions</span>
    </NavLink>
    </li>
    <li>
    <NavLink to="/reporting" activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary-light)]" className="flex items-center gap-3 px-3 py-2 rounded-xl transition-colors hover:bg-[var(--color-primary)]/10">
    <BookmarkIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)]">Reporting</span>
    </NavLink>
    </li>
    <li>
    <NavLink to="/settings" activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary-light)]" className="flex items-center gap-3 px-3 py-2 rounded-xl transition-colors hover:bg-[var(--color-primary)]/10">
    <Cog6ToothIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)]">Settings</span>
    </NavLink>
    </li>
    </ul>
    </nav>

    <div className="rounded-xl p-3 bg-[var(--color-background)] border border-[var(--color-border)]">
    <p className="text-sm text-[var(--color-text)]">
    Tip: Use the search bar to quickly find metrics, reports, and actions.
    </p>
    </div>
    </aside>

    {/* Main area */}
    <div className="flex-1 flex flex-col min-w-0">
    {/* Header bar */}
    <Navbar maxWidth="xl" className="sticky top-0 z-40 bg-[var(--color-surface)]/80 backdrop-blur-md border-b border-[var(--color-border)] px-2">
    <NavbarContent justify="start" className="gap-2 md:hidden">
    <NavbarMenuToggle className="text-[var(--color-text)]" />
    <NavbarBrand>
    <span className="font-bold text-[var(--color-text)]">EcoSync</span>
    </NavbarBrand>
    </NavbarContent>

    <NavbarContent justify="center" className="flex-1">
    <Input
    aria-label="Search"
    value={search}
    onValueChange={setSearch}
    placeholder="Search metrics, reports, users..."
    classNames={{
    base: "w-full max-w-xl",
    inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60"
    }}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
    />
    </NavbarContent>

    <NavbarContent justify="end" className="items-center gap-2 pr-2">
    <Switch
    size="sm"
    isSelected={theme === 'light'}
    onValueChange={handleThemeToggle}
    className="text-[var(--color-text)]"
    thumbIcon={({isSelected, className}) => (
    isSelected ? <span className={className}>☀️</span> : <span className={className}>🌙</span>
    )}
    />

    <Dropdown>
    <DropdownTrigger>
    <Button isIconOnly className="rounded-full bg-transparent hover:bg-[var(--color-background)]/40">
    <Badge content="3" color="danger">
    <BellIcon className="w-5 h-5 text-[var(--color-text)]" />
    </Badge>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="Notifications" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[280px]" }}>
    <DropdownItem key="n1" className="text-[var(--color-text)]">New report generated</DropdownItem>
    <DropdownItem key="n2" className="text-[var(--color-text)]">Data connector updated</DropdownItem>
    <DropdownItem key="n3" className="text-[var(--color-text)]">Action completed</DropdownItem>
    </DropdownMenu>
    </Dropdown>

    <Dropdown>
    <DropdownTrigger>
    <Button className="rounded-full bg-transparent hover:bg-[var(--color-background)]/40 px-2">
    <div className="flex items-center gap-2">
    <Avatar size="sm" className="w-8 h-8" icon={<UserCircleIcon className="w-6 h-6 text-[var(--color-text)]" />} />
    <span className="hidden md:inline text-[var(--color-text)]">You</span>
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="User menu" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[200px]" }}>
    <DropdownItem key="profile" className="text-[var(--color-text)]">Profile</DropdownItem>
    <DropdownItem key="settings" className="text-[var(--color-text)]">Settings</DropdownItem>
    <DropdownItem key="logout" className="text-[var(--color-text)]">Logout</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </NavbarContent>
    </Navbar>

    {/* Content */}
    <main className="flex-1 p-4 md:p-6 lg:p-8 bg-[var(--color-background)]">
    {children}
    </main>
    </div>
    </div>
        );
        }
