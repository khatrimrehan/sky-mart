import {
  Sparkles,
  SprayCan,
  Armchair,
  ShoppingBasket,
  Lamp,
  CookingPot,
  ArrowRight,
  ArrowUpRight,
  ShoppingBag,
  Layers,
  BadgeCheck,
} from "lucide-react";

import { Link } from "react-router";

const HomeCollection = () => {
  const categories = [
    {
      name: "Beauty",
      value: "beauty",
      icon: Sparkles,
    },
    {
      name: "Fragrances",
      value: "fragrances",
      icon: SprayCan,
    },
    {
      name: "Furniture",
      value: "furniture",
      icon: Armchair,
    },
    {
      name: "Groceries",
      value: "groceries",
      icon: ShoppingBasket,
    },
    {
      name: "Home Decoration",
      value: "home-decoration",
      icon: Lamp,
    },
    {
      name: "Kitchen Accessories",
      value: "kitchen-accessories",
      icon: CookingPot,
    },
  ];

  const features = [
    {
      title: "Curated Collection",
      description: "Something for every lifestyle.",
      icon: Layers,
    },
    {
      title: "Seamless Shopping",
      description: "Browse and shop effortlessly.",
      icon: ShoppingBag,
    },
    {
      title: "Smart Choices",
      description: "Discover products you'll love.",
      icon: BadgeCheck,
    },
  ];

  return (
    <div className="max-w-[1180px] mx-auto text-white flex flex-col gap-7 lg:gap-10 pt-8 lg:pb-6">

      {/* Shop by Category */}
      <section>
        <div className="flex items-center justify-between gap-3 mb-5 lg:mb-6">
          <div>
            <p className="text-[10px] lg:text-xs tracking-widest text-gray-500 mb-2">
              FIND YOUR FAVOURITES
            </p>

            <h2 className="text-2xl lg:text-3xl font-light tracking-tight">
              Shop by Category.
            </h2>
          </div>

          <Link
            to="/products"
            className="flex items-center gap-2 text-xs lg:text-base text-blue-100 hover:text-white transition whitespace-nowrap"
          >
            View All
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 lg:gap-4">
          {categories.map((category) => (
            <Link
              key={category.value}
              to={`/products?category=${category.value}`}
              className="group flex flex-col items-center justify-center text-center bg-[#1b1c1c] border border-white/10 rounded-xl p-4 lg:p-6 hover:border-blue-100/30 hover:bg-[#262728] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="bg-[#292b2d] border border-white/5 rounded-xl p-3 lg:p-4 group-hover:bg-blue-100/10 transition-colors">
                <category.icon
                  size={26}
                  strokeWidth={1.6}
                  className="text-blue-100"
                />
              </div>

              <h3 className="text-sm lg:text-base font-medium mt-4">
                {category.name}
              </h3>

              <p className="text-[10px] lg:text-xs text-gray-500 mt-1">
                Explore collection
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="relative overflow-hidden bg-[#1b1c1c] border border-white/10 rounded-2xl px-6 py-8 lg:px-12 lg:py-12">

        {/* Background Decoration */}
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-blue-100/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-8 items-center">

          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-100/5 border border-blue-100/10 text-blue-100 rounded-full px-3 py-1.5 text-[10px] lg:text-xs tracking-widest">
              <Sparkles size={13} />
              THE SKYMART EXPERIENCE
            </div>

            <h2 className="text-4xl lg:text-6xl font-light leading-tight tracking-tight mt-5">
              Good finds.
              <br />
              <span className="text-blue-100">
                Better living.
              </span>
            </h2>

            <p className="max-w-md text-sm lg:text-lg text-gray-400 leading-relaxed mt-4">
              From everyday essentials to something a little
              special. Discover products that fit your lifestyle,
              all in one place.
            </p>

            <Link
              to="/products"
              className="group inline-flex items-center justify-center gap-3 bg-white text-black rounded-lg px-5 lg:px-6 py-3.5 text-sm lg:text-base font-medium mt-6 hover:bg-blue-100 active:scale-95 transition"
            >
              Explore Collection
              <ArrowUpRight
                size={19}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </Link>
          </div>

          {/* Right Decorative Graphic */}
          <div className="hidden md:flex relative items-center justify-center min-h-[280px]">

            {/* Decorative Rings */}
            <div className="absolute w-72 h-72 rounded-full border border-white/5" />

            <div className="absolute w-60 h-60 rounded-full border border-white/10" />

            <div className="absolute w-48 h-48 rounded-full bg-blue-100/5" />

            {/* Main Shopping Icon */}
            <div className="relative bg-[#262728] border border-white/10 rounded-3xl p-9 -rotate-12 shadow-2xl hover:rotate-0 transition-transform duration-500">
              <ShoppingBag
                size={90}
                strokeWidth={1.2}
                className="text-blue-100"
              />

              <Sparkles
                size={28}
                className="absolute -top-4 -right-4 text-blue-100"
              />
            </div>

            {/* Floating Label */}
            <div className="absolute bottom-8 right-2 lg:right-8 flex items-center gap-2 bg-[#292b2d] border border-white/10 rounded-xl px-4 py-3 shadow-xl rotate-6">
              <BadgeCheck
                size={18}
                className="text-blue-100"
              />

              <span className="text-xs text-gray-300">
                Discover more
              </span>
            </div>

            <Sparkles
              size={20}
              strokeWidth={1.5}
              className="absolute top-9 left-10 text-blue-100/50"
            />

          </div>
        </div>
      </section>

      {/* Why SkyMart */}
      <section>

        {/* Section Header */}
        <div className="flex items-center justify-between gap-4 mb-5 lg:mb-6">
          <div>
            <h2 className="text-xl lg:text-2xl font-medium tracking-tight">
              Why SkyMart?
            </h2>

            <p className="text-xs lg:text-sm text-gray-400 mt-2">
              Designed for a better shopping experience.
            </p>
          </div>

          <Link
            to="/products"
            className="flex items-center gap-1.5 lg:gap-2 text-xs lg:text-sm text-blue-100 whitespace-nowrap hover:text-white transition"
          >
            Explore Products
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 lg:gap-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group flex items-center gap-4 bg-[#1b1c1c] border border-white/10 rounded-xl p-4 lg:p-5 hover:border-white/25 hover:bg-[#202122] transition-all duration-300"
            >
              <div className="shrink-0 bg-[#292b2d] border border-white/5 rounded-xl p-3 group-hover:bg-blue-100/10 transition">
                <feature.icon
                  size={25}
                  strokeWidth={1.6}
                  className="text-blue-100"
                />
              </div>

              <div>
                <h3 className="text-sm lg:text-base font-medium">
                  {feature.title}
                </h3>

                <p className="text-xs lg:text-sm text-gray-500 mt-1">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </section>

    </div>
  );
};

export default HomeCollection;