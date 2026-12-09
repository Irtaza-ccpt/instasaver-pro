
const express = require("express");
const path = require("path");

const app = express();
app.use(express.json({limit:"10kb"}));
app.use(express.static(__dirname));

app.post("/api/download", async (req,res) => {
  const {url} = req.body || {};

  if (!url || typeof url !== "string") {
    return res.status(400).json({
      error:"Instagram link required."
    });
  }

  try {
    const parsed = new URL(url);

    if (
      parsed.protocol !== "https:" ||
      !["instagram.com","www.instagram.com","m.instagram.com"].includes(parsed.hostname)
    ) {
      return res.status(400).json({
        error:"Invalid Instagram URL."
      });
    }

    return res.status(501).json({
      error:"Downloader provider is not connected yet. Authorized media provider setup is required."
    });

  } catch {
    return res.status(400).json({
      error:"Invalid URL."
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("InstaSaver Pro running on port " + PORT);
});
