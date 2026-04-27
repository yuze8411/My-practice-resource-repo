import React,{useReducer}   from 'react';

export default function useReducerDemo() { 
    const [state, countDispatch] = useReducer((state,action)=>{
        switch(action.type){
            case 'add':
            return {count: state.count + 1};
            case 'minus':
            return {count: state.count - 1};
            default:
            return state;
        }
    }, {count: 0});
    return (
        <div>
            当前值：{state.count}
            <br />
            <button onClick={()=>countDispatch({type:'add'})}>+1</button>
            <button onClick={()=>countDispatch({type:'minus'})}>-1</button>
        </div>
    )
}
