// step 1
import http, { IncomingMessage, ServerResponse } from "http";
import { songsRoute } from "./routes/songs";

// step 2
const PORT = 4000;

// step 3
const requestListener = (req: IncomingMessage, res: ServerResponse) => {
  if(req.url?.startsWith("/songs")){
    songsRoute(req,res)
  }else{
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Hello World" }));
  }
  

};

// step 4
const server = http.createServer(requestListener);

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
