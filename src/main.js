import express from 'express';
import userRouter from './module/user/user.controller.js'
const app = express();
app.use(express.json());
app.use('/api/v1/user', userRouter);
app.get('/Helth-check', (req, res) => {
    res.json("Done From main.js")
})
app.listen(3000, () => {
    console.log("Server start");

})