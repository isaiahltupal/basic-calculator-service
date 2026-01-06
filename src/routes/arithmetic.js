const arithmeticLogic = require("../controller/arithmeticLogic");
const express = require("express");
const router= express.Router();

// Route to add

router.get("/add",(req , res) =>{
    console.log(JSON.stringify(arithmeticLogic));
    const value = arithmeticLogic.addTwoNumbers(req);
    if (value.status === "success") {
        res.json({result: value.sum}).status(200);
    }
    else {
        res.status(400).send("Error in addition");
    }

});


module.exports = router;