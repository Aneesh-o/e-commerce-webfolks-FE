import React from 'react'
import Header from '../layout/Header'
import Products from '../components/Products'

const Home = () => {
  return (
    <div className="min-h-screen bg-stone-50">
    <Header/>

      {/* Hero */}
      <section style={{background: "linear-gradient(to bottom right, #1c1917, #292524, #78350f)"}} className="0 text-white py-25 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1">
            <span className="inline-block bg-amber-500/20 text-amber-400 text-xs font-bold px-3 py-1.5 rounded-full mb-4 tracking-widest uppercase">Spring Collection 2025</span>
            <h1 className="text-4xl md:text-5xl font-black leading-tight mb-4">
              Discover<br />
              <span className="text-amber-400">Curated</span> Products<br />
              You'll Love
            </h1>
            <p className="text-stone-300 text-base mb-8 max-w-md">Shop thousands of handpicked items from trusted sellers. Quality guaranteed, delivered fast.</p>
            <div className="flex gap-3">
              <button className="bg-amber-500 hover:bg-amber-400 text-white font-semibold px-6 py-3 rounded-xl text-sm flex items-center gap-2 transition-colors">
                Shop Now 
              </button>
              <button className="border border-white/20 hover:border-white/40 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-colors">
                View Deals
              </button>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-3xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500&h=500&fit=crop" alt="Hero" className="w-full h-full object-cover" />
              </div>
              
            </div>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="max-w-7xl mx-auto px-6 mt-8">
        <div className="flex items-center gap-3 flex-wrap">
          {['All', 'Electronics', 'Accessories', 'Footwear', 'Bags', 'Home', 'Wearables', 'Kitchen', 'Lifestyle'].map((cat, i) => (
            <button
              key={cat}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${i === 0 ? 'bg-amber-500 text-white shadow-sm' : 'bg-white text-stone-600 border border-stone-200 hover:border-amber-400 hover:text-amber-600'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="max-w-7xl mx-auto px-6 mt-8 pb-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-[10px] tracking-[0.4em] text-[rgba(212,175,55,0.6)] mb-2">
            PRODUCTS
          </p>
          <h1 className="text-[34px] font-normal text-[rgba(212,175,55,0.6)] mb-2">
            Curated Collection
          </h1>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          
          <Products/>
          
        </div>
      </section>

      
    </div>
  )
}

export default Home