import React,{Component} from 'react';
import a from './a.module.css';
import b from './b.module.css';
class Hello extends Component{
    render(){
        return (
            <div>
                <div className={a.d}>Hello React Component</div>
                <div className={b.d}>Hello React Component</div>
            </div>
        )
    }
}

export default Hello
/*
CSS MODULE
    文件名必须以 .module.css 结尾
    模块化样式
    模块化样式，每个模块的样式都是独立的，不会相互影响
    使用时，需要导入样式对象，通过样式对象来使用样式类名，类名和id之类的使用对应引入的样式对象来使用
    例如jsx文件引入一个样式文件a.module.css
        import styles from './a.module.css'
    然后在jsx中使用样式类名：
        <div className={****styles****.className}></div> 
*/