import React,{useState} from 'react';

export default function ReactMemoDemo() {
    const [number1,setNumber1] = useState(0);
    const [number2,setNumber2] = useState(0);

    return (
        <div style={{margin:'10px',padding:'10px',backgroundColor:'pink',width:'300px'}}>
            <h1>React.Memo测试</h1>
            <span>{number1}  </span>
            <span>{number2}</span>
            <br />
            <button onClick={() => setNumber1(number1 + 1)}>number1增加,Memo组件不会重新渲染</button>
            <button onClick={() => setNumber2(number2 + 1)}>number2增加,Memo组件会重新渲染</button>
            <Child number2={number2}/>
            <Child2/>
        </div>
    )
}

let Child = React.memo(function(props){
    console.log('Child组件渲染了')
    return (
        <div style={{margin:'10px',padding:'10px',backgroundColor:'skyblue'}}>
            <h1>Child组件,用到了number2</h1>
            <span>{props.number2}</span>
        </div>
    )
})

class Child2 extends React.Component{
    con(){
        console.log('con函数被调用了')
    }
    render(){
        console.log('Child2组件渲染了')
        return (
            <div>
                <button onClick={this.con}>Child2组件按钮</button>
            </div>
        )
    }
}