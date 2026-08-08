"use strict";
// calendar file that can be used in place of manually entering a date you can just select one

document.addEventListener("DOMContentLoaded", () => {
    const dateInput = document.getElementById("date");
    const monthYearLabel = document.getElementById("calMonthYear");
    const grid = document.getElementById("calGrid");
    const prevBtn = document.getElementById("calPrev");
    const nextBtn = document.getElementById("calNext");

    const MONTH_NAMES = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December",
    ];

    const today = new Date();
    let viewMonth = today.getMonth();
    let viewYear = today.getFullYear();
    let selectedDate = null; // { day, month, year } format for entry 

    const pad2 = n => String(n).padStart(2, "0");

    const renderCalendar = () => {
        monthYearLabel.textContent = `${MONTH_NAMES[viewMonth]} ${viewYear}`;
        grid.innerHTML = "";

        const firstDayIndex = new Date(viewYear, viewMonth, 1).getDay(); // 0 = Sunday
        const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

        for (let i = 0; i < firstDayIndex; i++) {
            const blank = document.createElement("button");
            blank.className = "empty";
            blank.disabled = true;
            grid.appendChild(blank);
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const cell = document.createElement("button");
            cell.type = "button";
            cell.textContent = day;

            const isToday =
                day === today.getDate() &&
                viewMonth === today.getMonth() &&
                viewYear === today.getFullYear();
            if (isToday) cell.classList.add("today");

            const isSelected =
                selectedDate &&
                day === selectedDate.day &&
                viewMonth === selectedDate.month &&
                viewYear === selectedDate.year;
            if (isSelected) cell.classList.add("selected");

            cell.addEventListener("click", () => {
                selectedDate = { day, month: viewMonth, year: viewYear };
                dateInput.value = `${pad2(viewMonth + 1)}/${pad2(day)}/${viewYear}`;
                renderCalendar();
            });

            grid.appendChild(cell);
        }
    };

    prevBtn.addEventListener("click", () => {
        viewMonth--;
        if (viewMonth < 0) {
            viewMonth = 11;
            viewYear--;
        }
        renderCalendar();
    });

    nextBtn.addEventListener("click", () => {
        viewMonth++;
        if (viewMonth > 11) {
            viewMonth = 0;
            viewYear++;
        }
        renderCalendar();
    });

    renderCalendar();
});