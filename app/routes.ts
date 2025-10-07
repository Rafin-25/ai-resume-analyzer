import { type RouteConfig, index, route } from "@react-router/dev/routes";
import { fileURLToPath } from "url";

export default [index("routes/home.tsx"),
    route("/auth", 
        "routes/Auth.tsx"
    )
    

] satisfies RouteConfig;
