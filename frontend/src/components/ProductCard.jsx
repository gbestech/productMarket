import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ product, index }) => {
    return (
      <tr className="border-b hover:bg-gray-50 transition">
        {/* Serial Number */}
        <td className="px-4 py-2 text-left text-gray-700 font-medium">
          {index}
        </td>

        <td className="px-4 py-2 text-left font-medium text-gray-800">
          {product.name}
        </td>
        {/* <td className="px-4 py-2 text-left text-gray-600 text-sm">
                {product.description || "No description available."}
            </td> */}
        <td className="px-4 py-2 text-left text-indigo-600">
          {product.category}
        </td>
        <td className="px-4 py-2 text-left text-green-600">
          ₦{Number(product.price).toLocaleString()}
        </td>
        <td className="px-4 py-2 text-left text-green-600">
          ₦{Number(product.selling_price).toLocaleString()}
        </td>
        <td className="px-4 py-2 text-left text-gray-500">
          {product.quantity}
        </td>
        <td className="px-4 py-2 text-left text-green-600">
          ₦{Number(product.total_value).toLocaleString()}
        </td>
        <td className="px-4 py-2 text-right flex justify-end gap-2">
          <Link title="Do you want to add to the existing product?"
            to={`/addToExisting/${product.slug}`}
            className="px-5 py-2 w-[20] text-sm text-red- hover:bg-blue-700 transition"
          >
            Add
          </Link>
          <Link
            to={`/products/${product.slug}`}
            className="px-5 py-2 text-sm text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition"
          >
            View
          </Link>
          <Link
            to={`/edit-product/${product.slug}`}
            className="px-5 py-2 text-sm text-white bg-green-600 rounded-lg hover:bg-green-700 transition"
          >
            Edit
          </Link>
        </td>
      </tr>
    );
};

export default ProductCard;
