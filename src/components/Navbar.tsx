import React, { useState } from 'react';
import { Search, Heart, ShoppingBag, Menu, X, ArrowRight } from 'lucide-react';
import { useScrolled } from '../hooks/useScrolled';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { ProductCategory } from '../data/products';

interface NavbarProps {
  onSelectCategory: (category: ProductCategory) => void;
  activeCategory: ProductCategory;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onSelectCategory,
  activeCategory,
  onOpenSearch,
}) => {
  const isScrolled = useScrolled(20);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const totalCartCount = useCartStore((s) => s.totalCount());
  const openCart = useCartStore((s) => s.openCart);

  const totalWishlistCount = useWishlistStore((s) => s.totalCount());
  const openWishlist = useWishlistStore((s) => s.openWishlist);

  const categories: { label: string; value: ProductCategory }[] = [
    { label: 'All Collection', value: 'all' },
    { label: 'Women', value: 'women' },
    { label: 'Men', value: 'men' },
    { label: 'Streetwear', value: 'streetwear' },
    { label: 'Ethnic', value: 'ethnic' },
    { label: 'Summer', value: 'summer' },
    { label: 'Winter', value: 'winter' },
  ];

  const handleNavClick = (cat: ProductCategory) => {
    onSelectCategory(cat);
    setMobileMenuOpen(false);
    const target = document.getElementById('new-arrivals');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#faf8f5]/85 backdrop-blur-md shadow-xs py-3.5 border-b border-stone-200/60'
          : 'bg-transparent py-5 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Left: Mobile Hamburger & Brand */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-full md:hidden transition-colors ${
                isScrolled ? 'text-stone-900 hover:bg-stone-200/50' : 'text-white hover:bg-white/20'
              }`}
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            <a
              href="#"
              className="group flex flex-col items-start cursor-pointer tracking-wider"
            >
              <span className={`font-serif text-2xl sm:text-3xl font-normal tracking-widest uppercase transition-colors ${
                isScrolled ? 'text-[#1c1c1c]' : 'text-white drop-shadow-sm'
              }`}>
                AURA
              </span>
              <span className={`text-[9px] uppercase tracking-[0.35em] -mt-1 font-sans font-medium transition-colors ${
                isScrolled ? 'text-stone-500' : 'text-white/80'
              }`}>
                Atelier
              </span>
            </a>
          </div>

          {/* Center: Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-7 lg:space-x-9">
            {categories.slice(1).map((cat) => (
              <button
                key={cat.value}
                onClick={() => handleNavClick(cat.value)}
                className={`text-sm uppercase tracking-widest font-medium transition-all relative py-1 hover:text-[#c8553d] ${
                  isScrolled
                    ? activeCategory === cat.value
                      ? 'text-[#c8553d]'
                      : 'text-stone-700'
                    : activeCategory === cat.value
                    ? 'text-white font-semibold'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                {cat.label}
                {activeCategory === cat.value && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#c8553d] transition-all" />
                )}
              </button>
            ))}
          </nav>

          {/* Right: Search, Wishlist, Cart Actions */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button
              onClick={onOpenSearch}
              className={`p-2 rounded-full transition-all cursor-pointer ${
                isScrolled
                  ? 'text-stone-800 hover:bg-stone-200/60'
                  : 'text-white hover:bg-white/20'
              }`}
              aria-label="Search storefront"
            >
              <Search size={20} />
            </button>

            <button
              onClick={openWishlist}
              className={`p-2 rounded-full transition-all relative cursor-pointer ${
                isScrolled
                  ? 'text-stone-800 hover:bg-stone-200/60'
                  : 'text-white hover:bg-white/20'
              }`}
              aria-label="View Wishlist"
            >
              <Heart size={20} />
              {totalWishlistCount > 0 && (
                <span className="absolute top-1 right-1 bg-[#c8553d] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-scaleIn">
                  {totalWishlistCount}
                </span>
              )}
            </button>

            <button
              onClick={openCart}
              className={`p-2 rounded-full transition-all relative cursor-pointer ${
                isScrolled
                  ? 'text-stone-800 hover:bg-stone-200/60'
                  : 'text-white hover:bg-white/20'
              }`}
              aria-label="Open Shopping Bag"
            >
              <ShoppingBag size={20} />
              {totalCartCount > 0 && (
                <span className="absolute top-1 right-1 bg-[#c8553d] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-scaleIn">
                  {totalCartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#faf8f5] text-stone-900 border-b border-stone-200 shadow-xl px-6 py-6 animate-fadeIn">
          <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-3">
            Collections & Categories
          </p>
          <div className="flex flex-col space-y-3">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => handleNavClick(cat.value)}
                className={`flex items-center justify-between text-left py-2 text-base font-medium tracking-wide ${
                  activeCategory === cat.value ? 'text-[#c8553d] font-semibold' : 'text-stone-700'
                }`}
              >
                <span>{cat.label}</span>
                <ArrowRight size={16} className="text-stone-400" />
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
