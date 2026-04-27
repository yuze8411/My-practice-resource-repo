import React,{Component} from 'react';
import { Link, Route } from 'react-router-dom'
import Two from './Two'
import Three from './Three'
import './active.css'
import { NavLink } from 'react-router-dom';
import MyLink from './MyLink'
class One extends Component{
    render(){
        return (
            <div>
                <div style={{display:'flex',gap:'20px'}}>
                    <div>
                        <Link style={{color:'black',marginRight:'10px'}} to="/two">Go to Two</Link>
                        <Link style={{color:'black'}} to="/three">Go to Three</Link>
                    </div>
                    <div>
                        <NavLink style={{color:'black',marginRight:'10px'}} to="/two">Go to Two</NavLink>
                        <NavLink style={{color:'black'}} to="/three">Go to Three</NavLink>
                    </div>
                    <div>
                        <NavLink activeClassName="activeClass" style={{color:'black',marginRight:'10px'}} to="/two">Go to Two</NavLink>
                        <NavLink activeClassName="activeClass" style={{color:'black'}} to="/three">Go to Three</NavLink>
                    </div>
                    <div>
                        <MyLink style={{color:'black',marginRight:'10px'}} to="/two">Go to Two</MyLink>
                        <MyLink style={{color:'black'}} to="/three">Go to Three</MyLink>
                    </div>
                </div>
                <div style={{marginTop:'20px'}}>
                    <Route path="/two" component={Two} />
                    <Route path="/three" component={Three} />
                </div>
            </div>
        )
    }
}

export default One