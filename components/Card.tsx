import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

interface Event {
  id: string;
  name: string;
  type: string;
  date: string;
  location: string;
  attendeeCount: number;
}

interface CardProps {
  events: Event[];
}

// useEffect(() => {
//     const container = scrollRef.current;
//     if (!container) return;

//     const handleScroll = () => {
//       if (container.scrollTop === 0) {
//         container.scrollTop = 0;
//       }
//     };

//     container.addEventListener("scroll", handleScroll);
//     return () => container.removeEventListener("scroll", handleScroll);
//   }, [events]);
function Card({ events }: CardProps) {
  const [value, setValue] = useState(20);
  const [loading, setLoading] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const handleScroll = () => {
      const bottom =
        container.scrollHeight - container.scrollTop <=
        container.clientHeight + 1;

      if (bottom && !loading) {
        setLoading(true);
        setTimeout(() => {
          setValue((prev) => prev + 20);
          setLoading(false);
        }, 1500);
      }
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [loading]);

  if (events.length === 0) {
    return (
      <div className="pt-10">
        <div className="w-[calc(100%-400px)] ml-[350px]    p-6 bg-red-50 border border-red-200 rounded-xl shadow">
          <p className="text-red-600 font-semibold text-center">
            ⚠️ Event not found
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div
        ref={scrollRef}
        className="grid grid-cols-3 gap-6 px-10 py-10 h-screen overflow-y-auto w-[calc(100%-300px)] ml-[300px]"
      >
        {events?.slice(0, value)?.map((event: Event) => (
          <Link href={event.id} key={event.id}>
            <div
              className="bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-400 
                      rounded-2xl shadow-lg p-6 
                      hover:shadow-2xl transition-shadow duration-300 cursor-pointer"
            >
              <h2 className="text-lg font-bold text-gray-900">{event.name}</h2>
              <p className="text-sm text-gray-800">Type: {event.type}</p>
              <p className="text-sm text-gray-800">Date: {event.date}</p>
              <p className="text-sm text-gray-800">
                Location: {event.location}
              </p>
              <p className="text-sm text-gray-800">
                Attendees: {event.attendeeCount}
              </p>
            </div>

            {/* Dark Gradient Card */}
            <div
              className="bg-gradient-to-r from-gray-800 via-gray-900 to-black
                      rounded-2xl shadow-lg p-6 mt-4
                      hover:shadow-2xl transition-shadow duration-300 cursor-pointer"
            >
              <h2 className="text-lg font-bold text-white">{event.name}</h2>
              <p className="text-sm text-gray-300">Type: {event.type}</p>
              <p className="text-sm text-gray-300">Date: {event.date}</p>
              <p className="text-sm text-gray-300">
                Location: {event.location}
              </p>
              <p className="text-sm text-gray-300">
                Attendees: {event.attendeeCount}
              </p>
            </div>
          </Link>
        ))}

        {loading && (
          <div className="col-span-3 flex justify-center py-4">
            <div className="w-8 h-8 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
          </div>
        )}
      </div>
    </>
  );
}

export default Card;
