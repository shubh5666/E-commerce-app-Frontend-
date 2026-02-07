interface ProductCardProps {
  image: string;
  name: string;
  price: string;
}

const ProductCard = ({ image, name, price }: ProductCardProps) => {
  return (
    <div className="group cursor-pointer">
      <div className="aspect-square bg-secondary mb-3 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <h4 className="product-name mb-1">{name}</h4>
      <p className="product-price">{price}</p>
    </div>
  );
};

export default ProductCard;
