import './App.css';
import axios from 'axios'
import React from 'react';

function App() {
  const [responseId, setResponseId] = React.useState("");
  const [responseState, setResponseState] = React.useState([]);

  const loadScript = (src) => {
    return new Promise((resolve) => {
      const script = document.createElement("script");

      script.src = src;

      script.onload = () => {
        resolve(true)
      }
      script.onerror = () => {
        resolve(false)
      }

      document.body.appendChild(script);
    })
  }

  const createRazorpayOrder = (amount) => {
    let data = JSON.stringify({
      amount: amount * 100,
      currency: "INR"
    })

    let config = {
      method: "post",
      
      url: "http://localhost:5000/orders",
      headers: {
        'Content-Type': 'application/json'
      },
      data: data
    }

    axios.request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data))
      handleRazorpayScreen(response.data.amount)
    })
    .catch((error) => {
      console.log("error at", error)
    })
  }

  const handleRazorpayScreen = async(amount) => {
    // const res = await loadScript("https:/checkout.razorpay.com/v1/checkout.js")
    const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");

    if (!res) {
      alert("Some error at razorpay screen loading")
      return;
    }

    const options = {
      key: '',
      amount: amount,
      currency: 'INR',
      name: "test",
      description: "payment to test",
      image: "",
      handler: function (response){
        setResponseId(response.razorpay_payment_id)
      },
      prefill: {
        name: "test",
        email: "test@gmail.com"
      },
      theme: {
        color: "#F4C430"
      }
    }

    const paymentObject = new window.Razorpay(options)
    paymentObject.open()
  }

  const paymentFetch = (e) => {
    e.preventDefault();

    const paymentId = e.target.paymentId.value;

    axios.get(`http://localhost:5000/payment/${paymentId}`)
    .then((response) => {
      console.log(response.data);
      setResponseState(response.data)
    })
    .catch((error) => {
      console.log("error occures", error)
    })
  }

//   const loadStripeScript = (src) => {
//     return new Promise((resolve) => {
//         const script = document.createElement("script");
//         script.src = src;
//         script.onload = () => resolve(true);
//         script.onerror = () => resolve(false);
//         document.body.appendChild(script);
//     });
// };

// const createStripePaymentIntent = (amount) => {
//     let data = JSON.stringify({
//         amount: amount * 100,
//         currency: "INR"
//     });

//     let config = {
//         method: "post",
//         url: "http://localhost:5000/orders",
//         headers: {
//             "Content-Type": "application/json"
//         },
//         data: data
//     };

//     axios.request(config)
//         .then((response) => {
//             console.log(JSON.stringify(response.data));
//             handleStripePayment(response.data.clientSecret);
//         })
//         .catch((error) => {
//             console.log("Error at Stripe payment:", error);
//         });
// };

// const handleStripePayment = async (clientSecret) => {
//     const res = await loadStripeScript("https://js.stripe.com/v3/");

//     if (!res) {
//         alert("Error loading Stripe");
//         return;
//     }

//     const stripe = Stripe("");

//     const { error } = await stripe.confirmCardPayment(clientSecret, {
//         payment_method: {
//             card: elements.create("card"),
//             billing_details: {
//                 name: "Test User",
//                 email: "test@gmail.com"
//             }
//         }
//     });

//     if (error) {
//         console.log("Payment failed:", error);
//     } else {
//         console.log("Payment successful!");
//     }
// };

// const fetchPaymentDetails = (e) => {
//     e.preventDefault();

//     const paymentId = e.target.paymentId.value;

//     axios.get(`http://localhost:5000/payment/${paymentId}`)
//         .then((response) => {
//             console.log(response.data);
//             setResponseState(response.data);
//         })
//         .catch((error) => {
//             console.log("Error fetching payment details:", error);
//         });
// };


  return (
    <div className="App">
      <button onClick={() => createRazorpayOrder(100)}>Payment of 100Rs.</button>
      {responseId && <p>{responseId}</p>}
      <h1>This is payment verification form</h1>
      <form onSubmit={paymentFetch}>
        <input type="text" name="paymentId" />
        <button type="submit">Fetch Payment</button>
        {responseState.length !==0 && (
          <ul>
            <li>Amount: {responseState.amount / 100} Rs.</li>
            <li>Currency: {responseState.currency}</li>
            <li>Status: {responseState.status}</li>
            <li>Method: {responseState.method}</li>
          </ul>
        )}
      </form>
    </div>
  );
}

export default App;