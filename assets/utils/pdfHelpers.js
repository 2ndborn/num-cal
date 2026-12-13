export const ensurePageSpace = (doc, y, heightNeeded) => {
    // Find the height of the pdf document.
    const pageHeight = doc.internal.pageSize.height;
    console.log({
        y, heightNeeded,
        limit: pageHeight - 20,
        total: y + heightNeeded
    });

    if(y + heightNeeded > pageHeight - 20) {
        console.log("New Page");
        doc.addPage();
        return 20;
    }
    return y;
};

export const getBlockHeight = (text) => {
    return 8 + (text.length * 5) + 10;
};


export const cleanText = (text) => {
    return text
    .replace(/\s+/g, " ").trim();
};