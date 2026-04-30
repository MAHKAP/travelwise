import React, { useState } from "react";
import { Search } from "lucide-react";

interface Props {
  onSearch: (value: string) => void;
}

const HeroSearchSection: React.FC<Props> = ({ onSearch }) => {
  const [value, setValue] = useState("");

  const handleSearch = () => {
    onSearch(value);
  };

  return (
    <section className="relative h-[200px] md:h-[200px] flex items-center justify-center text-center">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50" />

      {/* Content */}
      <div className="relative z-10 w-full px-4">

        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
          Discover Your Next Adventure
        </h1>

        <p className="text-white mb-6 text-lg">
          Explore curated travel packages worldwide
        </p>

        {/* Search Bar */}
        <div className="flex justify-center">
          <div className="flex items-center bg-white rounded-full shadow-2xl overflow-hidden w-full max-w-3xl">

            {/* Icon */}
            <div className="px-5 text-gray-400">
              <Search size={22} />
            </div>

            {/* Input */}
            <input
              type="text"
              placeholder="Enter Your Dream Destination!"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="flex-1 py- outline-none text-gray-700 placeholder-gray-400 text-lg"
            />

            {/* Button */}
            <button
              onClick={handleSearch}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-2 font-semibold rounded-full transition-all duration-300"
            >
              Search
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSearchSection;
