import { Link, Route, Routes } from "react-router-dom";

const navItems = [
  { to: "/", label: "Dashboard" },
  { to: "/products", label: "Products" },
  { to: "/orders", label: "Orders" },
  { to: "/customers", label: "Customers" },
];

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">
              ERP Commerce
            </p>
            <h1 className="text-xl font-semibold">Operations Dashboard</h1>
          </div>
          <nav className="flex gap-3">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-full border border-slate-700 px-4 py-2 text-sm transition hover:border-cyan-400 hover:text-cyan-300"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/customers" element={<CustomersPage />} />
        </Routes>
      </main>
    </div>
  );
}

function DashboardPage() {
  return (
    <section className="grid gap-6 lg:grid-cols-3">
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
        <p className="text-sm text-slate-400">Revenue</p>
        <p className="mt-3 text-3xl font-semibold">$128K</p>
        <p className="mt-2 text-sm text-emerald-400">+18% vs last month</p>
      </div>
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
        <p className="text-sm text-slate-400">Orders</p>
        <p className="mt-3 text-3xl font-semibold">1,240</p>
        <p className="mt-2 text-sm text-cyan-400">Stable demand</p>
      </div>
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
        <p className="text-sm text-slate-400">Pending fulfilment</p>
        <p className="mt-3 text-3xl font-semibold">36</p>
        <p className="mt-2 text-sm text-amber-400">Needs attention</p>
      </div>
    </section>
  );
}

function ProductsPage() {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">
            Catalog
          </p>
          <h2 className="mt-2 text-2xl font-semibold">Product overview</h2>
        </div>
        <button className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950">
          Add product
        </button>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {["Notebook", "Headset", "Monitor"].map((product) => (
          <div
            key={product}
            className="rounded-xl border border-slate-800 bg-slate-950/70 p-5"
          >
            <p className="text-lg font-medium">{product}</p>
            <p className="mt-2 text-sm text-slate-400">
              Inventory synced with your ERP backend.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function OrdersPage() {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
      <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">
        Workflow
      </p>
      <h2 className="mt-2 text-2xl font-semibold">Recent orders</h2>
      <div className="mt-6 space-y-3">
        {[
          { id: "#1023", customer: "Ava", status: "Packed" },
          { id: "#1024", customer: "Noah", status: "Shipped" },
          { id: "#1025", customer: "Mia", status: "Pending" },
        ].map((order) => (
          <div
            key={order.id}
            className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3"
          >
            <div>
              <p className="font-medium">{order.id}</p>
              <p className="text-sm text-slate-400">{order.customer}</p>
            </div>
            <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-sm text-cyan-300">
              {order.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function CustomersPage() {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
      <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">CRM</p>
      <h2 className="mt-2 text-2xl font-semibold">Customer insights</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-5">
          <p className="text-sm text-slate-400">Loyal segment</p>
          <p className="mt-2 text-2xl font-semibold">68%</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-5">
          <p className="text-sm text-slate-400">Avg. order value</p>
          <p className="mt-2 text-2xl font-semibold">$94</p>
        </div>
      </div>
    </section>
  );
}

export default App;
