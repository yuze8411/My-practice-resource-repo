import React,{ Component } from "react";
import "./index.css"

const MyContext = React.createContext()
let {Provider,Consumer} = MyContext
export default class ContextComponent extends Component{
    state = {
        userName:'Tom'
    }
    render(){
        return (
            <div className="parent">
                <h1>A</h1>
                我的名字是 {this.state.userName}
                <Provider value={{userName:this.state.userName}}>
                    <B />
                </Provider>
            </div>
        )
    }
}
class B extends Component{
    render(){
        return (
            <div className="child">
                <h1>B</h1>
                我的名字是 
                <C />
            </div>
        )
    }
}

// class C extends Component{
//     static contextType = MyContext;         // 注册，告诉当前组件要使用哪个context
//     render(){
//         console.log(this)       // this里面会有一个context属性
//         return (
//             <div className="son">
//                 <h1>C</h1>
//                 我的名字是 {this.context.userName}
//             </div>
//         )
//     }
// }

function C(props){          // 函数组件如果使用Consumer太麻烦，可以使用useContext钩子函数
    let {userName} = React.useContext(MyContext);
    return (
        <div className="son">
            <h1>C</h1>
            {/* 我的名字是 <Consumer>{context => context.userName}</Consumer> */}
            我的名字是 {userName}
        </div>
    )
}
