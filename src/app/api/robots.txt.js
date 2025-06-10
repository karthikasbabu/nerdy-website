export default function handler(req, res) {
  const environment = process.env.NEXT_PUBLIC_NODE_ENV;

  if (environment === "development" || environment === "beta") {
    res.setHeader("Content-Type", "text/plain");
    res.send(`User-agent: *\nDisallow: /`);
  } else {
    res.setHeader("Content-Type", "text/plain");
    res.send(`User-agent: *\nAllow: /`);
  }
}
