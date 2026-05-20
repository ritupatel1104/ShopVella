const express = require('express');
const router = express.Router();



const orderController = require("../../../controllers/order.controller");
// const middleware = require("../../../middlewares/user.middleware")
const middleware = require("../../../middlewares/admin.middleware")
const usermiddleware = require("../../../middlewares/user.middleware")
const adminController = require("../../../controllers/admin.controller")
// admin.route.js ke upar isko import/require kijiye

const { body } = require("express-validator");


// show all users
// login user --> check user is Admin? --> show all users
router.get("/all/user" ,usermiddleware.authUser, middleware.authAdmin , adminController.AllUser)


// delete user
router.delete("/user/:id", usermiddleware.authUser, middleware.authAdmin, adminController.deleteUser)

// update role -- create manager
//router -- service -- controller -- call into router
router.put("/user/:id/role",
     usermiddleware.authUser,
     middleware.authAdmin, 
    adminController.updateUserRole);

// routes/web/v1/admin.route.js ke andar is line ko append kar dijiye:
router.get("/all-orders", orderController.GetAllOrdersForAdmin);
module.exports = router;