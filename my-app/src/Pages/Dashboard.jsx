import BarChart from "../Components/BarChart";
import StateCard from "../Components/StateCard"

function Dashboard({products,orders}) {
  const filteredOrders = orders.filter((order)=>order.status !=="Canclled");
  const revenu = filteredOrders.reduce((sum,order)=>sum + order.total,0);
  const pending =orders.filter((order)=> order.status ==="Pending");
  const lowStock= products.filter((product)=>product.stock < 10);
  const statuses = ["Pending","Shipped","Delivered","Cancelled"];
  const ordersByStatus = statuses.map((status)=>
  (
    {
       label : status,
      value : orders.filter((order)=>order.status === status).length
  
    }
  ))
  const categories = ["Electronics","Clothing","Home","Beauty"];
  const ordersByCategory =  categories.map((category)=>(
    {
       label : category,
      value : products.filter((product)=>product.category === category).length
  
    }
  ))

  return (
    <div className="page">


      <h1>Dashboard</h1>
      <div className="stat-grid">
        <StateCard label="Revenu"  value={revenu} />
        <StateCard label="Orders"  value={orders.length} />
        <StateCard label="Pending Orders"  value={pending.length} />
        <StateCard label="Low stock orders"  value={lowStock.length} />
      </div>
      <div className="chart-grid">
        <BarChart title="orders by status"  data={ordersByStatus}total={orders.length }/>
        <BarChart title="orders by category"  data={ordersByCategory}total={orders.length }/>
      </div>
    
    </div>
  )
}
 
export default Dashboard