export default function handler(req, res) {
  const environment = process.env.NEXT_PUBLIC_ENVIRONMENT;

  if (environment === "dev" || environment === "beta") {
    res.setHeader("Content-Type", "text/plain");
    res.send(`User-agent: *\nDisallow: /`);
  } else {
    res.setHeader("Content-Type", "text/plain");
    res.send(`User-agent: *\nAllow: /`);
  }
}
