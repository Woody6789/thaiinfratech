# Thaiinfratech — IT Infrastructure Online Store

เว็บไซต์จำหน่ายสินค้า IT Infrastructure ระดับ Enterprise/SMB

## Stack
- Static HTML + Tailwind CSS (CDN)
- Vanilla JavaScript
- Snipcart (e-commerce cart)
- HubSpot Forms (lead capture)

## หน้าหลัก
| ไฟล์ | หน้า |
|------|------|
| `index.html` | หน้าแรก |
| `products.html` | สินค้าทั้งหมด + filter |
| `product-detail.html` | รายละเอียดสินค้า |
| `cart.html` | ตะกร้าสินค้า |
| `checkout.html` | ชำระเงิน |
| `wishlist.html` | รายการโปรด + เปรียบเทียบ |
| `about.html` | เกี่ยวกับเรา |
| `contact.html` | ติดต่อ + ขอใบเสนอราคา |
| `thank-you.html` | ยืนยันคำสั่งซื้อ |

## การตั้งค่า

### Snipcart
แก้ไข `data-api-key` ใน `<div hidden id="snipcart">` ทุกหน้า

### HubSpot Forms
แก้ไขใน `contact.html` และ `index.html`:
```js
const HS_PORTAL_ID       = 'YOUR_PORTAL_ID';
const HS_CONTACT_FORM_ID = 'YOUR_FORM_ID';
```

## Deploy

### Netlify (แนะนำ)
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir=.
```

### GitHub Pages
Push ขึ้น GitHub แล้วเปิด Settings → Pages → Source: main branch
