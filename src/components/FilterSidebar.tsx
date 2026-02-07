import { Checkbox } from '@/components/ui/checkbox';

const FilterSidebar = () => {
  const categories = [
    { id: 'backpacks', label: 'BACKPACKS' },
    { id: 'bags', label: 'BAGS' },
    { id: 'handbags', label: 'HANDBAGS' },
    { id: 'toys', label: 'TOYS' },
    { id: 'hats', label: 'HATS' },
    { id: 'pouches', label: 'POUCHES' },
  ];

  return (
    <aside className="w-48 flex-shrink-0">
      {/* Best Seller */}
      <div className="mb-6">
        <h3 className="filter-title mb-3">BEST SELLER</h3>
      </div>

      {/* Promotions */}
      <div className="mb-6">
        <h3 className="filter-title mb-3">PROMOTIONS</h3>
      </div>

      {/* Categories */}
      <div className="mb-6 space-y-3">
        {categories.map((category) => (
          <div key={category.id} className="flex items-center space-x-2">
            <Checkbox id={category.id} className="border-muted-foreground data-[state=checked]:bg-foreground data-[state=checked]:border-foreground" />
            <label
              htmlFor={category.id}
              className="filter-option"
            >
              {category.label}
            </label>
          </div>
        ))}
      </div>

      {/* Price Filter */}
      <div className="mb-6">
        <h3 className="filter-title mb-3">PRICE FILTER</h3>
        <div className="h-1 bg-muted rounded">
          <div className="h-full w-1/2 bg-foreground rounded"></div>
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-xs text-muted-foreground">$0</span>
          <span className="text-xs text-muted-foreground">$500</span>
        </div>
      </div>
    </aside>
  );
};

export default FilterSidebar;
