import { InventoryItem, Invoice } from './types';
import { isSameDay, isThisWeek, parseISO } from 'date-fns';

export function computeDashboardStats(inventory: InventoryItem[], invoices: Invoice[]) {
  const totalProducts = inventory.length;
  const totalStockUnits = inventory.reduce((sum, p) => sum + p.quantity, 0);
  const lowStockCount = inventory.filter((p) => p.quantity <= p.minThreshold).length;

  const todaySales = invoices
    .filter((inv) => isSameDay(parseISO(inv.createdAt), new Date()))
    .reduce((sum, inv) => sum + inv.total, 0);

  const weekSales = invoices
    .filter((inv) => isThisWeek(parseISO(inv.createdAt)))
    .reduce((sum, inv) => sum + inv.total, 0);

  return { totalProducts, totalStockUnits, lowStockCount, todaySales, weekSales };
}

export function getLowStockItems(inventory: InventoryItem[]) {
  return inventory
    .filter((p) => p.quantity <= p.minThreshold)
    .sort((a, b) => a.quantity - b.quantity)
    .slice(0, 10);
}
