module.exports = async function handler(req, res) {
    const { q } = req.query || {};

    if (!q) {
        return res.status(400).json({ error: "Query parameter 'q' is required" });
    }

    try {
        const url = new URL("https://newsapi.org/v2/everything");
        url.searchParams.set("q", q);

        const response = await fetch(url.toString(), {
            headers: {
                "X-API-KEY": process.env.NEWS_API_KEY || ""
            }
        });

        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json({
                error: data.message || "Failed to fetch news"
            });
        }

        return res.status(200).json(data);
    } catch (error) {
        console.error("News API proxy error:", error);
        return res.status(500).json({ error: "Unable to fetch news at the moment" });
    }
};
