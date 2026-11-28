// form date
const currentMonth = new Date().getMonth();
const currentDay = new Date().getDay();
const currentHour = new Date().getHours();
const currentMinute = new Date().getMinutes();
const currentYear = new Date().getFullYear();

const timeStamp = document.querySelector('#timestamp');

timeStamp.value = `${currentMonth}/${currentDay}/${currentYear} at ${currentHour}:${currentMinute}`;