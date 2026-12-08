import './Components/Utils/dateConfig';
import AppErrorBoundary from './Helpers/ErrorBoundary/AppErrorBoundary.jsx';
import 'antd/dist/reset.css'; // For Ant Design v5
import "regenerator-runtime/runtime";
import { createRoot } from 'react-dom/client';
import { Provider } from "react-redux";
import { BrowserRouter as Router } from "react-router-dom";
import './index.css';
import App from './App.jsx';
import Wrapper from './Wrapper.jsx';
import { configurationError } from './Config/Auth.js';
import { installAuthenticatedDownloadInterceptor } from './Components/Utils/authenticatedDownload.js';
import { setupInterceptors } from './Helpers/Interceptor/NetworkInterceptor.jsx';


import store from "./Store/index";

installAuthenticatedDownloadInterceptor();
setupInterceptors(store);

const app = configurationError ? (
    <main role="alert" style={{ maxWidth: 720, margin: '10vh auto', padding: 32, fontFamily: 'Barlow, sans-serif' }}>
        <h1>RDM kan niet starten</h1>
        <p>{configurationError}</p>
        <p>Neem contact op met de applicatiebeheerder. Er wordt niet automatisch met localhost verbonden.</p>
    </main>
) : (
    <Provider store={store}>
        <Router>
            <Wrapper>
            <AppErrorBoundary><App /></AppErrorBoundary>
            </Wrapper>
        </Router>
    </Provider>
);

createRoot(document.getElementById('root')).render(app);
