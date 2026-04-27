import React, { Component } from 'react'
import './B.css';

export default class B extends Component{
  render(){
    return (
      <div className="b">
        我是B
        <B1></B1>
      </div>
    )
  }
}

export function B1(){
  return (
    <div className="b">
      我是B1
    </div>
  )
}