import { createBrowserRouter, Outlet } from "react-router";
import { RouterProvider } from "react-router/dom";
import Navbar from "./components/Navbar";
import UzenetDoboz from "./components/UzenetDoboz";
import Otthon from "./pages/Otthon";
import UjZenekar from "./pages/UjZenekar";
import Zenekarok from "./pages/Zenekarok";
import { UzenetProvider } from "./context/UzenetContext";

function Layout() {
  return(
    <div className="h-dvh flex flex-col overflow-hidden">
      <Navbar />
      <div className="flex-1 flex flex-col">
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
    <UzenetProvider>
      <RouterProvider router={router} />
    </UzenetProvider>
  );
}

export default App;
