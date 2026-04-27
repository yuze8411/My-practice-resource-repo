import React,{Component} from 'react';
import BC from './BC';
import {NavLink,Route} from 'react-router-dom';


export default class AC extends Component{
    render(){
        return (
            <div>
                二级路由
                <NavLink to="/b">Go to B</NavLink>
                <Route path="/b" component={BC} />
            </div>
        )
    }
}