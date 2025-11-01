import './App.css';
import SecurityContextProvider from "./context/SecurityContextProvider.tsx";
import {Header} from "./Header.tsx";
import {BrowserRouter} from "react-router-dom";
import {AppRoutes} from "./AppRoutes.tsx";


function App() {
    return (
        <SecurityContextProvider>
            <BrowserRouter>
                <Header />
                <AppRoutes />
            </BrowserRouter>
        </SecurityContextProvider>
    );
}

export default App;
