// Caratlane Product Analysis Web Application

class ProductAnalyzer {
    constructor() {
        this.allProducts = [];
        this.filteredProducts = [];
        this.stores = new Set();
        this.metals = new Set();
        this.currentFilters = {};
        
        // Pagination settings
        this.itemsPerPage = 50;
        this.currentPage = 1;
        this.totalPages = 1;
        
        this.initializeEventListeners();
        this.loadAllProducts();
    }

    initializeEventListeners() {
        // Filter event listeners
        document.getElementById('storeFilter').addEventListener('change', () => this.applyFilters());
        document.getElementById('priceRangeFilter').addEventListener('change', () => this.applyFilters());
        document.getElementById('metalFilter').addEventListener('change', () => this.applyFilters());
        document.getElementById('sortBy').addEventListener('change', () => this.applyFilters());
        
        // Search input
        document.getElementById('searchInput').addEventListener('input', debounce(() => this.applyFilters(), 300));
        
        // Clear filters
        document.getElementById('clearFilters').addEventListener('click', () => this.clearAllFilters());
        
        // Export button
        document.getElementById('exportBtn').addEventListener('click', () => this.exportFilteredData());
        
        // Pagination buttons
        document.getElementById('prevPage').addEventListener('click', () => this.previousPage());
        document.getElementById('nextPage').addEventListener('click', () => this.nextPage());
        document.getElementById('firstPage').addEventListener('click', () => this.goToPage(1));
        document.getElementById('lastPage').addEventListener('click', () => this.goToPage(this.totalPages));
        
        // Items per page selector
        document.getElementById('itemsPerPage').addEventListener('change', (e) => {
            this.itemsPerPage = parseInt(e.target.value);
            this.currentPage = 1;
            this.applyFilters();
        });
    }

    async loadAllProducts() {
        this.showLoading(true);
        
        try {
            const csvFiles = [
                'delhi_ncr_region/Dwarka_Delhincr_71.csv',
                'delhi_ncr_region/Signature_Store_South_Exi_Delhincr_74.csv',
                'delhi_ncr_region/Dlf_Mall_Of_India_Delhincr_127.csv',
                'delhi_ncr_region/Mg_Road_Gurugram_Delhincr_171.csv',
                'delhi_ncr_region/Lajpat_Nagar_Delhincr_189.csv',
                'delhi_ncr_region/Faridabad_Delhincr_241.csv',
                'delhi_ncr_region/Aipl_Joy_Street_Delhincr_319.csv',
                'delhi_ncr_region/Select_Citywalk_Mall_Delhincr_324.csv',
                'delhi_ncr_region/Sector_Delhincr_348.csv',
                'delhi_ncr_region/Pacific_Jasola_Mall_Delhincr_413.csv',
                'delhi_ncr_region/Mall_Of_Faridabad_Delhincr_512.csv',
                'delhi_ncr_region/Spectrum_Mall_Delhincr_513.csv',
                'delhi_ncr_region/Wave_One_Delhincr_514.csv',
                'delhi_ncr_region/Dlf_Promenade_Delhincr_556.csv',
                'delhi_ncr_region/Good_Earth_Sixty_Delhincr_624.csv',
                'delhi_ncr_region/Knowledge_Park_Noida_685.csv',
                'delhi_ncr_region/Ambience_Mall_Gurugram_Gurugram_6.csv',
                'delhi_ncr_region/Gold_Souk_Mall_Gurugram_58.csv',
                'delhi_ncr_region/Sector_Gurugram_282.csv'
            ];

            let loadedCount = 0;
            
            // Load files in batches to prevent overwhelming the browser
            const batchSize = 3;
            for (let i = 0; i < csvFiles.length; i += batchSize) {
                const batch = csvFiles.slice(i, i + batchSize);
                const batchPromises = batch.map(async (file) => {
                    try {
                        const response = await fetch(file);
                        if (!response.ok) {
                            console.warn(`Failed to load ${file}`);
                            return [];
                        }
                        
                        const csvText = await response.text();
                        const products = this.parseCSV(csvText, file);
                        loadedCount++;
                        
                        // Update progress
                        this.updateLoadingProgress(loadedCount, csvFiles.length);
                        
                        return products;
                    } catch (error) {
                        console.error(`Error loading ${file}:`, error);
                        return [];
                    }
                });
                
                const batchResults = await Promise.all(batchPromises);
                batchResults.forEach(products => {
                    this.allProducts.push(...products);
                });
                
                // Small delay between batches to prevent blocking
                if (i + batchSize < csvFiles.length) {
                    await new Promise(resolve => setTimeout(resolve, 100));
                }
            }
            
            this.processLoadedData();
            this.showLoading(false);
            
        } catch (error) {
            console.error('Error loading products:', error);
            this.showLoading(false);
            this.showError('Failed to load product data. Please check if the CSV files are available.');
        }
    }

