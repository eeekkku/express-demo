# BMI Calculator

A simple web application that calculates Body Mass Index (BMI) based on the user's weight and height. The application displays the BMI value along with the corresponding weight category.

## Features

- Enter weight in kilograms and height in centimeters.
- Calculate BMI using the standard formula.
- Display BMI rounded to one decimal place.
- Classify results into four categories:
  - Underweight
  - Normal weight
  - Overweight
  - Obese
- Color-coded results for easy identification.
- Input validation using HTML form attributes.

## Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Server-side routing and request handling.
- **HTML** – Application structure and forms.
- **CSS** – Styling and responsive layout.
- **JavaScript** – BMI calculation and result classification.

## BMI Formula

BMI is calculated using the following formula:

`BMI = weight (kg) / height (m)²`

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/eeekkku/bmi-calculator.git
   ```

2. Navigate to the project directory:

   ```bash
   cd bmi-calculator
   ```

3. Install dependencies:

   ```bash
   npm install express
   ```

4. Start the server:

   ```bash
   node app.js
   ```

5. Open your browser and visit:

   `http://localhost:3000`

## How It Works

1. The user enters their weight and height.
2. The form sends the data to the server using a POST request.
3. Express processes the submitted values and calculates BMI.
4. The application determines the corresponding BMI category.
5. The result is displayed with a color-coded background.

---

*This project was developed as a practice assignment to explore Node.js, Express.js, HTTP POST requests, and basic server-side form processing.*
