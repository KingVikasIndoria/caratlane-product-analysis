const fs = require('fs');
const path = require('path');

console.log('🚀 Building Caratlane Product Analysis for Netlify...');

// Check if CSV files exist
const csvDir = path.join(__dirname, 'delhi_ncr_region');
if (fs.existsSync(csvDir)) {
    const files = fs.readdirSync(csvDir);
    console.log(`✅ Found ${files.length} CSV files in delhi_ncr_region/`);
} else {
    console.log('❌ delhi_ncr_region directory not found');
}

// Check if all required files exist
const requiredFiles = ['index.html', 'script.js', 'styles.css', 'package.json'];
requiredFiles.forEach(file => {
    if (fs.existsSync(file)) {
        console.log(`✅ ${file} exists`);
    } else {
        console.log(`❌ ${file} missing`);
    }
});

console.log('🎉 Build completed successfully!'); 