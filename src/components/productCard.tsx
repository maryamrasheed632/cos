type ProductProps = {
  name: string;
  price: string;
  image: string;
};

export default function ProductCard({ name, price, image }: ProductProps) {
  return (
    <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition">
      <img src={image} alt={name} className="w-full h-56 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold">{name}</h3>
        <p className="text-pink-600 font-bold mt-2">{price}</p>
        <button className="mt-3 w-full bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-600">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
