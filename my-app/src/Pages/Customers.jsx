import { useMemo, useState } from "react";

export default function Customers({ orders = [] }) {
  const [search, setSearch] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const customers = useMemo(() => {
    const grouped = new Map();

    orders.forEach((order) => {
      const existing = grouped.get(order.customer) || [];
      grouped.set(order.customer, [...existing, order]);
    });

    return Array.from(grouped.entries()).map(([name, customerOrders]) => ({
      name,
      orders: customerOrders,
      orderCount: customerOrders.length,
      totalSpent: customerOrders
        .filter((order) => order.status !== "Cancelled")
        .reduce((sum, order) => sum + order.total, 0),
    }));
  }, [orders]);

  const visibleCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  const selectedOrders = selectedCustomer
    ? orders.filter((order) => order.customer === selectedCustomer.name)
    : [];

  const initials = (name) =>
    name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  return (
    <div className="page">
      <h1>{customers.length} Customers</h1>

      <div className="toolbar">
        <input
          className="input"
          type="search"
          value={search}
          placeholder="Search for a customer..."
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="split">
        <table className="table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Orders</th>
              <th>Total spent</th>
            </tr>
          </thead>
          <tbody>
            {visibleCustomers.map((customer) => (
              <tr
                key={customer.name}
                className={
                  selectedCustomer?.name === customer.name ? "selected" : ""
                }
                onClick={() => setSelectedCustomer(customer)}
              >
                <td>
                  <div className="customer-name">
                    <span className="customer-avatar">
                      {initials(customer.name)}
                    </span>
                    <strong>{customer.name}</strong>
                  </div>
                </td>
                <td>{customer.orderCount}</td>
                <td>${customer.totalSpent.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {selectedCustomer && (
          <aside className="details customer-details">
            <div className="customer-profile">
              <span className="customer-avatar large">
                {initials(selectedCustomer.name)}
              </span>
              <div>
                <h2>{selectedCustomer.name}</h2>
                <p>{selectedCustomer.orderCount} orders</p>
              </div>
            </div>

            <p className="total">
              Total spent: ${selectedCustomer.totalSpent.toFixed(2)}
            </p>

            <h3>Order history</h3>
            <div className="customer-orders">
              {selectedOrders.map((order) => (
                <div className="customer-order" key={order.id}>
                  <div>
                    <strong>#{order.id}</strong>
                    <span>{order.date}</span>
                  </div>
                  <div>
                    <span
                      className={`badge badge-${order.status.toLowerCase()}`}
                    >
                      {order.status}
                    </span>
                    <strong>${order.total}</strong>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="close-btn"
              onClick={() => setSelectedCustomer(null)}
            >
              Close
            </button>
          </aside>
        )}
      </div>

      {visibleCustomers.length === 0 && (
        <p className="muted">No customers found.</p>
      )}
    </div>
  );
}
