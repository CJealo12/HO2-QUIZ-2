const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <head>
        <style>
            body {
              display: flex;
              justify-content: center;
            }
        </style>
    </head>
    
    <body>
        <div>
            <h1> HO QUIZ 2 </h1>
        </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});