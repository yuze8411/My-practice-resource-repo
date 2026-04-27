// import React,{Component} from "react";

// const {Fragment} = React;

// export default class A extends Component{ 
//     render(){
//         // 这里C组件如果想要获取B组件的state数据，是无法直接获取的，因为B组件是A组件的子组件，C组件又是B组件的子组件，所以C组件无法直接获取B组件的数据
//         return (
//             <Fragment>
//                 <h1>A</h1>
//                 <B>
//                     <C></C>             
//                 </B>
//             </Fragment>
//         )
//     }
// }

// class B extends Component{
//     state = {a:1}
//     render(){
//         return (
//             <Fragment>
//                 <h1>B</h1>
//                 {this.props.children}
//             </Fragment>
//         )
//     }
// }

// class C extends Component{
//     render(){
//         return (
//             <Fragment>
//                 <h1>C1</h1>
//             </Fragment>
//         )
//     }
// }
import React, { Component } from 'react';

// 这里B组件通过render方法的形式使用C组件，就可以在B组件里面来设置要传递给C组件的数据
export default class Parent extends Component {
	render() {
		return (
			<div className="parent">
				<h3>我是Parent组件</h3>
				<A render={ name => (<B name={name}/>) }/>
			</div>
		)
	}
}

class A extends Component {
	state = {name:'tom'}
	render() {
		console.log(this.props);
		const {name} = this.state
		return (
			<div className="a">
				<h3>我是A组件</h3>
				{this.props.render(name)}
			</div>
		)
	}
}

class B extends Component {
	render() {
		console.log('B--render');
		return (
			<div className="b">
				<h3>我是B组件,{this.props.name}</h3>
			</div>
		)
	}
}

