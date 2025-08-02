import http from "node:http";
import fs from "fs/promises";
import url from "node:url";

const hostname = "localhost";
const port = 8000;

// req.headers.referer

const server = http.createServer(async (req, res) => {
    let data;
    let path;
    const urlData = url.parse(req.url, true);

    switch (urlData.path) {
        case "/":
            path = "index.html";
            break;
        case "/about":
            path = "about.html";
            break;
        case "/contact":
            path = "contact.html";
            break;
        default:
            path = "404.html";
            break;
    }

    try {
        data = await fs.readFile(`./pages/${path}`, "utf8");
    } catch (e) {
        data = await fs.readFile(`./pages/error.html`, "utf8");
        console.error(e);
    }

    res.statusCode = 200;
    res.setHeader("Content-Type", "text/html");
    res.end(data);
});

server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
});
