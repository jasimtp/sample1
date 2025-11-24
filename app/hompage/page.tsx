
//     import React from "react";

// export default function HomePage() {
//   const products = [
//    { id: 1, name: "Urban Leather Boots", price: 2499, img: "https://www.saintg.in/cdn/shop/files/Untitled-3.7_1800x1800.jpg?v=1748930965" },
//     { id: 2, name: "Classic Brown Boots", price: 1999, img: "	https://m.media-amazon.com/images/I/61evdw34eeL._AC_UY1000_.jpg" },
//     { id: 3, name: "Black Premium Boots", price: 2799, img: "	https://www.saintg.in/cdn/shop/files/Untitled-3.7_1800x1800.jpg?v=1748930965" },
//     { id: 4, name: "Winter Grip Boots", price: 2999, img: "https://m.media-amazon.com/images/I/61evdw34eeL._AC_UY1000_.jpg" },


//   ];

//   return (
//     <div className="min-h-screen bg-gray-100">
//       {/* Header */}
//       <header className="bg-black text-white p-5 flex justify-between items-center shadow">
//         <h1 className="text-2xl font-bold">Boots Shop</h1>
//         <nav className="flex gap-6 text-lg">
//           <a href="#" className="hover:text-gray-300">Home</a>
//           <a href="#" className="hover:text-gray-300">Products</a>
//           <a href="#" className="hover:text-gray-300">Contact</a>
//         </nav>
//       </header>

//       <div className="p-6">
//     <div className="min-h-screen bg-gray-100 p-6">
//       {/* Hero Section */}
//       <section className="text-center py-10 bg-white shadow rounded-2xl mb-10">
//         <h1 className="text-4xl font-bold mb-4">Premium Boots Collection</h1>
//         <p className="text-lg text-gray-600 mb-6">Step into style with the latest boot designs</p>
//         <button className="px-6 py-3 bg-black text-white rounded-xl text-lg hover:bg-gray-800 transition">Shop Now</button>
//       </section>

//       {/* Product Grid */}
//       <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
//         {products.map((item) => (
//           <div key={item.id} className="bg-white p-4 rounded-2xl shadow hover:scale-105 transition cursor-pointer">
//             <img src={item.img} alt={item.name} className="rounded-xl mb-4 w-full" />
//             <h2 className="text-xl font-semibold mb-2">{item.name}</h2>
//             <p className="text-gray-700 mb-3">₹{item.price}</p>
//             <button className="w-full py-2 bg-black text-white rounded-xl hover:bg-gray-900 transition">Add to Cart</button>
//           </div>
//         ))}
//       </section>
//       </div>

//       {/* Footer */}
//       <footer className="bg-black text-white text-center p-5 mt-10">
//         <p className="text-lg">© 2025 Boots Shop. All Rights Reserved.</p>
//       </footer>
//     </div>
//   );
import React from "react";
import "./page.css";

export default function HomePage() {
  const products = [
    { id: 1, name: "Urban Leather Boots", price: 2499, img: "https://www.saintg.in/cdn/shop/files/Untitled-3.7_1800x1800.jpg?v=1748930965" },
    { id: 2, name: "Classic Brown Boots", price: 1999, img: "https://m.media-amazon.com/images/I/61evdw34eeL._AC_UY1000_.jpg" },
    { id: 3, name: "Black Premium Boots", price: 2799, img: "https://www.saintg.in/cdn/shop/files/Untitled-3.7_1800x1800.jpg?v=1748930965" },
    { id: 4, name: "Winter Grip Boots", price: 2999, img: "https://m.media-amazon.com/images/I/61evdw34eeL._AC_UY1000_.jpg" },
  ];

  return (
    <div className="home-container">

      {/* Header */}
      <header className="header">
        <h1 className="logo">Boots Shop</h1>
        <nav className="nav-links">
          <a href="#">Home</a>
          <a href="#">Products</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      <div className="content-area">
        {/* Hero Section */}
        <section className="hero">
          <h1>Premium Boots Collection</h1>
          <p>Step into style with the latest boot designs</p>
          <button>Shop Now</button>
        </section>

        {/* Product Grid */}
        <section className="product-grid">
          {products.map((item) => (
            <div key={item.id} className="product-card">
              <img src={item.img} alt={item.name} />
              <h2>{item.name}</h2>
              <p>₹{item.price}</p>
              <button>Add to Cart</button>
            </div>
          ))}
        </section>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Boots Shop. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