    parseCSV(csvText, filename) {
        const results = Papa.parse(csvText, {
            header: true,
            skipEmptyLines: true
        });
        
        if (results.errors.length > 0) {
            console.warn('CSV parsing errors:', results.errors);
        }
        
        // Extract store name from filename
        const storeName = filename.split('/').pop().replace('.csv', '').replace(/_/g, ' ');
        
        return results.data.map(row => ({
            ...row,
            store: storeName,
            // Parse JSON fields
            product_states: this.parseJSONField(row.product_states),
            collections: this.parseJSONField(row.collections),
            offer: this.parseJSONField(row.offer),
            media: this.parseJSONField(row.media),
            customize: this.parseJSONField(row.customize),
            engraving_options: this.parseJSONField(row.engraving_options),
            real_tah_locn_ids: this.parseJSONField(row.real_tah_locn_ids),
            virtual_tah_subcity_ids: this.parseJSONField(row.virtual_tah_subcity_ids)
        }));
    }

    parseJSONField(field) {
        if (!field || field === 'null' || field === 'undefined') return null;
        try {
            return JSON.parse(field);
        } catch (e) {
            return field; // Return as string if not valid JSON
        }
    }

    processLoadedData() {
        // Extract unique values for filters
        this.allProducts.forEach(product => {
            if (product.store) this.stores.add(product.store);
            if (product.metal) this.metals.add(product.metal);
        });
        
        // Populate filter dropdowns
        this.populateFilters();
        
        // Update statistics
        this.updateStatistics();
        
        // Display all products initially
        this.filteredProducts = [...this.allProducts];
        this.updatePagination();
        this.displayProducts();
    }

    populateFilters() {
        // Store filter
        const storeFilter = document.getElementById('storeFilter');
        storeFilter.innerHTML = '<option value="">All Stores</option>';
        Array.from(this.stores).sort().forEach(store => {
            const option = document.createElement('option');
            option.value = store;
            option.textContent = store;
            storeFilter.appendChild(option);
        });
        

        
        // Metal filter
        const metalFilter = document.getElementById('metalFilter');
        metalFilter.innerHTML = '<option value="">All Metals</option>';
        Array.from(this.metals).sort().forEach(metal => {
            const option = document.createElement('option');
            option.value = metal;
            option.textContent = metal;
            metalFilter.appendChild(option);
        });
    }

