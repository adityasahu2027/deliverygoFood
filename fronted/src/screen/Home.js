import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "bootstrap/dist/css/bootstrap.min.css";

import Card from "../components/Card";

import { useState } from "react";
import { useEffect } from "react";

const Home = () => {
  const [foodcategory, setFoodCategory] = useState([]);
  const [foodItem, setFoodItem] = useState([]);
  const [search,setSearch] = useState("");

  const loadData = async () => {
    let response = await fetch("https://deliverygofood-1.onrender.com/api/foodData", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });

    response = await response.json();
    setFoodCategory(response[1]);
    setFoodItem(response[0]);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <div>
        <Header/> 
      </div>
      <div>
        <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner" id='carousel' style={{objectFit:"contain !important"}}>
            <div className='carousel-caption ' style={{zIndex: "10"}}>
              <div className="d-flex justify-content-center " role="search">
                <input
                  className="form-control m-2 text-white bg-black"
                  type="search"
                  placeholder="Search"
                  aria-label="Search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                 ></input>
              </div>
            </div>
            <div className="carousel-item active">
              <img src="https://media.istockphoto.com/id/1309352410/photo/cheeseburger-with-tomato-and-lettuce-on-wooden-board.jpg?s=612x612&w=0&k=20&c=lfsA0dHDMQdam2M1yvva0_RXfjAyp4gyLtx4YUJmXgg=" className="d-block w-100"  style = {{filter: "brightness(30%"}} alt="..." />
            </div>
            <div className="carousel-item">
              <img src="https://media.istockphoto.com/id/1442417585/photo/person-getting-a-piece-of-cheesy-pepperoni-pizza.jpg?s=612x612&w=0&k=20&c=k60TjxKIOIxJpd4F4yLMVjsniB4W1BpEV4Mi_nb4uJU=" className="d-block w-100"  style = {{filter: "brightness(30%"}} alt="..." />
            </div>
            <div className="carousel-item">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQex8Yru1B7JT0tgCqSsj81AZmN-HxsNddmhg&s" className="d-block w-100"  style = {{filter: "brightness(30%"}} alt="..." />
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>

      <div className="container">
        {foodcategory !== []
          ? foodcategory.map((data) => {
              return (
                <div className="row mb-3">
                  <div key={data._id} className="m-3 fs-3">
                    {" "}
                    {data.CategoryName}{" "}
                  </div>
                  <hr />
                  {foodItem !== [] ? (
                    foodItem
                      .filter((item) => (item.CategoryName === data.CategoryName) && (item.name.toLowerCase().includes(search.toLocaleLowerCase()))) 
                      .map((filterItems) => {
                        return (
                          <div
                            className="col-12 col-md-6 col-lg-3"
                            key={filterItems._id}
                          >
                            <Card
                             foodItem ={filterItems}
                              options={filterItems.options[0]}
                             
                              description={filterItems.description}
                            ></Card>
                          </div>
                        );
                      })
                  ) : (
                    <div>No such data found</div>
                  )}
                </div>
              );
            })
          : " "}
      </div>
      <div>
        <Footer></Footer>
      </div>
    </div>
  );
};

export default Home;
