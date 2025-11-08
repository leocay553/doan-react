
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { Provider } from 'react-redux'; // Import Provider
import store from './redux/store'; // Import store đã cấu hình

import './index.css'; // <--- Thêm dòng này để import CSS
// ...

// Import Bootstrap CSS và các style khác nếu cần
import 'bootstrap/dist/css/bootstrap.min.css';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    {/* Bọc toàn bộ ứng dụng bằng Provider và truyền store vào */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
