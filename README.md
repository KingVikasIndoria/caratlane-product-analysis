# Caratlane Delhi/NCR Product Analysis

A comprehensive web application for analyzing Caratlane jewelry products from Delhi/NCR region stores. This application provides filtering, searching, and analysis capabilities for over 32,000 products across 19 stores.

## 🚀 Live Demo

**Netlify Deployment:** [Your Netlify URL will appear here after deployment]

## ✨ Features

- **📊 Product Database:** 32,000+ products from 19 Delhi/NCR stores
- **🔍 Advanced Filtering:** Filter by store, price range, metal type
- **🔎 Smart Search:** Search by product name, SKU, brand, description
- **📱 Responsive Design:** Works on desktop, tablet, and mobile
- **📄 Pagination:** Efficient browsing with 25-200 products per page
- **💾 Export Functionality:** Download filtered results as CSV
- **📋 Product Details:** Detailed modal view for each product
- **⚡ Fast Performance:** Optimized loading with batch processing

## 🛠️ Technology Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **UI Framework:** Bootstrap 5
- **Icons:** Font Awesome
- **CSV Parsing:** Papa Parse
- **Backend:** Node.js, Express.js
- **Deployment:** Netlify

## 📁 Project Structure

```
├── index.html              # Main HTML file
├── script.js               # JavaScript application logic
├── styles.css              # Custom CSS styles
├── server.js               # Express server (for local development)
├── package.json            # Node.js dependencies
├── netlify.toml            # Netlify configuration
├── build.js                # Build script for deployment
├── README.md               # Project documentation
└── delhi_ncr_region/       # CSV data files (19 stores)
    ├── Dwarka_Delhincr_71.csv
    ├── Signature_Store_South_Exi_Delhincr_74.csv
    ├── Dlf_Mall_Of_India_Delhincr_127.csv
    └── ... (16 more files)
```

## 🚀 Deployment

### Option 1: Netlify (Recommended)

1. **Fork/Clone this repository** to your GitHub account
2. **Connect to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Sign up/Login with GitHub
   - Click "New site from Git"
   - Choose your repository
   - Deploy settings:
     - Build command: `npm run build`
     - Publish directory: `.`
3. **Deploy!** Your site will be live in minutes

### Option 2: Local Development

```bash
# Clone the repository
git clone [your-repo-url]
cd caratlane-product-analysis

# Install dependencies
npm install

# Start local server
npm start

# Access at http://localhost:3001
```

## 📊 Data Sources

The application uses data extracted from Caratlane's GraphQL API for 19 stores in the Delhi/NCR region:

- **Total Products:** 32,631
- **Total Stores:** 19
- **Data Format:** CSV files with comprehensive product information
- **Last Updated:** [Date of data extraction]

## 🔧 Configuration

### Environment Variables
No environment variables required for basic deployment.

### Customization
- Modify `script.js` to change default pagination settings
- Update `styles.css` for custom styling
- Edit `index.html` for layout changes

## 📈 Performance Features

- **Lazy Loading:** CSV files loaded in batches
- **Pagination:** Configurable items per page (25, 50, 100, 200)
- **Search Optimization:** Debounced search with highlighting
- **Memory Efficient:** Processes large datasets without browser freezing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🆘 Support

If you encounter any issues:
1. Check the browser console for errors
2. Ensure all CSV files are present in `delhi_ncr_region/`
3. Verify your internet connection for CDN resources

## 🔄 Updates

- **v1.0.0:** Initial release with basic filtering and search
- **v1.1.0:** Added pagination and performance optimizations
- **v1.2.0:** Removed category filter for cleaner interface
- **v1.3.0:** Added Netlify deployment configuration

---

**Built with ❤️ for Caratlane product analysis** 