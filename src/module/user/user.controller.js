import Router from 'express';
import { addUser, allUser, delUser, editUser, getUserById, getUserByName, usersByMinAge } from './user.service.js';
const router = Router();

router.get("/Helth-check", (req, res) => {
    res.json("Done From user.controller.js")
})

router.post("/addUser", (req, res) => {
    let data = addUser(req.body);
    res.json(data);
})

router.patch("/editUser/:id", (req, res) => {
    let data = editUser(req.params, req.body);
    res.json(data);
})

router.delete("/delUser/:id", (req, res) => {
    let data = delUser(req.params);
    res.json(data);
})

router.get("/user", (req, res) => {
    let data = getUserByName(req.query);
    res.json(data);
})
router.get("/allUser", (req, res) => {
    let data = allUser();
    res.json(data);
})

router.get("/usersByMinAge", (req, res) => {
    let data = usersByMinAge(req.query);
    res.json(data);
})

router.get("/user/:id", (req, res) => {
    let data = getUserById(req.params);
    res.json(data);
})


export default router;