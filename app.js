const express = require('express');
const arithmeticRouter = require('./src/routes/arithmetic');
const app = express();
const port = 6767;

app.use(express.json());
app.use('/arithmetic', arithmeticRouter);

app.get('/', (req, res) => {
    res.send('Hello World!');
});


app.listen(port,() =>{
    console.log(`Example.log listenon on port ${port}`);
});

