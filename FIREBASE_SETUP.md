# TUSHER GAMING & DIGITAL - Firebase Deployment Guide

## ✅ SETUP CHECKLIST

### Phase 1: Firebase Project Setup
- [ ] Create Firebase Project at console.firebase.google.com
- [ ] Enable Authentication methods
- [ ] Create Firestore Database
- [ ] Deploy security rules
- [ ] Enable Firestore offline persistence
- [ ] Set up Cloud Storage (optional, for images)

### Phase 2: Firebase Configuration
- [ ] Get your Firebase config from Project Settings
- [ ] Update firebase-config.js with your credentials
- [ ] Test Firebase connection

### Phase 3: Authentication Setup
- [ ] Enable Email/Password authentication
- [ ] Enable Google Sign-in (optional)
- [ ] Enable Facebook Login (optional)
- [ ] Create default admin account
- [ ] Test signup/login flows

### Phase 4: Firestore Database
- [ ] Create collections: users, orders, products, categories, support_tickets, reviews, coupons, notifications, admins, settings
- [ ] Upload initial product data
- [ ] Deploy security rules from firestore-rules.txt
- [ ] Test read/write permissions

### Phase 5: Integration Testing
- [ ] Test customer signup
- [ ] Test customer login
- [ ] Test order creation
- [ ] Test order persistence
- [ ] Test customer dashboard
- [ ] Test admin dashboard
- [ ] Test real-time order updates

### Phase 6: Production Deployment
- [ ] Set up backup
- [ ] Enable CDN caching
- [ ] Configure custom domain
- [ ] Set up monitoring
- [ ] Create support documentation

---

## 📋 STEP-BY-STEP SETUP

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Add project"
3. Name it "Tusher Gaming"
4. Disable Google Analytics (optional)
5. Wait for project creation

### Step 2: Enable Authentication

1. In Firebase Console, go to **Authentication**
2. Click **Sign-in method**
3. Enable these methods:
   - **Email/Password** ✓ (required)
   - **Google** ✓ (optional but recommended)
   - **Facebook** ✓ (optional)

### Step 3: Get Firebase Config

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll to "Your apps"
3. If no app exists, click "Add app" → "Web"
4. Copy the config object
5. Replace the dummy config in `firebase-config.js`:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_ID",
  appId: "YOUR_APP_ID"
};
```

### Step 4: Create Firestore Database

1. In Firebase Console, go to **Firestore Database**
2. Click **Create Database**
3. Choose **Start in test mode** (will update rules later)
4. Select region closest to users (e.g., "asia-southeast1" for Bangladesh)
5. Wait for creation

### Step 5: Deploy Security Rules

1. In Firestore, go to **Rules** tab
2. Replace all content with contents from `firestore-rules.txt`
3. Click **Publish**

### Step 6: Create Initial Collections

Create these collections by adding a dummy document first:

```
Collections needed:
- users
- orders
- products
- categories
- support_tickets
- reviews
- coupons
- notifications
- admins
- settings
- deleted_users
```

You can bulk upload product data using this Firebase admin script, or manually add products via console.

### Step 7: Initialize Default Admin

On first app load (localhost only), a default admin is created:
- Email: `admin@tushergaming.com`
- Password: `TusherAdmin@2026!`

Change this password immediately in production!

### Step 8: Update HTML Files

Update `index.html` to include Firebase scripts:

```html
<!-- Add before closing </body> -->
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js"></script>

<script src="firebase-config.js"></script>
<script src="auth.js"></script>
<script src="firestore.js"></script>
<script src="app.js"></script>
```

### Step 9: Update Navigation Buttons

Update these buttons in `index.html` to point to new auth system:

```html
<!-- Dashboard button -->
<button class="icon-btn" id="btn-dashboard" 
  onclick="isAuthenticated() ? window.location.href='customer-dashboard.html' : window.location.href='auth.html'">
  👤
</button>

<!-- Admin button (only for admins) -->
<button class="icon-btn" id="btn-admin" 
  onclick="isAdmin() ? window.location.href='admin.html' : window.location.href='auth.html'" 
  style="display: none;">
  ⚙️
