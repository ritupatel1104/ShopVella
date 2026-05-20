

// 1) Rule Base Bot -> static reply
const getStaticReply = (message) => {
    const text = message.toLowerCase();
    
    // --- AAPKA ORIGINAL CODE (PRESERVED) ---
    if (text.includes("hi") || text.includes("hello") || text.includes("hey")) {
        return "Hello! welcome to SHOPVELLA...! How can I help you today?";
    }

    if (text.includes("name")) {
        return "I am your virtual assistant. You can call me VELLABot.";
    }

    if (text.includes("help") || text.includes("support")) {
        return "Sure! I can help you with orders, payments, and general questions.";
    }

    if (text.includes("order") || text.includes("track")) {
        return "Please provide your order ID so I can check the status.";
    }

    if (text.includes("payment") || text.includes("refund")) {
        return "I can help you with payment or refund issues. Please share details.";
    }

    if (text.includes("bye") || text.includes("goodbye")) {
        return "Goodbye! Have a great day 😊";
    }


    // --- NEW ADDITIONAL CUSTOMER QUERY STATES ---

    // 1. Cash on Delivery (COD) Queries
    if (text.includes("cod") || text.includes("cash on delivery") || text.includes("pay on delivery")) {
        return "Yes, we support Cash on Delivery (COD) on almost all pin codes across India with no extra hidden charges.";
    }

    // 2. Offers, Coupons & Discounts
    if (text.includes("offer") || text.includes("discount") || text.includes("coupon") || text.includes("promo")) {
        return "Great timing! You can use the code FIRST20 on the checkout page to get an instant 20% discount on your initial purchase.";
    }

    // 3. Cancellations
    if (text.includes("cancel")) {
        return "You can cancel your order directly from your profile dashboard before it gets packed or shipped. If it is already out, refuse delivery.";
    }

    // 4. Size & Fitting Help
    if (text.includes("size") || text.includes("fit") || text.includes("measure")) {
        return "Every product page has a dedicated 'Size Guide' button right next to the select size options. Please refer to it for exact chest/waist metrics.";
    }

    // 5. Payment Failed / Money Deducted Issues
    if (text.includes("failed") || text.includes("declined") || text.includes("deducted")) {
        return "If your payment failed but the money was deducted, don't worry! It safely rolls back to your bank automatically within 24-48 hours.";
    }

    // 6. Return / Exchange Time Period
    if (text.includes("return") || text.includes("exchange") || text.includes("replace")) {
        return "We offer a 7-day hassle-free return and exchange policy. Just keep the tags intact and raise a request from your order history panel.";
    }

    // 7. Delivery Duration / Shipping Fees
    if (text.includes("delivery time") || text.includes("how days") || text.includes("shipping charge")) {
        return "Standard shipping is completely free! Deliveries take approximately 3 to 5 business days depending on your structural region grid.";
    }

    // 8. Human Agent Escalation
    if (text.includes("agent") || text.includes("human") || text.includes("talk to customer care")) {
        return "Connecting you to our next available support engineer... Alternatively, you can directly email us at support@shopvella.com.";
    }

    // 9. Out of Stock / Restock Queries
    if (text.includes("stock") || text.includes("unavailable") || text.includes("restock")) {
        return "Popular articles sell out fast! Click on the 'Notify Me' bell icon on that product page, and we will update you via SMS as soon as it's back.";
    }

    // 10. Security / Fraud Alerts
    if (text.includes("fake") || text.includes("fraud") || text.includes("scam")) {
        return "Security Alert: Shopvella never calls or messages asking for bank OTPs or registration passwords. Please do not share sensitive credentials.";
    }

if (text.includes("thank") || text.includes("thanks") || text.includes("thank you")) {
        return "You're most welcome! Happy shopping with Shopvella. Let me know if you need anything else! 😊✨";
    }
    // --- DEFAULT FALLBACK ---
    return "I didn't understand that.";
}



module.exports.getReply = async(message) => {
    try {

     // return await getAiReply(message)
     return getStaticReply(message)
    } catch (error) {
        console.log(error);
        return getStaticReply(message)
    }
}