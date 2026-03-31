import React, {useState} from 'react';
import { Card } from "antd";
import {buy, sell} from '../../redux/budgetSlice';
import {add, remove} from "../../redux/orderSlice";
import { useDispatch, useSelector} from 'react-redux';


const ProductCard = ({ data }) => {
    const [amount, setAmount] = useState();
    const dispatch = useDispatch();
    const orders = useSelector(state => state.order.order);
    const handleBuy= () =>{
        if(amount>0) {
            dispatch(add({name:data.name, amount }));
            dispatch(buy({amount, price:data.price}));
            setAmount("");
        }
    }
     const handleSell= () =>{
        const existingOrder = orders.find(item => item.name === data.name )
        if(amount>0 && existingOrder ) {
            dispatch(remove({name:data.name, amount }));
            dispatch(sell({amount, price:data.price}));
            setAmount(0);
        }
    }
    return (
        <Card title={data.name} variant="borderless" style={{ width: 300 }}>
            <img src={data.img} alt="data.name" />
            <p style={{color:"green"}}><strong>${data.price}</strong></p>
            <div>
                <button onClick={handleSell}  style={{background:"#928d8d", marginRight:"5px"}}>Sell</button>
                <input value={amount} onChange={e=>setAmount(Number(e.target.value))}style={{width:"20%", marginRight:"5px"}} type="number" />
                <button onClick={handleBuy} style={{background:"#07a517"}}>Buy</button>
            </div>
        </Card>

    );
}

export default ProductCard;
