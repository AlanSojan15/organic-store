const products = [
  { name: "Organic Tomatoes", img: "/images/tomato.png", desc: "Juicy and fresh from the farm." },
  { name: "Chilli Powder", img: "/images/chilli.png", desc: "Pure and chemical-free." },
  { name: "Fresh Spinach", img: "/images/spinach.png", desc: "Green and full of nutrients." },
  { name: "Golden Honey", img: "/images/honey.png", desc: "Natural sweetness packed with health benefits." },
  { name: "Whole Wheat Flour", img: "/images/flour.png", desc: "Stone-ground, healthy and organic." },
  { name: "Almonds", img: "/images/almonds.png", desc: "Crunchy, protein-rich organic almonds." }
]

export default function Products() {
  return (
    <div className="px-2 md:px-6">
      <h2 className="text-xl font-bold text-green-700 mb-3 text-center">Our Products</h2>
      <div className="grid grid-cols-3 gap-3">
        {products.map((p, i) => (
          <div 
            key={i} 
            className="bg-white rounded-md shadow p-2 hover:shadow-md transition text-center"
          >
            <img
              src={p.img} 
              alt={p.name} 
              className="rounded mb-1 w-full h-20 object-contain mx-auto"
            />
            <h3 className="text-base font-semibold text-green-800">{p.name}</h3>
            <p className="text-gray-600 text-xs">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
