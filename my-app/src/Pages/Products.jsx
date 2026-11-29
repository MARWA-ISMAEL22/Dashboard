import { useState } from "react"

function Products({products}) {
  const [search,setSearch] = useState("");
  return (
   <div className="page">
    <h1>{products.length} Products</h1>
    <div>
      <input value={search} />
    </div>
    <table className="table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Category</th>
          <th>Price</th>
          <th>Stock</th>
        </tr>
      </thead>
      <tbody>
     {products.map((product) => (
        <tr>
          <td>{product.name}</td>
          <td>{product.category}</td>
          <td>${product.price}</td>
          <td><span className={product.stock < 10 ? "badge badge-low" :"bagge"}>{product.stock}</span></td>
        </tr>
      ))}
      </tbody>
    </table>
   </div>
  )
}

export default Products