import { useEffect, useState } from "react";
import { apiGet, apiPost, apiPut, apiDelete } from "../../../lib/api";

interface Props {
  title: string;
  resource: string;
  fields: { key: string; label: string; type?: string }[];
  initialValues?: Record<string, string>;
}

export function ResourcesPage({
  title,
  resource,
  fields,
  initialValues,
}: Props) {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState<Record<string, string>>(initialValues || {});
  const [editingId, setEditingId] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const response = await apiGet(`/${resource}`);
      setItems(Array.isArray(response) ? response : []);
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to load");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [resource]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      if (editingId) {
        await apiPut(`/${resource}/${editingId}`, form);
      } else {
        await apiPost(`/${resource}`, form);
      }
      setForm(initialValues || {});
      setEditingId(null);
      await load();
    } catch (err: any) {
      setError(err?.response?.data?.message || "Request failed");
    }
  };

  const remove = async (id?: string) => {
    if (!id) return;
    try {
      await apiDelete(`/${resource}`, id);
      await load();
    } catch (err: any) {
      setError(err?.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">
            Admin
          </p>
          <h2 className="mt-2 text-2xl font-semibold">{title}</h2>
        </div>
      </div>

      <form
        onSubmit={submit}
        className="grid gap-4 rounded-xl border border-slate-800 bg-slate-950/70 p-4 md:grid-cols-2"
      >
        {fields.map((field) => (
          <label key={field.key} className="text-sm text-slate-300">
            <span>{field.label}</span>
            <input
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2"
              value={form[field.key] || ""}
              onChange={(e) =>
                setForm({ ...form, [field.key]: e.target.value })
              }
              type={field.type || "text"}
            />
          </label>
        ))}
        <div className="md:col-span-2 flex gap-3">
          <button
            type="submit"
            className="rounded-full bg-cyan-500 px-4 py-2 font-semibold text-slate-950"
          >
            {editingId ? "Update" : "Create"}
          </button>
          {editingId ? (
            <button
              type="button"
              className="rounded-full border border-slate-700 px-4 py-2"
              onClick={() => {
                setEditingId(null);
                setForm(initialValues || {});
              }}
            >
              Cancel
            </button>
          ) : null}
        </div>
      </form>

      {loading ? <p className="text-sm text-slate-400">Loading…</p> : null}
      {error ? <p className="text-sm text-red-400">{error}</p> : null}
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-800 text-slate-400">
            <tr>
              {fields.map((field) => (
                <th key={field.key} className="px-3 py-3">
                  {field.label}
                </th>
              ))}
              <th className="px-3 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-b border-slate-800/70">
                {fields.map((field) => (
                  <td key={field.key} className="px-3 py-3">
                    {item[field.key] ?? "—"}
                  </td>
                ))}
                <td className="px-3 py-3">
                  <div className="flex gap-2">
                    <button
                      className="rounded-full border border-slate-700 px-3 py-1"
                      onClick={() => {
                        setEditingId(item.id);
                        setForm(item);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      className="rounded-full border border-red-500/40 px-3 py-1 text-red-400"
                      onClick={() => remove(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
