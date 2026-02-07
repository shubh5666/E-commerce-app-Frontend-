import ProductCard from './ProductCard';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const products = [
  { id: 1, name: 'PRODUCT NAME', price: 'PRODUCT NAME', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop' },
  { id: 2, name: 'PRODUCT NAME', price: 'PRODUCT NAME', image: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=400&h=400&fit=crop' },
  { id: 3, name: 'PRODUCT NAME', price: 'PRODUCT NAME', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop' },
  { id: 4, name: 'PRODUCT NAME', price: 'PRODUCT NAME', image: 'https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=400&h=400&fit=crop' },
  { id: 5, name: 'PRODUCT NAME', price: 'PRODUCT NAME', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop' },
  { id: 6, name: 'PRODUCT NAME', price: 'PRODUCT NAME', image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop' },
  { id: 7, name: 'PRODUCT NAME', price: 'PRODUCT NAME', image: 'https://images.unsplash.com/photo-1575032617751-6ddec2089882?w=400&h=400&fit=crop' },
  { id: 8, name: 'PRODUCT NAME', price: 'PRODUCT NAME', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=400&fit=crop' },
  { id: 9, name: 'PRODUCT NAME', price: 'PRODUCT NAME', image: 'https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?w=400&h=400&fit=crop' },
  { id: 10, name: 'PRODUCT NAME', price: 'PRODUCT NAME', image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&h=400&fit=crop' },
  { id: 11, name: 'PRODUCT NAME', price: 'PRODUCT NAME', image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=400&h=400&fit=crop' },
  { id: 12, name: 'PRODUCT NAME', price: 'PRODUCT NAME', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=400&fit=crop' },
  { id: 13, name: 'PRODUCT NAME', price: 'PRODUCT NAME', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop' },
  { id: 14, name: 'PRODUCT NAME', price: 'PRODUCT NAME', image: 'https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?w=400&h=400&fit=crop' },
  { id: 15, name: 'PRODUCT NAME', price: 'PRODUCT NAME', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop' },
  { id: 16, name: 'PRODUCT NAME', price: 'PRODUCT NAME', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop' },
];

const ProductGrid = () => {
  return (
    <div className="flex-1">
      {/* Sorting */}
      <div className="flex justify-end mb-6">
        <Select defaultValue="recommended">
          <SelectTrigger className="w-40 text-xs border-border">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="recommended" className="text-xs">RECOMMENDED</SelectItem>
            <SelectItem value="price-low" className="text-xs">PRICE: LOW TO HIGH</SelectItem>
            <SelectItem value="price-high" className="text-xs">PRICE: HIGH TO LOW</SelectItem>
            <SelectItem value="newest" className="text-xs">NEWEST</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
