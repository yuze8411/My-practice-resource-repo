import pubsub from 'pubsub-js';
import React, { useEffect } from 'react';

export default function PubsubDemo(){
    return (
        <div>
            <A></A>
            <B></B>
        </div>
    )
}

function A (){
    let [number,setNumber] = React.useState(0);
    function publishNumber(){
        setNumber(
            ()=>{
                number+=1
                pubsub.publish('number',number)
                return number
            }
        )
    }
    return (
        <div style={{backgroundColor:'pink'}}>
            <h1>A组件</h1>
            <span>{number}</span>
            <button onClick={()=>{
                publishNumber()
            }}>+</button>
        </div>
    )
}

function B (){
    let [getANumber,setGetANumber] = React.useState(null);
    useEffect(()=>{
        pubsub.subscribe('number',(pubsubName,data)=>{
            setGetANumber(data)
        })
    },[])
    return (
        <div style={{backgroundColor:'skyblue'}}>
            <h1>B组件</h1>
            <span>B组件通过消息订阅得到的值：{getANumber}</span>
        </div>
    )
}