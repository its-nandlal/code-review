require('dotenv').config();
const app = require('./src/app');
const port = 3000


app.listen(port, ()=>{
    console.log(`server start on PORT ${port}`);
})