import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Store,
} from "lucide-react";

const links = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "products", label: "Products", icon: Package },
  { id: "orders", label: "Orders", icon: ShoppingCart },
  { id: "customers", label: "Customers", icon: Users },
];

function SideBar({ page, setPage }) {
  return (
    <aside className="sidebar">
      <h2 className="brand">
        <span className="brand-mark">
          <Store size={20} strokeWidth={2} aria-hidden="true" />
        </span>
        <span>Shop Admin</span>
      </h2>

      {links.map((link) => {
        const Icon = link.icon;

        return (
          <button
            key={link.id}
            type="button"
            className={link.id === page ? "nav-btn active" : "nav-btn"}
            onClick={() => setPage(link.id)}
            aria-current={link.id === page ? "page" : undefined}
          >
            <span className="nav-icon" aria-hidden="true">
              <Icon size={18} strokeWidth={1.8} />
            </span>
            <span>{link.label}</span>
          </button>
        );
      })}
    </aside>
  );
}

export default SideBar;
