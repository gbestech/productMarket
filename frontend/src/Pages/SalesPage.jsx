// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { toWords } from "number-to-words"; // Import converter

// const SalesPage = () => {
//     const [products, setProducts] = useState([]);
//     const [selectedId, setSelectedId] = useState("");
//     const [cart, setCart] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);
//     const [showModal, setShowModal] = useState(false);

//     // Fetch products
//     useEffect(() => {
//         axios
//             .get("http://127.0.0.1:8000/products/")
//             .then((res) => {
//                 setProducts(res.data);
//                 setLoading(false);
//             })
//             .catch((err) => {
//                 console.error(err);
//                 setError("Failed to load products.");
//                 setLoading(false);
//             });
//     }, []);

//     // Add product to cart
//     const handleAdd = () => {
//         if (!selectedId) return;
//         const product = products.find((p) => p.id === parseInt(selectedId));
//         if (!product) return;

//         const existing = cart.find((item) => item.id === product.id);

//         if (existing) {
//             if (existing.qty >= product.quantity) {
//                 alert(`You cannot add more than ${product.quantity} of ${product.name}`);
//                 return;
//             }
//             setCart(
//                 cart.map((item) =>
//                     item.id === product.id ? { ...item, qty: item.qty + 1 } : item
//                 )
//             );
//         } else {
//             if (product.quantity <= 0) {
//                 alert(`${product.name} is out of stock.`);
//                 return;
//             }
//             setCart([...cart, { ...product, qty: 1 }]);
//         }
//     };

//     // Update quantity manually
//     const handleQtyChange = (id, newQty) => {
//         setCart((prevCart) =>
//             prevCart.map((item) => {
//                 if (item.id === id) {
//                     if (newQty <= 0) return item;
//                     if (newQty > item.quantity) {
//                         alert(`Only ${item.quantity} available for ${item.name}`);
//                         return item;
//                     }
//                     return { ...item, qty: newQty };
//                 }
//                 return item;
//             })
//         );
//     };

//     // Remove product
//     const handleRemove = (id) => {
//         setCart(cart.filter((item) => item.id !== id));
//     };

//     // Submit sale
//     const handleSubmit = () => {
//         setShowModal(true);
//     };

//     // Confirm Sale
//     const confirmSale = () => {
//         const saleData = {
//             items: cart.map((item) => ({
//                 product: item.id,
//                 qty: item.qty,
//                 price: item.price,
//             })),
//             total: total,
//         };

//         axios
//             .post("http://127.0.0.1:8000/sales", saleData)
//             .then(() => {
//                 alert("Sale recorded successfully!");
//                 setCart([]);
//                 setShowModal(false);
//             })
//             .catch((err) => {
//                 console.error(err);
//                 alert("Failed to record sale.");
//             });
//     };

//     // Total
//     const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
//     const totalInWords = total > 0 ? `${toWords(total)} Naira Only` : "";

//     if (loading) return <p className="text-center mt-6">Loading products...</p>;
//     if (error) return <p className="text-center mt-6 text-red-500">{error}</p>;

//     return (
//         <div className="ml-64 p-6 max-w-5xl mt-16"> {/* 👈 Push right for sidebar */}
//             <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
//                 Sales Page
//             </h2>

//             {/* Product Selection */}
//             <div className="flex gap-2 mb-6">
//                 <select
//                     className="flex-1 p-2 border rounded"
//                     value={selectedId}
//                     onChange={(e) => setSelectedId(e.target.value)}
//                 >
//                     <option value="">-- Select Product --</option>
//                     {products.map((product) => (
//                         <option key={product.id} value={product.id}>
//                             {product.name} | ₦{Number(product.price).toLocaleString()} | Qty:{" "}
//                             {product.quantity}
//                         </option>
//                     ))}
//                 </select>
//                 <button
//                     onClick={handleAdd}
//                     className="px-4 py-2 bg-blue-600 text-white rounded"
//                 >
//                     Add
//                 </button>
//             </div>