    applyFilters() {
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        const storeFilter = document.getElementById('storeFilter').value;
        const priceRangeFilter = document.getElementById('priceRangeFilter').value;
        const metalFilter = document.getElementById('metalFilter').value;
        const sortBy = document.getElementById('sortBy').value;
        
        this.filteredProducts = this.allProducts.filter(product => {
            // Search filter
            if (searchTerm) {
                const searchFields = [
                    product.name || '',
                    product.sku || '',
                    product.brand || '',
                    product.description || ''
                ].join(' ').toLowerCase();
                
                if (!searchFields.includes(searchTerm)) return false;
            }
            
            // Store filter
            if (storeFilter && product.store !== storeFilter) return false;
            

            
            // Metal filter
            if (metalFilter && product.metal !== metalFilter) return false;
            
            // Price range filter
            if (priceRangeFilter) {
                const price = parseFloat(product.price) || 0;
                const [min, max] = priceRangeFilter.split('-').map(p => p === '+' ? Infinity : parseFloat(p));
                
                if (price < min || (max !== Infinity && price > max)) return false;
            }
            
            return true;
        });
        
        // Sort products
        this.sortProducts(sortBy);
        
        // Reset to first page when filters change
        this.currentPage = 1;
        
        // Update pagination and display results
        this.updatePagination();
        this.displayProducts();
        this.updateResultsCount();
    }

    sortProducts(sortBy) {
        switch (sortBy) {
            case 'name':
                this.filteredProducts.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
                break;
            case 'name-desc':
                this.filteredProducts.sort((a, b) => (b.name || '').localeCompare(a.name || ''));
                break;
            case 'price':
                this.filteredProducts.sort((a, b) => (parseFloat(a.price) || 0) - (parseFloat(b.price) || 0));
                break;
            case 'price-desc':
                this.filteredProducts.sort((a, b) => (parseFloat(b.price) || 0) - (parseFloat(a.price) || 0));
                break;
            case 'store':
                this.filteredProducts.sort((a, b) => (a.store || '').localeCompare(b.store || ''));
                break;
        }
    }

    displayProducts() {
        const tbody = document.getElementById('productsTableBody');
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        
        tbody.innerHTML = '';
        
        if (this.filteredProducts.length === 0) {
            document.getElementById('noResults').style.display = 'block';
            document.getElementById('loadingSpinner').style.display = 'none';
            document.getElementById('paginationContainer').style.display = 'none';
            return;
        }
        
        document.getElementById('noResults').style.display = 'none';
        document.getElementById('paginationContainer').style.display = 'block';
        
        // Calculate pagination
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const productsToShow = this.filteredProducts.slice(startIndex, endIndex);
        
        productsToShow.forEach(product => {
            const row = document.createElement('tr');
            row.className = 'fade-in';
            
            // Highlight search terms
            const highlightedName = searchTerm ? 
                this.highlightText(product.name || '', searchTerm) : 
                (product.name || 'N/A');
            
            row.innerHTML = `
                <td>
                    <div class="product-name">${highlightedName}</div>
                    <div class="product-sku">${product.sku || 'N/A'}</div>
                    ${product.brand ? `<small class="text-muted">${product.brand}</small>` : ''}
                </td>
                <td>
                    <span class="badge store-badge bg-primary">${product.store || 'N/A'}</span>
                </td>
                <td>
                    <div class="price-formatted">${this.formatPrice(product.price)}</div>
                    ${product.special_price && product.special_price !== product.price ? 
                        `<div class="price-original">${this.formatPrice(product.special_price)}</div>` : ''}
                </td>
                <td>
                    ${product.metal ? `<span class="badge metal-badge">${product.metal}</span>` : 'N/A'}
                </td>
                <td>
                    <button class="btn btn-sm btn-outline-primary" onclick="productAnalyzer.showProductDetails('${product.sku}')">
                        <i class="fas fa-eye"></i> Details
                    </button>
                </td>
            `;
            
            tbody.appendChild(row);
        });
    }

    highlightText(text, searchTerm) {
        if (!searchTerm) return text;
        const regex = new RegExp(`(${searchTerm})`, 'gi');
        return text.replace(regex, '<span class="search-highlight">$1</span>');
    }

