"use client";

export default function Sidebar({
  searchEventDate,
  setSearchEventDate,
  Handler,
  Setseachkeyword,
}: any) {
  return (
    <aside className="w-[300px] bg-gray-50 dark:bg-gray-900 shadow-lg p-6 flex flex-col gap-6 fixed h-screen border-r border-gray-200 dark:border-gray-700">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">
        Filters
      </h2>


      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
          Event Type
        </label>
        <select
          value={searchEventDate?.eventType}
          onChange={(e) =>
            setSearchEventDate({
              ...searchEventDate,
              eventType: e.target.value,
            })
          }
          className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        >
          <option value="ALL">All</option>
          <option value="Conference">Conference</option>
          <option value="Workshop">Workshop</option>
          <option value="Meetup">Meetup</option>
          <option value="Webinar">Webinar</option>
        </select>
      </div>


      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
          Date From
        </label>
        <input
          type="date"
          value={searchEventDate?.dateFrom}
          onChange={(e) =>
            setSearchEventDate({ ...searchEventDate, dateFrom: e.target.value })
          }
          className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
      </div>

    
      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
          Date To
        </label>
        <input
          type="date"
          value={searchEventDate?.dateTo}
          onChange={(e) =>
            setSearchEventDate({ ...searchEventDate, dateTo: e.target.value })
          }
          className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
      </div>

    
      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
          Search by Event
        </label>
        <input
          type="text"
          placeholder="Enter event name..."
          onChange={(e) => Setseachkeyword(e.target.value)}
          className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
      </div>

      
      <button
        onClick={Handler}
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition transform hover:-translate-y-0.5"
      >
        Apply Filters
      </button>
    </aside>
  );
}
