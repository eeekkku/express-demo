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

        <style>
            * {
                box-sizing: border-box;
            }

            body {
                font-family: Arial, sans-serif;
                background: #f2f5f3;
                display: flex;
                justify-content: center;
                align-items: center;
                min-height: 100vh;
                margin: 0;
            }

            .container {
                background: white;
                width: 90%;
                max-width: 420px;
                padding: 35px;
                border-radius: 16px;
                box-shadow: 0 5px 20px rgba(0,0,0,0.08);
                text-align: center;
            }

            h1 {
                color: #263b32;
                margin-bottom: 10px;
            }

            p {
                color: #777;
                margin-bottom: 25px;
            }

            label {
                display: block;
                text-align: left;
                margin-bottom: 8px;
                color: #444;
                font-weight: bold;
            }

            input {
                width: 100%;
                padding: 13px;
                margin-bottom: 20px;
                border: 1px solid #ddd;
                border-radius: 8px;
                font-size: 16px;
            }

            input:focus {
                outline: none;
                border-color: #4caf50;
            }

            button {
                width: 100%;
                padding: 14px;
                background: #3d8b62;
                color: white;
                border: none;
                border-radius: 8px;
                font-size: 16px;
                cursor: pointer;
                transition: 0.3s;
            }

            button:hover {
                background: #437b5dff;
            }

            .result {
                width: 100%;
                margin-top: 25px;
                padding: 18px;
                border-radius: 10px;
                font-size: 18px;
                box-sizing: border-box;
            }

            .green {
                background: #d9f2df;
                color: #216b37;
            }

            .blue {
                background: #dceeff;
                color: #245b91;
            }

            .yellow {
                background: #fff1c7;
                color: #c39005ff;
            }

            .red {
                background: #ffe0e0;
                color: #a52a2a;
            }

        </style>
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
  const height = Number(req.body.height) / 100;
  const bmi = weight / (height ** 2);
  let category;
  let color;

  if (bmi < 18.5) {
    category = "Underweight";
    color = "blue";
  } else if (bmi >= 18.5 && bmi < 24.9) {
    category = "Normal weight";
    color = "green";
  } else if (bmi >= 25 && bmi < 29.9) {
    category = "Overweight";
    color = "yellow";
  } else {
    category = "Obese";
    color = "red";
  }

  res.send(`
    <html>
    <head>
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <style>
            body {
                font-family: Arial;
                text-align: center;
                padding: 50px;
            }

            .result {
                width: 350px;
                max-width: 100%;
                margin: 25px auto;
                padding: 18px;
                border-radius: 10px;
                font-size: 18px;
                box-sizing: border-box;
            }

            .green { background: #d9f2df; color: #196b32ff; }
            .blue { background: #dceeff; color: #1c5185ff; }
            .yellow { background: #fff1c7; color: #89680dff; }
            .red { background: #ffe0e0; color: #a52a2a; }
        </style>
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
