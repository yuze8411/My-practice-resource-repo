import React,{Component} from 'react';
import {Link,Route} from 'react-router-dom';
import CC from './CC';

export default class BC extends Component{
    render(){
        return (
            <div>b
                <Link to="/b/c" >Go to b/c</Link>
                <Route path="/b/c" component={CC} />
            </div>
        )
    }
}