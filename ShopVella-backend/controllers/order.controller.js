const orderService = require("../services/order.service");
// order.controller.js ke sabse upar ise add karein
const orderModel = require("../models/order.model");

//create order
module.exports.CreateOrder = async (req, res) => {
    try {
        const userId = req.user.id;
        const {items} = req.body;

        const order = await orderService.CreateOrder({userId, items})

        if(!order){
            return res.status(404).json({message: "Products not found"});
        }

        return res.status(200).json({message: "Order Created Successfuly", order})

    } catch (error) {
        return res.status(400).json({message: error.message});
    }
}

//get order details and show order status
module.exports.GetOrder = async (req, res) =>{
    try {
        const userId  = req.user.id;
        const order = await orderService.GetOrder(userId);

        if(!order) return res.status(404).json({message: "Order Not Found.."})

        return res.status(200).json({message: "Order Fetch Successfully", order});

        
    } catch (error) {
         return res.status(400).json({message: error.message});
    }
}


// Naya function - Sirf Admin Panel ke liye (Saare orders lane ke liye)
module.exports.GetAllOrdersForAdmin = async (req, res) => {
    console.log("ADMIN ORDERS ROUTE HIT SUCCESSFULLY!"); 
    try {
        // Bina service ke direct model se nikalte hain ya service se populate hata dete hain
        // Agar aap direct model use karna chahein toh yahan query thodi simple kar sakte hain:
        const orders = await orderModel.find({}).sort({ _id: -1 }); 
        
        return res.status(200).json({ 
            success: true,
            order: orders || [] 
        });
    } catch (error) {
        console.log("ASLI BACKEND ERROR YAHAN HAI:", error.message); // Yeh line terminal me error bategi
        return res.status(500).json({ success: false, message: error.message });
    }
}