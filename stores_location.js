async function getStoreLocationDetails() {
  try {
    console.log('🔍 Fetching store location details...');
    
         const response = await fetch("https://www.caratlane.com/cg/capi/v2/common/get_store_and_location_details.json?pincode=121102&_t=" + Date.now(), {
      "headers": {
        "accept": "application/json, text/plain, */*",
        "accept-language": "en-US,en;q=0.9",
        "authorization": "fb810032f261c577f391d33af68f3b90ca68861284568bf3fa5fe94cad7c",
        "cookieenabled": "true",
        "cs-request": "true",
        "ib": "false",
        // Removed if-none-match to avoid 304 responses
        "priority": "u=1, i",
        "sec-ch-ua": "\"Not)A;Brand\";v=\"8\", \"Chromium\";v=\"138\", \"Google Chrome\";v=\"138\"",
        "sec-ch-ua-mobile": "?0",
        "sec-ch-ua-platform": "\"Windows\"",
        "sec-fetch-dest": "empty",
        "sec-fetch-mode": "cors",
        "sec-fetch-site": "same-origin",
        "setsamesite": "true",
        "uniqid": "4059a044mbhu1q3f-1753959186928",
        "x-amzn-trace-id": "uniqid=4059a044mbhu1q3f-1753959186928",
        "x-authorization": "fb810032f261c577f391d33af68f3b90ca68861284568bf3fa5fe94cad7c",
        "cookie": "rb_uid=4059a044mbhu1q3f; _gcl_au=1.1.294907198.1749034611; showHighlightForRecentlyViewedStoreLink=true; _fbp=fb.1.1749034623103.255456660244085402; rl_page_init_referrer=RudderEncrypt%3AU2FsdGVkX18JDtmbs5qTbVZ2%2BbNd2F4Dj74mD3iCgrh2dlRPc%2B6WZmEnTJvYVp29; rl_page_init_referring_domain=RudderEncrypt%3AU2FsdGVkX18dlS7YkDLxo1g5OAu6ZfzVurhL6aZGDh18Q1fTGabF4IE9s%2F6zyDdB; anonymousId=2e1ea1d1-e907-446a-8f31-5de4b99075b7; _scid=WPioprj5LayEgZMqoUaYHEwNZCX_zd36; nitrox=efa99bce-af07-46f9-8642-9f218d85f063; biscuit-id=biscuit_12120fd9-14c6-49e1-852e-110277e55e2b; locale=en_IN; frontend=lhociqapmrbbq3nl89ch3q8ib0; show_currency_popup=false; unbxd.userId=uid-1753185842030-29166; ajs_anonymous_id=d2ebe2a7-e56a-4a33-8101-3c8b40c3f530; _gcl_aw=GCL.1753271310.Cj0KCQjwkILEBhDeARIsAL--pjz7lifPo2ZgsPKKr-lTqC-ttHEX6Wpi8AG42tFG7NBC39HoA7mX_1MaArShEALw_wcB; _gcl_gs=2.1.k1$i1753271307$u129562910; utm_campaign=Brand-Caratlane-Top-10-Cities; utm_medium=search_cpc; utm_term=caratlane%20mangalsutra; _sctr=1%7C1753727400000; tourShown=true; _ScCbts=%5B%5D; AMCV_6335ACBE57B1CF5C7F000101%40AdobeOrg=-1124106680%7CMCIDTS%7C20300%7CMCMID%7C41386218384401812293845492911571286763%7CMCAAMLH-1754472913%7C12%7CMCAAMB-1754472913%7CRKhpRz8krg2tLO6pguXWp5olkAcUniQYPHaMWWgdJ3xzPWQmdj0y%7CMCOPTOUT-1753875313s%7CNONE%7CvVersion%7C5.2.0; utm_source=chatgpt.com; __utmz=1.1753869018.5.2.utmcsr=google|utmccn=(organic)|utmcmd=organic|utmctr=(not%20provided); __utma=1.382084283.1749034611.1753869018.1753871484.6; _ga_9HFPFC9CC3=GS2.2.s1753871484$o5$g0$t1753871484$j60$l0$h0; _sp_id.f2af=631836c8ecfbdbbb.1753185842.5.1753871486.1753779234; _ga=GA1.1.382084283.1749034611; BP=eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImVleGJzaW1kb3AyOWs2IiwiZXhwIjoxNzU2NTc4NTk5LCJpYXQiOjE3NTM5NDUxNTAsImF1ZCI6IldlYiIsImlzcyI6IkNhcmF0bGFuZSJ9.pEhn1Lqz9XT93mEdtvOPuwDysiz3q401w97H_XK_VkYVlF65nb5vGBhIj5UZK-MrCn1iCbSvtpynbrNQ2SLNMNfiiWNllb_c3NuzMUEnLTcTySMTaxT68jIYXCzQE_PuTs8BVKJ-LgB3hNEJNjQaOhGnsDBF-rkl40RsLIi72eH7z1q1uoWRHwTRt200ON2BPkrErQRfYl8HDvpyeEw9e-BmS_MNDYm53xaBgpMUJ7lNYwOMPoF7Zt8YuqDsJafAdaSeoTkYeJzDmncEQ_Tni_ALyA7K9NMdOlwFMkRp7YDfhd2deI-WBg9q8fzd1mXy-pWvEBM89BZEPKuTKCXqrw; JCN=fb810032f261c577f391d33af68f3b90ca68861284568bf3fa5fe94cad7c; vt_bp=true; _clck=ukjvi%7C2%7Cfy2%7C0%7C1981; moe_uuid=304e0051-d2aa-4de3-adb3-8e224d328650; SABC=default_desktop; LP_PV=P1; __rtbh.uid=%7B%22eventType%22%3A%22uid%22%2C%22id%22%3A%224059a044mbhu1q3f%22%2C%22expiryDate%22%3A%222026-07-31T09%3A45%3A41.259Z%22%7D; __rtbh.lid=%7B%22eventType%22%3A%22lid%22%2C%22id%22%3A%22coTfhR0Pzbev2c40gmA6%22%2C%22expiryDate%22%3A%222026-07-31T09%3A45%3A41.259Z%22%7D; rl_group_id=RudderEncrypt%3AU2FsdGVkX19vqCa9U6s3T7jcluIJdqkFhUAOrpDsWzY%3D; rl_group_trait=RudderEncrypt%3AU2FsdGVkX19%2FxK4Fw6gUq5vcqd0ELYJxnsMv9OYfdws%3D; rl_anonymous_id=RudderEncrypt%3AU2FsdGVkX1%2Bv8AcofL13iRaBmz9Gfkx61fzJlhlDZRgWG3NEon8MPPggFnxsaEsDaIi8Lr4FmQ9fMt3JWsyq5w%3D%3D; rl_user_id=RudderEncrypt%3AU2FsdGVkX19%2BdJQj3bGszNk45eqFI3CKSxuH8eqmh8bD0wu1uGsBT6BpNrGfwJbsBv2Ci49%2B%2BdYhSA%2BYWskB%2Bg%3D%3D; rl_trait=RudderEncrypt%3AU2FsdGVkX1%2FbDAZ%2Bb2b657xeHnpdsg0vHWanwIXBnuLPitCSHITVEKAK0dozoXu%2BniyOcQnNGleMlP4VHIzooMHbDLMU58Ut24lD4n5IErAmMHItliYoUVsKxYMny5lOTOGI8usoQsC6tX4SHHv%2BUKDx8wrpcjycdjB3uEcRVszxmx1xC8x7RWDXmEzsPTXuHUkv%2FpZkZjOMEL27J9X2IwCtWCoSnBWSR%2Bkz8sGG0LnYMm8OGLw%2FPJvPNMXaZRPzYcYKCIF5vWa8AXv13Ss0WE2L%2BUxgxK9lPT6Cja5v%2F3ZDNM%2FMilLfBUBYb75k0cPdJ5lyuNpqRGxHfofw%2BxGbWd75MRvnEFj2HEL%2BrThyYHGA%2FrZhPdrsz2qIJTQReG%2FgJ5CD%2FVG94GivZ0NbeT4VYBIH%2FmS%2Bay05gfMMouIJhKQP9Q2w9gSyk%2FOsxpSW7XYmpR4AssdDfZnhmhvo1D1nt%2BzKFqnsQJ3SEy%2FwarS01jS5R2gCJnfRnoRlD9lSAcqEJs%2BQkZRdWRg%2FNcWv7Y9FDfSlpA4KmpFDMTWYO25H2lCwaRLlgHNa82lLk0JmwfvRcc%2BmS%2BIndbKNyn73SfvdVFagAZfjSLUHRL5aZ3PV5qdfzBAiJ1x6ZqW1I9zWmGmpEBOq3FhGflIovz0jV95Ud5EVnSPjqpmL8ArBIRFRv0d1fnIPiqdKfpLTEp7EsJJaN7fkd3CCFWh7LpXx3dAluV1du4hZrgAXaLkYyuFtl2TJckELYrfKIMnZCr5Au6AaqhHCtHsONHNpF98R49Qoivg2qpEu69haUekhHWzeqzLSvjILE19czBM3%2FaiZFBKnNaK6IL0KdYPrIYLn6fn%2BTem%2FrjhBKahVDREO1ftgvCd03J1w6sxg1aHjcL5YphFOzquWHs51%2BVuwZtdGrRao0BgPq2emVQQ%2BUmZtlUksNG3sGn1du65ur7r9yDLT0tYNEejFC2nFPbjn9SMmvBGCh4rBJ1G8K6JKLrcXsa4gpBPZ3yaUeFsnJnT1%2FAiNpWS9odWEGrblyA6plZGN2JVEUVJoeVTpHABPVINQWmjawIzwtNWM9BQ1waiCaJJqx8lPVgK29uWlaCLL%2Fl5k%2BTMxFUgOJGZ%2BfFdA6c1x7iWzl4wJ8Le72a2GshzUCJcR35dthFKDt0GN%2FA3wcYYiAzjYgT3lLh5KtJqEsaEcZUPlSrK7kVucSZSj4Ohsj7buzebasaI%2F%2BS%2Fs1pCrvoFXhgzBpKTNiFTd4o%2B2dumqio%2FuKxY%3D; _scid_r=b3ioprj5LayEgZMqoUaYHEwNZCX_zd36bD6lpA; rl_session=RudderEncrypt%3AU2FsdGVkX1%2FELs31QndMD%2Bme4sLuIKHKnvhVRFpqhiSei33TzIUr4uhFDEg7L6%2BDJf%2F2RDk1iIZFSk08EGrE1hhlaJeTUIzBSz859F1CSg3FxNA8T89KwGzyGaFi3xS5xbTlFobNVixyFpRqaTgqQg%3D%3D; _uetsid=a15590606b9611f09cad4b0eefa0061e; _uetvid=adf02b804aaf11f0ba756dd7a34f9230; _clsk=ll7kte%7C1753959164195%7C3%7C0%7Cn.clarity.ms%2Fcollect; dicbo_id=%7B%22dicbo_fetch%22%3A1753959185733%7D; _ga_26QWVK2NED=GS2.1.s1753959165$o40$g1$t1753959185$j40$l0$h2058382012",
        "Referer": "https://www.caratlane.com/stores/gold-souk-mall-gurugram-58/catalog"
      },
      "method": "GET"
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('✅ Successfully fetched store location details');
    console.log('📊 Response data:');
    console.log(JSON.stringify(data, null, 2));
    
    return data;
    
  } catch (error) {
    console.log('❌ Error fetching store location details:', error.message);
    return null;
  }
}

// Run the function
getStoreLocationDetails().then(result => {
  if (result) {
    console.log('\n🎉 Store location details fetched successfully!');
  } else {
    console.log('\n❌ Failed to fetch store location details');
  }
}).catch(error => {
  console.error('❌ Script failed:', error);
});