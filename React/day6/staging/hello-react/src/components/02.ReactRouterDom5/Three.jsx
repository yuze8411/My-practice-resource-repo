import React,{Component} from 'react';
class Three extends Component{
    render(){
        console.log(this.props)
        return (
            <div style={{display:'flex'}}>
                我是老三
            </div>
        )
    }
}

export default Three