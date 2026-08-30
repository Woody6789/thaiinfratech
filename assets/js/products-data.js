/**
 * Thaiinfratech — Products Data Loader
 * โหลดข้อมูลสินค้าจาก _data/products/*.json (จัดการโดย Decap CMS)
 * ถ้าโหลดไม่สำเร็จ จะ fallback ไปใช้ข้อมูล hardcode
 */

// ---- Product IDs ทั้งหมด (sync กับไฟล์ใน _data/products/) ----
const PRODUCT_IDS = [
  'SRV001','SRV002','SRV003',
  'SW001','SW002','SW003',
  'RT001','RT002',
  'FW001','FW002','FW003',
  'UPS001','UPS002',
  'STR001','STR002','STR003'
];

// ---- โหลด JSON files และแปลง specs array → object ----
async function loadProductsFromCMS() {
  const results = await Promise.all(
    PRODUCT_IDS.map(id =>
      fetch(`/_data/products/${id}.json`)
        .then(r => r.ok ? r.json() : null)
        .catch(() => null)
    )
  );
  return results
    .filter(Boolean)
    .map(p => ({
      ...p,
      // CMS เก็บ specs เป็น array [{key,value}] → แปลงเป็น object
      specs: Array.isArray(p.specs)
        ? p.specs.reduce((acc, s) => { acc[s.key] = s.value; return acc; }, {})
        : (p.specs || {})
    }));
}

// ---- โหลด site settings ----
async function loadSettings() {
  const [general, hero, promo] = await Promise.all([
    fetch('/_data/settings/general.json').then(r => r.ok ? r.json() : {}).catch(() => ({})),
    fetch('/_data/settings/hero.json').then(r => r.ok ? r.json() : {}).catch(() => ({})),
    fetch('/_data/settings/promo.json').then(r => r.ok ? r.json() : {}).catch(() => ({})),
  ]);
  return { general, hero, promo };
}

// ---- Category metadata ----
const CATEGORY_META = [
  { id: "server",   name: "Server",         icon: "server",   color: "#00d4ff" },
  { id: "switch",   name: "Network Switch", icon: "switch",   color: "#39ff14" },
  { id: "router",   name: "Router",         icon: "router",   color: "#00d4ff" },
  { id: "firewall", name: "Firewall",       icon: "shield",   color: "#ff6b35" },
  { id: "ups",      name: "UPS",            icon: "battery",  color: "#f59e0b" },
  { id: "storage",  name: "Storage / NAS",  icon: "database", color: "#7c3aed" }
];

// ---- Helper functions ----
function getProductById(id)        { return window.PRODUCTS?.find(p => p.id === id); }
function getProductsByCategory(cat){ return window.PRODUCTS?.filter(p => p.category === cat) || []; }
function getFeaturedProducts(n=8)  { return window.PRODUCTS?.filter(p => p.badge === "hot" || p.badge === "new").slice(0,n) || []; }
function formatPrice(n)            { return "฿" + n.toLocaleString("th-TH"); }

// ---- Product Card Template ----
function renderProductCard(p) {
  const discount = p.originalPrice > p.price
    ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
  const badgeMap   = { hot: 'badge-hot', new: 'badge-new', sale: 'badge-sale' };
  const badgeLabel = { hot: 'HOT', new: 'NEW', sale: `- ${discount}%` };
  const stars = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5 - Math.round(p.rating));
  return `
  <div class="card product-card animate-on-scroll">
    <div class="product-img-wrap">
      ${p.badge ? `<span class="badge ${badgeMap[p.badge]}" style="position:absolute;top:10px;left:10px;z-index:2;">${badgeLabel[p.badge]}</span>` : ''}
      ${!p.inStock ? `<div style="position:absolute;inset:0;background:rgba(0,0,0,0.55);z-index:3;display:flex;align-items:center;justify-content:center;"><span class="badge badge-stock-out">สินค้าหมด</span></div>` : ''}
      <img src="${p.image}" alt="${p.name}" loading="lazy">
      <div class="product-actions">
        <button class="product-action-btn" data-wishlist-id="${p.id}" title="เพิ่มลง Wishlist">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
        <button class="product-action-btn" onclick="addToCompare('${p.id}')" title="เพิ่มลง Compare">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>
        </button>
        <a href="product-detail.html?id=${p.id}" class="product-action-btn" title="ดูรายละเอียด">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
        </a>
      </div>
    </div>
    <div class="product-body">
      <div class="product-brand">${p.brand}</div>
      <a href="product-detail.html?id=${p.id}" style="text-decoration:none;">
        <div class="product-name">${p.name}</div>
      </a>
      <div class="product-rating">
        <span style="color:var(--warning);">${stars}</span>
        <span>(${p.reviews})</span>
      </div>
      <div style="display:flex;align-items:baseline;gap:6px;margin-bottom:12px;">
        <span class="product-price">${formatPrice(p.price)}</span>
        ${p.originalPrice > p.price ? `<span class="product-price-original">${formatPrice(p.originalPrice)}</span>` : ''}
      </div>
      ${p.inStock
        ? `<button class="btn btn-primary" style="width:100%;justify-content:center;"
              onclick="if(typeof Snipcart!=='undefined'){Snipcart.api.cart.items.add({id:'${p.id}',name:'${p.name.replace(/'/g,"\\'")}',price:${p.price},url:'product-detail.html?id=${p.id}',description:'',image:'${p.image}',quantity:1});showToast('เพิ่มลงตะกร้าแล้ว 🛒','success');}else{showToast('กำลังโหลด Cart...','info');}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              เพิ่มลงตะกร้า
           </button>`
        : `<button class="btn btn-ghost" style="width:100%;justify-content:center;" disabled>สินค้าหมด</button>`
      }
    </div>
  </div>`;
}

