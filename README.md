# 🚀 CryptoFetcher

A beautiful, real-time cryptocurrency price tracker with a modern dark-themed UI. Get live price updates for Bitcoin, Ethereum, Solana, and BNB every 3 seconds.

![Live Crypto Tracker](https://img.shields.io/badge/status-active-success.svg)
![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=flat&logo=javascript&logoColor=%23F7DF1E)

## ✨ Features

- 📊 **Real-time Price Updates** - Live cryptocurrency prices every 3 seconds
- 🎨 **Modern Dark UI** - Beautiful glassmorphism design with smooth animations
- 💰 **4 Major Cryptocurrencies** - BTC, ETH, SOL, and BNB tracking
- ⚡ **Start/Stop Control** - Manage price updates with easy controls
- 📱 **Fully Responsive** - Works perfectly on mobile, tablet, and desktop
- 🌐 **Binance API** - Reliable price data from Binance

## 🖥️ Demo

[Live Demo](https://crypto-price-updater-enmilo.netlify.app/) ← Add your GitHub Pages link here

## 📸 Screenshot

#-#-#-

## 🛠️ Technologies Used

- **HTML5** - Structure and content
- **CSS3** - Styling with modern features (glassmorphism, gradients, animations)
- **Vanilla JavaScript** - Logic and API integration
- **Binance API** - Real-time cryptocurrency price data

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (for API calls)

### Installation

1. Clone the repository
```bash
git clone https://github.com/Enmilo-dev/crypto-live-market-fetcher-js.git
```

2. Navigate to the project directory
```bash
cd crypto-live-market-fetcher-js
```

3. Open `index.html` in your browser
```bash
# On Mac
open index.html

# On Windows
start index.html

# On Linux
xdg-open index.html
```

Or simply drag and drop `index.html` into your browser!

### Alternative: Using Live Server (VS Code)

1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## 📖 How to Use

1. Open the application in your browser
2. Click the **Start** button to begin fetching live prices
3. Watch as prices update every 3 seconds
4. Click the **Stop** button to pause updates
5. Click **Start** again to resume

## 📁 Project Structure

```
crypto-fetcher/
│
├── public/                  ← Publicly accessible files
│   ├── index.html
│   └── favicon.ico
│
├── src/                     ← Source code
│   ├── css/
│   │   ├── style.css
│   │   └── responsive.css
│   │
│   ├── js/
│   │   ├── app.js
│   │   ├── api.js          ← API calls separated
│   │   └── ui.js           ← UI updates separated
│   │
│   └── assets/
│       └── images/
│
├── .gitignore               ← Files Git should ignore
└── README.md                ← Project
```


## 🔧 Configuration

To add more cryptocurrencies, edit the `currency` array in `app.js`:

```javascript
const currency = ['BTC', 'ETH', 'SOL', 'BNB', 'ADA', 'DOT']; // Add more symbols
```

Then add corresponding HTML elements with matching classes.

## 🌐 API Reference

This project uses the [Binance API](https://binance-docs.github.io/apidocs/spot/en/#symbol-price-ticker) for fetching cryptocurrency prices.

**Endpoint:** `https://api.binance.com/api/v3/ticker/price?symbol={SYMBOL}USDT`

**Example:** `https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT`

## 🎨 Customization

### Change Update Interval

In `app.js`, modify the interval value (in milliseconds):

```javascript
intervalId = setInterval(priceUpdater, 3000); // Change 3000 to your preferred value
```

### Modify Colors

Edit `style.css` to customize the color scheme:

```css
background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #312e81 100%);
```

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 To-Do / Future Enhancements

- [ ] Add more cryptocurrencies
- [ ] Historical price charts
- [ ] Price change percentage indicators
- [ ] Price alerts/notifications
- [ ] Dark/Light theme toggle
- [ ] Save favorite cryptos to localStorage
- [ ] Currency conversion (USD, EUR, etc.)
- [ ] Mobile app version

## 🐛 Known Issues

- API rate limiting may occur with frequent requests
- Prices may not update if Binance API is down

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Your Name**

- GitHub: [Enmilo](https://github.com/Enmilo-dev)
- X: [Enmilo](https://x.com/EnmiloX)

## 🙏 Acknowledgments

- Design inspiration from modern fintech applications
- Binance for providing free API access
- The open-source community

## 📞 Support

If you have any questions or run into issues, please open an issue on GitHub.

---

⭐ If you found this project helpful, please give it a star!

**Made with ❤️ and JavaScript**
