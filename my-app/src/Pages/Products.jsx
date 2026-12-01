import { useState } from "react";

const categories = ["All", "Electronics", "Clothing", "Home", "Beauty"];
function Products({ products }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const visible = products.filter((product) => {
    
    const matchesSearch =   product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });
  return (
    <div className="page">
      <h1>{products.length} Products</h1>
      <div className="toolbar">
        <input
          className="input"
          value={search}
          placeholder="Search by name.."
          onChange={(event) => setSearch(event.target.value)}
        />
        <select className="select"  value={category} onChange={(event)=>setCategory(event.target.value)}>
          {categories.map((category) => {
            return <option>{category}</option>;
          })}
        </select>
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
          {visible.map((product) => (
            <tr>
              <td>{product.name}</td>
              <td>{product.category}</td>
              <td>${product.price}</td>
              <td>
                <span
                  className={product.stock < 10 ? "badge badge-low" : "bagge"}
                >
                  {product.stock}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Products;
