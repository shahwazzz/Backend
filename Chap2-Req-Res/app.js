const http = require("http");

const server = http.createServer((req, res) => {
    console.log("Incoming Request:", req.url);
    console.log("Method:", req.method);

    res.setHeader("Content-Type", "text/html");
    res.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>My First Server</title>
            <style>
                body {
                    margin: 0;
                    height: 100vh;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    background: linear-gradient(135deg, #667eea, #764ba2);
                    font-family: Arial, sans-serif;
                    color: white;
                }
                .card {
                    background: rgba(255, 255, 255, 0.15);
                    padding: 40px;
                    border-radius: 16px;
                    text-align: center;
                    backdrop-filter: blur(10px);
                    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.25);
                }
                h1 {
                    margin: 0 0 10px;
                    font-size: 40px;
                }
                p {
                    margin: 8px 0;
                    font-size: 16px;
                }
                button {
                    margin-top: 20px;
                    padding: 10px 24px;
                    border: none;
                    border-radius: 8px;
                    background: white;
                    color: #764ba2;
                    font-weight: bold;
                    cursor: pointer;
                }
                button:hover {
                    opacity: 0.9;
                }
            </style>
        </head>
        <body>
            <div class="card">
                <h1>Hello World</h1>
                <p>Server is running on port ${PORT}</p>
                <p><strong>Method:</strong> ${req.method} | <strong>URL:</strong> ${req.url}</p>
                <button onclick="location.reload()">Refresh</button>
            </div>
        </body>
        </html>
    `);
    res.end();
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
