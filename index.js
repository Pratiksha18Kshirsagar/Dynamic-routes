let express = require('express');
let app = express();
let port = 3000;

app.get('/welcome/:username', (req, res) => {
    let username = req.params.username;
    const role = req.query.role;
    res.send(`Welcome ${username}, your role is ${role}`);
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});