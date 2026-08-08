"use strict";
// global variables 
let timer = null;
let eventName = "";
let eventDate = null;

const getElement = selector => document.querySelector(selector);

const displayCountdown = () => {
    const today = new Date();

    let seconds = (eventDate.getTime() - today.getTime()) / 1000;

    if (seconds <= 0) {
        clearInterval(timer);
        timer = null;
        getElement("#message").textContent = `🎉 Hooray! ${eventName} is here! (${eventDate.toDateString()})`;
        celebrate();
        return;
    }

    const days = Math.floor(seconds / 86400);
    seconds -= days * 86400;

    const hours = Math.floor(seconds / 3600);
    seconds -= hours * 3600;

    const minutes = Math.floor(seconds / 60);
    seconds -= minutes * 60;

    seconds = Math.floor(seconds);

    getElement("#message").textContent = `${days} day(s), 
        ${hours} hours, ${minutes} minutes, ${seconds} seconds 
        until ${eventName} (${eventDate.toDateString()})`;
};

document.addEventListener("DOMContentLoaded", () => {

    getElement("#countdown").addEventListener("click", () => {
        clearInterval(timer);

        eventName = getElement("#event").value;           //global variable
        const eventDateString = getElement("#date").value;  
        const messageLbl = getElement("#message");  

        // make sure they entered event and date 
        if (eventName == "" || eventDateString == "") {
            messageLbl.textContent = "Please enter both a name and a date.";
            return;
        }

        eventDate = new Date(eventDateString);           //global variable
        if (eventDate.toString() == "Invalid Date") {
            messageLbl.textContent = "Please enter a valid date.";
            return;
        }

        // calculate days
        const today = new Date();
        const msFromToday = eventDate.getTime() - today.getTime();  
        const msForOneDay = 24 * 60 * 60 * 1000; // hrs * mins * secs * milliseconds  
        const daysToDate = Math.ceil( msFromToday / msForOneDay );       

        // create and display the message 
        const displayDate = eventDate.toDateString();                                      
        if (daysToDate == 0) {
            messageLbl.textContent = `🎉 Hooray! Today is ${eventName}! (${displayDate})`;
            celebrate();
        } else if (daysToDate > 0) {
            displayCountdown();
            timer = setInterval(displayCountdown, 1000);  // 1000 ms = 1 second
        } else if (daysToDate < 0) {
            messageLbl.textContent = `${eventName} happened ${Math.abs(daysToDate)} 
                day(s) ago. (${displayDate})`;
        }
    });

//focus box
    getElement("#event").focus();
});