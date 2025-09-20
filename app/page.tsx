"use client";
import Card from "@/components/Card";
import Sidebar from "@/components/layout/sidebar";

import React from "react";
import { useState, useEffect } from "react";
import moment from "moment";
import { AllEvents } from "@/lib/generateEvents";

interface Attendee {
  id: string;
  name: string;
  email: string;
  ticketType: string;
  avatar: string;
}

interface Event {
  id: string;
  name: string;
  type: string;
  date: string;
  location: string;
  attendeeCount: number;
  attendees: Attendee[];
}

interface EventFilter {
  eventType: string;
  dateFrom: string;
  dateTo: string;
}

function Page() {
  const [events, setEvents] = useState<Event[]>([]);
  const [eventsFilter, setEventsFilter] = useState<Event[]>([]);

  useEffect(() => {
    setEvents(AllEvents);
    setEventsFilter(AllEvents);
  }, []);

  const [searchEventDate, setSearchEventDate] = useState<EventFilter>({
    eventType: "ALL",
    dateFrom: "",
    dateTo: "",
  });

  const [seachkeyword, Setseachkeyword] = useState<string>();

  useEffect(() => {
    const searchDebounsing = setTimeout(() => {
      let result = events;

      if (searchEventDate.eventType && searchEventDate.eventType !== "ALL") {
        result = result.filter((eve) => eve.type === searchEventDate.eventType);
      }

      if (seachkeyword) {
        result = result.filter((eve) => {
          const matchName = eve.name
            ?.toLowerCase()
            .includes(seachkeyword.toLowerCase());

          const matchDate = moment(eve.date, "MM/DD/YYYY, HH:mm:ss")
            .format("YYYY-MM-DD")
            .includes(seachkeyword as string);

          return matchName || matchDate;
        });
      }

      setEventsFilter(result);
    }, 500);

    return () => clearTimeout(searchDebounsing);
  }, [seachkeyword, searchEventDate, events]);

  const ApplyFilterHandler = () => {
    let result = events;

    if (searchEventDate.eventType && searchEventDate.eventType !== "ALL") {
      result = result.filter((eve) => eve.type === searchEventDate.eventType);
    }

    if (searchEventDate.dateFrom || searchEventDate.dateTo) {
      const toDateObject = moment(searchEventDate.dateTo);
      const fromDateObject = moment(searchEventDate.dateFrom);

      result = result.filter((event) => {
        const eventDate = moment(event.date);

        if (searchEventDate.dateFrom && searchEventDate.dateTo) {
          return (
            toDateObject.isAfter(eventDate) &&
            fromDateObject.isBefore(eventDate)
          );
        }
        if (searchEventDate.dateFrom) {
          return fromDateObject.isBefore(eventDate);
        }

        if (searchEventDate.dateTo) {
          return toDateObject.isAfter(eventDate);
        }
      });
    }

    setEventsFilter(result);
  };

  if (!events.length) return <p className="p-4">Loading events...</p>;

  return (
    <div className="h-screen ">
      <Sidebar
        searchEventDate={searchEventDate}
        setSearchEventDate={setSearchEventDate}
        Handler={ApplyFilterHandler}
        Setseachkeyword={Setseachkeyword}
      />

      <Card events={eventsFilter} />
    </div>
  );
}

export default Page;
