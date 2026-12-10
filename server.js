
const http = require('http');

const PORT = process.env.PORT || 3000;

// Create the application server
function createServer() {
    return http.createServer((req, res) => {
        res.writeHead(200, {
            'Content-Type': 'text/html'
        });

        res.end(`
            <html>
                <head>
                    <title>DevOps Demo App</title>
                </head>
                <body>
                    <h1>Hello from my DevOps CI/CD Project!</h1>
                    <p>My Node.js application is running successfully.</p>
                </body>
            </html>
        `);
    });
}

// Start server when executed directly
if (require.main === module) {
    const server = createServer();

    server.listen(PORT, '0.0.0.0', () => {
        console.log(`Server running on port ${PORT}`);
    });
}

// Export server creation function for testing
module.exports = { createServer };
