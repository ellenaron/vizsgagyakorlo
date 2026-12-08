import { createBrowserRouter, Outlet } from "react-router";
import { RouterProvider } from "react-router";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Bolygok from "./pages/Bolygok";
import UjBolygo from "./pages/UjBolygo";
import Torles from "./pages/Torles";
import { MessageProvider } from "./context/MessageContext";
import Messagebox from "./components/Messagebox";

function Layout() {
    return (
        <div className="h-dvh w-full flex flex-col overflow-hidden">
            <Navbar />
            <div className="relative flex-1 min-h-0">
                <Messagebox />
                <Outlet />
            </div>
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
            {
                path: "torles",
                element: <Torles />,
            },
        ],
    },
]);

function App() {
    return (
        <MessageProvider>
            <RouterProvider router={router} />
        </MessageProvider>
    );
}

export default App;
