import React from "react";
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom';
import CustomerRouters from './Routers/CustomerRouters.jsx';
import { Provider } from 'react-redux';
import { store } from './State/store';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>

    <BrowserRouter>
      <Provider store={store}>
        <App />
      </Provider>

    </BrowserRouter>
  </React.StrictMode>,
)



