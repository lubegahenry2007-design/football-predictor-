const http = require("http");
const https = require("https");
const fs = require("fs");
const path = require("path");
const PORT = process.env.PORT || 3000;
const TOKEN = process.env.FOOTBALL_DATA_TOKEN;

function send(res, code, body, type="application/json; charset=utf-8") {
  res.writeHead(code, {"Content-Type":type,"Access-Control-Allow-Origin":"*"});
  res.end(body);
}
const server = http.createServer((req,res)=>{
  const u = new URL(req.url, `http://${req.headers.host}`);
  if (u.pathname === "/api/health") {
    return send(res,200,JSON.stringify({ready:!!TOKEN}));
  }
  if (u.pathname.startsWith("/api/")) {
    if (!TOKEN) return send(res,503,JSON.stringify({error:"Server secret FOOTBALL_DATA_TOKEN is not configured."}));
    const match = u.pathname.match(/^\/api\/competitions\/(PL|PD|SA|BL1|FL1)\/matches$/);
    if (!match) return send(res,404,JSON.stringify({error:"Endpoint not allowed."}));
    const qs = u.searchParams.toString();
    const options = {hostname:"api.football-data.org",path:`/v4/competitions/${match[1]}/matches${qs?"?"+qs:""}`,headers:{"X-Auth-Token":TOKEN}};
    return https.get(options, upstream=>{
      let data=""; upstream.setEncoding("utf8"); upstream.on("data",c=>data+=c);
      upstream.on("end",()=>send(res,upstream.statusCode||502,data));
    }).on("error",()=>send(res,502,JSON.stringify({error:"Football data provider could not be reached."})));
  }
  if (u.pathname === "/" || u.pathname === "/index.html") {
    return send(res,200,fs.readFileSync(path.join(__dirname,"public","index.html"),"utf8"),"text/html; charset=utf-8");
  }
  return send(res,404,JSON.stringify({error:"Not found"}));
});
server.listen(PORT,()=>console.log(`NEUTRAL H running on ${PORT}`));
