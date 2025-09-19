// import React, { useEffect, useState } from "react";
// import { Link, useParams, useNavigate } from "react-router-dom";
// import axios from "axios";

// const ProductDetail = () => {
//     const { slug } = useParams();
//     const navigate = useNavigate();
//     const [product, setProduct] = useState(null);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);

//     useEffect(() => {
//         axios.get(`http://127.0.0.1:8000/products/${slug}`)
//             .then((res) => {
//                 setProduct(res.data);
//                 setLoading(false);
//             })
//             .catch((err) => {
//                 console.error(err);
//                 setError("Failed to load product.");
//                 setLoading(false);
//             });
//     }, [slug]);

//     const handleDelete = () => {
//         if (window.confirm("Are you sure you want to delete this product?")) {
//             axios.delete(`http://127.0.0.1:8000/products/${slug}`)
//                 .then(() => navigate("/"))
//                 .catch((err) => {
//                     console.error(err);
//                     alert("Failed to delete product.");
//                 });
//         }
//     };

//     if (loading) {
//         return <p className="text-center mt-10 text-gray-500">Loading product...</p>;
//     }

//     if (error) {
//         return <p className="text-center mt-10 text-red-500">{error}</p>;
//     }

//     if (!product) {
//         return <p className="text-center mt-10 text-gray-500">No product found.</p>;
//     }

//     return (
//       <div className="max-w-2xl mx-auto bg-white shadow-sm rounded-xl p-4 mt-12 w-full overflow-x-hidden">
//         {/* Title */}
//         <h2 className="text-2xl font-bold text-indigo-700 mb-2 break-words">
//           {product.name}
//         </h2>

//         {/* Category + Date */}
//         <div className="flex flex-wrap items-center justify-between text-xs text-gray-500 mb-4">
//           <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 font-medium text-sm">
//             {product.category}
//           </span>
//           <span>📅 {new Date(product.created).toLocaleDateString()}</span>
//         </div>

//         {/* Description */}
//         <p className="text-gray-700 leading-relaxed mb-4 text-sm break-words">
//           {product.description || "No description available."}
//         </p>

//         {/* Prices & Quantity */}
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
//           <div className="bg-gray-50 p-3 rounded-lg shadow-sm text-center">
//             <p className="text-gray-500 text-xs">Cost Price</p>
//             <p className="text-lg font-semibold text-green-600">
//               ₦{Number(product.price).toLocaleString()}
//             </p>
//           </div>
//           <div className="bg-gray-50 p-3 rounded-lg shadow-sm text-center">
//             <p className="text-gray-500 text-xs">Selling Price</p>
//             <p className="text-lg font-semibold text-green-600">
//               ₦{Number(product.selling_price).toLocaleString()}
//             </p>
//           </div>
//           <div className="bg-gray-50 p-3 rounded-lg shadow-sm text-center">
//             {product.quantity < 5 && (
//               <p className="text-red-600 font-semibold mb-3 text-sm">
//                 ⚠️ Low stock! Only {product.quantity} left. Please add more
//                 products.
//               </p>
//             )}
//           </div>
//         </div>

//         {/* Buttons */}
//         <div className="flex flex-col sm:flex-row gap-3">
//           <Link to={`/edit-product/${product.slug}`} className="flex-1">
//             <button className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition text-sm">
//               ✏️ Edit
//             </button>
//           </Link>
//           <button
//             onClick={handleDelete}
//             className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition text-sm"
//           >
//             🗑️ Delete
//           </button>
//         </div>
//       </div>
//     );
// };

// export default ProductDetail;


import React, { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/products/${slug}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load product.");
        setLoading(false);
      });
  }, [slug]);

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      axios
        .delete(`http://127.0.0.1:8000/products/${slug}`)
        .then(() => navigate("/"))
        .catch((err) => {
          console.error(err);
          alert("Failed to delete product.");
        });
    }
  };

  if (loading) {
    return (
      <p className="text-center mt-10 text-gray-500">Loading product...</p>
    );
  }

  if (error) {
    return <p className="text-center mt-10 text-red-500">{error}</p>;
  }

  if (!product) {
    return <p className="text-center mt-10 text-gray-500">No product found.</p>;
  }

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-sm rounded-xl p-4 mt-12 w-full overflow-x-hidden">
      {/* Title */}
      <h2 className="text-2xl font-bold text-indigo-700 mb-2 break-words">
        {product.name}
      </h2>

      {/* Category + Date */}
      <div className="flex flex-wrap items-center justify-between text-xs text-gray-500 mb-4">
        <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 font-medium text-sm">
          {product.category}
        </span>
        <span>📅 {new Date(product.created).toLocaleDateString()}</span>
      </div>

      {/* Description */}
      <p className="text-gray-700 leading-relaxed mb-4 text-sm break-words">
        {product.description || "No description available."}
      </p>

      {/* Low Stock Warning */}
      {product.quantity < 5 && (
        <p className="text-red-600 font-semibold mb-3 text-sm">
          ⚠️ Low stock! Only {product.quantity} left. Please add more products.
        </p>
      )}

      {/* Prices & Quantity */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        <div className="bg-gray-50 p-3 rounded-lg shadow-sm text-center">
          <p className="text-gray-500 text-xs">Cost Price</p>
          <p className="text-lg font-semibold text-green-600">
            ₦{Number(product.price).toLocaleString()}
          </p>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg shadow-sm text-center">
          <p className="text-gray-500 text-xs">Selling Price</p>
          <p className="text-lg font-semibold text-green-600">
            ₦{Number(product.selling_price).toLocaleString()}
          </p>
        </div>
        <div
          className={`p-3 rounded-lg shadow-sm text-center ${
            product.quantity < 5
              ? "bg-red-100 text-red-600"
              : "bg-gray-50 text-indigo-600"
          }`}
        >
          <p className="text-gray-500 text-xs">In Stock</p>
          <p className="text-lg font-semibold">{product.quantity}</p>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Link to={`/edit-product/${product.slug}`} className="flex-1">
          <button className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition text-sm">
            ✏️ Edit
          </button>
        </Link>
        <button
          onClick={handleDelete}
          className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition text-sm"
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;
