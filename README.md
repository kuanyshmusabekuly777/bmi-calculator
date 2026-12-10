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

![Step 1](screenshots/step1.png)

**Result:** `npm ls` shows that Express 5.3.0 is installed, and it is listed in `dependencies` in `package.json`.

![Step 1 — result](screenshots/step1-result.png)

## Step 2. Create an Express server

`server.js` imports the app from `app.js` and starts listening on port 3000.

![Step 2](screenshots/step2.png)

**Result:** a request to `http://localhost:3000/` returns `200 OK` with the header
`X-Powered-By: Express` and the HTML page.

![Step 2 — result](screenshots/step2-result.png)

## Step 3. Middleware and request parsing

In `app.js`, `express.urlencoded({ extended: true })` parses form data so it is
available in `req.body`. `express.static` serves CSS and JS from the `public` folder.

![Step 3](screenshots/step3.png)

**Result:** the form data is sent with `Content-Type: application/x-www-form-urlencoded`.
The middleware parses it into `req.body`, so the server reads `weight=70` and `height=175`
and returns BMI 22.9.

![Step 3 — result](screenshots/step3-result.png)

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

**Result:** valid input returns status 200 with the BMI, invalid input returns status 400
with error messages.

![Step 4 — result](screenshots/step4-result.png)

**Server-side validation in the browser** (weight −70, height 0, sent without the
client-side check):

![Step 4 — server validation](screenshots/step4-server-error.png)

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

In this assignment I built a BMI calculator web service with Node.js and Express.
The server has two routes: `GET /` returns an HTML form, and `POST /calculate-bmi`
reads the weight and height from `req.body`, validates them, calculates the BMI
and returns the result with a colour-coded category.

What was new for me:
- how routing works in Express and the difference between GET and POST requests;
- why `express.urlencoded()` middleware is needed to read form data from `req.body`;
- that validation must be done on the server, not only in the browser,
  because client-side checks can be bypassed.

Problems I met:
- `npm install` did not run in PowerShell because script execution was disabled
  in Windows. I solved it by using `npm.cmd` instead of `npm`.
- The BMI ranges in the task have gaps (24.9–25 and 29.9–30), so a value like
  24.95 had no category. I used `< 25` and `< 30` in the code to cover all values.
- In Express 5 `req.body` is `undefined` when a request has no body,
  so I added a fallback (`req.body ?? {}`) to avoid errors.

As a result, the application calculates BMI correctly, shows clear error messages
for invalid input and works on both desktop and mobile screens.
