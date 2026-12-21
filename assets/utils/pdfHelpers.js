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

export const renderIntroduction = (doc, text, y) => {
    doc.setFontSize(14);
    doc.setFont("times", "normal");

    const lines = doc.splitTextToSize(
        cleanText(text),
        170
    );

    const height = getBlockHeight(lines);

    // y = ensurePageSpace(doc, y , height);

    doc.text(lines, 20, y);

    return y + height
};

export const addLogoToPages = (doc, logo) => {
    const totalPages = doc.internal.getNumberOfPages();

    for (let page = 1; page <= totalPages; page++) {
        doc.setPage(page);
        doc.addImage(logo, "PNG", 160, 10, 30, 10);
    }
};