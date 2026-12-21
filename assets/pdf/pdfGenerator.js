import { formatNumbers } from "../utils/formatters.js";
import { addLogoToPages, cleanText, ensurePageSpace, getBlockHeight, renderIntroduction } from "../utils/pdfHelpers.js";
const { jsPDF } = window.jspdf;

export const createPDF = (
    name,
    dob,
    age,
    cores,
    karmics,
    pinnacles,
    challenges
) => {
    const doc = new jsPDF();

    const logo = new Image();
    logo.src = "assets/images/num_logo.png"

    const openings = {
        core: `In numerology, the Core Numbers act like your personal operating
        blueprint, split between what you were born into and who you are
        becoming.`,
        kar: `Karmic Lesson Numbers come from looking for what is missing specifically, 
        any numbers from 1 through 9 that do not appear at all among the letters 
        of your full birth name. They highlight skills or traits you didn't start 
        with in abundance and are meant to develop through life experience.`,
        pin: `Pinnacle numbers represent the four major seasons or "climates" of your
        life, showing the overarching themes, external opportunities, and kinds of
        growth you encounter during each phase.`,
        chal: `Challenge numbers represent the internal lessons, blind spots, and personal
        muscles you are asked to build during each of your four life chapters so you
        can make the most of the corresponding Pinnacle.`
    };

    let y = 20;

    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.text("Numerology Reading", 20, y);

    y += 15;

    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text(`Name:`, 20, y);

    doc.setFont("helvetica", "normal");
    doc.text(`${name}`, 50, y);

    y += 10;

    doc.setFont("helvetica", "bold");
    doc.text(`DoB:`, 20, y);
    doc.setFont("helvetica", "normal");
    doc.text(`${dob}`, 50, y);

    y += 10;

    doc.setFont("helvetica", "bold");
    doc.text(`Age:`, 20, y);    
    doc.setFont("helvetica", "normal");
    doc.text(`${age}`, 50, y);

    y += 20;

    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("Core Numbers", 20, y);

    y += 10;

    y = renderIntroduction(doc, openings.core, y);

    cores.forEach(core => {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(14);

        const heading = `${core.name}:`;
        const width = doc.getTextWidth(heading);
        
        // Measures the length of the text and splits them into arrays
        const text = doc.splitTextToSize(`${cleanText(core.data.content)}`, 170);

        const blockHeight = getBlockHeight(text);
        console.log("Block height:", blockHeight);

        y = ensurePageSpace(doc, y, blockHeight);
        console.log("Current y:", y);

        doc.text(heading, 20, y);
        doc.text(`${formatNumbers(core.data)}`, 25 + width, y);

        y += 8;

        doc.setFont("times", "normal");
        doc.text(text, 20, y);
        // Text length times a 5mm gap between lines + 10mm gap between paragraphs.
        y += blockHeight;
    });

    doc.addPage();

    y = 20;

    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("Karmic Lesson Numbers", 20, y);

    y += 8;

    y = renderIntroduction(doc, openings.kar, y);

    karmics.forEach(karmic => {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(14);

        const heading = "Lesson Number:";
        const width = doc.getTextWidth(heading);
        
        // Measures the length of the text and splits them into arrays
        const text = doc.splitTextToSize(`${cleanText(karmic.content)}`, 170);

        const blockHeight = getBlockHeight(text);
        console.log("Block height:", blockHeight);

        y = ensurePageSpace(doc, y, blockHeight);
        console.log("Current y:", y);

        doc.text(heading, 20, y);
        doc.text(`${karmic.num}`, 25 + width, y);

        y += 8;

        doc.setFont("times", "normal");
        doc.text(text, 20, y);
        // Text length times a 5mm gap between lines + 10mm gap between paragraphs.
        y += blockHeight;
    });

    doc.addPage();

    y = 20;

    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("Pinnacle Numbers", 20, y);

    y += 8;

    y = renderIntroduction(doc, openings.pin, y);

    pinnacles.forEach(pin => {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(14);

        const heading = `${pin.title} - ${formatNumbers(pin.data)}:`;
        const width = doc.getTextWidth(heading);
        console.log("Width:", width);

        // Measures the length of the text and splits them into arrays
        const text = doc.splitTextToSize(`${cleanText(pin.data.content)}`, 170);

        const blockHeight = getBlockHeight(text);
        y = ensurePageSpace(doc, y, blockHeight);
        
        doc.text(heading, 20, y);
        doc.setFont("helvetica", "bolditalic");
        doc.text(`(Age: ${pin.start} - ${pin.end})`, 25 + width, y);

        y += 8;

        doc.setFont("times", "normal");
        doc.text(text, 20, y);

        // Text length times a 5mm gap between lines + 10mm gap between paragraphs.
        y += text.length * 5 + 10;
    });
    
    doc.addPage();

    y = 20;

    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("Challenge Numbers", 20, y);
    
    y += 8;

    y = renderIntroduction(doc, openings.chal, y);

    challenges.forEach(chall => {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(14);

        const heading = `${chall.title} - ${chall.data.num}:`;
        const width = doc.getTextWidth(heading);

        // Measures the length of the text and splits them into arrays
        const text = doc.splitTextToSize(`${cleanText(chall.data.content)}`, 170);
        const blockHeight = getBlockHeight(text);
        
        y = ensurePageSpace(doc, y, blockHeight);
        
        doc.text(heading, 20, y);
        doc.setFont("helvetica", "bolditalic");
        doc.text(`(Age: ${chall.start} - ${chall.end})`, 25 + width, y);

        y += 8;

        doc.setFont("times", "normal");
        doc.text(text, 20, y);

        // Text length times a 5mm gap between lines + 10mm gap between paragraphs.
        y += text.length * 5 + 10;
    });

    addLogoToPages(doc, logo);

    doc.save(`${name}-numerology-report-pdf`);
};