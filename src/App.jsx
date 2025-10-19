import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import Layout from "./components/Layout";
import "./styles/main.css";
import Dashboard from "./pages/Dashboard";
import Analystics from "./pages/Analystics";
import Posts from "./pages/Posts";
import Settings from "./pages/Settings";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route index element={<Dashboard />} />
      <Route path="analystics" element={<Analystics />} />
      <Route path="posts" element={<Posts />} />
      <Route path="settings" element={<Settings />} />
      <Route path="*" element={<h1>No Page found</h1>} />
    </Route>
  )
);

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}
