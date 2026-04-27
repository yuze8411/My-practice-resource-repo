import React,{Component} from "react";

const {Fragment} = React;

export default class A extends Component{ 
    render(){
        // Fragment 可以当做一个没有任何作用的标签使用，主要用来解决必须有一个根标签的问题
        return (
            <Fragment>
                <div>A</div>
                <div>B</div>
            </Fragment>
        )
    }
}