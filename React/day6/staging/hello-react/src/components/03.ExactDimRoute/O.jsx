import { Component } from "react";
import { Route, Link } from "react-router-dom";
import One from "./One";
import Two from "./Two";
import Three from "./Three";

export default class O extends Component {
    render(){
        return(
            <div style={{marginTop:"20px",padding:"20px",backgroundColor:"skyblue"}}>
                模糊匹配：
                <Link to="/">one</Link>&nbsp;
                <Link to="/two">two</Link>&nbsp;
                <Link to="/two/three/1">three</Link>
                <Route path="/" component={One} />
                <Route path="/two" component={Two} />
                <Route path="/two/three" component={Three} />
                精确匹配：
                <Link to="/two">two</Link>&nbsp;
                <Route path="/two" component={Two} exact />
            </div>
        )
    }
}