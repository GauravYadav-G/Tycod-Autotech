import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../../utils/api";
import { Edit, Trash2, Plus, Search, Filter } from "lucide-react";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL PRODUCTS");
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [productsRes, categoriesRes] = await Promise.all([
        api.get("/products", {
          headers: { "x-admin-request": "true" },
          params: {
            category: categoryFilter !== "ALL PRODUCTS" ? categoryFilter : undefined,
            search: search || undefined,
          },
        }),
        api.get("/categories"),
      ]);

      setProducts(productsRes.data);
      setCategories(categoriesRes.data);
    } catch (error) {
      console.error("Error loading products data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [categoryFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchData();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await api.delete(`/products/${id}`);
      setProducts(products.filter((p) => p.id !== id));
    } catch (error) {
      alert("Failed to delete product");
      console.error(error);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Product Catalog Manager</h2>
          <p className="text-slate-400 text-sm mt-1">
            Create and edit engine parts, gearboxes, brake drums, and other auto components.
          </p>
        </div>
        <Link
          to="/admin/products/new"
          className="flex items-center gap-2 bg-[#B20600] hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg text-sm transition shadow-lg"
        >
          <Plus size={16} />
          Add Product
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between shadow-md">
        <form onSubmit={handleSearchSubmit} className="flex-grow w-full md:max-w-md flex gap-2">
          <div className="relative flex-grow">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, SKU or description..."
              className="w-full bg-slate-950 border border-slate-850 focus:border-slate-700 rounded-xl py-2.5 pl-10 pr-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#B20600]"
            />
          </div>
          <button
            type="submit"
            className="bg-slate-800 hover:bg-slate-750 text-white text-sm font-semibold px-4 rounded-xl transition"
          >
            Search
          </button>
        </form>

        <div className="flex gap-2 w-full md:w-auto items-center">
          <Filter size={16} className="text-slate-500 hidden sm:block" />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-slate-950 border border-slate-850 rounded-xl py-2.5 px-4 text-white text-sm focus:outline-none w-full sm:w-56"
          >
            <option value="ALL PRODUCTS">All Categories</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Table */}
      {loading ? (
        <div className="flex items-center justify-center min-h-[40vh]">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#B20600]"></div>
        </div>
      ) : products.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-500">
          No products found matching your search. Click "Add Product" to add a new catalog item.
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-medium bg-slate-900">
                  <th className="p-4 pl-6">Preview</th>
                  <th className="p-4">Name</th>
                  <th className="p-4">SKU</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 pr-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850">
                {products.map((product) => (
                  <tr
                    key={product._id}
                    className="hover:bg-slate-800/20 text-slate-300 transition"
                  >
                    <td className="p-4 pl-6">
                      <div className="w-12 h-12 rounded-lg bg-white border border-slate-800 p-1 flex items-center justify-center">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            className="max-w-full max-h-full object-contain"
                          />
                        ) : (
                          <span className="text-[9px] text-slate-400">N/A</span>
                        )}
                      </div>
                    </td>
                    <td className="p-4 font-semibold text-white">
                      {product.name}
                      <span className="block text-slate-500 text-xs font-normal max-w-xs truncate">
                        {product.description}
                      </span>
                    </td>
                    <td className="p-4 text-xs font-mono">{product.sku || "N/A"}</td>
                    <td className="p-4 text-xs font-medium uppercase tracking-wider text-[#B20600]">
                      {product.category}
                    </td>
                    <td className="p-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                          product.isActive
                            ? "bg-green-500/10 border-green-500/30 text-green-400"
                            : "bg-red-500/10 border-red-500/30 text-red-400"
                        }`}
                      >
                        {product.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="p-4 pr-6 text-right space-x-2">
                      <Link
                        to={`/admin/products/edit/${product.id}`}
                        className="inline-flex p-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition"
                        title="Edit Product"
                      >
                        <Edit size={14} />
                      </Link>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="inline-flex p-2 bg-red-950/20 hover:bg-red-950/40 text-red-400 hover:text-red-300 rounded-lg transition border border-red-900/30"
                        title="Delete Product"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