//             {/* Cart Table */}
//             {cart.length > 0 ? (
//                 <div className="overflow-x-auto mt-8">
//                     <table className="min-w-full border border-gray-200 rounded-lg shadow-md ">
//                         <thead className="bg-gray-100">
//                             <tr>
//                                 <th className="px-4 py-2 text-left">Name</th>
//                                 <th className="px-4 py-2 text-left">Price (₦)</th>
//                                 <th className="px-4 py-2 text-left">Quantity</th>
//                                 <th className="px-4 py-2 text-left">Total (₦)</th>
//                                 <th className="px-4 py-2 text-left">Action</th>
//                             </tr>
//                         </thead>
//                         <tbody>
//                             {cart.map((item) => (
//                                 <tr key={item.id} className="border-b hover:bg-gray-50">
//                                     <td className="px-4 py-2">{item.name}</td>
//                                     <td className="px-4 py-2">
//                                         ₦{Number(item.price).toLocaleString()}
//                                     </td>
//                                     <td className="px-4 py-2">
//                                         <input
//                                             type="number"
//                                             min="1"
//                                             max={item.quantity}
//                                             value={item.qty}
//                                             onChange={(e) =>
//                                                 handleQtyChange(item.id, parseInt(e.target.value))
//                                             }
//                                             className="w-16 p-1 border rounded"
//                                         />{" "}
//                                         / {item.quantity}
//                                     </td>
//                                     <td className="px-4 py-2">
//                                         ₦{Number(item.price * item.qty).toLocaleString()}
//                                     </td>
//                                     <td className="px-4 py-2">
//                                         <button
//                                             onClick={() => handleRemove(item.id)}
//                                             className="px-3 py-1 bg-red-500 text-white rounded"
//                                         >
//                                             Remove
//                                         </button>
//                                     </td>
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>

//                     {/* Grand Total + Submit */}
//                     <div className="mt-4">
//                         <div className="font-bold text-lg">
//                             Total: ₦{Number(total).toLocaleString()}
//                         </div>
//                         <div className="italic text-gray-600 mb-4">
//                             {totalInWords.charAt(0,1).toUpperCase() + totalInWords.slice(1)}
//                         </div>

