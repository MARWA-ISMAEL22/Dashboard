import { useState } from "react";

const categories = ["All", "Electronics", "Clothing", "Home", "Beauty"];

function Products({ products }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedProductId, setSelectedProductId] = useState(null);

  const visible = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const selectedProduct = products.find(
    (product) => product.id === selectedProductId
  );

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
        <select
          className="select"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="split">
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
              <tr
                key={product.id}
                className={selectedProductId === product.id ? "selected" : ""}
                onClick={() => setSelectedProductId(product.id)}
              >
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>${product.price.toFixed(2)}</td>
                <td>
                  <span
                    className={product.stock < 10 ? "badge badge-low" : "badge"}
                  >
                    {product.stock}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {selectedProduct && (
          <aside className="details">
            <h2>{selectedProduct.name}</h2>

            <p><strong>Category:</strong> {selectedProduct.category}</p>
            <p>{selectedProduct.description}</p>

            <p><strong>Price:</strong> {selectedProduct.price.toFixed(2)} JD</p>
            <p><strong>In stock:</strong> {selectedProduct.stock}</p>
            <p><strong>Rating:</strong> ⭐ {selectedProduct.rating}</p>

            <button
              type="button"
              className="close-btn"
              onClick={() => setSelectedProductId(null)}
            >
              Close
            </button>
          </aside>
        )}
      </div>

      {visible.length === 0 && (
        <p className="muted">No products found.</p>
      )}
    </div>
  );
}

export default Products;
