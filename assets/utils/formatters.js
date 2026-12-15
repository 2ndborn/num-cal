export const formatNumbers = (result) => {
    if(!result) {
        return "N/A";
    }
    return result.num !== result.reduced ?  
    `${result.num}/${result.reduced}` : `${result.reduced}`;
};

export const nameFormat = (names) => {
    return names.trim().split(" ")
    .filter(Boolean).map(word =>
        word.charAt(0).toUpperCase() +
        word.slice(1).toLowerCase()
    ).join(" ");
};