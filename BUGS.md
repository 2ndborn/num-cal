## FIXED BUGS

### Fixed ES Module Loading Issue

I refactored the numerology interpretation content into dedicated data modules to improve project organization and maintainability. After moving the datasets into separate files, the application stopped loading and the browser console reported the following error:

```
Cannot use import statements outside a module
```
The issue occurred because the browser was loading `script.js` as a regular JavaScript file rather than an ES Module.

#### Fix 1: Enable ES Modules

Updated the script tag to load JavaScript as a module.

**Before**
```
<script src="assets/js/script.js"></script>
```

**After**
```
<script type="module" src="assets/js/script.js"></script>
```
#### Fix 2: Correct Import Paths

Updated import statements to include the file extension required by browser-based ES module imports.

**Before**
```
import { soulResults } from "../data/soulUrge";
```
**After**

```
import { soulResults } from "../data/soulUrge.js";
```
#### Outcome

-   Successfully moved numerology datasets into dedicated data files.
-   Restored application rendering and functionality.
-   Improved project structure by separating application logic from result content.
-   Enabled scalable imports for additional result datasets such as Life Path, Destiny Number, Personality Number, and Maturity Number interpretations.
StackEdit stores your files in your browser, which means all your files are automatically saved locally and are accessible **offline!**

#### PDF Text Formatting and Whitespace Cleanup

While implementing PDF exports with jsPDF, long-form descriptions contained unwanted indentation and inconsistent spacing. This occurred because the content was stored using template literals, preserving line breaks and leading spaces from the source data. A text-cleaning utility was introduced to normalize whitespace before rendering, ensuring paragraphs are formatted consistently within the PDF.

**Fix:**

```
const cleanText = (text) => {
	return text
	.replace(/\n\s*/g, " ")
	.trim();
};
```
This removes indentation artifacts while preserving readability and allowing `splitTextToSize()` to wrap text correctly.

#### Automatic PDF Page Breaks for Long Content

Long descriptions occasionally overflowed the bottom of a page, causing headings to appear on one page while their associated content was rendered on the next. To prevent orphaned headings and clipped content, a page-space detection helper was implemented.

**Fix:**

```
const ensurePageSpace = (doc, y, heightNeeded) => {
	const pageHeight = doc.internal.pageSize.height;
	
	if (y + heightNeeded > pageHeight - 20) {
		doc.addPage();
		return 20;
	}
return y;
};
```
Combined with a block-height calculation:

```
const getBlockHeight = (text) => {
	return 8 + (text.length * 5) + 10;
};
```
Each content block is measured before rendering. If insufficient space remains on the current page, a new page is automatically created so that headings and descriptions remain together.

This improvement significantly enhances the readability and professional appearance of generated reports.

#### Life Path calculation failed during Jest testing

**Issue**

When writing unit tests for the `lifePath()` function, the test unexpectedly returned a major value of `7` instead of the expected `26`.

```
const result = lifePath(24, 10, 1981);
```

Investigation showed that the function had originally been written to accept form input values, which are returned as strings:

```
"24"
"10"
"1981"
```

However, the Jest test passed numbers:

```
24
10
1981
```

The function relied on:
```
Array.from(day, Number)
```

which only behaves correctly when the value is a string.

**Fix**

The function was updated to explicitly convert values using `String()` before applying `Array.from()`, making the calculation work correctly with both strings and numbers.

```
Array.from(String(day), Number)
```

**Outcome**

The Life Path calculation now produces consistent results regardless of whether values originate from form inputs or unit tests.

### Age Calculation Returned `NaN` After Refactoring

#### Issue
During unit testing with Jest, the `age()` function returned `NaN` instead of the expected age value.
```
expect(age(24, 10, 1981)).toBe(45);
```
Investigation showed that the function had been refactored to accept arguments:
```
age(day, month, year)
```
but still referenced form input properties internally:
```
Number(year.value)
Number(month.value)
Number(day.value)
```
Because the unit test passed primitive values rather than DOM elements, `.value` returned `undefined`, causing the calculation to evaluate to `NaN`.
#### Fix
The function was updated to work directly with the supplied arguments:
```
Number(year)
Number(month)
Number(day)
```
instead of:
```
Number(year.value)
Number(month.value)
Number(day.value)
```
#### Outcome

The function no longer depends on browser form inputs and can be used consistently throughout the application and during testing.

```
expect(age(24, 10, 1981)).toBe(45);
```
The bug was identified through Jest unit testing and resolved by fully decoupling the function from the DOM.

### Soul Urge Calculation Failed for Names Without Vowels
#### Issue
During testing, it was discovered that entering a name without any vowels, such as:
```
MC
```
caused the Soul Urge calculation to return an empty array:
```
urge: []
```
This resulted in the Soul Urge lookup returning `undefined`, which later caused the application to crash when attempting to format the result:
```
TypeError: Cannot read properties of undefined (reading 'num')
```
The error occurred because the application expected every Core Number to return a valid result object.
#### Fix
A fallback entry was added to the Soul Urge dataset:
```
{
    num: 0,
    reduced: 0,
    type: "core",
    title: "Not Available",
    keywords: [],
    content: "A Soul Urge Number could not be calculated because no vowels were found in the supplied name."
}
```
When no vowels are present, the calculation now returns `0`, allowing the lookup function to return a valid result object instead of `undefined`.
#### Outcome
Names without vowels no longer cause the application to crash. Instead, a meaningful message is displayed to the user explaining why a Soul Urge Number could not be calculated.

This bug was identified through manual testing of edge cases and highlighted the importance of handling unusual user inputs rather than assuming all names contain vowels.

Enter Key Bypassed Form Validation

Issue

Pressing Enter while focused on an input field triggered the calculation function even when the entered date was invalid. This could result in undefined lookup values and cause rendering errors.

Fix

The Enter key handler was updated to respect the same validation rules used by the Calculate button, preventing result generation until a valid name and date of birth have been entered.

Outcome

Users can no longer bypass form validation using the keyboard, ensuring consistent behaviour regardless of whether the calculation is triggered by clicking the button or pressing Enter.

Honestly, that's exactly the sort of edge case that tends to get found through real-world usage rather than initial development.