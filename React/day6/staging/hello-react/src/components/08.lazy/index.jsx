import React,{Component,lazy,Suspense} from 'react';
import {NavLink,Route} from 'react-router-dom';
const B = lazy(()=>import('./B.jsx'));
const C = lazy(()=>import('./C.jsx'));

export default class A extends Component{
  render(){
    return (
      <div>
        <NavLink to="/b">B</NavLink><br />
        <NavLink to="/c">C</NavLink>
        <hr />
        <Suspense fallback={<div>Loading...</div>}>
          <Route path="/b" component={B} />
          <Route path="/c" component={C} />
        </Suspense>
      </div>
    )
  }
}



