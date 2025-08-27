import React, { useEffect, useState } from "react";
import { useDispatchCart,useCart } from "./ContextReducer";
import { useRef } from "react"; 
function Card(props) {
  let dispatch = useDispatchCart();
  let data = useCart();
  const priceRef = useRef();
  let options = props.options;
  let priceOptions = Object.keys(options);
   const [qty,setQty]= useState(1)
   const [size,setSize] = useState("")
  const handleAddToCart = async()=>{

let food =[]
for(const item of data){
  if(item.id === props.foodItem._id){
    food=item;
    break;
  }
}
if(food !== []){
if(food.size ===size){
  await dispatch({type:"UPDATE",id: props.foodItem._id,price:finalPrice,qty:qty})
  return
}

else if(food.size !== size){
    await dispatch({type:"ADD",id:props.foodItem._id,name:props.foodItem.name,price:finalPrice,qty:qty,size:size}) 
    return
}
return
}
  await dispatch({type:"ADD",id:props.foodItem._id,name:props.foodItem.name,price:finalPrice,qty:qty,size:size})
  }
  let finalPrice = qty * parseInt(options[size]);
  useEffect(()=>{
    setSize(priceRef.current.value)
  },[])
  return (
    <div>
      <div>
        <div
          className="card mt-3 d-flex flex-column"
          style={{ width: "18rem", height: "100%", minHeight: "420px", maxHeight: "420px" }}
        >
          <img
            src={props.foodItem.img}
            className="card-img-top"
            alt="..."
            style={{ height: "140px", objectFit: "cover" }}
          />
          <div className="card-body d-flex flex-column" style={{ flex: 1 }}>
            <h5 className="card-title">{props.foodItem.name}</h5>
            <p className="card-text" style={{ flexGrow: 1 }}>
              {props.foodItem.description}
            </p>
            <div className="container w-100">
              <select
                className="m-2,h-100 bg-success rounded"
                onChange={(e) => setQty(e.target.value)}
              >
                {Array.from(Array(6), (e, i) => {
                  return (
                    <option key={i + 1} value={i + 1}>
                      {i + 1}
                    </option>
                  );
                })}
              </select>
              <select
                className="m-2,h-100 bg-success rounded "
                ref={priceRef}
                onChange={(e) => setSize(e.target.value)}
              >
                {priceOptions.map((data) => {
                  return (
                    <option key={data} value={data}>
                      {data}
                    </option>
                  );
                })}
              </select>
              <div className="d-inline h-100 fs-5 m-2">{finalPrice}/-</div>
            </div>
            <hr />
            <button
              className={`btn btn-success justify-center ms-2 mt-auto`}
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