</button>
```

---

## 🔧 FILE STRUCTURE

```
TusherGaming/
├── index.html                 (Main store)
├── auth.html                  (Login/Signup)
├── customer-dashboard.html    (Customer account)
├── admin.html                 (Admin panel)
├── app.js                     (Updated to use Firestore)
├── admin.js                   (Updated to use Firestore)
├── style.css                  (Styling)
├── admin.css                  (Admin styling)
├── firebase-config.js         (Firebase init - UPDATE WITH YOUR CONFIG)
├── auth.js                    (Authentication logic)
├── firestore.js               (Database operations)
├── firestore-rules.txt        (Security rules - deploy to Firebase)
└── firebase.json              (Firebase hosting config)
```

---

## 🚀 TESTING CHECKLIST

### Authentication Tests
- [ ] Signup with email/password works
- [ ] Email verification email received
- [ ] Login with email/password works
- [ ] Forgot password email works
- [ ] Password reset works
- [ ] Google signin works
- [ ] Remember me checkbox works
- [ ] Session persists on page reload

### Order Management Tests
- [ ] Can create order while logged in
- [ ] Order saved to Firestore (check console)
- [ ] Order ID generated correctly
- [ ] Order appears in customer dashboard
- [ ] Order persists after clear cache/new device
- [ ] Admin can see customer's order
- [ ] Admin can update order status
- [ ] Customer gets notification of status update

### Dashboard Tests
- [ ] Customer can access dashboard
- [ ] Customer can view all their orders
- [ ] Customer can view support tickets
- [ ] Customer can track order by ID
- [ ] Customer can update profile
- [ ] Customer can change password
- [ ] Admin can view all customers
- [ ] Admin can view all orders
- [ ] Admin analytics show correct data

### Security Tests
- [ ] Cannot access other user's orders
- [ ] Cannot access admin panel without admin role
- [ ] Can logout and session ends
- [ ] Security rules prevent unauthorized access

---

## 📊 SAMPLE FIRESTORE DATA STRUCTURE

### Users Collection
```json
{
  "uid": "user-id",
  "email": "customer@email.com",
  "displayName": "Customer Name",
  "role": "customer",
  "createdAt": "timestamp",
  "emailVerified": true,
  "phone": "+880123456789",
  "country": "Bangladesh",
  "status": "active",
  "loyaltyPoints": 150,
  "totalSpent": 5000,
  "orderCount": 10,
  "loyaltyTier": "silver",
  "preferences": {
    "newsletter": true,
    "notifications": true,
    "twoFactorEnabled": false
  }
}
```

### Orders Collection
```json
{
  "orderId": "TGD-2026-1234567890",
  "userId": "user-id",
  "userEmail": "customer@email.com",
  "userName": "Customer Name",
  "items": [
    {
      "productId": "pubg-uc",
      "name": "PUBG Mobile UC",
      "quantity": 1,
      "price": 120,
      "playerId": "123456"
    }
  ],
  "totalAmount": 120,
  "paymentMethod": "bkash",
  "transactionId": "TRX123456",
  "status": "pending",
  "paymentStatus": "pending",
  "createdAt": "timestamp",
  "updatedAt": "timestamp",
  "deliveredAt": null,
  "notes": "Player ID verified",
  "loyaltyPointsEarned": 12,
  "tags": ["new", "vip"]
}
```

### Products Collection
```json
{
  "id": "pubg-uc",
  "name": "PUBG Mobile UC",
  "category": "gaming",
  "price": 120,
  "emoji": "🎮",
  "delivery": "5-15 Min",
  "rating": 4.9,
  "reviews": 45,
  "active": true,
  "description": "PUBG Mobile UC...",
  "requiresId": true,
  "idLabel": "Player ID",
  "soldCount": 1234,
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

---

## 🔐 SECURITY BEST PRACTICES

1. **Never expose API keys** in production
2. **Use Firestore Security Rules** to prevent unauthorized access
3. **Require email verification** for new accounts
4. **Use HTTPS only** in production
5. **Implement rate limiting** on sensitive endpoints
6. **Backup data regularly** to Google Cloud Storage
7. **Monitor suspicious activities** with Firestore logs
8. **Rotate default admin password** immediately

---

## 🆘 TROUBLESHOOTING

### "Firebase is not defined"
- Ensure Firebase scripts are loaded before your code
- Check script order in HTML

### "Permission denied" on Firestore
- Check if security rules are deployed correctly
- Verify user has correct role in database

### "User not found" on login
- Ensure email/password authentication is enabled
- Check if user was created successfully

### "Order not saved"
- Check Firestore is connected (check browser console)
- Verify offline persistence is enabled
- Check user is authenticated

### Real-time updates not working
- Ensure listener is set up correctly
- Check network connection
- Verify Firestore rules allow read access

---

## 💡 NEXT STEPS

1. [ ] Set up automated backups
2. [ ] Implement email templates for notifications
3. [ ] Add SMS notifications via Twilio
4. [ ] Set up payment gateway integration (bKash/Nagad/Rocket)
5. [ ] Implement automated order fulfillment
6. [ ] Add analytics tracking (Google Analytics)
7. [ ] Set up customer support chatbot
8. [ ] Configure CDN for static assets
9. [ ] Set up automated testing
10. [ ] Create admin training documentation

---

## 📞 SUPPORT

For Firebase documentation: https://firebase.google.com/docs
For security rules help: https://firebase.google.com/docs/firestore/security/start
For authentication help: https://firebase.google.com/docs/auth
