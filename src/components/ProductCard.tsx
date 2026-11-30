import React, { useState } from 'react';
import { Heart, Eye, Check } from 'lucide-react';
import { Product } from '../data/products';
import { useWishlistStore } from '../store/wishlistStore';
import { useCartStore } from '../store/cartStore';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const [activeColorIdx, setActiveColorIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [quickAdded, setQuickAdded] = useState(false);

  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const isWishlisted = useWishlistStore((s) => s.isWishlisted(product.id));
  const addItemToCart = useCartStore((s) => s.addItem);

  // Compute active image based on color swatch or default images
  const currentColor = product.colors[activeColorIdx];
  const primaryImg = currentColor?.image || product.images[0];
  const hoverImg = product.images[1] || primaryImg;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    const firstInStockSize = product.sizes.find((s) => s.inStock)?.label || product.sizes[0]?.label || 'Standard';
    addItemToCart(product, currentColor.name, firstInStockSize, 1);
    setQuickAdded(true);
    setTimeout(() => setQuickAdded(false), 1500);
  };

  const getBadgeStyle = (badge?: string) => {
    switch (badge) {
      case 'Sale':
        return 'bg-[#c8553d] text-white';
      case 'New':
        return 'bg-[#1c1c1c] text-white';
      case 'Low stock':
        return 'bg-amber-600 text-white';
      default:
        return 'bg-stone-800 text-white';
    }
  };

  return (
    <div
      className="group relative flex flex-col w-full h-full bg-[#faf8f5] rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container with 4:5 aspect ratio */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone-100 rounded-2xl">
        {/* Placeholder skeleton loader */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-stone-200 animate-pulse rounded-2xl" />
        )}

        {/* Primary Image */}
        <img
          src={primaryImg}
          alt={product.name}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 ${
            isHovered && hoverImg !== primaryImg ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
          }`}
          onError={(e) => {
            // Fallback placeholder if image load fails
            (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${product.id}/800/1000`;
          }}
        />

        {/* Secondary / Hover Image */}
        {hoverImg && hoverImg !== primaryImg && (
          <img
            src={hoverImg}
            alt={`${product.name} detail view`}
            loading="lazy"
            className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 ${
              isHovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
            }`}
          />
        )}

        {/* Badges */}
        {product.badge && (
          <span
            className={`absolute top-3 left-3 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-full shadow-sm ${getBadgeStyle(
              product.badge
            )}`}
          >
            {product.badge}
          </span>
        )}

        {/* Wishlist Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md transition-all duration-200 cursor-pointer ${
            isWishlisted
              ? 'bg-[#c8553d] text-white shadow-md scale-110'
              : 'bg-white/80 hover:bg-white text-stone-800 hover:scale-110'
          }`}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            size={17}
            className={`transition-transform duration-200 ${isWishlisted ? 'fill-current' : ''}`}
          />
        </button>

        {/* Quick View Button overlay (Desktop hover / Mobile bottom bar) */}
        <div className="absolute inset-x-3 bottom-3 flex gap-2">
          <button
            onClick={() => onQuickView(product)}
            className="flex-1 bg-white/90 hover:bg-white text-stone-900 backdrop-blur-md py-2.5 px-3 rounded-xl text-xs font-semibold uppercase tracking-wider shadow-lg flex items-center justify-center gap-1.5 transition-all duration-300 md:opacity-0 md:translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 cursor-pointer"
          >
            <Eye size={15} />
            <span>Quick View</span>
          </button>

          <button
            onClick={handleQuickAdd}
            className={`px-3 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider backdrop-blur-md shadow-lg transition-all duration-300 cursor-pointer ${
              quickAdded
                ? 'bg-emerald-700 text-white'
                : 'bg-[#1c1c1c]/90 hover:bg-[#1c1c1c] text-white'
            } md:opacity-0 md:translate-y-2 group-hover:opacity-100 group-hover:translate-y-0`}
            aria-label="Add immediately to bag"
          >
            {quickAdded ? <Check size={15} /> : '+ Bag'}
          </button>
        </div>
      </div>

      {/* Details Section */}
      <div className="pt-4 pb-2 px-1 flex flex-col flex-1 justify-between">
        <div>
          {/* Swatches */}
          {product.colors.length > 0 && (
            <div className="flex items-center space-x-1.5 mb-2.5">
              {product.colors.map((c, idx) => (
                <button
                  key={c.name}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveColorIdx(idx);
                  }}
                  className={`w-4 h-4 rounded-full border transition-all duration-200 cursor-pointer ${
                    activeColorIdx === idx
                      ? 'ring-2 ring-[#c8553d] ring-offset-2 scale-115 border-transparent'
                      : 'border-stone-300 hover:scale-105'
                  }`}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                  aria-label={`Color ${c.name}`}
                />
              ))}
              <span className="text-[10px] text-stone-400 font-medium pl-1">
                {product.colors[activeColorIdx].name}
              </span>
            </div>
          )}

          {/* Product Name */}
          <h3
            onClick={() => onQuickView(product)}
            className="font-serif text-lg font-medium text-stone-900 group-hover:text-[#c8553d] transition-colors line-clamp-1 cursor-pointer"
          >
            {product.name}
          </h3>
        </div>

        {/* Pricing */}
        <div className="flex items-baseline space-x-2 mt-2">
          <span className="text-base font-semibold text-stone-900">
            ${product.price}
          </span>
          {product.oldPrice && (
            <span className="text-sm font-normal text-stone-400 line-through">
              ${product.oldPrice}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
