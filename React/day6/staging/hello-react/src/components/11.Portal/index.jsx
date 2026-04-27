import React,{Component} from 'react';
import ReactDOM from 'react-dom';

export default class A extends Component{ 
    render(){
        return(
            <div>
                <div style={{width:'200px',height:'200px',backgroundColor:'orange'}} id='box'>
                    <B/>
                </div>
            </div>
        )
    }
}

class B extends Component{ 
    render(){
        return(
            <div style={{width:'100px',height:'100px',backgroundColor:'pink'}}>
                <C/>
            </div>
        )
    }
}

class C extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isMounted: false,
        };
    }

    componentDidMount() {
        this.setState({ isMounted: true });
    }

    render() {
        const { isMounted } = this.state;
        const container = document.getElementById('box');

        // 如果未挂载或容器不存在，则返回 null 或占位内容
        if (!isMounted || !container) {
            return null;
        }

        return ReactDOM.createPortal(
            <div style={{ width: '200px', height: '200px', backgroundColor: 'rgba(0,0,0,0.2)' }}></div>,
            container
        );
    }
}

// 注意：Portal创建的React元素仍被认为是B组件树的一部分，因此它可以访问B组件的上下文，但它不会影响B组件的样式或布局。