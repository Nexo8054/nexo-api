export default async function handler(req, res) {
  const { num } = req.query;

  if (!num) {
    return res.status(400).json({
      success: false,
      message: "num parameter missing"
    });
  }

  try {
    const response = await fetch(
      `https://num-to-info.asurpapa.workers.dev/api?key=Demo&number=${encodeURIComponent(num)}`
    );

    if (!response.ok) {
      return res.status(response.status).json({
        success: false,
        message: "Upstream API error"
      });
    }

    const data = await response.json();

    // Response Edit
    data.by = "@NEXO_SOURCE";
    data.channel = "https://t.me/NEXO_bots";

    return res.status(200).json(data);

  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message
    });
  }
      }
