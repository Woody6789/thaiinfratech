/**
 * Thaiinfratech — IT Infrastructure Products Data
 * Reference: tecnomicsystem.com — Enterprise/SMB IT Products
 */
const PRODUCTS = [
  // ============ SERVER ============
  {
    id: "SRV001",
    name: "HPE ProLiant DL380 Gen10 Plus",
    brand: "HPE",
    category: "server",
    subCategory: "Rack Server",
    price: 189000,
    originalPrice: 215000,
    image: "https://placehold.co/400x400/16162a/00d4ff?text=HPE+DL380",
    badge: "hot",
    inStock: true,
    rating: 4.8,
    reviews: 24,
    description: "เซิร์ฟเวอร์ระดับ Enterprise 2U Rack ประสิทธิภาพสูง รองรับ Intel Xeon Scalable Gen3, หน่วยความจำสูงสุด 8TB DDR4, ความน่าเชื่อถือสูงสำหรับ Workload สำคัญ",
    specs: {
      "CPU": "Intel Xeon Silver 4310 (2.1GHz, 12C/24T)",
      "RAM": "32GB DDR4-3200 ECC (ขยายได้สูงสุด 8TB)",
      "Storage": "480GB SAS SSD + 4x Hot-swap Bay",
      "Network": "4x 1GbE + 2x 10GbE FlexibleLOM",
      "Power": "800W Platinum Hot-plug Redundant",
      "Form Factor": "2U Rack",
      "Warranty": "3 Years NBD On-site"
    }
  },
  {
    id: "SRV002",
    name: "Dell PowerEdge R750 Rack Server",
    brand: "Dell EMC",
    category: "server",
    subCategory: "Rack Server",
    price: 225000,
    originalPrice: 225000,
    image: "https://placehold.co/400x400/16162a/00d4ff?text=Dell+R750",
    badge: "new",
    inStock: true,
    rating: 4.7,
    reviews: 18,
    description: "Rack Server 2U รุ่นล่าสุดจาก Dell EMC รองรับ Intel Xeon Scalable 3rd Gen พร้อม PCIe Gen4 และ iDRAC9 management",
    specs: {
      "CPU": "Intel Xeon Gold 5318Y (2.1GHz, 24C/48T)",
      "RAM": "64GB DDR4-3200 ECC RDIMM",
      "Storage": "2x 960GB SATA SSD RAID 1",
      "Network": "2x 10GbE + 2x 1GbE OCP 3.0",
      "Power": "1100W Titanium Redundant",
      "Form Factor": "2U Rack",
      "Warranty": "3 Years ProSupport"
    }
  },
  {
    id: "SRV003",
    name: "HPE ProLiant ML350 Gen10 Tower Server",
    brand: "HPE",
    category: "server",
    subCategory: "Tower Server",
    price: 98000,
    originalPrice: 112000,
    image: "https://placehold.co/400x400/16162a/00d4ff?text=HPE+ML350",
    badge: "sale",
    inStock: true,
    rating: 4.5,
    reviews: 31,
    description: "Tower Server ขนาดกะทัดรัด เหมาะสำหรับ SMB ที่ต้องการประสิทธิภาพสูงโดยไม่ต้องมี Data Center",
    specs: {
      "CPU": "Intel Xeon Silver 4214R (2.4GHz, 12C/24T)",
      "RAM": "16GB DDR4-2933 ECC RDIMM",
      "Storage": "1TB SATA HDD + 8x Bay",
      "Network": "4x 1GbE Embedded",
      "Power": "800W Platinum",
      "Form Factor": "Tower (4U convertible)",
      "Warranty": "3 Years NBD On-site"
    }
  },

  // ============ NETWORK SWITCH ============
  {
    id: "SW001",
    name: "Cisco Catalyst 9300-48P PoE+ Switch",
    brand: "Cisco",
    category: "switch",
    subCategory: "Managed Switch",
    price: 145000,
    originalPrice: 158000,
    image: "https://placehold.co/400x400/16162a/39ff14?text=Cisco+C9300",
    badge: "hot",
    inStock: true,
    rating: 4.9,
    reviews: 42,
    description: "Stackable Access Layer Switch ระดับ Enterprise รองรับ 48 พอร์ต PoE+ 740W พร้อม 4x 1G/10G Uplink และ Cisco DNA Center",
    specs: {
      "Ports": "48x 1G RJ45 PoE+ + 4x 10G SFP+",
      "PoE Budget": "740W total",
      "Throughput": "176 Gbps",
      "MAC Table": "32,000 entries",
      "VLAN": "4094 VLANs",
      "Stacking": "StackWise-320 (up to 8 units)",
      "Warranty": "Lifetime Limited"
    }
  },
  {
    id: "SW002",
    name: "Ubiquiti UniFi Switch Enterprise 24 PoE",
    brand: "Ubiquiti",
    category: "switch",
    subCategory: "PoE Switch",
    price: 38500,
    originalPrice: 42000,
    image: "https://placehold.co/400x400/16162a/39ff14?text=UniFi+USW-E24",
    badge: "sale",
    inStock: true,
    rating: 4.6,
    reviews: 87,
    description: "Managed PoE Switch สำหรับ SMB รองรับ 24 พอร์ต PoE++ พร้อม 2x 25G SFP28 Uplink จัดการผ่าน UniFi Controller",
    specs: {
      "Ports": "24x 2.5G RJ45 PoE++ + 2x 25G SFP28",
      "PoE Budget": "400W total",
      "Throughput": "110 Gbps",
      "Layer": "Layer 2/3",
      "Management": "UniFi Network Controller",
      "Mounting": "1U Rack",
      "Warranty": "1 Year"
    }
  },
  {
    id: "SW003",
    name: "Aruba 2930F 48G PoE+ 4SFP+",
    brand: "Aruba",
    category: "switch",
    subCategory: "Managed Switch",
    price: 62000,
    originalPrice: 62000,
    image: "https://placehold.co/400x400/16162a/39ff14?text=Aruba+2930F",
    badge: "new",
    inStock: false,
    rating: 4.7,
    reviews: 19,
    description: "Enterprise Access Layer Switch จาก Aruba (HPE) รองรับ Dynamic Segmentation และ AOS-S firmware",
    specs: {
      "Ports": "48x 1G RJ45 PoE+ + 4x 10G SFP+",
      "PoE Budget": "370W total",
      "Throughput": "104 Gbps",
      "Layer": "Layer 3 Lite",
      "Management": "Aruba Central / HPE IMC",
      "Mounting": "1U Rack",
      "Warranty": "Lifetime Limited"
    }
  },

  // ============ ROUTER ============
  {
    id: "RT001",
    name: "Cisco ISR 4331 Enterprise Router",
    brand: "Cisco",
    category: "router",
    subCategory: "Enterprise Router",
    price: 87500,
    originalPrice: 98000,
    image: "https://placehold.co/400x400/16162a/00d4ff?text=Cisco+ISR4331",
    badge: "sale",
    inStock: true,
    rating: 4.8,
    reviews: 33,
    description: "Integrated Services Router ระดับ Enterprise รองรับ SD-WAN, MPLS, VPN, QoS และ Application Visibility",
    specs: {
      "WAN Ports": "2x GE WAN",
      "LAN Ports": "1x GE LAN",
      "Throughput": "100-300 Mbps",
      "VPN": "IPSec, SSL, DMVPN",
      "Modules": "3x NIM slots, 1x ISM slot",
      "IOS": "Cisco IOS XE",
      "Warranty": "1 Year SMARTnet"
    }
  },
  {
    id: "RT002",
    name: "Ubiquiti EdgeRouter 12P",
    brand: "Ubiquiti",
    category: "router",
    subCategory: "SMB Router",
    price: 12500,
    originalPrice: 14000,
    image: "https://placehold.co/400x400/16162a/00d4ff?text=Ubiquiti+ER12P",
    badge: "sale",
    inStock: true,
    rating: 4.5,
    reviews: 124,
    description: "High-performance Router สำหรับ SMB รองรับ 10 พอร์ต PoE+ และ 2 SFP พร้อม EdgeOS 2.0",
    specs: {
      "Ports": "10x GE RJ45 PoE+ + 2x SFP",
      "PoE Budget": "150W",
      "Throughput": "3.4 Mpps",
      "Routing": "Static, OSPF, BGP, RIP",
      "VPN": "IPSec, OpenVPN, L2TP",
      "Management": "EdgeOS GUI / CLI",
      "Warranty": "1 Year"
    }
  },

  // ============ FIREWALL ============
  {
    id: "FW001",
    name: "Fortinet FortiGate 100F NGFW",
    brand: "Fortinet",
    category: "firewall",
    subCategory: "NGFW",
    price: 118000,
    originalPrice: 135000,
    image: "https://placehold.co/400x400/16162a/ff6b35?text=FortiGate+100F",
    badge: "hot",
    inStock: true,
    rating: 4.9,
    reviews: 56,
    description: "Next-Generation Firewall ระดับ Enterprise รองรับ IPS, Anti-Virus, Web Filter, Application Control และ SSL Inspection",
    specs: {
      "Firewall Throughput": "20 Gbps",
      "IPS Throughput": "5 Gbps",
      "NGFW Throughput": "3 Gbps",
      "Interfaces": "22x GE RJ45 + 4x GE SFP",
      "SSL-VPN": "500 users",
      "IPSec VPN": "5,000 tunnels",
      "Warranty": "1 Year FortiCare"
    }
  },
  {
    id: "FW002",
    name: "Cisco Firepower 1140 NGFW",
    brand: "Cisco",
    category: "firewall",
    subCategory: "NGFW",
    price: 95000,
    originalPrice: 95000,
    image: "https://placehold.co/400x400/16162a/ff6b35?text=Cisco+FP1140",
    badge: "new",
    inStock: true,
    rating: 4.7,
    reviews: 28,
    description: "NGFW ระดับ Midmarket จาก Cisco รองรับ Threat Intelligence, Malware Protection และ Application Visibility",
    specs: {
      "Firewall Throughput": "2.2 Gbps",
      "IPS Throughput": "1.9 Gbps",
      "TLS Throughput": "1.5 Gbps",
      "Interfaces": "8x 1G RJ45 + 4x 1G SFP",
      "HA": "Active/Standby",
      "Management": "FMC / FDM",
      "Warranty": "1 Year SmartNet"
    }
  },
  {
    id: "FW003",
    name: "Juniper SRX345 Services Gateway",
    brand: "Juniper",
    category: "firewall",
    subCategory: "UTM",
    price: 72000,
    originalPrice: 82000,
    image: "https://placehold.co/400x400/16162a/ff6b35?text=Juniper+SRX345",
    badge: "sale",
    inStock: true,
    rating: 4.6,
    reviews: 15,
    description: "Consolidated Security Services Gateway รองรับ Firewall, IPS, Antivirus, Web Filtering และ VPN",
    specs: {
      "Firewall Throughput": "5 Gbps",
      "IPS Throughput": "800 Mbps",
      "Interfaces": "16x GE RJ45 + 4x GE SFP",
      "VPN": "IPSec, SSL",
      "MPLS": "Supported",
      "Management": "Junos OS",
      "Warranty": "1 Year"
    }
  },

  // ============ UPS ============
  {
    id: "UPS001",
    name: "APC Smart-UPS 3000VA Online",
    brand: "APC",
    category: "ups",
    subCategory: "Online Double Conversion",
    price: 45000,
    originalPrice: 52000,
    image: "https://placehold.co/400x400/16162a/f59e0b?text=APC+SUA3000",
    badge: "sale",
    inStock: true,
    rating: 4.7,
    reviews: 67,
    description: "UPS ระบบ Online Double Conversion 3000VA/2700W สำหรับป้องกันอุปกรณ์ Server และ Network จากไฟกระชาก",
    specs: {
      "VA/W": "3000VA / 2700W",
      "Type": "Online Double Conversion",
      "Input Voltage": "200-240VAC",
      "Battery Backup": "~10 min @ full load",
      "Output": "6x IEC C13 + 2x IEC C19",
      "Communication": "USB, RS-232, SNMP",
      "Warranty": "2 Years"
    }
  },
  {
    id: "UPS002",
    name: "APC Smart-UPS 1500VA Line Interactive",
    brand: "APC",
    category: "ups",
    subCategory: "Line Interactive",
    price: 18500,
    originalPrice: 21000,
    image: "https://placehold.co/400x400/16162a/f59e0b?text=APC+SMT1500",
    badge: "sale",
    inStock: true,
    rating: 4.6,
    reviews: 142,
    description: "UPS Line Interactive สำหรับ SMB รองรับอุปกรณ์สำนักงานและ Network Equipment",
    specs: {
      "VA/W": "1500VA / 1000W",
      "Type": "Line Interactive",
      "Input Voltage": "160-286VAC",
      "Battery Backup": "~30 min @ half load",
      "Output": "8x IEC C13",
      "Communication": "USB, RS-232",
      "Warranty": "2 Years"
    }
  },

  // ============ STORAGE ============
  {
    id: "STR001",
    name: "Synology RackStation RS4021xs+ NAS",
    brand: "Synology",
    category: "storage",
    subCategory: "NAS",
    price: 165000,
    originalPrice: 180000,
    image: "https://placehold.co/400x400/16162a/7c3aed?text=Synology+RS4021",
    badge: "hot",
    inStock: true,
    rating: 4.9,
    reviews: 38,
    description: "High-performance NAS ระดับ Enterprise 12-bay พร้อม CPU Intel Xeon D-1541 รองรับ SSD Cache, NVMe, และ iSCSI",
    specs: {
      "Drive Bays": "12x 3.5\"/2.5\" SATA + 2x M.2 NVMe",
      "CPU": "Intel Xeon D-1541 (2.1GHz, 8C/16T)",
      "RAM": "16GB DDR4 ECC (ขยายได้ 64GB)",
      "Network": "4x 1GbE + 2x 10GbE SFP+",
      "Max Capacity": "216TB raw",
      "OS": "Synology DSM 7",
      "Warranty": "5 Years"
    }
  },
  {
    id: "STR002",
    name: "Synology DiskStation DS923+ NAS",
    brand: "Synology",
    category: "storage",
    subCategory: "NAS",
    price: 28500,
    originalPrice: 32000,
    image: "https://placehold.co/400x400/16162a/7c3aed?text=Synology+DS923",
    badge: "sale",
    inStock: true,
    rating: 4.7,
    reviews: 95,
    description: "NAS 4-bay สำหรับ SMB และ Home Office รองรับ RAID 0/1/5/6/10 พร้อม 2x M.2 NVMe SSD Cache",
    specs: {
      "Drive Bays": "4x 3.5\"/2.5\" SATA + 2x M.2 NVMe",
      "CPU": "AMD Ryzen R1600 (2.6GHz, 2C/4T)",
      "RAM": "4GB DDR4 ECC (ขยายได้ 32GB)",
      "Network": "2x GbE + 1x PCIe slot",
      "Max Capacity": "72TB raw",
      "OS": "Synology DSM 7",
      "Warranty": "3 Years"
    }
  },
  {
    id: "STR003",
    name: "Dell EMC PowerStore 500T All-Flash",
    brand: "Dell EMC",
    category: "storage",
    subCategory: "SAN",
    price: 485000,
    originalPrice: 520000,
    image: "https://placehold.co/400x400/16162a/7c3aed?text=Dell+PS500T",
    badge: "new",
    inStock: false,
    rating: 4.8,
    reviews: 12,
    description: "All-Flash Storage Array ระดับ Enterprise รองรับ NVMe, iSCSI, Fibre Channel พร้อม Machine Learning optimization",
    specs: {
      "Raw Capacity": "34.56TB (ขยายได้ถึง 4PB)",
      "Protocol": "FC, iSCSI, NFS, SMB",
      "Performance": "1.5M+ IOPS",
      "Latency": "<0.5ms",
      "Replication": "Native async/sync",
      "Interface": "4x 25GbE / 4x 32Gb FC",
      "Warranty": "3 Years ProSupport"
    }
  }
];

