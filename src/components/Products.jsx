import React, { useState } from 'react';

const Products = () => {
  const [quantity, setQuantity] = useState(1);
  const [isAddedToCart, setIsAddedToCart] = useState(false);

  const product = {
    id: 1,
    name: "Premium Leather Wallet",
    price: 8999,
    originalPrice: 12999,
    discount: 31,
    rating: 4.8,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&h=500&fit=crop",
    category: "Accessories",
    inStock: true,
    description: "Handcrafted Italian leather wallet with RFID protection. Elegant design meets functionality.",
    features: ["Genuine Leather", "RFID Protected", "Multiple Card Slots", "Premium Quality"]
  };

  const handleAddToCart = () => {
    setIsAddedToCart(true);
    setTimeout(() => setIsAddedToCart(false), 2000);
  };

  return (
    <div 
      className=""
      style={{ fontFamily: "'Georgia', serif", background: "#0a0a0a" }}
    >
      <div className="product-card group">
            {/* Image Container */}
            <div className="relative overflow-hidden bg-[rgba(255,255,255,0.03)] aspect-square mb-4">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Discount Badge */}
              {product.discount > 0 && (
                <div className="absolute top-4 left-4 bg-[#d4af37] text-[#0a0a0a] px-3 py-1 text-xs font-semibold tracking-wider">
                  -{product.discount}%
                </div>
              )}

              {/* Stock Status */}
              <div className="absolute top-4 right-4">
                {product.inStock ? (
                  <div className="flex items-center gap-1 bg-[rgba(0,0,0,0.7)] backdrop-blur-sm px-3 py-1 rounded-full">
                    <svg className="w-3 h-3 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-[10px] text-green-400 tracking-wider">IN STOCK</span>
                  </div>
                ) : (
                  <div className="bg-[rgba(0,0,0,0.7)] backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-[10px] text-red-400 tracking-wider">OUT OF STOCK</span>
                  </div>
                )}
              </div>

              {/* Quick View Overlay */}
              <div className="absolute inset-0 bg-[rgba(0,0,0,0.7)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <button className="text-[#d4af37] text-xs tracking-[0.2em] border border-[#d4af37] px-6 py-3 hover:bg-[#d4af37] hover:text-[#0a0a0a] transition-all duration-300">
                  QUICK VIEW
                </button>
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-3">
              {/* Category */}
              <p className="text-[10px] tracking-[0.3em] text-[rgba(212,175,55,0.6)]">
                {product.category.toUpperCase()}
              </p>

              {/* Product Name */}
              <h3 className="text-[#f5f0e8] text-lg font-normal leading-tight">
                {product.name}
              </h3>

              {/* Rating */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg 
                      key={i}
                      className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-[#d4af37]' : 'text-[rgba(212,175,55,0.2)]'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-[rgba(245,240,232,0.5)] text-xs">
                  {product.rating} ({product.reviews})
                </span>
              </div>

              {/* Price */}
              <div className="flex items-end gap-3 pt-2">
                <span className="text-[#d4af37] text-2xl font-normal">
                  ₹{product.price.toLocaleString()}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-[rgba(245,240,232,0.4)] text-sm line-through mb-1">
                    ₹{product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-[rgba(245,240,232,0.6)] text-sm leading-relaxed">
                {product.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2 pt-2">
                {product.features.map((feature, index) => (
                  <span 
                    key={index}
                    className="text-[10px] tracking-wider text-[rgba(212,175,55,0.8)] bg-[rgba(212,175,55,0.08)] border border-[rgba(212,175,55,0.2)] px-2 py-1"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-3 pt-4">
                <span className="text-[rgba(245,240,232,0.6)] text-xs tracking-wider">QUANTITY</span>
                <div className="flex items-center border border-[rgba(212,175,55,0.3)]">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-[#d4af37] hover:bg-[rgba(212,175,55,0.1)] transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4" />
                    </svg>
                  </button>
                  <span className="px-4 py-2 text-[#f5f0e8] border-x border-[rgba(212,175,55,0.3)] text-center">
                    {quantity}
                  </span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 text-[#d4af37] hover:bg-[rgba(212,175,55,0.1)] transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 pt-4">
                {/* Add to Cart */}
                <button 
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className={`w-full py-3 border transition-all duration-300 flex items-center justify-center gap-2 text-xs tracking-[0.15em] ${
                    product.inStock 
                      ? 'border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0a0a0a]' 
                      : 'border-[rgba(212,175,55,0.3)] text-[rgba(212,175,55,0.3)] cursor-not-allowed'
                  }`}
                >
                  {isAddedToCart ? (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      ADDED TO CART
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      ADD TO CART
                    </>
                  )}
                </button>

                {/* Buy Now */}
                <button 
                  disabled={!product.inStock}
                  className={`w-full py-3 transition-all duration-300 flex items-center justify-center gap-2 text-xs tracking-[0.15em] ${
                    product.inStock
                      ? 'bg-[#d4af37] text-[#0a0a0a] hover:bg-[#e5c158]'
                      : 'bg-[rgba(212,175,55,0.3)] text-[rgba(10,10,10,0.5)] cursor-not-allowed'
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  BUY NOW
                </button>
              </div>

              {/* Wishlist */}
              <button className="w-full py-3 text-[rgba(245,240,232,0.6)] hover:text-[#d4af37] transition-colors flex items-center justify-center gap-2 text-xs tracking-[0.15em]">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                ADD TO WISHLIST
              </button>
            </div>
          </div>

      <style jsx>{`
        .product-card {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(212, 175, 55, 0.1);
          padding: 16px;
          transition: all 0.3s ease;
        }

        .product-card:hover {
          border-color: rgba(212, 175, 55, 0.3);
          background: rgba(255, 255, 255, 0.04);
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(212, 175, 55, 0.15);
        }
      `}</style>
    </div>
  );
};

export default Products;