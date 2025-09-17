import GitHub from "@auth/core/providers/github";
import { convexAuth } from "@convex-dev/auth/server";

export default convexAuth({
  providers: [
    GitHub
  ],
});
