import './App.css';
import { useSelector } from 'react-redux';
import React, { useEffect, useState } from 'react';
import { Row, Col } from 'antd';
import products from './data.js';
import ProductCard from './components/productCard.js'

function App() {
  const money = useSelector(state => state.budget.money);
  const orders = useSelector(state => state.order.order);
  return (
    <div >
      <div className='mittel'>
        <img id="profil" alt="my wife" src="https://fastly.picsum.photos/id/21/3008/2008.jpg?hmac=T8DSVNvP-QldCew7WD4jj_S3mWwxZPqdF0CNPksSko4" />
      </div>
      <div className='mittel'><strong>My wifes money</strong></div>
      <div className='mittel' >
        <div style={{ backgroundColor: "blue", color: "white", width: "50%", textAlign: "center" }}><h3>{`$ ${money.toLocaleString()}`}</h3></div>
      </div>
      <div style={{ width: "1200px", margin: "0 auto" }}>
        <Row >
          {products.map((item) =>
            <Col span={8} key={item.name}>
              <ProductCard data={item} />
            </Col>
          )}
        </Row>
      </div>
      <div >
        <h5 style={{ textAlign: "center" }}>Your Receipt</h5>
        <div className='mittel'>
          <ul style={{ listStyleType: "none" }}>
            {orders.map(item => <li>{`${item.name}   X${item.amount}`}</li>)}
          </ul>
        </div>
      </div>




    </div>
  );
}

export default App;
