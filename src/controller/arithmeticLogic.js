//


exports.addTwoNumbers = (req) => { 
    const num1 = Number(req.body.num1);
    const num2 = Number(req.body.num2);
    const sum = num1 + num2;
    const status = "success";
    console.log(status,sum);
    const value = {}
    return {sum:sum,status:status};
};

