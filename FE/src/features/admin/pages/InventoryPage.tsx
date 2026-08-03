import { useEffect, useState } from "react";
import { apiGet } from "../../../lib/api";

export function InventoryPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const response = await apiGet("/stocks");
        setItems(Array.isArray(response) ? response : []);
      } catch (err: any) {
        setError(err?.response?.data?.message || "Failed to load stocks");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">
            Inventory
          </p>
          <h2 className="mt-2 text-2xl font-semibold">Stock ledger</h2>
        </div>
      </div>
      {loading ? <p className="mt-6 text-sm text-slate-400">Loading…</p> : null}
      {error ? <p className="mt-6 text-sm text-red-400">{error}</p> : null}
      {!loading && !error ? (
        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-slate-800 text-slate-400">
              <tr>
                <th className="px-3 py-3">Product</th>
                <th className="px-3 py-3">Location</th>
                <th className="px-3 py-3">Available</th>
                <th className="px-3 py-3">Reserved</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-slate-800/70">
                  <td className="px-3 py-3">{item.productId || "—"}</td>
                  <td className="px-3 py-3">{item.locationId || "—"}</td>
                  <td className="px-3 py-3">{item.quantityAvailable ?? 0}</td>
                  <td className="px-3 py-3">{item.quantityReserved ?? 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
