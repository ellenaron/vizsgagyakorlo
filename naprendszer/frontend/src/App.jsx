import { createBrowserRouter, Outlet } from "react-router";
import { RouterProvider } from "react-router";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Bolygok from "./pages/Bolygok";
import UjBolygo from "./pages/UjBolygo";

function Layout() {
    return (
        <div className="h-screen w-screen flex flex-col">
            <Navbar />
            <Outlet />
        </div>
    );
}

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: "bolygok",
                element: <Bolygok />,
            },
            {
                path: "ujbolygo",
                element: <UjBolygo />,
            },
        ],
    },
]);

function App() {
    return <RouterProvider router={router} />;
}

export default App;
