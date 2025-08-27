import React, { useState } from 'react'
import { Link,useNavigate } from 'react-router-dom'
import Badge from 'react-bootstrap/Badge'
import Modal from '../Modal';
import Cart from '../screen/Cart';
import { useCart } from './ContextReducer';

const Header = () => {
  const [cartview,setCartView] = useState(false);
  let data = useCart();
const navigate = useNavigate();
  const handleLogout = ()=>{
 localStorage.removeItem("token");
 navigate("/login");
  }
  return (
  
<div>
    <nav className="navbar navbar-expand-lg  bg-success navbar-dark">
      <div className="container-fluid">
        <Link className="navbar-brand fs-1 fst-italic" to="/">GoFood</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active fs-5" aria-current="page" to="/">Home</Link>
            </li>
          {(localStorage.getItem("token"))? <li className="nav-item">
              <Link className="nav-link active fs-5" aria-current="page" to="/myOrder">MyOrders</Link>
            </li> : ""}
          </ul>
          {(!localStorage.getItem("token"))?
           <div className='d-flex '>
              <Link className="btn bg-white text-success mx-1" to="/login">Login</Link>
              <Link className="btn bg-white text-success mx-1" to="/signup">Signup</Link>
          
            </div>
             : <div>
              <div className="btn bg-white text-success mx-1" onClick={()=>{setCartView(true)}}>MyCart {""}<Badge pill bg='danger'>{data.length}</Badge></div>
              {cartview? <Modal onClose={()=>setCartView(false)}><Cart/></Modal>:null}
             <div className="btn bg-white text-danger mx-1" onClick = {handleLogout}>LogOut </div>
             </div>
             }
        </div>
      </div>
    </nav>

    
</div>
    
  )
}

export default Header