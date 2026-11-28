import {
  Search,
  ChevronDown,
  SlidersHorizontal,
  SearchX,
  RotateCcw,
} from "lucide-react";
import ProductCard from "../components/ProductCard";
import axios from "axios";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";

const Shop = () => {
  const [productDataApi, setProductDataApi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get("category") || "all";

  const setSelectedCategory = (category) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);

      if (category === "all") {
        params.delete("category");
      } else {
        params.set("category", category);
      }

      return params;
    });
  };

  // Fetch Products
  const getProductData = async () => {
    try {
      let res = await axios.get("https://dummyjson.com/products?limit=50");
      setProductDataApi(res.data.products);
    } catch (error) {
      console.log("error in Api", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProductData();
  }, []);

  // Search Products
  const filteredProducts = productDataApi.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const categories = [...new Set(productDataApi.map((item) => item.category))];

  console.log(categories);

  return (
    <div className="w-full px-5 pt-2 lg:px-10 text-white">
      <div className="max-w-[1180px] mx-auto">
        {/* Page Heading */}
        <div className="mb-7 lg:mb-10">
          <div className="inline-flex items-center gap-2 bg-[#262728] rounded-full px-3 py-1.5 text-[10px] lg:text-xs tracking-widest">
            <span className="w-2 h-2 rounded-full bg-blue-100" />
            EXPLORE OUR COLLECTION
          </div>

          <h1 className="text-4xl lg:text-5xl font-light tracking-tight mt-4">
            All <span className="text-blue-100">Products.</span>
          </h1>

          <p className="text-sm lg:text-lg text-gray-400 mt-3">
            {loading
              ? "Loading products..."
              : `${filteredProducts.length} products found`}
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-[#1b1c1c] border border-white/10 rounded-xl p-2 lg:p-3 lg:p-4 mb-6 lg:mb-8">
          <div className="grid grid-cols-3 lg:grid-cols-[1fr_430px] lg:gap-3">
            {/* Search Bar */}
            <div className="col-span-2 lg:col-span-1 flex items-center gap-3 bg-[#101112] border border-white/5 focus-within:border-white/30 rounded-lg px-4 transition">
              <Search size={20} className="text-gray-400 shrink-0" />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                type="text"
                placeholder="Search products..."
                className="w-full min-w-0 bg-transparent outline-none py-3.5 text-sm lg:text-lg placeholder:text-gray-600"
              />
            </div>

            {/* Category Filter */}
            <div className="relative flex items-center bg-[#101112] border border-white/5 rounded-lg">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full min-w-0 bg-transparent appearance-none outline-none pl-3 lg:pl-4 pr-8 py-3.5 text-sm lg:text-base cursor-pointer"
              >
                <option value="all" className="bg-[#1b1c1c]">
                  All Categories
                </option>

                {categories.map((category) => (
                  <option
                    key={category}
                    value={category}
                    className="bg-[#1b1c1c]"
                  >
                    {category
                      .replaceAll("-", " ")
                      .replace(/\b\w/g, (char) => char.toUpperCase())}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={17}
                className="absolute right-3 text-gray-500 pointer-events-none"
              />
            </div>

            {/* Sort Filter 
            <div className="relative flex items-center bg-[#101112] border border-white/5 rounded-lg">
              <SlidersHorizontal
                size={17}
                className="hidden lg:block absolute left-3 text-gray-400 pointer-events-none"
              />

              <select className="w-full min-w-0 appearance-none bg-transparent outline-none pl-3 lg:pl-10 pr-8 py-3.5 text-sm lg:text-base cursor-pointer">
                <option className="bg-[#1b1c1c]">Featured</option>

                <option className="bg-[#1b1c1c]">Price: Low to High</option>

                <option className="bg-[#1b1c1c]">Price: High to Low</option>

                <option className="bg-[#1b1c1c]">Top Rated</option>
              </select>

              <ChevronDown
                size={17}
                className="absolute right-3 text-gray-500 pointer-events-none"
              />
            </div>*/}
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          /* Loading UI */
          <div className="flex gap-5 justify-center items-center py-20">
            <div className="w-8 h-8 border-2 border-white/10 border-t-blue-100 rounded-full animate-spin" />

            <h1 className="tracking-widest text-white/50">Loading Products</h1>
          </div>
        ) : filteredProducts.length === 0 ? (
          /* No Products Found UI */
          <div className="flex flex-col items-center justify-center text-center py-16 lg:py-24 px-5">
            <div className="bg-[#262728] border border-white/10 rounded-2xl p-5">
              <SearchX size={38} strokeWidth={1.5} className="text-gray-400" />
            </div>

            <h2 className="text-xl lg:text-2xl font-medium mt-6">
              No products found
            </h2>

            <p className="text-sm lg:text-base text-gray-400 mt-3">
              {search.trim() ? (
                <>
                  We couldn't find any products matching{" "}
                  <span className="text-blue-100 break-all">"{search}"</span>.
                </>
              ) : (
                "No products are currently available."
              )}
            </p>

            <p className="text-xs lg:text-sm text-gray-500 mt-2">
              Try a different search term.
            </p>

            <button
              onClick={() => setSearch("")}
              className="flex items-center justify-center gap-2 bg-white text-black rounded-lg px-5 py-3 mt-6 text-sm lg:text-base font-medium hover:bg-blue-100 active:scale-95 transition cursor-pointer"
            >
              <RotateCcw size={16} />
              Clear Search
            </button>
          </div>
        ) : (
          /* Display Products */
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 lg:gap-4">
            {filteredProducts.map((elem) => (
              <ProductCard key={elem.id} product={elem} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;
