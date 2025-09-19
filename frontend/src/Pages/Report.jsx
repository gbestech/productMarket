import React, { useEffect, useState } from "react";
import axios from "axios";

const Report = () => {
  const [products, setProducts] = useState([]);
  const [addedCount, setAddedCount] = useState(0);
  const [deletedCount, setDeletedCount] = useState(0);
  const [showInputs, setShowInputs] = useState(false);
  useEffect(() => {
    // Fetch products
    axios
      .get("http://127.0.0.1:8000/products/")
      .then((res) => {
        setProducts(res.data);
        setAddedCount(res.data.length); // assume all currently in DB are added
      })
      .catch((err) => {
        console.error(err);
      });

    // If your backend tracks deleted items, you can fetch it too
    axios
      .get("http://127.0.0.1:8000/products")
      .then((res) => {
        setDeletedCount(res.data.length);
      })
      .catch(() => {
        // fallback if you don’t have deleted endpoint
        setDeletedCount(0);
      });
  }, []);

  return (
    <div className="max-w-3xl mx-auto mt-20 bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold text-indigo-700 mb-6">
        📊 Product Report
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-gray-50 p-5 rounded-lg shadow-sm text-center">
          <p className="text-gray-500 text-sm">Total Products</p>
          <p className="text-2xl font-semibold text-indigo-600">
            {products.length}
          </p>
        </div>

        <div className="bg-green-50 p-5 rounded-lg shadow-sm text-center">
          <p className="text-gray-500 text-sm">Items Added</p>
          <p className="text-2xl font-semibold text-green-600">{addedCount}</p>
        </div>

        <div className="bg-red-50 p-5 rounded-lg shadow-sm text-center">
          <p className="text-gray-500 text-sm">Items Deleted</p>
          <p className="text-2xl font-semibold text-red-600">{deletedCount}</p>
        </div>
      </div>
      <table className="min-w-full border border-gray-300">
        <thead>
          <tr>
            <th className="px-2 py-1 text-left">
              Add to Existing Product
              <div className="flex items-center mt-1">
                <input
                  type="checkbox"
                  id="toggleInputs"
                  className="mr-2"
                  onChange={(e) => setShowInputs(e.target.checked)}
                />
                <label htmlFor="toggleInputs">Enable</label>
              </div>
              {showInputs && (
                <div className="mt-2 space-y-2">
                  <input
                    type="text"
                    placeholder="Enter value 1"
                    className="border px-2 py-1 w-full rounded"
                  />
                  <input
                    type="text"
                    placeholder="Enter value 2"
                    className="border px-2 py-1 w-full rounded"
                  />
                </div>
              )}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="px-2 py-1">Example Product</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Report;
