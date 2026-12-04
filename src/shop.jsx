
import { useState, useEffect } from "react";
import "./shop.css";
import { Link, useSearchParams } from "react-router-dom";
import AISearch from "./AIsearch.jsx";

export default function ShopItems() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState(null);

  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);

  const [error, setError] = useState("");
  const [searchError, setSearchError] = useState("");

  const [searchfilter, setsearchfilter] = useSearchParams();

  const typeFilter = searchfilter.get("type");
  const search = searchfilter.get("search") || "";

  // Fetch products using Express
  useEffect(() => {
    let cancelled = false;

    async function fetchProducts() {
      setLoading(true);
      setError("");
      setFilteredProducts(null);
      setSearchError("");

      try {
        const response = await fetch(
          `http://localhost:5000/api/products?search=${encodeURIComponent(search)}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        if (!cancelled) {
          setProducts(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      cancelled = true;
    };
  }, [search]);

  // AI-powered product filtering
  async function handleAISearch(prompt) {
    try {
      setSearching(true);
      setSearchError("");

      const response = await fetch(
        "http://localhost:5000/api/ai/search",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            message: prompt
          })
        }
      );

      if (!response.ok) {
        throw new Error("AI search failed");
      }

      const filters = await response.json();

      const results = products.filter((product) => {
        const categoryMatch =
          !filters.category ||
          product.category.toLowerCase() ===
            filters.category.toLowerCase();

        // Approximate USD to INR conversion
        const priceINR = product.price * 85;

        const priceMatch =
          filters.maxPriceINR == null ||
          priceINR <= filters.maxPriceINR;

        return categoryMatch && priceMatch;
      });

      setFilteredProducts(results);

    } catch (err) {
      console.error("AI Search Error:", err);
      setSearchError(err.message);
    } finally {
      setSearching(false);
    }
  }

  // Reset AI search
  function showAllProducts() {
    setFilteredProducts(null);
    setSearchError("");
  }

  // Update category without removing navbar search
  function changeCategory(type) {
    const params = new URLSearchParams(searchfilter);

    if (type) {
      params.set("type", type);
    } else {
      params.delete("type");
    }

    setsearchfilter(params);
  }

  // Clear navbar search
  function clearSearch() {
    const params = new URLSearchParams(searchfilter);
    params.delete("search");
    setsearchfilter(params);
  }

  if (loading) {
    return <h2 className="status">Loading products...</h2>;
  }

  if (error) {
    return <h2 className="status">{error}</h2>;
  }

  const baseProducts = filteredProducts ?? products;

  const displayedProducts = typeFilter
    ? baseProducts.filter(
        (product) => product.category === typeFilter
      )
    : baseProducts;

  return (
    <div className="shop-page">

      <div className="shop-heading">
        <h1>Our Collection</h1>
        <p>Discover your perfect style with StyleOne.</p>
      </div>

      {/* Navbar search results */}
      {search && (
        <div>
          <h3>Search results for: {search}</h3>
          <button
            type="button"
            onClick={clearSearch}
            className="shop-button"
          >
            Clear Search
          </button>
        </div>
      )}

      {/* AI Fashion Search */}
      <AISearch onSearch={handleAISearch} />

      {/* Category Filters */}
      <div className="filter-buttons">
        <button onClick={() => changeCategory(null)}>
          All
        </button>

        <button onClick={() => changeCategory("men's clothing")}>
          Men
        </button>

        <button onClick={() => changeCategory("women's clothing")}>
          Women
        </button>

        <button onClick={() => changeCategory("electronics")}>
          Electronics
        </button>

        <button onClick={() => changeCategory("jewelery")}>
          Jewellery
        </button>
      </div>

      {searching && (
        <p className="status">
          AI is finding your outfits...
        </p>
      )}

      {searchError && (
        <p className="status">{searchError}</p>
      )}

      {filteredProducts !== null && (
        <button
          type="button"
          onClick={showAllProducts}
          className="shop-button"
        >
          Show All Products
        </button>
      )}

      {/* Product Grid */}
      {displayedProducts.length === 0 ? (
        <p className="status">
          No matching products found. Try another preference.
        </p>
      ) : (
        <div className="products-grid">
          {displayedProducts.map((product) => (
            <div className="shop-card" key={product.id}>

              <div className="shop-image">
                <img
                  src={product.image}
                  alt={product.title}
                />
              </div>

              <div className="shop-details">
                <p className="shop-category">
                  {product.category}
                </p>

                <h3>{product.title}</h3>

                <div className="shop-rating">
                  ⭐ {product.rating.rate} ({product.rating.count})
                </div>

                <p className="shop-price">
                  ₹{(product.price * 85).toFixed(0)}
                </p>

                <Link to={`/product/${product.id}`}>
                  <button className="shop-button">
                    View Product
                  </button>
                </Link>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}
