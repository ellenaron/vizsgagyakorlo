import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Otthon from "./pages/Otthon";
import UjZenekar from "./pages/UjZenekar";
import Zenekarok from "./pages/Zenekarok";
import { UzenetProvider } from "./context/UzenetContext";
import Layout from "./pages/Layout";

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
