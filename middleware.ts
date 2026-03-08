// middleware.ts
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isPublicRoute = createRouteMatcher([
    "/",
    "/sign-in(.*)",
    "/sign-up(.*)",
    "/api/webhooks(.*)",   // for clerk webhook later
    "/api/profile(.*)",   // 👈 add this
    "/api/test",          // 👈 add this
]);

export default clerkMiddleware(async (auth, req) => {
    if (!isPublicRoute(req)) {
        await auth.protect();
    }
});

export const config = {
    matcher: ["/((?!_next|.*\\..*).*)"],
};


// ## Step 5 — Sign In / Sign Up Pages
// ```
// app /
// ├── sign -in/
// │   └──[[...sign -in]] /
// │       └── page.tsx
// ├── sign - up /
// │   └──[[...sign - up]] /
// │       └── page.tsx