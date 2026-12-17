export default function handler(req, res) {
  const SECRET = process.env.SCRIPT_SECRET;
  const access = req.headers['x-script-access'];

  if (access !== SECRET) {
    return res.status(403).json({ error: 'forbidden' });
  }

  const script = `// ton script triple-a ici`;
  res.setHeader('Content-Type', 'application/javascript');
  res.status(200).send(script);
}
