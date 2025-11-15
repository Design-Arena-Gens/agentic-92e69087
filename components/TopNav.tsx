"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Package, FileText, LayoutDashboard, Settings, Percent } from 'lucide-react';
import clsx from 'clsx';

const tabs = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/inventory', label: 'Inventory', icon: Package },
  { href: '/invoices', label: 'Invoices', icon: FileText },
  { href: '/coupons', label: 'Coupons', icon: Percent },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function TopNav() {
  const pathname = usePathname();

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="container-page h-16 flex items-center justify-between">
        <Link href="/" className="text-lg font-semibold">
          Biz<span className="text-brand-600">Store</span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {tabs.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={clsx(
                'px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2',
                pathname === href ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-100'
              )}
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
