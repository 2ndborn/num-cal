# Numerology Calculator
![Am I Responsive](./readme_assets/images/responsive.webp)

## Missions Statement
A numerology application that generates personalized readings based on a user's name and date of birth, providing detailed interpretations and downloadable reports.
## User Stories
### `Navigation`
I want to navigate between the different sections of the site, so that I can quickly find the information I need.

`Main page`
I want to enter my name and date of birth, so that I can generate a numerology reading.

I want to be able to view my results with a description of what it means, so I can study them.

I want to be able to download a copy of my results, so I can   study and refer back to at my convenience.
___
### `About Me`
* I want to learn more about numerology and the purpose of the website, so that I can understand how the readings are generated.

___
### `Disclaimer`
- I want to view a disclaimer, so that I understand that numerology readings are intended for entertainment and personal reflection purposes.
___

### `Contact`

* I want access to contact information, so that I can get in touch with the site owner

### `General`

* I want the app to function across multiple devices, so that I can access and use it without restrictions regardless of the device I'm on.
* I want my numerology report to be presented in a clear and structured format, so that I can easily understand and revisit my results.

## Future Features

As a returning user, I want the option to purchase more detailed readings and personalised services, so that I can gain a deeper understanding of my numerology profile.

## Colour & Typography

### `Colour`

||Fonts|CTA Buttons|Cards|Body|
|-|-|-|-|-|
|Dark Amethyst - #480355|✅|✅|-|-|
|Periwinkle - #E7D6FF|-|-|✅|-|
|Lavender Mist - #e8e8e8|-|-|-|✅|
|White - #FFF|✅|-|-|-|

![Colour scheme](./readme_assets/images/num_cal_colors.webp)

### `Fonts`
||h1, h2, nav|Body|
|-|-|-|
|EB Garamond|✅|-|
|Inter|-|✅|

## Wireframes

| Home | About | Disclaimer | Contact |
|---|---|---| --- |
|![Home](./readme_assets/images/num_home_wf.webp)|![About](./readme_assets/images/num_about_wf.webp)|![Disclaimer](./readme_assets/images/num_disc_wf.webp)|![Contact](./readme_assets/images/num_contact_wf.webp)|

## Technologies

### `Resources`

* HTML
* CSS
* Javascript
* VSCode
* [Find Icons with the Perfect Look & Feel | Font Awesome](https://fontawesome.com/icons)
* Floating labels
https://youtu.be/gdrijbq9oUA?si=WZFYZ2QcLRpcl6yI
* PDF downloader
[jspdf - npm](https://www.npmjs.com/package/jspdf)
* Microsoft Copilot
* [Google Fonts](https://fonts.google.com/)
* [JPG Converter | CloudConvert](https://cloudconvert.com/jpg-converter)
* [Min-Max-Value Interpolation](https://min-max-calculator.9elements.com/?16,24,320,1200)
* [The W3C Markup Validation Service](https://validator.w3.org/)
* [JSHint, a JavaScript Code Quality Tool](https://jshint.com/)
* [Jest-dom - Testing library](https://www.npmjs.com/package/@testing-library/jest-dom)

## Fixed bugs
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

#### Fix 3: PDF Text Formatting and Whitespace Cleanup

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

#### Fix 4: Automatic PDF Page Breaks for Long Content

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

## TESTING

Please click [here](TESTING.md) to view application testing.

## LOCAL DEVELOPMENT

### Clone Repository

1. Login/Sign up to [GitHub](https://github.com/)

2. Go to the project repository [GitHub - 2ndborn/num-cal · GitHub](https://github.com/2ndborn/num-cal)
3. Click on the green code button, select whether you would like to clone with **HTTPS**, SSH or GitHub CLI and copy the link shown.
4. Open the terminal and type the following command in the terminal: <div style="background:#f6f8fa; padding:1em; border-radius:6px;"><pre><code>python -m http.server
</code></pre>
</div>
5. You should see the following: <div  style="background:#f6f8fa; padding:1em; border-radius:6px;"><pre><code>➜ Local: http://localhost:8000/
*Click the Local: link to open the browswer*
</code></pre>
</div>

## Deployment
1. Go to the project repository [GitHub - 2ndborn/num-cal · GitHub](https://2ndborn.github.io/num-cal/)
2. Go to settings, located at the top.
3. Go to pages, located on the left under **Code and automation.**
4. Under **Branch** switch from **None** to **Main**, then save.
5. You should now see the site address at the top of the page.
