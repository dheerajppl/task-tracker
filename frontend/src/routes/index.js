import Login from "../pages/Login";
import Register from "../pages/Register";
import Projects from "../pages/Projects";
import ProjectDetails from "../pages/ProjectDetails";

export const publicRoutes = [
  { path: "/login", Component: Login },
  { path: "/register", Component: Register },
];

export const privateRoutes = [
  { path: "/projects", Component: Projects },
  { path: "/projects/:id", Component: ProjectDetails },
];
