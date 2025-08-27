import { useEffect, useState } from 'react'
import Footer from '../components/Footer'
import Header from '../components/Header'

export default function MyOrder() {
    const [orderData, setOrderData] = useState(null)

    const fetchMyOrder = async () => {
        try {
            const res = await fetch("https://deliverygofood-1.onrender.com/api/myorderdata", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email: localStorage.getItem('userEmail')
                })
            })

            const response = await res.json()
            setOrderData(response.orderData)  // Assuming response = { orderData: { order_data: [...] } }
        } catch (error) {
            console.error("Fetch error:", error)
        }
    }

    useEffect(() => {
        fetchMyOrder()
    }, [])

    return (
        <div>
            <Header />

            <div className='container'>
                <div className='row'>
                    {
                        orderData?.order_data?.slice().reverse().map((orderList, index) => (
                            <div key={index}>
                                {
                                    Array.isArray(orderList) ? orderList.map((item, idx) => (
                                        item.Order_date ?
                                            <div className='m-auto mt-5' key={idx}>
                                                <hr />
                                                <h5 className='text-center'>Order Date: {item.Order_date}</h5>
                                            </div>
                                            :
                                            <div className='col-12 col-md-6 col-lg-3' key={idx}>
                                                <div className="card mt-3" style={{ width: "16rem", maxHeight: "360px" }}>
                                                    <img src={item.img} className="card-img-top" alt="..." style={{ height: "120px", objectFit: "fill" }} />
                                                    <div className="card-body">
                                                        <h5 className="card-title">{item.name}</h5>
                                                        <div className='container w-100 p-0'>
                                                            <span className='m-1'>Qty: {item.qty}</span>
                                                            <span className='m-1'>Size: {item.size}</span>
                                                            <div className='d-inline ms-2 fs-5'>
                                                                ₹{item.price}/-
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                    )) : null
                                }
                            </div>
                        ))
                    }
                </div>
            </div>

            <Footer />
        </div>
    )
}
