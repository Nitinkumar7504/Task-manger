const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header) {
    return res.status(401).json({ msg: "No token provided" });
  }

  if (!header.startsWith("Bearer ")) {
    return res.status(401).json({ msg: "Invalid token format" });
  }

  try {
    const token = header.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded; // { id, role }
    next();

  } catch (err) {
    return res.status(401).json({ msg: "Invalid or expired token" });
  }
};