const express = require('express');
const axios = require('axios');
const xml2js = require('xml2js');
const cors = require('cors');

const app = express();
app.use(cors());

app.get('/news', async (req, res) => {
  const rssUrl = "https://www.nhk.or.jp/rss/news/cat0.xml";
  const type = req.query.type;

  try {
    const response = await axios.get(rssUrl);
    const parser = new xml2js.Parser({ explicitArray: false });
    const result = await parser.parseStringPromise(response.data);
    const items = result.rss.channel.item;

    let data;
    if (type === "title") {
      data = items.map(item => item.title);
    } else if (type === "news") {
      data = items.map(item => item.description);
    } else {
      data = items.map(item => ({
        title: item.title,
        description: item.description
      }));
    }
    res.json(data);
  } catch (e) {
    res.status(500).json(["Error: " + e.toString()]);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));