import { createBrowserRouter, Outlet } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import Home from './pages/Home';
import Navbar from './components/Navbar';
import Bolygok from './pages/Bolygok';
import Ujbolygo from './pages/Ujbolygo';
import { ErrMessProvider } from './components/Contexts';

function Layout() {
    return (
        <div className="h-screen w-screen">
            <Navbar />
            <Outlet />
        </div>
    );
}

const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: 'bolygok',
                element: <Bolygok />,
            },
            {
                path: 'ujbolygo',
                element: <Ujbolygo />,
            },
        ],
    },
]);

function App() {
    return(
        <ErrMessProvider>
            <RouterProvider router={router} />
        </ErrMessProvider>
    );
}

export default App;
