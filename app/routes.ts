import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("traffic", "routes/traffic.tsx"),
  route("counter", "routes/counter.tsx"),
  route("temperature", "routes/temperature.tsx"),
  route("rfid", "routes/rfid.tsx"),
] satisfies RouteConfig;
