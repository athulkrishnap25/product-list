export default function ProductCard({ product }) {
  return (
    <div className="bg-white p-4 rounded shadow hover:shadow-lg transition">
      <img 
        src={product.image} 
        alt={product.title} 
        className="w-full h-48 object-contain mb-4" 
      />
      <h2 className="font-semibold text-lg mb-2">{product.title}</h2>
      <p className="text-gray-700 mb-2">${product.price}</p>
      <span className="text-sm bg-gray-200 px-2 py-1 rounded">{product.category}</span>
    </div>
  );
}