    formatPrice(price) {
        if (!price || isNaN(price)) return 'N/A';
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0
        }).format(price);
    }

    showProductDetails(sku) {
        const product = this.allProducts.find(p => p.sku === sku);
        if (!product) return;
        
        const modal = new bootstrap.Modal(document.getElementById('productModal'));
        const modalTitle = document.getElementById('productModalTitle');
        const modalBody = document.getElementById('productModalBody');
        
        modalTitle.textContent = product.name || 'Product Details';
        
        modalBody.innerHTML = this.generateProductDetailsHTML(product);
        modal.show();
    }

    generateProductDetailsHTML(product) {
        const details = [
            { label: 'SKU', value: product.sku },
            { label: 'Brand', value: product.brand },
            { label: 'Store', value: product.store },
            { label: 'Product Type', value: product.product_type },
            { label: 'Material', value: product.material },
            { label: 'Metal', value: product.metal },
            { label: 'Purity', value: product.purity },
            { label: 'Metal Color', value: product.metal_color },
            { label: 'Diamond Type', value: product.diamond_type },
            { label: 'Size', value: product.size },
            { label: 'Price', value: this.formatPrice(product.price) },
            { label: 'Special Price', value: this.formatPrice(product.special_price) },
            { label: 'Formatted Price', value: product.formatted_price },
            { label: 'Formatted Special Price', value: product.formatted_special_price },
            { label: 'Try at Home', value: product.try_at_home ? 'Yes' : 'No' },
            { label: 'Tah Live', value: product.tah_live ? 'Yes' : 'No' },
            { label: 'Out of Stock', value: product.out_of_stock ? 'Yes' : 'No' },
            { label: 'Description', value: product.description },
            { label: 'URL', value: product.url ? `<a href="${product.url}" target="_blank">View on Caratlane</a>` : 'N/A' }
        ];
        
        let html = '<div class="row">';
        
        details.forEach(detail => {
            if (detail.value && detail.value !== 'N/A' && detail.value !== 'null') {
                html += `
                    <div class="col-md-6 mb-3">
                        <div class="product-detail-row">
                            <div class="product-detail-label">${detail.label}</div>
                            <div class="product-detail-value">${detail.value}</div>
                        </div>
                    </div>
                `;
            }
        });
        
        // Add JSON fields if they exist
        const jsonFields = [
            { label: 'Product States', field: 'product_states' },
            { label: 'Collections', field: 'collections' },
            { label: 'Offer', field: 'offer' },
            { label: 'Media', field: 'media' },
            { label: 'Customize', field: 'customize' },
            { label: 'Engraving Options', field: 'engraving_options' }
        ];
        
        jsonFields.forEach(jsonField => {
            if (product[jsonField.field] && typeof product[jsonField.field] === 'object') {
                html += `
                    <div class="col-12 mb-3">
                        <div class="product-detail-row">
                            <div class="product-detail-label">${jsonField.label}</div>
                            <div class="json-display">${JSON.stringify(product[jsonField.field], null, 2)}</div>
                        </div>
                    </div>
                `;
            }
        });
        
        html += '</div>';
        return html;
    }

    updateStatistics() {
        const totalProducts = this.allProducts.length;
        const totalStores = this.stores.size;
        
        // Calculate average price
        const validPrices = this.allProducts
            .map(p => parseFloat(p.price))
            .filter(price => !isNaN(price) && price > 0);
        const avgPrice = validPrices.length > 0 ? 
            validPrices.reduce((sum, price) => sum + price, 0) / validPrices.length : 0;
        
        // Update display
        document.getElementById('totalProducts').textContent = totalProducts.toLocaleString();
        document.getElementById('totalProductsCard').textContent = totalProducts.toLocaleString();
        document.getElementById('totalStores').textContent = totalStores;
        document.getElementById('avgPrice').textContent = this.formatPrice(avgPrice);
    }

    updateResultsCount() {
        const count = this.filteredProducts.length;
        const total = this.allProducts.length;
        const startIndex = (this.currentPage - 1) * this.itemsPerPage + 1;
        const endIndex = Math.min(this.currentPage * this.itemsPerPage, count);
        
        document.getElementById('resultsCount').textContent = 
            `${startIndex.toLocaleString()}-${endIndex.toLocaleString()} of ${count.toLocaleString()} results (${total.toLocaleString()} total)`;
    }
    
    updatePagination() {
        this.totalPages = Math.ceil(this.filteredProducts.length / this.itemsPerPage);
        this.currentPage = Math.min(this.currentPage, this.totalPages);
        this.currentPage = Math.max(1, this.currentPage);
        
        const paginationInfo = document.getElementById('paginationInfo');
        const prevBtn = document.getElementById('prevPage');
        const nextBtn = document.getElementById('nextPage');
        const firstBtn = document.getElementById('firstPage');
        const lastBtn = document.getElementById('lastPage');
        
        // Update pagination info
        paginationInfo.textContent = `Page ${this.currentPage} of ${this.totalPages}`;
        
        // Update button states
        prevBtn.disabled = this.currentPage <= 1;
        nextBtn.disabled = this.currentPage >= this.totalPages;
        firstBtn.disabled = this.currentPage <= 1;
        lastBtn.disabled = this.currentPage >= this.totalPages;
        
        // Update page numbers display
        this.updatePageNumbers();
    }
    
    updatePageNumbers() {
        const pageNumbersContainer = document.getElementById('pageNumbers');
        pageNumbersContainer.innerHTML = '';
        
        const maxVisiblePages = 5;
        let startPage = Math.max(1, this.currentPage - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(this.totalPages, startPage + maxVisiblePages - 1);
        
        if (endPage - startPage + 1 < maxVisiblePages) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }
        
        for (let i = startPage; i <= endPage; i++) {
            const pageBtn = document.createElement('button');
            pageBtn.className = `btn btn-sm ${i === this.currentPage ? 'btn-primary' : 'btn-outline-primary'}`;
            pageBtn.textContent = i;
            pageBtn.addEventListener('click', () => this.goToPage(i));
            pageNumbersContainer.appendChild(pageBtn);
        }
    }
    
    goToPage(page) {
        this.currentPage = page;
        this.updatePagination();
        this.displayProducts();
        this.updateResultsCount();
        
        // Scroll to top of table
        document.getElementById('productsTable').scrollIntoView({ behavior: 'smooth' });
    }
    
    previousPage() {
        if (this.currentPage > 1) {
            this.goToPage(this.currentPage - 1);
        }
    }
    
    nextPage() {
        if (this.currentPage < this.totalPages) {
            this.goToPage(this.currentPage + 1);
        }
    }

    clearAllFilters() {
        document.getElementById('searchInput').value = '';
        document.getElementById('storeFilter').value = '';
        document.getElementById('priceRangeFilter').value = '';
        document.getElementById('metalFilter').value = '';
        document.getElementById('sortBy').value = 'name';
        
        this.applyFilters();
    }

    exportFilteredData() {
        if (this.filteredProducts.length === 0) {
            alert('No products to export. Please adjust your filters.');
            return;
        }
        
        const csv = Papa.unparse(this.filteredProducts);
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `caratlane_filtered_products_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    showLoading(show) {
        const spinner = document.getElementById('loadingSpinner');
        spinner.style.display = show ? 'block' : 'none';
    }

    updateLoadingProgress(current, total) {
        const progressBar = document.getElementById('loadingProgress');
        const loadingText = document.getElementById('loadingText');
        const percentage = Math.round((current / total) * 100);
        
        if (progressBar) {
            progressBar.style.width = `${percentage}%`;
            progressBar.setAttribute('aria-valuenow', percentage);
        }
        
        if (loadingText) {
            loadingText.textContent = `Loading products... (${current}/${total} files) - ${percentage}%`;
        }
    }

    showError(message) {
        // You can implement a proper error display here
        console.error(message);
        alert(message);
    }
}

// Utility function for debouncing
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.productAnalyzer = new ProductAnalyzer();
}); 