// logger.js - custom middleware: prints method, URL, status and time for each request.
module.exports = function (req, res, next) {
    const start = Date.now();
    res.on("finish", function () {
        console.log(req.method + " " + req.originalUrl + " -> " + res.statusCode + " (" + (Date.now() - start) + "ms)");
    });
    next();   // pass the request on to the next handler
};
