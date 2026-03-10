import { index, route } from "@react-router/dev/routes";

export default [
  index("routes/index.tsx"),
  route("marketing/home", "routes/marketing/home.tsx"),
  route("coach/login", "routes/coach/login.tsx"),
  route("signin", "routes/signin.tsx"),
  route("signup", "routes/signup.tsx"),
  route("dashboard", "routes/dashboard/layout.tsx", [
    index("routes/dashboard/index.tsx"),
    route(":page", "routes/dashboard/[page].tsx"),
  ]),
  route("*", "routes/[...all].tsx"),
];
