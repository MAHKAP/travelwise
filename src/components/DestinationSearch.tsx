import React, { useState } from "react";
import { Search } from "lucide-react";

interface Props {
  onSearch: (value: string) => void;
}

const DestinationSearch: React.FC<Props> = ({ onSearch }) => {
  const [value, setValue] = useState("");

  const handleSearch = () => {
    onSearch(value);
  };

  return (
    <div className="w-full flex justify-center">
      <div className="flex items-center bg-white rounded-full shadow-lg overflow-hidden w-full max-w-3xl">

        {/* Search Icon */}
        <div className="px-4 text-gray-400">
          <Search size={20} />
        </div>

        {/* Input */}
        <input
          type="text"
          placeholder="Enter Your Dream Destination!"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="flex-1 py-4 outline-none text-gray-700 placeholder-gray-400"
        />

        {/* Button */}
        <button
          onClick={handleSearch}
          className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 font-semibold rounded-full transition"
        >
          Search
        </button>
      </div>
    </div>
  );
};

export default DestinationSearch;
