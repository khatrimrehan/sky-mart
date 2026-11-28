import { useContext } from "react";
import { Link } from "react-router";
import { ArrowRight, Package, TrendingUp, Star, Tag } from "lucide-react";
import { Auth } from "../context/MyContext";
import { CartContext } from "../context/CartContext";
import HomeCollection from "./HomeCollection";

const Home = () => {
  let { totalQuantity, totalPrice } = useContext(CartContext);
  const { loggedInUser } = useContext(Auth);

  // Dynamic greeting
  const hour = new Date().getHours();

  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  const stats = [
    {
      icon: Package,
      value: `${totalQuantity}`,
      title: "Cart Items",
      description: "In your bag",
      color: "bg-[#293039] text-[#B4C6DB]",
    },
    {
      icon: TrendingUp,
      value: `$ ${totalPrice.toFixed(2)}`,
      title: "Cart Value",
      description: "Ready to checkout",
      color: "bg-[#293630] text-[#B5CFC2]",
    },
    {
      icon: Star,
      value: "5",
      title: "Top Products",
      description: "Highly rated",
      color: "bg-[#363127] text-[#DFC9A5]",
    },
    {
      icon: Tag,
      value: "6",
      title: "Categories",
      description: "To explore",
      color: "bg-[#322C38] text-[#C8BBD9]",
    },
  ];

  return (
    <div className="padd text-white">
      <div className="max-w-[1180px] mx-auto">
        {/* Welcome Banner */}
        <section className="relative overflow-hidden bg-[#1b1c1c] rounded-2xl border border-white/10 p-4 sm:p-8 lg:p-12">
          {/* Grid Background */}
          <div
            className="absolute inset-0 opacity-40 pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(to right, #ffffff0a 1px, transparent 1px),
                linear-gradient(to bottom, #ffffff0a 1px, transparent 1px)
              `,
              backgroundSize: "48px 48px",
            }}
          />

          {/* Background Glow */}
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-blue-100/5 blur-[100px] pointer-events-none" />

          <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            {/* Left Section */}
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 bg-[#292b2d] rounded-full px-3 py-1.5 text-xs tracking-widest uppercase">
                <span className="w-2 h-2 rounded-full bg-blue-100" />
                {greeting}
              </div>

              <h1 className="text-4xl lg:text-6xl font-light tracking-tight leading-[1.15] mt-5">
                Welcome back,
                <span className="block text-blue-100">
                  {loggedInUser?.name || "Shopper"}!
                </span>
              </h1>

              <p className="text-sm lg:text-lg text-gray-400 leading-relaxed mt-5 max-w-lg">
                Discover today's picks — hand-curated products across
                electronics, fashion, and more.
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap items-center gap-3 mt-7">
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center gap-3 bg-white text-black px-5 lg:px-7 py-3 lg:py-3.5 rounded-lg text-sm lg:text-lg font-medium hover:bg-gray-200 active:scale-95 transition"
                >
                  Shop Now
                  <ArrowRight size={19} />
                </Link>

                <Link
                  to="/products"
                  className="inline-flex items-center justify-center border border-white/15 text-gray-300 px-5 lg:px-7 py-3 lg:py-3.5 rounded-lg text-sm lg:text-lg hover:bg-white/5 hover:text-white transition"
                >
                  View All Products
                </Link>
              </div>
            </div>

            {/* Right Section */}
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2 lg:gap-3 w-full lg:w-[185px] shrink-0">
              {/* Products Available */}
              <div className="bg-blue-100/5 border border-blue-100/15 rounded-xl py-5 px-3 text-center">
                <h2 className="text-2xl lg:text-3xl font-medium text-blue-100">
                  20+
                </h2>

                <p className="text-xs lg:text-sm text-gray-400 mt-2">
                  Products Available
                </p>
              </div>

              {/* Free Delivery 
              <div className="bg-[#202122] border border-white/10 rounded-xl py-5 px-3 text-center">
                <h2 className="text-2xl lg:text-3xl font-medium">Free</h2>

                <p className="text-xs lg:text-sm text-gray-400 mt-2">
                  Delivery on ₹999+
                </p>
              </div>*/}

              {/* Customer Rating */}
              <div className="bg-[#202122] border border-white/10 rounded-xl py-5 px-3 text-center">
                <h2 className="text-2xl lg:text-3xl font-medium flex items-center justify-center gap-2">
                  4.9
                  <Star size={22} className="text-blue-100 fill-blue-100" />
                </h2>

                <p className="text-xs lg:text-sm text-gray-400 mt-2">
                  Customer Rating
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics Cards */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mt-6 lg:mt-8">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="flex flex-row sm:flex-row items-center gap-3 lg:gap-4 bg-[#1b1c1c] border border-white/10 rounded-xl p-3 lg:p-6 hover:border-white/20 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Icon */}
              <div className={`${stat.color} p-4 rounded-xl shrink-0`}>
                <stat.icon size={24} strokeWidth={1.7} />
              </div>

              {/* Details */}
              <div className="pl-1">
                <h2 className="text-xl lg:text-2xl font-medium ">
                  {stat.value}
                </h2>

                <h3 className="text-sm lg:text-base text-gray-300  mt-1">
                  {stat.title}
                </h3>

                {/* <p className="text-xs lg:text-sm text-gray-500 mt-1 whitespace-nowrap">
                  {stat.description}
                </p> */}
              </div>
            </div>
          ))}
        </section>
      </div>
      <HomeCollection />
    </div>
  );
};

export default Home;
