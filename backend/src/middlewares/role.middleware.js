exports.isAdmin = (req, res, next) => {
    if (req.userRole !== 'ADMIN') {
        return res.status(403).json({ error: "Require Admin Role!" });
    }
    next();
};
