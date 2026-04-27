import { createRoot } from 'react-dom/client';      // 具名导出
// 引入组件
import App from './App';
import { BrowserRouter } from 'react-router-dom'

const root = createRoot(document.getElementById("root"));
root.render(
    <BrowserRouter><App /></BrowserRouter>
);
// ReactDOM.render(<App />,document.getElementById("root"));  React18 已弃用 