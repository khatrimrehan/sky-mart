import { Link, useParams } from "react-router";
import {
  ArrowLeft,
  ShoppingCart,
  Heart,
  Star,
  Truck,
  ShieldCheck,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useEffect, useState } from "react";
import axios from "axios";

const SingleProductCard = () => {
  const [singleDataApiDetail, setSingleDataApiDetail] = useState([]);
  let { id } = useParams();

  let singleApiData = async () => {
    try {
      let res = await axios.get(`https://dummyjson.com/products/${id}`);
      setSingleDataApiDetail(res.data);
    } catch (error) {
      console.log("error in singleProductApi", error);
    }
  };

  useEffect(() => {
    singleApiData();
  }, [id]);

  return (
    <div className="padd text-white ">
      <div className="max-w-[1280px] mx-auto">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-2 lg:gap-3 text-xs lg:text-base text-gray-500 mb-6 lg:mb-10">
          <Link
            to="/products"
            className="flex items-center gap-2 hover:text-white transition"
          >
            <ArrowLeft size={17} className="mb-[2.5px]" />
            Products
          </Link>

          <span>/</span>
          <span> {singleDataApiDetail.category}</span>
          <span>/</span>

          <span className="text-gray-300">{singleDataApiDetail.title}</span>
        </div>

        {/* Main Product Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Product Image */}
          <div className="group relative aspect-square bg-white/8 rounded-2xl overflow-hidden flex items-center justify-center p-8 lg:p-12">
            <span className="absolute top-4 left-4 bg-[#131415]/80 text-white text-xs lg:text-sm rounded-full px-3 py-1.5">
              Furniture
            </span>

            <img
              src={singleDataApiDetail.thumbnail}
              alt="Product"
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Product Information */}
          <div>
            {/* Category */}
            <div className="inline-flex items-center gap-2 bg-blue-100/10 border border-blue-100/10 text-blue-100 rounded-full px-3 py-1.5 text-xs lg:text-sm">
              <span className="w-1.5 h-1.5 bg-blue-100 rounded-full" />
              {singleDataApiDetail.category}
            </div>

            {/* Product Title */}
            <h1 className="text-2xl lg:text-5xl font-medium tracking-tight leading-tight mt-5">
               {singleDataApiDetail.title}
            </h1>

            {/* Ratings */}
            <div className="flex flex-wrap items-center gap-3 mt-5">
              <div className="flex items-center gap-1 text-[#DFC9A5]">
                <Star size={19} fill="currentColor" />
                <Star size={19} fill="currentColor" />
                <Star size={19} fill="currentColor" />
                <Star size={19} fill="currentColor" />
                <Star size={19} className="text-gray-600" />
              </div>

              <span className="text-sm lg:text-lg text-gray-300"> {singleDataApiDetail.rating}</span>

              <span className="text-xs lg:text-sm text-gray-500">
                (90 reviews)
              </span>
            </div>

            {/* Price */}
            <div className="border-y border-white/10 py-5 lg:py-6 mt-6">
              <h2 className="text-2xl lg:text-4xl font-medium text-blue-100">
                $ {singleDataApiDetail.price}
              </h2>
            </div>

            {/* Description */}
            <p className="text-sm lg:text-lg text-gray-400 leading-relaxed mt-6">
              {singleDataApiDetail.description}
            </p>

            {/* Add to Cart & Wishlist */}
            <div className="flex items-center gap-3 mt-7">
              <button
                type="button"
                className="flex-1 flex items-center justify-center gap-3 bg-white text-black rounded-xl py-4 text-sm lg:text-lg font-medium hover:bg-blue-100 active:scale-[0.98] transition cursor-pointer"
              >
                <ShoppingCart size={21} />
                Add to Cart
              </button>

              <button
                type="button"
                aria-label="Add to wishlist"
                className="flex items-center justify-center w-13 h-13 lg:w-15 lg:h-15 bg-[#1b1c1c] border border-white/10 rounded-xl text-gray-400 hover:text-rose-300 hover:border-rose-300/30 active:scale-95 transition cursor-pointer"
              >
                <Heart size={24} strokeWidth={1.7} />
              </button>
            </div>

            {/* Shopping Benefits */}
            <div className="grid grid-cols-3 gap-2 lg:gap-3 mt-6">
              {/* Delivery */}
              <div className="bg-[#1b1c1c] border border-white/10 rounded-xl p-3 lg:p-5 text-center">
                <Truck
                  size={23}
                  strokeWidth={1.7}
                  className="text-blue-100 mx-auto"
                />

                <h3 className="text-xs lg:text-base font-medium text-gray-300 mt-3">
                  Free Delivery
                </h3>

                <p className="text-[10px] lg:text-xs text-gray-500 mt-1">
                  On orders $50+
                </p>
              </div>

              {/* Secure Payment */}
              <div className="bg-[#1b1c1c] border border-white/10 rounded-xl p-3 lg:p-5 text-center">
                <ShieldCheck
                  size={23}
                  strokeWidth={1.7}
                  className="text-blue-100 mx-auto"
                />

                <h3 className="text-xs lg:text-base font-medium text-gray-300 mt-3">
                  Secure Pay
                </h3>

                <p className="text-[10px] lg:text-xs text-gray-500 mt-1">
                  Safe checkout
                </p>
              </div>

              {/* Easy Returns */}
              <div className="bg-[#1b1c1c] border border-white/10 rounded-xl p-3 lg:p-5 text-center">
                <RotateCcw
                  size={23}
                  strokeWidth={1.7}
                  className="text-blue-100 mx-auto"
                />

                <h3 className="text-xs lg:text-base font-medium text-gray-300 mt-3">
                  Easy Returns
                </h3>

                <p className="text-[10px] lg:text-xs text-gray-500 mt-1">
                  30-day policy
                </p>
              </div>
            </div>

            {/* Previous & Next Buttons
            <div className="grid grid-cols-2 gap-3 mt-8 lg:mt-10">
              <button className="flex items-center justify-center gap-2 bg-[#262728] border border-white/10 text-gray-300 rounded-xl py-3.5 text-sm lg:text-base hover:bg-[#303132] hover:text-white transition cursor-pointer">
                <ChevronLeft size={20} />
                Previous
              </button>

              <button className="flex items-center justify-center gap-2 bg-blue-100 text-black rounded-xl py-3.5 text-sm lg:text-base font-medium hover:bg-blue-200 transition cursor-pointer">
                Next
                <ChevronRight size={20} />
              </button>
            </div>*/}
          </div> 
        </section>

        {/* Related Products */}
        <section className="mt-14 lg:mt-20">
          <div className="flex items-center justify-between gap-3 mb-6">
            <div>
              <p className="text-[10px] lg:text-xs tracking-widest text-gray-500 mb-2">
                YOU MAY ALSO LIKE
              </p>

              <h2 className="text-2xl lg:text-3xl font-light tracking-tight">
                Related Products
              </h2>
            </div>

            <Link
              to="/products"
              className="text-xs lg:text-base text-blue-100 hover:underline whitespace-nowrap"
            >
              View all
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 lg:gap-4">
            {/* Map your related products here */}
          </div>
        </section>
      </div>
    </div>
  );
};

export default SingleProductCard;
