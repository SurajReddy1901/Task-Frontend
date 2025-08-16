import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

const PageHeader = () => {
    const location = useLocation();
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [showCalendar, setShowCalendar] = useState(false);

    const getPageTitle = () => {
        const path = location.pathname;
        if (path === '/' || path === '') return 'Dashboard';
        return path.replace('/', '').replace(/-/g, ' ')
            .replace(/\b\w/g, char => char.toUpperCase());
    };

    const getWeekDates = (date) => {
        const startOfWeek = new Date(date);
        startOfWeek.setDate(date.getDate() - date.getDay());
        return [...Array(7)].map((_, i) => {
            const d = new Date(startOfWeek);
            d.setDate(startOfWeek.getDate() + i);
            return d;
        });
    };

    const weekDates = getWeekDates(selectedDate);
    const monthName = selectedDate.toLocaleString('default', { month: 'long' });
    const year = selectedDate.getFullYear();

    return (
        <div className="page-header">
            <div className="page-title">{getPageTitle()}</div>

            <div className="calendar-section">
                <div className="week-calendar">
                    <div className="calendar-month" onClick={() => setShowCalendar(!showCalendar)}>
                        {monthName} {year}
                    </div>
                    <div className="week-days">
                        {weekDates.map((date, idx) => (
                            <div key={idx} className="day-label">
                                {date.toLocaleString('default', { weekday: 'short' }).charAt(0)}
                            </div>
                        ))}
                    </div>
                    <div className="week-dates">
                        {weekDates.map((date, idx) => {
                            const isSelected = date.toDateString() === selectedDate.toDateString();
                            return isSelected ? (
                                <div key={idx} className="calendar-pill" onClick={() => setSelectedDate(date)}>
                                    <div className="day-name">
                                        {date.toLocaleString('default', { weekday: 'short' }).charAt(0)}
                                    </div>
                                    <div className="day-number">{date.getDate()}</div>
                                </div>
                            ) : (
                                <div
                                    key={idx}
                                    className="date-cell"
                                    onClick={() => setSelectedDate(date)}
                                >
                                    {date.getDate()}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {showCalendar && (
                    <div className="calendar-popup">
                        <Calendar
                            value={selectedDate}
                            onChange={(date) => {
                                setSelectedDate(date);
                                setShowCalendar(false);
                            }}
                        />
                    </div>
                )}
            </div>
        </div>
    );
};

export default PageHeader;