//                         <div className="flex justify-end">
//                             <button
//                                 onClick={handleSubmit}
//                                 className="px-5 py-2 bg-green-600 text-white rounded hover:bg-green-700"
//                             >
//                                 Submit Sale
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             ) : (
//                 <p className="text-center text-gray-500">
//                     No products in cart yet.
//                 </p>
//             )}

//             {/* Modal */}
//             {showModal && (
//                 <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
//                     <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg">
//                         <h3 className="text-lg font-bold mb-4">Confirm Sale</h3>
//                         <ul className="mb-4">
//                             {cart.map((item) => (
//                                 <li key={item.id} className="flex justify-between mb-2">
//                                     <span>
//                                         {item.name} (x{item.qty})
//                                     </span>
//                                     <span>
//                                         ₦{Number(item.price * item.qty).toLocaleString()}
//                                     </span>
//                                 </li>
//                             ))}
//                         </ul>
//                         <div className="font-bold mb-2">
//                             Total: ₦{Number(total).toLocaleString()}
//                         </div>
//                         <div className="italic text-gray-600 mb-4">
//                             {totalInWords}
//                         </div>
//                         <div className="flex justify-end gap-2">
//                             <button
//                                 onClick={() => setShowModal(false)}
//                                 className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
//                             >
//                                 Cancel
//                             </button>
//                             <button
//                                 onClick={confirmSale}
//                                 className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
//                             >
//                                 Confirm
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default SalesPage;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { toWords } from "number-to-words"; // Import converter

const SalesPage = () => {
    const [products, setProducts] = useState([]);
    const [selectedId, setSelectedId] = useState("");
    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showModal, setShowModal] = useState(false);

    // Fetch products
    useEffect(() => {
        axios
            .get("http://127.0.0.1:8000/products/")
            .then((res) => {
                setProducts(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setError("Failed to load products.");
                setLoading(false);
            });
    }, []);

    // Add product to cart
    const handleAdd = () => {
        if (!selectedId) return;
        const product = products.find((p) => p.id === parseInt(selectedId));
        if (!product) return;

        const existing = cart.find((item) => item.id === product.id);

        if (existing) {
            if (existing.qty >= product.quantity) {
                alert(`You cannot add more than ${product.quantity} of ${product.name}`);
                return;
            }
            setCart(
                cart.map((item) =>
                    item.id === product.id ? { ...item, qty: item.qty + 1 } : item
                )
            );
        } else {
            if (product.quantity <= 0) {
                alert(`${product.name} is out of stock.`);
                return;
            }
            setCart([...cart, { ...product, qty: 1 }]);
        }
    };

    // Update quantity manually
    const handleQtyChange = (id, newQty) => {
        setCart((prevCart) =>
            prevCart.map((item) => {
                if (item.id === id) {
                    if (newQty <= 0) return item;
                    if (newQty > item.quantity) {
                        alert(`Only ${item.quantity} available for ${item.name}`);
                        return item;
                    }
                    return { ...item, qty: newQty };
                }
                return item;
            })
        );
    };

    // Remove product
    const handleRemove = (id) => {
        setCart(cart.filter((item) => item.id !== id));
    };

    // Submit sale
    const handleSubmit = () => {
        setShowModal(true);
    };

    // Confirm Sale
    const confirmSale = () => {
        const saleData = {
            items: cart.map((item) => ({
                product: item.id,
                qty: item.qty,
                price: item.price,
            })),
            total: total,
        };

        axios
            .post("http://127.0.0.1:8000/sales", saleData)
            .then(() => {
                alert("Sale recorded successfully!");
                setCart([]);
                setShowModal(false);
            })
            .catch((err) => {
                console.error(err);
                alert("Failed to record sale.");
            });
    };

    // Total
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const totalInWords = total > 0 ? `${toWords(total)} Naira Only` : "";

    if (loading) return <p className="text-center mt-6">Loading products...</p>;
    if (error) return <p className="text-center mt-6 text-red-500">{error}</p>;

    return (
        <div className="ml-64 pt-20 p-6 max-w-5xl"> {/* 👈 mt replaced with pt-20 to push below navbar */}
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                Sales Page
            </h2>

            {/* Product Selection */}
            <div className="flex gap-2 mb-6">
                <select
                    className="flex-1 p-2 border rounded"
                    value={selectedId}
                    onChange={(e) => setSelectedId(e.target.value)}
                >
                    <option value="">-- Select Product --</option>
                    {products.map((product) => (
                        <option key={product.id} value={product.id}>
                            {product.name} | ₦{Number(product.price).toLocaleString()} | Qty:{" "}
                            {product.quantity}
                        </option>
                    ))}
                </select>
                <button
                    onClick={handleAdd}
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                >
                    Add
                </button>
            </div>

            {/* Cart Table */}
            {cart.length > 0 ? (
                <div className="overflow-x-auto mt-8">
                    <table className="min-w-full border border-gray-200 rounded-lg shadow-md">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-4 py-2 text-left">Name</th>
                                <th className="px-4 py-2 text-left">Price (₦)</th>
                                <th className="px-4 py-2 text-left">Quantity</th>
                                <th className="px-4 py-2 text-left">Total (₦)</th>
                                <th className="px-4 py-2 text-left">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cart.map((item) => (
                                <tr key={item.id} className="border-b hover:bg-gray-50">
                                    <td className="px-4 py-2">{item.name}</td>
                                    <td className="px-4 py-2">
                                        ₦{Number(item.price).toLocaleString()}
                                    </td>
                                    <td className="px-4 py-2">
                                        <input
                                            type="number"
                                            min="1"
                                            max={item.quantity}
                                            value={item.qty}
                                            onChange={(e) =>
                                                handleQtyChange(item.id, parseInt(e.target.value))
                                            }
                                            className="w-16 p-1 border rounded"
                                        />{" "}
                                        / {item.quantity}
                                    </td>
                                    <td className="px-4 py-2">
                                        ₦{Number(item.price * item.qty).toLocaleString()}
                                    </td>
                                    <td className="px-4 py-2">
                                        <button
                                            onClick={() => handleRemove(item.id)}
                                            className="px-3 py-1 bg-red-500 text-white rounded"
                                        >
                                            Remove
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* Grand Total + Submit */}
                    <div className="mt-4">
                        <div className="font-bold text-lg">
                            Total: ₦{Number(total).toLocaleString()}
                        </div>
                        <div className="italic text-gray-600 mb-4">
                            {totalInWords ? totalInWords.charAt(0).toUpperCase() + totalInWords.slice(1) : ""}
                        </div>

                        <div className="flex justify-end">
                            <button
                                onClick={handleSubmit}
                                className="px-5 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                            >
                                Submit Sale
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                <p className="text-center text-gray-500">No products in cart yet.</p>
            )}

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg">
                        <h3 className="text-lg font-bold mb-4">Confirm Sale</h3>
                        <ul className="mb-4">
                            {cart.map((item) => (
                                <li key={item.id} className="flex justify-between mb-2">
                                    <span>
                                        {item.name} (x{item.qty})
                                    </span>
                                    <span>
                                        ₦{Number(item.price * item.qty).toLocaleString()}
                                    </span>
                                </li>
                            ))}
                        </ul>
                        <div className="font-bold mb-2">
                            Total: ₦{Number(total).toLocaleString()}
                        </div>
                        <div className="italic text-gray-600 mb-4">{totalInWords}</div>
                        <div className="flex justify-end gap-2">
                            <button
                                onClick={() => setShowModal(false)}
                                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmSale}
                                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                            >
                                Confirm
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SalesPage;
