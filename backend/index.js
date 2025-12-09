const express = require('express');
const bodyParser = require("body-parser");
const cors = require("cors");
const Razorpay = require("razorpay")

const app = express();
const port = 5000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());

app.get('/', (req, res) => {
    res.send("Hello World!");
})

app.post('/orders', async (req, res) => {
    const razorpay = new Razorpay({
        key_id: "",
        key_secret: ""
    });

    console.log(req.body);

    const options = {
        amount: req.body.amount,
        currency: req.body.currency.toUpperCase(),
        receipt: "receipt#1",
        payment_capture: 1
    };

    try {
        const response = await razorpay.orders.create(options);
        res.json({
            order_id: response.id,
            currency: response.currency,
            amount: response.amount
        });
    } catch (error) {
        console.error("Error creating order:", error); // Log the error for debugging
        res.status(500).json({ error: error.message }); // Properly format the error response
    }
});


// app.get("/payment/:paymentId", async(req, res) => {
//     const {paymentId} = req.params;
//     console.log("Payment ID:", paymentId);

//     const razorpay = new Razorpay({
//         key_id: "",
//         key_secret: ""
//     })
    
//     try {
//         const payment = await razorpay.payments.fetch(paymentId)

//         if (!payment){
//             return res.status(500).json("Error at razorpay loading")
//         }

//         res.json({
//             status: payment.status,
//             method: payment.method,
//             amount: payment.amount,
//             currency: payment.currency
//         })
//     } catch(error) {
//         console.log(error)
//         res.status(500).json("failed to fetch".error)
//     }
// })



// app.post("/orders", async (req, res) => {
//     try {
//         const paymentIntent = await stripe.paymentIntents.create({
//             amount: req.body.amount,
//             currency: req.body.currency.toLowerCase(),
//             payment_method_types: ["card"],
//         });

//         res.json({
//             clientSecret: paymentIntent.client_secret,
//             amount: paymentIntent.amount,
//             currency: paymentIntent.currency,
//         });
//     } catch (error) {
//         console.error("Error creating payment intent:", error);
//         res.status(500).json({ error: error.message });
//     }
// });

// app.get("/payment/:paymentId", async (req, res) => {
//     try {
//         const paymentIntent = await stripe.paymentIntents.retrieve(req.params.paymentId);

//         res.json({
//             status: paymentIntent.status,
//             method: paymentIntent.payment_method_types[0],
//             amount: paymentIntent.amount,
//             currency: paymentIntent.currency,
//         });
//     } catch (error) {
//         console.error("Error fetching payment details:", error);
//         res.status(500).json({ error: error.message });
//     }
// });

app.listen(port, () => {
    console.log(`server is running on ${port}`);
})