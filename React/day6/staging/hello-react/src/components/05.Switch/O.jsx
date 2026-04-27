import { Component } from "react";
import { Route, Link } from "react-router-dom";
import { Switch } from "react-router-dom";
import { Redirect } from "react-router-dom";
import One from "./One";
import Three from "./Three";

export default class O extends Component {
    render(){
        return(
            <div style={{marginTop:"20px",padding:"20px",backgroundColor:"skyblue"}}>
                重复路由，route匹配成功后还会继续匹配下一个route，所以重复的Route 组件会重复渲染：
                <Link to="/a">one</Link>&nbsp;
                <Link to="/three">three</Link>
                <Route path="/a" component={One} />
                <Route path="/three" component={Three} />
                <Route path="/three" component={Three} />
                <br />
                使用Switch即可解决重复渲染的问题：
                <Link to="/b">one</Link>&nbsp;
                <Link to="/Athree">three</Link>
                <Link to="/awd">awd</Link>
                <Link to="/awdas">awdas</Link>
                <Switch> 
                    <Route path="/b" component={One} />
                    <Route path="/Athree" component={Three} />
                    <Route path="/Athree" component={Three} />
                    <Redirect from="/awd" to="/Athree"/>
                    <Redirect to="/b"/>
                </Switch>
            </div>
        )
    }
}