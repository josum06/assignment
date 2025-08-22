# 📰 Time.com News Fetcher

A simple **Node.js HTTP server** that fetches the latest news stories from [Time.com](https://time.com) RSS feed and serves them as JSON via an API endpoint.

---

## 📌 Features

* Fetches the **latest stories** from Time.com RSS feed.
* Extracts:

  * **Title**
  * **Link**
* Exposes a REST API endpoint returning recent stories in JSON format.

---

## ⚙️ Installation

```bash
# Clone this repository
git clone https://github.com/josum06/assignment.git

No external dependencies are required (only Node.js).

---

## 🚀 Usage

```bash
# Start the server
node index.js
```

The server will start at:

```
http://localhost:3000
```

### API Endpoint

`GET /getTimeStories` → Returns the latest 6 news stories.

✅ Example Response:

```json
[
  {
    "title": "Breaking News Headline",
    "link": "https://time.com/article-link"
  },
  {
    "title": "Another Headline",
    "link": "https://time.com/article-link-2"
  }
]
```

---

## 🛠️ Tech Stack

* Node.js (`http`, `https` modules)
* Regex for XML parsing

---

## 📄 License

This project is open source and available under the MIT License.

---

✅ This is fully formatted — just paste it into your `README.md` and it will render perfectly on GitHub.
