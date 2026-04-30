import React, { useState } from "react";
import { ItineraryDay } from "../data/packages";

interface Props {
  itinerary: ItineraryDay[];
}

const ItineraryAccordion: React.FC<Props> = ({ itinerary }) => {
  const [openDay, setOpenDay] = useState<number | null>(1);

  return (
    <div className="space-y-4">
      {itinerary.map((day) => (
        <div
          key={day.day}
          className="bg-white rounded-lg shadow overflow-hidden"
        >
          <button
            onClick={() =>
              setOpenDay(openDay === day.day ? null : day.day)
            }
            className="w-full text-left p-4 flex justify-between items-center font-semibold"
          >
            Day {day.day}: {day.title}
            <span>{openDay === day.day ? "−" : "+"}</span>
          </button>

          {openDay === day.day && (
            <div className="p-4 text-gray-600 border-t">
              {day.description}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ItineraryAccordion;
