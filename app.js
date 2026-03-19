const express = require('express');
const app = express();
const path = require('path');
const storeRouter = require('./routes/storeRouter')
const hostRouter = require('./routes/hostRouter');
const errorColtroller = require('./controllers/errors');
const rootDir = require('./utils/pathUtil');
const { mongoConnect } = require('./utils/databaseUtils');
// db.execute('SELECT * FROM homes').then(([rows, fields]) => {
//     console.log("Getting from db", rows);
// })
// .catch(error => {
//     console.log("Error while reading from records", error);
// })


app.set('view engine', 'ejs');
app.set('views', path.join(rootDir, 'views'))

app.use((req, res, next) => {
    console.log(req.method, req.url)
    next()
})

app.use(express.static(path.join(rootDir, 'public')))

app.use(express.urlencoded({extended:true}));

app.use(storeRouter);
app.use('/host',hostRouter)

app.use(errorColtroller.pageNotFound); 



const PORT = 3000;
mongoConnect(() => {
    console.log("✅ Connected to Local MongoDB");
    app.listen(PORT, () => {
        console.log(`Server is running on address http://localhost:${PORT}`);
    });
})
