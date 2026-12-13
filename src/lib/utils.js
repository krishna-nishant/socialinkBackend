import jwt from "jsonwebtoken";

// Cross-site cookie (frontend on vercel.app, API on onrender.com) must be
// SameSite=None; Secure. No Domain attribute: onrender.com is on the Public
// Suffix List, so browsers reject a cookie scoped to ".onrender.com".
export const cookieOptions = {
  httpOnly: true,
  sameSite: "none",
  secure: true,
  path: "/",
};

export const generateToken = (userId, res) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  res.cookie("jwt", token, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });

  return token;
};

// Read the JWT from the cookie, or from an "Authorization: Bearer" header for
// browsers that block third-party cookies (e.g. Safari).
export const getTokenFromRequest = (req) => {
  if (req.cookies?.jwt) return req.cookies.jwt;
  const header = req.headers.authorization;
  if (header && header.startsWith("Bearer ")) return header.slice(7);
  return null;
};
