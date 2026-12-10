import { createBrowserRouter, Outlet } from "react-router";
import { RouterProvider } from "react-router/dom";
import Navbar from "./components/Navbar";
import UzenetDoboz from "./components/UzenetDoboz";
import Otthon from "./pages/Otthon";
import UjZenekar from "./pages/UjZenekar";
import Zenekarok from "./pages/Zenekarok";

function Layout() {
  return(
    <div className="h-dvh flex flex-col">
      <Navbar />
      <div className="flex-1 flex-col overflow-hidden">
        <UzenetDoboz />
        <Outlet />
      </div>
    </div>
  )
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Otthon />
      },
      {
        path: "zenekarok",
        element: <Zenekarok />
      },
      {
        path: "hozzaadasZenekar",
        element: <UjZenekar />
      }
    ]
  }
])

function App() {
  return(
    <RouterProvider router={router} />
  );
}

export default App;
