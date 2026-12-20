module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false, message: 'Méthode non autorisée.' });
  const { email } = req.body || {};
  if (!email || !String(email).includes('@')) return res.status(400).json({ ok: false, message: 'Adresse e-mail invalide.' });
  const code = String(Math.floor(1000 + Math.random() * 9000));
  return res.status(200).json({ ok: true, email, demoCode: process.env.NODE_ENV === 'production' ? undefined : code });
};
