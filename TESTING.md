# Num-Cal Testing
Visit the deployed site: https://2ndborn.github.io/num-cal/

![Am I Responsive](./readme_assets/images/responsive.webp)

---

## CONTENTS

* [AUTOMATED TESTING](#automated-testing)

* [W3C Validator](#w3c-validator) for CSS

* ESLint is installed as a [JavaScript Validator](#javascript-validator)

* [Jest](#jest-setup)

* [MANUAL TESTING](#manual-testing)

* [Testing User Stories](#testing-user-stories)

* [Full Testing](#full-testing)

---

## AUTOMATED TESTING

### W3C Validator

[W3C](https://validator.w3.org/) was used to validate the HTML on all pages of the website. It was also used to validate the CSS.

* [index.html](./readme_assets/images/numcal_home_valid.webp)
* [about.html](./readme_assets/images/numcal_about_valid.webp)
* [disclaimer.html](./readme_assets/images/numcal_disclaimer_valid.webp)
* [contact.html](./readme_assets/images/numcal_contact_valid.webp)
* [styles.css](./readme_assets/images/jigsaw.w3.org_css-validator_validator(Surface%20Pro%2010).webp)
- - -
### JavaScript Validator
JSHint identified several ES6 syntax warnings relating to imports, arrow functions, template literals, and const declarations. These warnings were resolved by configuring JSHint to analyse the project using ES6+ syntax. One warning concerning a redefinition of `screen` was addressed by renaming the variable to a more specific identifier.
* [script.js](./readme_assets/images/script.webp)
* [compatibility.js](./readme_assets/images/compatibility.webp)
* [about.js](./readme_assets/images/about.webp)
* [disclaimer.js](./readme_assets/images/disclaimer.webp)
* [contact.js](./readme_assets/images/contact.webp)
* [pdfGenerator.js](./readme_assets/images/pdfGenerator.webp)
* [carousel.js](./readme_assets/images/carousel.webp)
* [mobileMenu.js](./readme_assets/images/mobileMenu.webp)
* [scrollBtn.js](./readme_assets/images/scrollBtn.webp)
* [dateHelpers.js](./readme_assets/images/dateHelper.webp)
* [formatters.js](./readme_assets/images/formatters.webp)
* [pdfHelpers.js](./readme_assets/images/pdfHelper.webp)
---

### Jest Setup
#### 1. Install Jest

Run:
```
	npm install --save-dev jest
```
----------

#### 2. Update package.json

Add:

"type": "module"

and update the test script:
```
{
	"type": "module",
	"scripts": {
		"test": "node --experimental-vm-modules node_modules/jest/bin/jest.js"
	}
}
```
Your package.json is already configured correctly.

----------

#### 3. Create a test folder
```
num-cal/
├─ assets/
├─ tests/
│ 	└─ numerology.test.js
├─ package.json
├─ jest.config.js
```
----------

#### 4. Create jest.config.js
```
In the project root (same level as package.json):

export default {
	testEnvironment: "node"
};
```
----------

#### 5. Write a test

Example:
```
import { reduceMinor } from "../assets/js/calculations/numerology.js";

test("reduces 26 to 8", () => {

	expect(reduceMinor(26)).toBe(8);

});
```
----------

#### 6. Run tests
```
	npm test
```
----------

#### 7. Run tests automatically

Useful while developing:
```
	npm test -- --watch
```
### **Performance & Accessibility Testing**

This project was evaluated using **Google Lighthouse** to ensure strong performance, accessibility, best practices, and SEO. The site achieved high scores across all categories, confirming that it is fast, accessible, and built following modern web standards.

## MANUAL TESTING

### Testing User Stories

`Navigation`

| Goals | How are they achieved? | Evidence |
| :--- | :--- | :--- |
|I want to navigate between the different sections of the site, so that I can quickly find the information I need.|Clicking a navigation link loads the corresponding page.| ![Navbar]() |

`Main page`
| Goals | How are they achieved? | Evidence |
| :--- | :--- | :--- |
| I want to enter my name and date of birth, so that I can generate a numerology reading.| The user enters their name and date of birth, then selects the Calculate button to generate a personalised numerology reading. | [Full Report](./readme_assets/images/full_report.webp) |
| I want to be able to view my results with a description of what it means, so I can study them.| The generated reading displays a summary table together with detailed interpretations of the user's Core, Pinnacle, and Challenge Numbers. | see above |
| I want to be able to download a copy of my results, so I can   study and refer back to at my convenience.| Selecting the Save button downloads a PDF copy of the generated reading. | [Report.pdf](./readme_assets/images/John%20Smith-numerology-report-pdf.pdf) |

`About`

| Goal | How is this achieved | Evidence |
| --- | --- | --- |
|I want to learn more about numerology and the purpose of the website, so that I can understand how the readings are generated.|The About page explains the purpose of the website, the Pythagorean numerology system used by the calculator, and how readings are generated.|![Image of various picture](./readme_assets/images/about_page.webp)|

`Disclaimer`

| Goal | How is this achieved | Evidence |
| --- | --- | --- |
|I want to view a disclaimer, so that I understand that numerology readings are intended for entertainment and personal reflection purposes.|The Disclaimer page explains that the readings are intended for self-reflection and entertainment purposes and should not be considered professional advice.|![Image of various picture](./readme_assets/images/disclaimer_page.webp)|

`Contact`

| Goal | How is this achieved | Evidence |
| --- | --- | --- |
|I want access to contact information, so that I can get in touch with the site owner.|The Contact page provides contact methods that users can use to reach the site owner.|![Image of various picture](./readme_assets/images/contact_page.webp)|

`General`

| Goal | How is this achieved | Evidence |
| --- | --- | --- |
|I want the application to be responsive on mobile, tablet, and desktop devices so that I can use it comfortably on any screen size.|The layout adapts to mobile, tablet, and desktop screen sizes using responsive CSS layouts and media queries.|[Am I Responsive](./readme_assets/images/responsive.webp)|
|I want the calculate button to remain usable until the user has entered their name and date of birth.|The Calculate button remains disabled until the user enters a name and a valid date of birth.|image of the home page|

- - -

### Full Testing
Full testing was performed on the following devices:

* Laptop:
	* MSI Summit 13 AI+ Evo A2VMTG
	* HP
	* Google Chromebook

* Mobile Devices:
	* iPhone 13 pro
	* Google Pixel 6 Pro
	* Google Pixel 9a
	* Motorola g 06
____
Devices tested the site using the following browsers:

* Google Chrome
* Edge
* Firefox
* Opera
---
### Additional Testing 
Additional testing was taken by friends and family on a variety of devices and screen sizes.

| Feature | Expected Outcome | Testing Performed | Result | Pass/Fail |
| --- | --- | --- | --- | --- |
|**`Navigation`**|
| Logo navigation link |Clicking a logo  loads the home page. |Clicked the logo on each page.|The home page was rendered.| ✅ |
| Navigation links |Clicking a navigation link loads the corresponding page. |Clicked each navigation link.|The correct page was rendered.| ✅ |
|Navigation Hover State|Navigation links visually respond when hovered. |Hovered over all navigation links.|The link colour changed on hover.| ✅ |
| Active Navigation Link | The current page link is highlighted to indicate the active page. | Visited each page and observed the navigation menu.|The active page was displayed in a different color from the other navigation links.| ✅ |
| Footer Links | Clicking a footer link loads the corresponding page. | Clicked all footer links.|The correct page was rendered.| ✅ |
| Hamburger Menu| The navigation collapses into a hamburger menu at tablet and mobile screen sizes. | Tested the site below 769px. | The hamburger menu replaced the desktop navigation links.| ✅ |
|Toggling the hamburger menu| Clicking the hamburger menu button reveals the menu card.|clicked the hamburger menu button.| The hamburger menu was revealed.| ✅ |
|Closing the hamburger menu| Clicking outside the hamburger menu closes the menu.|clicked outside of the menu.| The hamburger menu closed.| ✅ |
| --- | --- | --- | --- | --- |
|**`Contact page`**|
| Email button| Clicking the email button opens the user's email client. |Clicked the email button.| The default email application opened with the recipient address populated.| ✅ |
| WhatsApp button | Clicking the WhatsApp button opens a WhatsApp conversation. |Clicked the WhatsApp button. | WhatsApp opened successfully.| ✅ |
|**`Calculator`**|
| Form Validation| The Calculate button remains disabled until a valid name and date of birth are entered. |Entered invalid and valid values into the form fields.| The button only became available after valid data was entered.| ✅ |
|**`Results`**|
| Core Number Carousel| Clicking Next and Previous displays the corresponding card.|Navigated through all cards using both buttons.| All cards displayed correctly.| ✅ |
| Pinnacle Carousel| Clicking Next and Previous displays the corresponding card. |Navigated through all cards using both buttons.| All cards displayed correctly.| ✅ |
| Challenge Carousel| Clicking Next and Previous displays the corresponding card.|Navigated through all cards using both buttons.| All cards displayed correctly.| ✅ |
| PDF Export| Clicking Save downloads a PDF report. |Generated a reading and clicked Save.| The report was downloaded successfully and contained all calculated results.| ✅ |