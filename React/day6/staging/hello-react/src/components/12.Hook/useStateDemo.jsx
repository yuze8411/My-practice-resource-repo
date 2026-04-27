import React,{useState,useEffect} from "react";
export default function UseStateDemo() {
    const [jjb,setJjb] = useState({number:0,name:'jjb'});
    
    return (
        <div>
            当前值：{jjb.number}
            当前名字：{jjb.name}
            <br />
            <button onClick={()=>{
                setJjb({...jjb,number:jjb.number+1})
            }}>值+1</button>
            <h1>UseEffect Demo</h1>
            <UseEffectDemo/>
            <UseEffectDemo2/>
            <UseEffectDemo3/>
        </div>
    )
}

// 这里的setJjb会覆盖掉之前的jjb对象，所以name属性会丢失，导致页面上不显示名字了。要解决这个问题，可以使用展开运算符来保留之前的属性值，如下所示：
// setJjb({...jjb,number:jjb.number+1})
// 这样就会创建一个新的对象，包含了之前的属性值，并且更新了number属性的值。

function UseEffectDemo(){
    const [number,setNumber] = useState(0);
    useEffect(()=>{
        console.log('number:',number)
    })
    return (
        <div>
            <br />
            <button onClick={()=>{
                setNumber(number+1)
            }}>值+1</button>
        </div>
    )
}
/**
 * 默认情况下，useEffect会充当componentDidMount和componentDidUpdate的角色，在组件挂载和更新时都会执行传入的函数(effect)。
 * 参数：
 *      1、一个函数：在组件挂载和更新时执行的函数。
 *      2、一个数组：这个数组可以包含一些依赖项，当这些依赖项发生变化时，useEffect会重新执行传入的函数。
 */

function UseEffectDemo2(){          // 测式第一个函数的返回函数
    const [number,setNumber] = useState(0);
    useEffect(()=>{
        console.log('number:',number)
        // return之前的函数体内容会在组件挂载和更新时执行，而return之后的函数会在组件卸载时执行
        // return的函数也会在组件更新时执行，先执行return的函数，再执行之前的函数体内容
        return ()=>{            
            console.log('组件卸载了')
        }
    })
    return (
        <div>
            <button onClick={()=>{
                setNumber(number+1)
            }}>值+1</button>
        </div>
    )
}

function UseEffectDemo3(){          // 测式第二个参数
    const [number,setNumber] = useState(0);
    const [number2,setNumber2] = useState(0);
    useEffect(()=>{
        console.log('number:',number)
    },[number]) // 只有当number发生变化时，useEffect才会重新执行
    return (
        <div>
            number: {number}
            number2: {number2}
            <button onClick={()=>{
                setNumber(number+1)
            }}>number值+1</button>
            <button onClick={()=>{
                setNumber2(number2+1)
            }}>number2值+1</button>
        </div>
    )
}