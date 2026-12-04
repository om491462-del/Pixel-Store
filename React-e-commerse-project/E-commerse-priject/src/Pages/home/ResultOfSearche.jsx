import { useState } from 'react';
import { Header } from '../../compents/header';
import './HomePage.css';
import './Results.css';
import { ProductGrid } from './ProductsGrid';
import { FilterBar } from './Filterar';
import { products } from '../../productsFilterShow';
import { QuickViewModal } from './QuickViewModal';


export function ResultOfSearch({ cart, loadCart, searchWord, setSearchWord }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
   const [selectedProduct, setSelectedProduct] = useState(null);
  const [sortBy, setSortBy] = useState('default');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const filteredProducts = products.filter((product) => {
    const priceInDollar = product.priceCents / 100;
    const trimmedSearch = searchWord?.trim().toLowerCase();

    if (trimmedSearch) {
      const matchesKeyword = product.keywords.some((keyword) =>
        keyword.toLowerCase().includes(trimmedSearch)
      );
      if (!matchesKeyword) {
        return false;
      }
    }

    if (selectedCategory !== 'All' && product.category !== selectedCategory) {
      return false;
    }
    if (minPrice !== '' && priceInDollar < Number(minPrice)) {
      return false;
    }
    if (maxPrice !== '' && priceInDollar > Number(maxPrice)) {
      return false;
    }

    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.priceCents - b.priceCents;
    if (sortBy === 'price-high') return b.priceCents - a.priceCents;
    if (sortBy === 'rating') return b.rating.stars - a.rating.stars;
    return 0;
  });

  return (
    <>
      <title>Pixel Store || results</title>

      <Header cart={cart} searchWord={searchWord} setSearchWord={setSearchWord} />
      <div className="home-page">
       <h2 className="search-results-title">
  Result of search{' '}
  {searchWord && (
    <span dir="ltr" style={{ unicodeBidi: 'isolate' }}>
      "{searchWord}"
    </span>
  )}
</h2>

        <FilterBar
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          sortBy={sortBy}
          setSortBy={setSortBy}
          minPrice={minPrice}
          setMinPrice={setMinPrice}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
        />

        {sortedProducts.length === 0 ? (
          <div className="empty-state">
            <p>No results match your search or filters.</p>
            <button
              className="button-primary"
              onClick={() => {
                setSelectedCategory('All');
                setSortBy('default');
                setMinPrice('');
                setMaxPrice('');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <ProductGrid products={sortedProducts} loadCart={loadCart} onSelectProduct={setSelectedProduct} />
        )}
      </div>
       <QuickViewModal
  product={selectedProduct}
  onClose={() => setSelectedProduct(null)}
  loadCart={loadCart}
/>
    </>
  );
}