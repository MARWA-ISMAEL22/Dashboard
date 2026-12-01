import StateCard from "../Components/StateCard"

function Dashboard({products,orders}) {
  return (
    <div className="page">


      <h1>Dashboard</h1>
      <div className="stat-grid">
        <StateCard label="Revenu"  value={10} />
        <StateCard label="Orders"  value={orders.length} />
        <StateCard label="Pending Orders"  value={10} />
        <StateCard label="Low stock orders"  value={10} />
      </div>

    </div>
  )
}

export default Dashboard