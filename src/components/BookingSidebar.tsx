import React from "react";
import BookingForm from "./BookingForm";

interface Props {
  price: string;
}

const BookingSidebar: React.FC<Props> = ({ price }) => {
  const numericPrice = Number(price.replace(/[^0-9]/g, ""));

  return (
    <div className="sticky top-24">
      <BookingForm basePrice={numericPrice} />
    </div>
  );
};
/*
const BookingSidebar: React.FC<Props> = ({ price }) => {
  return (
    <div className="sticky top-24 bg-white p-6 rounded-lg shadow space-y-4 h-fit">
      <p className="text-gray-500 line-through">₹13,999</p>
      <p className="text-3xl font-bold text-blue-600">
        {price}
      </p>
      <p className="text-sm text-gray-500">Per Person</p>

      <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-full font-semibold transition">
        BOOK NOW
      </button>

      <div className="text-sm text-gray-600 space-y-1">
        <p>📞 +91 9960840933</p>
        <p>📧 info@travelwise.com</p>
      </div>
    </div>
  );
};
*/

export default BookingSidebar;
