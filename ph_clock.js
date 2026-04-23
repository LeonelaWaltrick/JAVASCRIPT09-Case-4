

"use strict";

/*
   New Perspectives on HTML5 and CSS3, 7th Edition
   Tutorial 9
   Case Problem 4

   Countdown Clock for Ticket Ordering
   Author: Leonela Waltrick
   Date:  04/09/2026

   Filename:   ph_clock.js     
*/


/*Minutes left to complete the order let minutes left*/
let minsLeft = 30;


/*Seconds left to complete the order let seconds left*/
let secsLeft = 0; 


/*TotaL time left to complete the order let minutes left*/
let timeLeft = minsLeft * 60 + secsLeft;


/*Run the countdown function every second*/
let clockID = setInterval(countdown, 1000);


/*Updates the countdown clock every second*/
function countdown() {
minsLeft = Math.floor(timeLeft / 60);
secsLeft = timeLeft - (minsLeft * 60);


/*Add leading zeros to the minutes and seconds values if they are less than 10*/
let minStr = addLeadingZero(minsLeft);
let secStr = addLeadingZero(secsLeft);


/*Update the HTML display*/
document.getElementById("minutes").textContent = minStr;
document.getElementById("seconds").textContent = secStr;


/*Check if timer has run out*/
checkTimer();


/*Subtract one second from the total time*/
timeLeft--;
}


/*Stops the countdown and displays "order expired. Add expiration message to the page*/
function stopClock() {
document.getElementById("TimeHead").insertAdjacentHTML("beforeend", "<br />(Order Expired)");


/*stops the countdown timer from running*/
clearInterval(clockID);
}


/* The checkTimer() function tests whether there is any time left to make the
   ticket order. If the time left is 0, the stopClock() function is run;
   otherwise nothing happens and the program continues to run. */
   
function checkTimer() {
   if (timeLeft === 0) stopClock();
}


/* The addLeadingZero() function adds a leading zero to values which are less than 10 */

function addLeadingZero(num) {
   var numStr = (num < 10) ? ("0" + num) : "" + num;
   return numStr;
}
