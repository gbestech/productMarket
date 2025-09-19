import React, { useState, useEffect } from "react";
import {
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    addDays,
    addMonths,
    format,
    isSameMonth,
    isSameDay,
} from "date-fns";
import axios from "axios";

const Calendar = () => {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(null);
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch activities from backend
    useEffect(() => {
        const fetchActivities = async () => {
            try {
                const res = await axios.get("http://localhost:5000/api/activities");
                // Example backend response:
                // [
                //   { date: "2025-09-12", type: "Added", item: "Laptop" },
                //   { date: "2025-09-12", type: "Sold", item: "Phone" },
                //   { date: "2025-09-15", type: "Deleted", item: "Printer" }
                // ]
                setActivities(res.data);
            } catch (err) {
                console.error("Error fetching activities:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchActivities();
    }, []);

    // Group activities by date
    const events = activities.reduce((acc, activity) => {
        if (!acc[activity.date]) acc[activity.date] = [];
        acc[activity.date].push(`${activity.type} ${activity.item}`);
        return acc;
    }, {});

    // Header with navigation
    const renderHeader = () => (
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold">{format(currentMonth, "MMMM yyyy")}</h2>
            <div className="space-x-2">
                <button
                    onClick={() => setCurrentMonth(addMonths(currentMonth, -1))}
                    className="px-2 py-1 bg-gray-200 rounded"
                >
                    Prev
                </button>
                <button
                    onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                    className="px-2 py-1 bg-gray-200 rounded"
                >
                    Next
                </button>
            </div>
        </div>
    );

    // Days of the week
    const renderDays = () => {
        const days = [];
        const date = startOfWeek(currentMonth);

        for (let i = 0; i < 7; i++) {
            days.push(
                <div key={i} className="text-center font-semibold text-gray-600">
                    {format(addDays(date, i), "EEE")}
                </div>
            );
        }
        return <div className="grid grid-cols-7">{days}</div>;
    };

    // Calendar cells
    const renderCells = () => {
        const monthStart = startOfMonth(currentMonth);
        const monthEnd = endOfMonth(monthStart);
        const startDate = startOfWeek(monthStart);
        const endDate = endOfWeek(monthEnd);

        const rows = [];
        let days = [];
        let day = startDate;

        while (day <= endDate) {
            for (let i = 0; i < 7; i++) {
                const cloneDay = day;
                const formattedDate = format(day, "d");
                const isoDate = format(day, "yyyy-MM-dd");

                const hasEvents = !!events[isoDate];

                days.push(
                    <div
                        key={day}
                        onClick={() => setSelectedDate(cloneDay)}
                        className={`p-2 h-20 border flex flex-col items-center justify-start cursor-pointer
              ${!isSameMonth(day, monthStart) ? "text-gray-400" : ""}
              ${isSameDay(day, selectedDate) ? "bg-indigo-500 text-white rounded" : ""}
              hover:bg-indigo-100`}
                    >
                        <span>{formattedDate}</span>
                        {hasEvents && (
                            <div className="w-2 h-2 bg-red-500 rounded-full mt-1"></div>
                        )}
                    </div>
                );
                day = addDays(day, 1);
            }
            rows.push(<div className="grid grid-cols-7">{days}</div>);
            days = [];
        }

        return <div>{rows}</div>;
    };

    // Main render
    return (
        <div className="max-w-3xl mx-auto p-4 mt-8 bg-white shadow rounded-lg">
            {renderHeader()}
            {renderDays()}
            {renderCells()}

            {/* Events Section */}
            <div className="mt-4">
                {loading ? (
                    <p className="text-gray-500">Loading activities...</p>
                ) : selectedDate ? (
                    <>
                        <h3 className="font-bold text-lg">
                            Activities on {format(selectedDate, "PPP")}
                        </h3>
                        <ul className="list-disc pl-5 mt-2 text-gray-700">
                            {events[format(selectedDate, "yyyy-MM-dd")] ? (
                                events[format(selectedDate, "yyyy-MM-dd")].map((event, idx) => (
                                    <li key={idx}>You {event}</li>
                                ))
                            ) : (
                                <p className="text-gray-500">No activities for this day.</p>
                            )}
                        </ul>
                    </>
                ) : (
                    <p className="text-gray-500">Click a marked date to view activities.</p>
                )}
            </div>
        </div>
    );
};

export default Calendar;
