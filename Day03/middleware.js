const Auth = (req, res, next) => {

    const token = req.headers.token;

    if (token === "ABCDF") {
        next();
    } else {
        res.status(401).json({
            message: "Unauthorized Access"
        });
    }
};

module.exports = { Auth };