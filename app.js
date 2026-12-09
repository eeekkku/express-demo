const express = require('express');
const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.json());


app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>BMI Calculator</title>

        
    </head>

    <body>
        <div class="container">
            <h1>BMI Calculator</h1>
            <p>Calculate your Body Mass Index</p>

            <form action="/calculate-bmi" method="POST">

                <label>Weight (kg)</label>
                <input name="weight" type="number"
                    step="any" min="0.1" placeholder="Enter your weight" required>

                <label>Height (cm)</label>
                <input name="height" type="number"
                    step="any" min="0.1" placeholder="Enter your height" required>

                <button type="submit">Calculate BMI</button>

            </form>
            <div id="result"></div>
        </div>
        
    </body>
    </html>
    `);
});



app.post('/calculate-bmi', (req, res) => {
  const weight = Number(req.body.weight);
  const height = Number(req.body.height)/100;
  const bmi = weight/(height**2);
  let category;
  let color;

  if (bmi<18.5){
    category="Underweight";
    color="blue";
  } else if (bmi>=18.5 && bmi<24.9) {
    category="Normal weight";
    color="green";
  } else if (bmi>=25 && bmi<29.9) {
    category="Overweight";
    color="yellow";
  } else {
    category="Obese";
    color="red";
  }
  res.send(`
    <html>
    <head>
        <meta name="viewport" content="width=device-width, initial-scale=1">
        
    </head>
    <body>
        <h1>Your BMI Result</h1>
        <div class="result ${color}">
            <h2>${category}</h2>
            <h3>BMI: ${bmi.toFixed(1)}</h3>
        </div>
        <br><br>
        <a href="/">Calculate Again</a>
    </body>
    </html>
`);
  
});

app.listen(3000, () => console.log('Сервер запущен на порту 3000'));
