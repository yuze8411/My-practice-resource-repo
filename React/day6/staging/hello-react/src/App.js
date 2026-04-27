import React from 'react';
// import Hello from './components/Hello';
import One from './components/02.ReactRouterDom5/One';
// import AC from './components/SecondRoute/AC';
// import O from './components/ExactDimRoute/O';
// import OTwo from "./components/Switch/O"
// import ContextComponent from './components/07.Context';
// import Lazy from './components/08.lazy';
// import A from './components/09.Fragment';
// import Parent from './components/10.Render_props';
// import A from './components/11.Portal';
// import UseStateDemo from './components/12.Hook/useStateDemo';
// import ReactMemoDemo from './components/12.Hook/reactMemoDemo';
// import PubsubDemo from './components/13.pubsub_js/pubsubDemo';

class App extends React.Component{      // 创建组件App，继承自Component(可以省略React.)
    render(){
        return (
            <div>
                {/* {/* <Hello />
                <One />
                <AC />
                <O />
                <OTwo />
                <ContextComponent/>
                <Lazy /> */}
                {/* 1
                <A /> */}
                {/* <Parent/> */}
                {/* <A /> */}
                {/* <ReactMemoDemo /> */}
                {/* <PubsubDemo /> */}
                <One />
            </div>
        )
    }
}

export default App