// ---- Bootstrap: โหลดข้อมูลแล้ว expose เป็น global ----
// ใช้ Promise เก็บไว้ให้ทุกหน้าใช้ร่วมกัน
window.SITE_DATA_READY = (async () => {
  try {
    const products = await loadProductsFromCMS();
    if (products.length > 0) {
      window.PRODUCTS = products;
    } else {
      throw new Error('CMS returned 0 products');
    }
  } catch (e) {
    // Fallback: ถ้า fetch ไม่ได้ (เช่นเปิดจาก file://) ใช้ PRODUCTS ที่ hardcode ไว้
    if (!window.PRODUCTS || window.PRODUCTS.length === 0) {
      console.warn('CMS load failed, using fallback data:', e.message);
      window.PRODUCTS = PRODUCTS_FALLBACK;
    }
  }

  // สร้าง CATEGORIES จาก PRODUCTS จริง
  window.CATEGORIES = CATEGORY_META.map(cat => ({
    ...cat,
    count: window.PRODUCTS.filter(p => p.category === cat.id).length
  }));
  window.BRANDS = [...new Set(window.PRODUCTS.map(p => p.brand))];

  return { products: window.PRODUCTS, categories: window.CATEGORIES };
})();

// ---- Fallback data (ใช้เมื่อ fetch ไม่ได้) ----
const PRODUCTS_FALLBACK = [
  { id:"SRV001", name:"HPE ProLiant DL380 Gen10 Plus", brand:"HPE", category:"server", subCategory:"Rack Server", price:189000, originalPrice:215000, image:"https://placehold.co/400x400/16162a/00d4ff?text=HPE+DL380", badge:"hot", inStock:true, rating:4.8, reviews:24, description:"เซิร์ฟเวอร์ระดับ Enterprise 2U Rack", specs:{"CPU":"Intel Xeon Silver 4310","RAM":"32GB DDR4-3200 ECC","Warranty":"3 Years NBD On-site"} },
  { id:"SRV002", name:"Dell PowerEdge R750 Rack Server", brand:"Dell EMC", category:"server", subCategory:"Rack Server", price:225000, originalPrice:225000, image:"https://placehold.co/400x400/16162a/00d4ff?text=Dell+R750", badge:"new", inStock:true, rating:4.7, reviews:18, description:"Rack Server 2U รุ่นล่าสุดจาก Dell EMC", specs:{"CPU":"Intel Xeon Gold 5318Y","RAM":"64GB DDR4-3200 ECC","Warranty":"3 Years ProSupport"} },
  { id:"SW001", name:"Cisco Catalyst 9300-48P PoE+ Switch", brand:"Cisco", category:"switch", subCategory:"Managed Switch", price:145000, originalPrice:158000, image:"https://placehold.co/400x400/16162a/39ff14?text=Cisco+C9300", badge:"hot", inStock:true, rating:4.9, reviews:42, description:"Stackable Access Layer Switch", specs:{"Ports":"48x 1G RJ45 PoE+","Throughput":"176 Gbps","Warranty":"Lifetime Limited"} },
  { id:"FW001", name:"Fortinet FortiGate 100F NGFW", brand:"Fortinet", category:"firewall", subCategory:"NGFW", price:118000, originalPrice:135000, image:"https://placehold.co/400x400/16162a/ff6b35?text=FortiGate+100F", badge:"hot", inStock:true, rating:4.9, reviews:56, description:"Next-Generation Firewall ระดับ Enterprise", specs:{"Firewall Throughput":"20 Gbps","Warranty":"1 Year FortiCare"} },
  { id:"UPS001", name:"APC Smart-UPS 3000VA Online", brand:"APC", category:"ups", subCategory:"Online Double Conversion", price:45000, originalPrice:52000, image:"https://placehold.co/400x400/16162a/f59e0b?text=APC+SUA3000", badge:"sale", inStock:true, rating:4.7, reviews:67, description:"UPS Online Double Conversion 3000VA", specs:{"VA/W":"3000VA / 2700W","Warranty":"2 Years"} },
  { id:"STR001", name:"Synology RackStation RS4021xs+ NAS", brand:"Synology", category:"storage", subCategory:"NAS", price:165000, originalPrice:180000, image:"https://placehold.co/400x400/16162a/7c3aed?text=Synology+RS4021", badge:"hot", inStock:true, rating:4.9, reviews:38, description:"High-performance NAS ระดับ Enterprise 12-bay", specs:{"Drive Bays":"12x 3.5\" SATA","Warranty":"5 Years"} }
];
