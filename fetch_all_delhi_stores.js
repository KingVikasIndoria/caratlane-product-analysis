const fs = require('fs');
const path = require('path');

// Create the output folder
const outputFolder = 'delhi_ncr_region';
if (!fs.existsSync(outputFolder)) {
  fs.mkdirSync(outputFolder);
  console.log(`Created folder: ${outputFolder}`);
}

// Function to extract store info from URL
function extractStoreInfo(url) {
  const match = url.match(/\/stores\/([^\/]+)-(\d+)\/catalog/);
  if (match) {
    const slug = match[1];
    const locationId = parseInt(match[2]);
    const storeName = slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    return { slug, locationId, storeName, url };
  }
  return null;
}

// Function to fetch products for a specific store
async function fetchStoreProducts(storeInfo) {
  const url = 'https://www.caratlane.com/cg/gql';
  const headers = {
    "accept": "application/json, text/plain, */*",
    "accept-language": "en-US,en;q=0.9",
    "authorization": "00c37db56e48dea659f75414336541a0e4ab0c38820497c78337d3f7f995",
    "content-type": "application/json",
    "cookieenabled": "true",
    "cs-request": "true",
    "ib": "false",
    "priority": "u=1, i",
    "sec-ch-ua": "\"Not)A;Brand\";v=\"8\", \"Chromium\";v=\"138\", \"Google Chrome\";v=\"138\"",
    "sec-ch-ua-mobile": "?0",
    "sec-ch-ua-platform": "\"Windows\"",
    "sec-fetch-dest": "empty",
    "sec-fetch-mode": "cors",
    "sec-fetch-site": "same-origin",
    "setsamesite": "true",
    "uniqid": "4059a044mbhu1q3f-1754035137667",
    "x-amzn-trace-id": "uniqid=4059a044mbhu1q3f-1754035137667",
    "x-authorization": "00c37db56e48dea659f75414336541a0e4ab0c38820497c78337d3f7f995",
    "cookie": "x-geo-location=IN; rb_uid=4059a044mbhu1q3f; _gcl_au=1.1.294907198.1749034611; showHighlightForRecentlyViewedStoreLink=true; _fbp=fb.1.1749034623103.255456660244085402; rl_page_init_referrer=RudderEncrypt%3AU2FsdGVkX18JDtmbs5qTbVZ2%2BbNd2F4Dj74mD3iCgrh2dlRPc%2B6WZmEnTJvYVp29; rl_page_init_referring_domain=RudderEncrypt%3AU2FsdGVkX18dlS7YkDLxo1g5OAu6ZfzVurhL6aZGDh18Q1fTGabF4IE9s%2F6zyDdB; anonymousId=2e1ea1d1-e907-446a-8f31-5de4b99075b7; _scid=WPioprj5LayEgZMqoUaYHEwNZCX_zd36; nitrox=efa99bce-af07-46f9-8642-9f218d85f063; biscuit-id=biscuit_12120fd9-14c6-49e1-852e-110277e55e2b; locale=en_IN; frontend=lhociqapmrbbq3nl89ch3q8ib0; show_currency_popup=false; unbxd.userId=uid-1753185842030-29166; ajs_anonymous_id=d2ebe2a7-e56a-4a33-8101-3c8b40c3f530; _gcl_aw=GCL.1753271310.Cj0KCQjwkILEBhDeARIsAL--pjz7lifPo2ZgsPKKr-lTqC-ttHEX6Wpi8AG42tFG7NBC39HoA7mX_1MaArShEALw_wcB; _gcl_gs=2.1.k1$i1753271307$u129562910; utm_campaign=Brand-Caratlane-Top-10-Cities; utm_medium=search_cpc; utm_term=caratlane%20mangalsutra; _sctr=1%7C1753727400000; tourShown=true; _ScCbts=%5B%5D; AMCV_6335ACBE57B1CF5C7F000101%40AdobeOrg=-1124106680%7CMCIDTS%7C20300%7CMCMID%7C41386218384401812293845492911571286763%7CMCAAMLH-1754472913%7C12%7CMCAAMB-1754472913%7CRKhpRz8krg2tLO6pguXWp5olkAcUniQYPHaMWWgdJ3xzPWQmdj0y%7CMCOPTOUT-1753875313s%7CNONE%7CvVersion%7C5.2.0; utm_source=chatgpt.com; __utmz=1.1753869018.5.2.utmcsr=google|utmccn=(organic)|utmcmd=organic|utmctr=(not%20provided); __utma=1.382084283.1749034611.1753869018.1753871484.6; _ga_9HFPFC9CC3=GS2.2.s1753871484$o5$g0$t1753871484$j60$l0$h0; _sp_id.f2af=631836c8ecfbdbbb.1753185842.5.1753871486.1753779234; _ga=GA1.1.382084283.1749034611; moe_uuid=304e0051-d2aa-4de3-adb3-8e224d328650; x-geo-location=IN; BP=eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImVleGJzaW1kb3AyOWs2IiwiZXhwIjoxNzU2NjY0OTk5LCJpYXQiOjE3NTM5OTE3MTUsImF1ZCI6IldlYiIsImlzcyI6IkNhcmF0bGFuZSJ9.bbrPeQKUgyhFZS9mWHsMuPACfAkqzj1OYrfsGivSgvtTCJrYHxbv3Omrws5r6rbmqm95gn5J-X-zpx_-bcpb0HrrGn9h4wO1JFLXPSIFHwIqWztYngTyz1yB53JV5l-9TKPAOP3UUH_yGRBXWo-OzSVf8gEJY4TXDShvhdBS2XoZeT16eppy5Ayhsf77jJFEL4fJ2SHZMZBIskAOYRxuJhH9yzfBN6Pz-V6JSKtwtaGLUhpIf-EgmuGLFwyuOE4J5sWSy4ymmJyv9X5wl2BOhqQ8A82D96A5Xk40WEwl7I5jFwu1j_yaj4ROa_ZwnTd0mElToDSI3eGtzSySYCx2yQ; JCN=00c37db56e48dea659f75414336541a0e4ab0c38820497c78337d3f7f995; vt_bp=true; SABC=default_desktop; LP_PV=P2; _uetsid=a15590606b9611f09cad4b0eefa0061e; _uetvid=adf02b804aaf11f0ba756dd7a34f9230; __rtbh.uid=%7B%22eventType%22%3A%22uid%22%2C%22id%22%3A%224059a044mbhu1q3f%22%2C%22expiryDate%22%3A%222026-07-31T19%3A58%3A42.488Z%22%7D; __rtbh.lid=%7B%22eventType%22%3A%22lid%22%2C%22id%22%3A%22coTfhR0Pzbev2c40gmA6%22%2C%22expiryDate%22%3A%222026-07-31T19%3A58%3A42.488Z%22%7D; rl_group_id=RudderEncrypt%3AU2FsdGVkX1%2B0L2l2fllXzSMFDBmmuHAtRExWL%2BF1A34%3D; rl_group_trait=RudderEncrypt%3AU2FsdGVkX185OdtLx942Y4PETWHH6GgmftnjfHBAysw%3D; rl_anonymous_id=RudderEncrypt%3AU2FsdGVkX1%2BvOUHfPVD0bBMV%2FPpoioDjgLSZVRjpsFQYcTMwu5%2FKb6g1Kk1t%2BUvJ0o3jTAC4wnGHGuxPLqeSRQ%3D%3D; rl_user_id=RudderEncrypt%3AU2FsdGVkX1%2B6qYO%2BQZEMLY2zn5LScoz%2BKaweXDW984KD3COz%2BSGn5LodyIezHFrs3Oj34NP4kSuZ7EZ9GStzwQ%3D%3D; rl_trait=RudderEncrypt%3AU2FsdGVkX1%2F30E45FrIspO1NsufPvyBdZGsmSTWRMIHj0HdMrspp8uM48J9hICvRDv%2F2pVgRc2gFm%2FR1FNGVF3ppj5AaF2m6P0TX47KUNb%2FqRm45zx%2FmTj37m4pvzAuo8oqpa%2Bzl8TXFTZpNnR3g%2BvVtfwNLgImNlszm6FJ757oaW0VflL8FMm6V2Hj5jeo%2BGV5kK1u1AJ6rnPoWvmHyj429x50pUrG3Zh79jkTVIFrpMsQBCjTMg5OQyLV7iojtGBUbDAXiXwKIfCBY%2BN6C%2BpBNC7tG%2BYazsjwZ9RVnKLs0NZGiksIpQNyZoHObg1ON%2FYeeUSEsXVttrbAb1SXu3iaVdYg2NV6YGqSnrtJ56%2B%2BtIsdv8UGT48x3f11HtDyLruxIyHuBorXfXRbm00W7aSo9HEcm2I16pmmX8SUWifjQSc1iQteqBwbn279EJ5giPzUx%2BuDgxr7wkHQriQtjzozWeOAmUoNboUtwZpry%2F9mBzEfCTLTFuDzS8UOKdlt9kNyN7CRxo%2BmANDHUIUKF%2BFJrRJgE92ZBANZfbBwZDUrEWFVgwltoFcyF61K%2BHYmadnzMHP0%2FjbvNkcVsJ2qem4vrlBUBVLsfEle8LHR2Y1vnNodZjZ5F3zKPItk2ZmOpkKv0MBGXP78lspHG8XHqefykFhLvAioymV0GqEZtdUV1gwKnvT1yVi%2FbBJ6Rvai3iL%2FtOrysbW3xIzwl0QbDjvLXq5WZO96JD7Oq3ian1BvCPZTAWwROYQxILD8RodZ0hPv9825ADqaMKbIF1z5HZXIzOKTUsT3gyi5Mj5UekRBTq8aC%2Fg7dKS077Wtgxv%2FqbDvmOsJfOAs5XxTTDRu%2BQPwv9Mz7%2FtwK0qTda%2FhfdsHivdtj7pRIeDzlePqwM1A3TE8TqL8tdpFAVe7rKdqW4XgMASaSELM6YBScR66w1C%2FVOLjY6saufTctitkJs2rLaCzPCXFwgD514v5AHtYkvlGUj2A2qqGkzpe%2BdNivmXjjYRce7Tb5IswGUwiEj10xzpQ962g7RYZcOdDoJH59qaiRADLh2NEPzEKYJZXQTTe40SWIkMsbrrrM7GzTZKJolJKDjprl8L8WPY5bJhRYAXmOP2F1ymfNfZzePcMePmFoYpUwoEdj322TQMVrUNkhZgzu6ncLZ745cQffnk8m0txOO0CguJDJUkkVd0NbkWOWndeQYQTZaobUWcjC8SFPRxaSJeaga1Sr3o7gnzt1PVaHsrGcsc4GazJfpIv5W4Y%3D; _ga_26QWVK2NED=GS2.1.s1753991713$o42$g1$t1753991923$j48$l0$h1708095075; rl_session=RudderEncrypt%3AU2FsdGVkX19OSSCpVvfKZj6kJhpWEhLiShr0i0IH5URy%2BnWvwSRvNVUBAEXhb8UXQ8MdjX2CFBEbw4hx3n4iDvpSUiNgFM%2B9blEqSgtnZ52WWYuEqcAWwVOA5ihKSh9eESLBdrlZisXMm%2BlF98EduA%3D%3D; _scid_r=anioprj5LayEgZMqoUaYHEwNZCX_zd36bD6lvg; _clck=ukjvi%7C2%7Cfy3%7C0%7C1981; _clsk=1pbg2jz%7C1754035136576%7C1%7C0%7Cn.clarity.ms%2Fcollect",
    "Referer": storeInfo.url
  };

  let allProducts = [];
  let offset = 0;
  const limit = 250;
  let hasNextPage = true;

  console.log(`\n🔄 Starting to fetch products from: ${storeInfo.storeName} (${storeInfo.locationId})`);

  while (hasNextPage) {
    const body = JSON.stringify({
      query: `{
        getProducts(url: "/stores/${storeInfo.slug}-${storeInfo.locationId}/catalog", category: "jewellery", limit: ${limit}, offset: ${offset}, filter: [762], location_id: [${storeInfo.locationId}], real_tah_locn_ids: [], virtual_tah_subcity_ids: [], visibility: caratlane, mad_uuid: "cookies-disabled", sku_rank: false) {
          count
          sku_rank
          products {
            purity
            metal_color
            diamond_type
            real_tah_locn_ids
            virtual_tah_subcity_ids
            name
            sku
            default_size: size
            brand
            description
            price
            special_price
            formatted_price
            formatted_special_price
            try_at_home
            tah_live
            out_of_stock
            offer {
              from
              to
              text
            }
            product_states
            collections
            product_type
            url
            category
            material
            metal
            media {
              url
              type
            }
            customize {
              availability
              sections {
                id
                selected
                enabled
                heading
                options {
                  id
                  title_1
                  title_2
                  color_code
                  title_1_conv
                }
              }
              next_options
              next_options_app
            }
            inventory
            erp_sku
            vendor
            size
            mto_shipping_days
            engraving_options
          }
          has_next_page
        }
      }`,
      variables: {}
    });

    try {
      console.log(`  📥 Fetching products ${offset + 1} to ${offset + limit}...`);
      const response = await fetch(url, {
        method: 'POST',
        headers,
        body,
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      const result = data.data.getProducts;
      const products = result.products;
      
      if (products && products.length > 0) {
        allProducts = allProducts.concat(products);
        console.log(`  ✅ Fetched ${products.length} products. Total so far: ${allProducts.length}`);
      } else {
        console.log('  ⚠️  No more products found.');
        break;
      }
      
      hasNextPage = result.has_next_page;
      offset += limit;
      
      // Add a small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 1000));
      
    } catch (err) {
      console.error(`  ❌ Error fetching products: ${err.message}`);
      break;
    }
  }

  // Write products to CSV
  if (allProducts.length > 0) {
    const headersCsv = [
      'name','sku','brand','description','price','special_price','formatted_price','formatted_special_price','try_at_home','tah_live','out_of_stock','product_states','collections','product_type','url','category','material','metal','size','purity','metal_color','diamond_type','real_tah_locn_ids','virtual_tah_subcity_ids','offer','media','customize','inventory','erp_sku','vendor','mto_shipping_days','engraving_options'
    ];
    let csv = headersCsv.join(',') + '\n';
    for (const p of allProducts) {
      const row = [
        p.name, p.sku, p.brand, p.description, p.price, p.special_price, p.formatted_price, p.formatted_special_price, p.try_at_home, p.tah_live, p.out_of_stock, JSON.stringify(p.product_states), JSON.stringify(p.collections), p.product_type, p.url, p.category, p.material, p.metal, p.size, p.purity, p.metal_color, p.diamond_type, JSON.stringify(p.real_tah_locn_ids), JSON.stringify(p.virtual_tah_subcity_ids), JSON.stringify(p.offer), JSON.stringify(p.media), JSON.stringify(p.customize), p.inventory, p.erp_sku, p.vendor, p.mto_shipping_days, JSON.stringify(p.engraving_options)
      ].map(x => '"' + String(x ?? '').replace(/"/g, '""') + '"').join(',');
      csv += row + '\n';
    }
    
    const filename = `${storeInfo.storeName.replace(/\s+/g, '_')}_${storeInfo.locationId}.csv`;
    const filepath = path.join(outputFolder, filename);
    fs.writeFileSync(filepath, csv);
    console.log(`  💾 Successfully exported ${allProducts.length} products to ${filename}`);
    return { success: true, count: allProducts.length, filename };
  } else {
    console.log('  ⚠️  No products found to export.');
    return { success: false, count: 0, filename: null };
  }
}

// Main function to process all stores
async function fetchAllDelhiStores() {
  try {
    // Read URLs from file
    const urls = fs.readFileSync('delhi_ncr_store_urls.txt', 'utf8')
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0);

    console.log(`📋 Found ${urls.length} store URLs to process`);
    
    const results = [];
    
    // Process each store
    for (let i = 0; i < urls.length; i++) {
      const url = urls[i];
      console.log(`\n${'='.repeat(60)}`);
      console.log(`🏪 Processing store ${i + 1}/${urls.length}: ${url}`);
      
      const storeInfo = extractStoreInfo(url);
      if (!storeInfo) {
        console.log(`❌ Could not extract store info from URL: ${url}`);
        continue;
      }
      
      const result = await fetchStoreProducts(storeInfo);
      results.push({
        store: storeInfo.storeName,
        locationId: storeInfo.locationId,
        url: url,
        ...result
      });
      
      // Add delay between stores to avoid rate limiting
      if (i < urls.length - 1) {
        console.log('⏳ Waiting 3 seconds before next store...');
        await new Promise(resolve => setTimeout(resolve, 3000));
      }
    }
    
    // Summary
    console.log(`\n${'='.repeat(60)}`);
    console.log('📊 SUMMARY:');
    console.log(`${'='.repeat(60)}`);
    
    let totalProducts = 0;
    let successfulStores = 0;
    
    results.forEach((result, index) => {
      if (result.success) {
        console.log(`✅ ${index + 1}. ${result.store} (${result.locationId}): ${result.count} products → ${result.filename}`);
        totalProducts += result.count;
        successfulStores++;
      } else {
        console.log(`❌ ${index + 1}. ${result.store} (${result.locationId}): Failed`);
      }
    });
    
    console.log(`\n🎉 COMPLETED: ${successfulStores}/${urls.length} stores processed successfully`);
    console.log(`📦 Total products: ${totalProducts.toLocaleString()}`);
    console.log(`📁 Output folder: ${outputFolder}/`);
    
  } catch (error) {
    console.error('❌ Error in main process:', error.message);
  }
}

// Run the script
fetchAllDelhiStores(); 