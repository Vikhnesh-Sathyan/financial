// auth.js
import jwt from "jsonwebtoken";

// Middleware function
function auth(req, res, next) {
  // Get the token from the request headers
  const token = req.headers["authorization"];

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Save user data into request
    req.user = decoded;
    next(); // continue to the next route
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
}

export default auth;
