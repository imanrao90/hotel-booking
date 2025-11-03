// import User from "../models/User.js";

// // Middleware to check if user is authenticated
// export const protect = async (req, res, next) => {
//   const { userId } = req.auth?.()
//   console.log('🔍 Clerk Auth Data:', userId);

//   if (!userId) {
//     res.json({ success: false, message: 'Not Authenticated' })
//   } else {
//     const user = await User.findById(userId)
//     req.user = user
//     next()
//   }

// }



import User from "../models/User.js";
import { clerkClient } from "@clerk/express";

export const protect = async (req, res, next) => {
  try {
    const auth = req.auth?.();
    console.log("🔍 Clerk Auth Data:", auth);

    const userId = typeof auth === "string" ? auth : auth?.userId;

    if (!userId) {
      return res.status(401).json({ success: false, message: "Not Authenticated" });
    }

    // Try to find the user in Mongo
    let user = await User.findById(userId);

    // Auto-create user if not found
    if (!user) {
      const clerkUser = await clerkClient.users.getUser(userId);
      // Clerk’s req.auth() only gives an ID — to get email/name, you can use Clerk SDK client if needed.
      user = await User.create({
        _id: userId,
        username: "New User",
        email: "unknown@example.com",
        image: clerkUser.imageUrl || "",
        role: "user",
        recentSearchedCities: []
      });
      console.log("🆕 Created new user in Mongo:", userId);
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("❌ Protect error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
``
