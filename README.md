# Assignment 1: BMI Calculator with Routing in Node.js

**Name:** Kuanysh Mussabekuly
**Group:** SE-2511

## Objective

Build a simple BMI (Body Mass Index) calculator web service with Node.js and Express.
The user enters weight and height in an HTML form, the server calculates the BMI,
determines the category and returns the result on a web page.

## Project structure

```
bmi-calculator/
├── server.js            # entry point: starts the server on port 3000
├── app.js               # Express app: middleware, static files, routes
├── routes/
│   └── bmi.routes.js    # GET / and POST /calculate-bmi
├── lib/
│   └── bmi.js           # validation, BMI formula, category
├── views/
│   └── page.js          # builds the HTML page
├── public/
│   ├── css/style.css    # styles
│   └── js/form.js       # client-side validation
└── package.json
```

## How to run

```bash
npm install
npm start
```

Open http://localhost:3000 in the browser.

---

## Step 1. Create a Node.js project

Initialized the project with `npm init -y` and installed Express with `npm install express`.

_Screenshot:_

![Step 1](screenshots/step1.png)

## Step 2. Create an Express server

`server.js` imports the app from `app.js` and starts listening on port 3000.

_Screenshot:_

![Step 2](screenshots/step2.png)

## Step 3. Middleware and request parsing

In `app.js`, `express.urlencoded({ extended: true })` parses form data so it is
available in `req.body`. `express.static` serves CSS and JS from the `public` folder.

_Screenshot:_

![Step 3](screenshots/step3.png)

## Step 4. BMI calculator endpoints

- `GET /` returns the HTML form with weight (kg) and height (cm) fields.
- `POST /calculate-bmi` reads `weight` and `height` from `req.body`, validates them,
  converts height from cm to m and calculates the BMI.

Server-side validation (`lib/bmi.js`): both values must be present, finite numbers
and greater than 0. If not, the server responds with status 400 and shows error messages.

**Routes (`routes/bmi.routes.js`):**

![Step 4 — routes](screenshots/step4.png)

**Validation and BMI logic (`lib/bmi.js`):**

![Step 4 — validation](screenshots/step4-validation.png)

**The form returned by `GET /`:**

![Step 4 — form](screenshots/step4-form.png)

## Step 5. Return the BMI result

Formula: `BMI = weight (kg) / height² (m)`

| Category      | BMI          |
|---------------|--------------|
| Underweight   | < 18.5       |
| Normal weight | 18.5 – 24.9  |
| Overweight    | 25 – 29.9    |
| Obese         | ≥ 30         |

The result page shows the BMI value (one decimal place) and the category.
Example: 85 kg and 175 cm give BMI 27.8, Overweight.

![Step 5](screenshots/step5.png)

## Step 6. User interface

- Responsive layout: two columns on a wide screen, one column on a phone.
- Client-side validation in `public/js/form.js` shows a message if a field is empty,
  not a number or not positive.
- Colour-coded result: blue for Underweight, green for Normal, yellow for Overweight,
  red for Obese. A scale shows where the BMI falls.

**Underweight (blue):** 50 kg, 180 cm

![Step 6 — underweight](screenshots/step6-underweight.png)

**Normal weight (green):** 70 kg, 175 cm

![Step 6 — normal](screenshots/step6-normal.png)

**Obese (red):** 110 kg, 170 cm

![Step 6 — obese](screenshots/step6-obese.png)

**Validation message for empty fields:**

![Step 6 — error](screenshots/step6-error.png)

**Mobile layout:**

![Step 6 — mobile](screenshots/step6-mobile.png)

---

## Summary

_Write a few sentences in your own words: what you did, what was new for you,
what problems you met and how you solved them._
