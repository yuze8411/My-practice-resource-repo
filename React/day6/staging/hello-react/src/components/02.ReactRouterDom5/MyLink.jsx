import React, { Component } from 'react';
import { NavLink } from 'react-router-dom';
export default class MyLink extends Component{
    render(){
        // 封装NavLink，主要是为了在使用时可以省略activeClassName属性
        return(
            <NavLink activeClassName="activeClass" {...this.props}>{this.props.children}</NavLink>
        )
    }
}