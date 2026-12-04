import { useState } from 'react';
import { Header } from '../../compents/header';
import './HomePage.css';
import { ProductGrid } from './ProductsGrid';
import { FilterBar } from './Filterar';
import { products } from '../../productsFilterShow';
import { QuickViewModal } from './QuickViewModal';


export function HomePage({ cart, loadCart, searchWord, setSearchWord }) {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [sortBy, setSortBy] = useState('default');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
        const [selectedProduct, setSelectedProduct] = useState(null);


    const filteredProducts = products.filter((product) => {
        const priceInDollar = product.priceCents / 100;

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
            <title>Pixel Store</title>
            <Header cart={cart} searchWord={searchWord} setSearchWord={setSearchWord} />
            <div className="home-page">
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
                        <p>No products match your filters.</p>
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
                    <ProductGrid products={sortedProducts} loadCart={loadCart} onSelectProduct={setSelectedProduct}/>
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