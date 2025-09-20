"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";

function InvitedPeople({ attendanceShow, selectedEvent }: any) {
  const [value, setValue] = useState(20);
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    const handleScroll = (e: any) => {
      const bottom =
        e.target.scrollHeight - e.target.scrollTop === e.target.clientHeight;

      if (bottom && !loading) {
        setLoading(true);
        setTimeout(() => {
          setValue((prev) => prev + 20);
          setLoading(false);
        }, 1500);
      }
    };

    const container = document.getElementById("scrollableDiv");
    container?.addEventListener("scroll", handleScroll);

    return () => container?.removeEventListener("scroll", handleScroll);
  }, [loading]);

  return (
    <div
      id="scrollableDiv"
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 overflow-y-auto max-h-[500px]"
    >
      {attendanceShow &&
        selectedEvent?.attendees?.slice(0, value)?.map((attendee: any) => (
          <div
            key={attendee?.id}
            className="p-4 bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer flex items-center gap-4"
          >
            <div className="relative w-12 h-12 rounded-full border overflow-hidden">
              <Image
                src={attendee.avatar || "/default-avatar.png"}
                alt={attendee.name}
                fill
                className="object-cover"
              />
            </div>

            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-800">
                {attendee.name}
              </h3>
              <p className="text-sm text-gray-500">{attendee.email}</p>
              <span
                className={`inline-block mt-2 px-3 py-1 text-xs font-medium rounded-full ${
                  attendee.ticketType === "VIP"
                    ? "bg-purple-100 text-purple-700"
                    : attendee.ticketType === "Regular"
                    ? "bg-blue-100 text-blue-700"
                    : "bg-green-100 text-green-700"
                }`}
              >
                {attendee.ticketType}
              </span>
            </div>
          </div>
        ))}

      {loading && (
        <div className="col-span-4 flex justify-center py-4">
          <div className="w-8 h-8 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  );
}

export default InvitedPeople;
