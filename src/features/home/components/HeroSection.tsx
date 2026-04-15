import { useState } from "react";

export default function HeroSection() {
  const [query, setQuery] = useState("");

  return (
    <header
      className="w-full pt-[74px] pb-[34px] bg-cover bg-no-repeat bg-center relative z-0"
      style={{
        backgroundImage: "url('/assets/images/backgrounds/hero-image.png')",
      }}
    >
      {/* Gradient overlay */}
      <div className="w-full h-full absolute top-0 bg-linear-to-b from-belibang-black/70 to-belibang-black z-0" />

      <div className="container `max-w-282.5 mx-auto flex flex-col items-center justify-center gap-8.5 z-10 relative">
        {/* Headline */}
        <div className="flex flex-col gap-2 text-center w-fit mt-20 z-10">
          <h1 className="font-semibold text-[60px] leading-[130%]">
            Explore High Quality
            <br />
            Digital Products
          </h1>
          <p className="text-lg text-belibang-grey">
            Change the way you work to achieve better results.
          </p>
        </div>

        {/* Search bar */}
        <div className="flex w-full justify-center mb-[34px] z-10">
          <div className="p-[14px_18px] bg-belibang-darker-grey ring-1 ring-belibang-dark-grey hover:ring-[#888888] max-w-140 w-full rounded-full transition-all duration-300">
            <div className="relative text-left">
              <button className="absolute inset-y-0 left-0 flex items-center">
                <img
                  src="/assets/images/icons/search-normal.svg"
                  alt="search"
                />
              </button>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="bg-belibang-darker-grey w-full pl-9 focus:outline-none placeholder:text-[#595959] pr-9 text-white"
                placeholder="Type anything to search..."
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="absolute top-1/2 -translate-y-1/2 right-0 w-5.5 h-5.5 flex items-center justify-center"
                >
                  <img src="/assets/images/icons/close.svg" alt="clear" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
