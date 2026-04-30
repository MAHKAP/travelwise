import React, { useState } from "react";
import { Link } from "react-router-dom";
import { packages } from "../data/packages";
import HeroSearchSection from "../components/HeroSearchSection";

const Packages: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPackages = packages.filter((pkg) =>
    pkg.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pkg.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* HERO SEARCH SECTION */}
      <HeroSearchSection onSearch={(value) => setSearchTerm(value)} />

      {/* PACKAGES GRID */}
      <div className="max-w-7xl mx-auto py-6 px-4">
        {/* Updated grid: 1 col on mobile, 2 on tablet, 4 on desktop (xl) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPackages.length > 0 ? (
            filteredPackages.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 border border-gray-100"
              >
                {/* Reduced image height from h-60 to h-44 to keep card ratio balanced */}
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="h-44 w-full object-cover"
                />

                <div className="p-4">
                  {/* Reduced title size from text-xl to text-lg for narrow columns */}
                  <h3 className="text-lg font-bold mb-1 truncate" title={pkg.title}>
                    {pkg.title}
                  </h3>
                  
                  {/* Combined location and duration to save vertical space */}
                  <div className="text-xs font-bold text-gray-700 flex flex-col space-y-0">
                    <p className="truncate">{pkg.location}</p>
                    <p>{pkg.duration}</p>
                  </div>

                  <p className="text-blue-600 font-bold mt-2 text-base">
                    {pkg.price}
                  </p>

                  <Link
                    to={`/packages/${pkg.id}`}
                    className="block mt-3 text-center bg-blue-600 text-white py-2 text-sm rounded-lg hover:bg-blue-700 transition font-medium"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20">
              <h2 className="text-2xl font-semibold mb-2">No packages found</h2>
              <p className="text-gray-600">Try searching for another destination.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Packages;
