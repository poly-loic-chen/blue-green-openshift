/**
 * HTTP Server code
 * Created by mike on 15/08/15.
 */

var http = require("http");
var url = require("url");

function start(route, handle) {
    var port = process.env.PORT || 8080;

    function onRequest(request, response) {
        var pathname = url.parse(request.url).pathname;
        console.log("Request for " + pathname + " received.");
        route(handle, pathname, response, request);
    }

    http.createServer(onRequest).listen(port, () => {
        console.log("Server listening on port " + port);
    });
}

exports.start = start;
