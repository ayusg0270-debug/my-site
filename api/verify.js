export default function handler(req, res) {
  const userKey = req.query.key;
  const SECRET_KEY = process.env.MY_SECRET_KEY;

  if (userKey === SECRET_KEY) {
    res.status(200).json({ access: true });
  } else {
    res.status(401).json({ access: false });
  }
}
