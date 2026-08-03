import { useEffect, useState } from "react";
import { apiGet } from "../../../lib/api";

export function DashboardPage() {
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    warehouses: 0,
    shops: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [products, orders, warehouses, shops] = await Promise.all([
          apiGet("/products").catch(() => []),
          apiGet("/orders").catch(() => []),
          apiGet("/warehouses").catch(() => []),
          apiGet("/shops").catch(() => []),
        ]);
        setStats({
          products: Array.isArray(products) ? products.length : 0,
          orders: Array.isArray(orders) ? orders.length : 0,
          warehouses: Array.isArray(warehouses) ? warehouses.length : 0,
          shops: Array.isArray(shops) ? shops.length : 0,
        });
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const cards = [
    { label: "Products", value: loading ? "…" : stats.products },
    { label: "Orders", value: loading ? "…" : stats.orders },
    { label: "Warehouses", value: loading ? "…" : stats.warehouses },
    { label: "Shops", value: loading ? "…" : stats.shops },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl"
          >
            <p className="text-sm text-slate-400">{card.label}</p>
            <p className="mt-3 text-3xl font-semibold">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
