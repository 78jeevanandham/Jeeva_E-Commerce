
import ProductCard from '../components/ProductCard';
import productsData from '../data/products';

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <header className="mb-8  text-center md:text-left">
        <h1 className=" text-3xl font-extrabold text-gray-900 tracking-tight ">Our Products</h1>
        <p className="text-gray-500 mt-2">Explore quality catalog options curated just for you.</p>
      </header>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {productsData.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}