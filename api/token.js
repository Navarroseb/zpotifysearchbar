module.exports = async function handler(req, res) {
  try {
    const response = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'client_credentials',
        client_id: process.env.SPOTIFY_CLIENT_ID,
        client_secret: process.env.SPOTIFY_CLIENT_SECRET,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: 'No se pudo obtener el token' });
    }

    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ access_token: data.access_token });
  } catch (error) {
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
};