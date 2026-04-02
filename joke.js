import express from "express"
const app =express()
const jokes=[
          "कंप्यूटर डॉक्टर के पास क्यों गया?👉 क्योंकि उसे वायरस हो गया था! 💻🦠",
          "प्रोग्रामर को नेचर क्यों पसंद नहीं होती?क्योंकि वहाँ बहुत सारे बग्स होते हैं! 🐛😆",
          "आलसी कंगारू को क्या कहते हैं?👉 पाउच पोटैटो! 🦘🥔",
          "मैथ की किताब उदास क्यों थी?👉 क्योंकि उसमें बहुत सारी समस्याएँ थीं! 📘😢",
          "स्टूडेंट ने अपना होमवर्क क्यों खा लिया?👉 क्योंकि टीचर ने कहा था ये केक का टुकड़ा है! 🍰😂"
]
app.get("/",(req,res)=>{
    const getjokes=jokes[Math.floor(Math.random()*jokes.length)]
   return res.send(`<h1>${getjokes} </h1>
    
    <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Simple Form</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            background: #f2f2f2;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
        }

        .form-box {
            background: white;
            padding: 25px;
            border-radius: 10px;
            width: 300px;
            box-shadow: 0 0 10px rgba(0,0,0,0.2);
            text-align: center;
        }

        h2 {
            margin-bottom: 15px;
        }

        input {
            width: 90%;
            padding: 10px;
            margin: 10px 0;
            border-radius: 5px;
            border: 1px solid #ccc;
        }

        button {
            width: 95%;
            padding: 10px;
            background: #28a745;
            color: white;
            border: none;
            border-radius: 5px;
            font-size: 16px;
            cursor: pointer;
        }

        button:hover {
            background: #218838;
        }
    </style>
</head>

<body>

    <div class="form-box">
        <h2>Change Jokes</h2>

        <form onsubmit="return showMessage() method="GET" action="/"">
            

            <button type="submit">New joke</button>
        </form>
    </div>

    <script>
        function showMessage() {
            alert("Form submitted successfully! ✅");
            return false; // prevent page reload
        }
    </script>

</body>
</html>

`)})


