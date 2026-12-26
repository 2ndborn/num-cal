export const getMonth = (mon) => {
    const month = Number(mon);

    const months = ["January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"];

    return months[month -1];
};

export const age = (day, mon, year, today = new Date()) => {
    
    let age = today.getFullYear() - Number(year);

    const birthdayPassed = 
        today.getMonth() + 1 > Number(mon) ||
        // If the month has passed then 1st condition is true
        (
            today.getMonth() + 1 === Number(mon) &&
            today.getDate() >= Number(day)
            // If the month is equal and the date is equal or passed 
            // then this condition is true
        );

    if (!birthdayPassed) {
        age--;
        // if birthday not passed reduce age.
    }

    return age;
};

export const isDateValid = (day, month, year) => {
    if (year.length !== 4) {
        return false
    }
    
    const date = new Date(
        Number(year), 
        Number(month) - 1, 
        Number(day)
    );

    return (
        date.getFullYear() === Number(year) &&
        date.getMonth() === Number(month) - 1 &&
        date.getDate() === Number(day)
    );
};

export const getSuffix = (day) => {
    day = Number(day);
    const first = [1, 21, 31];
    const second = [2, 22];
    const third = [3, 23];

    if (first.includes(day)) {
        return "st";
    } else if (second.includes(day)) {
        return "nd";
    } else if (third.includes(day)) {
        return "rd";
    } else {
        return "th";
    }
};

export const yearToDate = () => {
    const current = new Date();
    const year = current.getFullYear();
    return year;
};

