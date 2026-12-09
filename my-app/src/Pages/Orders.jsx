import { useState } from "react";

export default function Orders({ orders = [] }) {
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [statusOverrides, setStatusOverrides] = useState({});

  const statusClass = (status) => `badge badge-${status.toLowerCase()}`;

  const statusOptions = ["Pending", "Shipped", "Delivered", "Cancelled"];
  const displayedOrders = orders.map((order) => ({
    ...order,
    status: statusOverrides[order.id] ?? order.status,
  }));
  const statuses = [
    "All",
    ...new Set(displayedOrders.map((order) => order.status)),
  ];
  const filteredOrders =
    selectedStatus === "All"
      ? displayedOrders
      : displayedOrders.filter((order) => order.status === selectedStatus);
  const selectedOrder = displayedOrders.find(
    (order) => order.id === selectedOrderId,
  );

  const changeOrderStatus = (status) => {
    setStatusOverrides((currentOverrides) => ({
      ...currentOverrides,
      [selectedOrderId]: status,
    }));
  };

  return (
    <div className="page">
      <h1>{orders.length} Orders</h1>

      <div className="toolbar" aria-label="Filter orders by status">
        {statuses.map((status) => (
          <button
            key={status}
            type="button"
            className={`chip ${selectedStatus === status ? "active" : ""}`}
            onClick={() => setSelectedStatus(status)}
            aria-pressed={selectedStatus === status}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="split">
        <table className="table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Status</th>
              <th>Total</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => (
              <tr
                key={order.id}
                className={selectedOrderId === order.id ? "selected" : ""}
                onClick={() => setSelectedOrderId(order.id)}
              >
                <td>#{order.id}</td>
                <td>{order.customer}</td>
                <td>
                  <span className={statusClass(order.status)}>
                    {order.status}
                  </span>
                </td>
                <td>${order.total}</td>
                <td>{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {selectedOrder && (
          <aside className="details order-details">
            <div className="order-details-header">
              <div>
                <p className="detail-label">Order details</p>
                <h2>#{selectedOrder.id}</h2>
              </div>
              <span className={statusClass(selectedOrder.status)}>
                {selectedOrder.status}
              </span>
            </div>

            <div className="order-summary">
              <div className="summary-item">
                <span>Customer</span>
                <strong>{selectedOrder.customer}</strong>
              </div>
              <div className="summary-item">
                <span>Order date</span>
                <strong>{selectedOrder.date}</strong>
              </div>
            </div>

            <div className="order-items-section">
              <div className="section-heading">
                <h3>Items</h3>
                <span>{selectedOrder.items.length} items</span>
              </div>

              <div className="order-items">
                {selectedOrder.items.map((item, index) => (
                  <div className="order-item" key={`${item.name}-${index}`}>
                    <div className="order-item-info">
                      <strong>{item.name}</strong>
                      <span>
                        Qty: {item.qty} × ${item.price}
                      </span>
                    </div>
                    <strong>${(item.qty * item.price).toFixed(2)}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="order-total-row">
              <span>Total</span>
              <strong>${selectedOrder.total.toFixed(2)}</strong>
            </div>

            <div className="order-status-field">
              <label htmlFor="order-status">Order status</label>
              <select
                id="order-status"
                className="select"
                value={selectedOrder.status}
                onChange={(event) => changeOrderStatus(event.target.value)}
              >
                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              className="close-btn"
              onClick={() => setSelectedOrderId(null)}
            >
              Close details
            </button>
          </aside>
        )}
      </div>

      {filteredOrders.length === 0 && (
        <p className="muted">No orders available for this status.</p>
      )}
    </div>
  );
}
