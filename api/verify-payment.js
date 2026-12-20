const USED_TX_CACHE = new Set();
const PLAN_DURATIONS = {
  SEMAINE: { days: 7, fcfa: 6000, usdt: 10 },
  MOIS: { days: 30, fcfa: 18000, usdt: 30 },
  ANNEE: { days: 365, fcfa: 36000, usdt: 60 }
};
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ valid: false, message: 'Méthode non autorisée.' });
  const { method, txId, plan, email, hasScreenshot } = req.body || {};
  if (!method || !txId || !plan) return res.status(400).json({ valid: false, message: 'Informations de paiement incomplètes.' });
  const cleanTx = String(txId).trim();
  const selectedPlan = PLAN_DURATIONS[String(plan).toUpperCase()];
  if (!selectedPlan) return res.status(400).json({ valid: false, message: 'Formule invalide.' });
  if (USED_TX_CACHE.has(cleanTx.toLowerCase())) return res.status(409).json({ valid: false, message: 'ID déjà utilisé.' });
  const upperMethod = String(method).toUpperCase();
  const formatValid = upperMethod === 'USDT' ? /^0x[a-fA-F0-9]{64}$/.test(cleanTx) : /^[A-Za-z0-9._-]{8,32}$/.test(cleanTx);
  if (!formatValid) return res.status(400).json({ valid: false, message: 'Format d\'ID de transaction invalide.' });
  if (upperMethod === 'USDT' && process.env.BSCSCAN_API_KEY) {
    const apiUrl = `https://api.bscscan.com/api?module=transaction&action=gettxreceiptstatus&txhash=${cleanTx}&apikey=${process.env.BSCSCAN_API_KEY}`;
    const resp = await fetch(apiUrl);
    const data = await resp.json();
    if (!data || data.result?.status !== '1') return res.status(400).json({ valid: false, message: 'Transaction BEP20 non confirmée.' });
  }
  USED_TX_CACHE.add(cleanTx.toLowerCase());
  return res.status(200).json({
    valid: true, vipActive: true, plan: String(plan).toUpperCase(), days: selectedPlan.days,
    expiresAt: Date.now() + selectedPlan.days * 86400000, screenshotReceived: Boolean(hasScreenshot), email: email || null
  });
};