// Category metadata
const CATEGORIES = [
  { id: "server",   name: "Server",          icon: "server",   color: "#00d4ff", count: PRODUCTS.filter(p=>p.category==="server").length },
  { id: "switch",   name: "Network Switch",  icon: "switch",   color: "#39ff14", count: PRODUCTS.filter(p=>p.category==="switch").length },
  { id: "router",   name: "Router",          icon: "router",   color: "#00d4ff", count: PRODUCTS.filter(p=>p.category==="router").length },
  { id: "firewall", name: "Firewall",        icon: "shield",   color: "#ff6b35", count: PRODUCTS.filter(p=>p.category==="firewall").length },
  { id: "ups",      name: "UPS",             icon: "battery",  color: "#f59e0b", count: PRODUCTS.filter(p=>p.category==="ups").length },
  { id: "storage",  name: "Storage / NAS",   icon: "database", color: "#7c3aed", count: PRODUCTS.filter(p=>p.category==="storage").length }
];

const BRANDS = [...new Set(PRODUCTS.map(p => p.brand))];

function getProductById(id) { return PRODUCTS.find(p => p.id === id); }
function getProductsByCategory(cat) { return PRODUCTS.filter(p => p.category === cat); }
function getFeaturedProducts(n=8) { return PRODUCTS.filter(p => p.badge === "hot" || p.badge === "new").slice(0,n); }
function formatPrice(n) { return "฿" + n.toLocaleString("th-TH"); }

// ---- Product Card Template ----
function renderProductCard(p) {
  const discount = p.originalPrice > p.price
    ? Math.round((1 - p.price / p.originalPrice) * 100)
    : 0;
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
