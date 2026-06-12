/* ============================================================
   TUSHER GAMING & DIGITAL — Firebase Configuration
   ============================================================ */

// Initialize Firebase - REPLACE WITH YOUR CONFIG
const firebaseConfig = {
  apiKey: "AIzaSyDummyKeyReplaceMeWithYourFirebaseKey",
  authDomain: "tushergaming.firebaseapp.com",
  projectId: "tushergaming-prod",
  storageBucket: "tushergaming-prod.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890abcdef"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firebase Authentication and Firestore
const auth = firebase.auth();
const db = firebase.firestore();

// Enable offline persistence
db.enablePersistence()
  .catch((err) => {
    if (err.code == 'failed-precondition') {
      console.log('Multiple tabs open, persistence disabled');
    } else if (err.code == 'unimplemented') {
      console.log('Browser does not support persistence');
    }
  });

// ============================================================
// USER AUTHENTICATION STATE MANAGEMENT
// ============================================================
let currentUser = null;
let currentUserRole = null;
let currentUserData = null;

// Listen for authentication state changes
auth.onAuthStateChanged(async (user) => {
  currentUser = user;
  
  if (user) {
    try {
      // Fetch user data from Firestore
      const userDoc = await db.collection('users').doc(user.uid).get();
      
      if (userDoc.exists) {
        currentUserData = userDoc.data();
        currentUserRole = currentUserData.role || 'customer';
        
        // Update UI based on role
        updateUIBasedOnRole();
        
        // Show dashboard instead of login
        hideAuthUI();
      } else {
        // First-time user - create profile
        await createNewUserProfile(user);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
      showToast('Error loading user data', 'error');
    }
  } else {
    // User logged out
    currentUserRole = null;
    currentUserData = null;
    showAuthUI();
  }
});

// ============================================================
// FIRESTORE DATABASE INITIALIZATION
// ============================================================

// Create default admin if none exists (run once on project setup)
async function initializeDefaultAdmin() {
  try {
    const adminsSnapshot = await db.collection('admins').limit(1).get();
    
    if (adminsSnapshot.empty) {
      console.log('Creating default admin...');
      const defaultAdminEmail = 'admin@tushergaming.com';
      
      // Create auth account
      await auth.createUserWithEmailAndPassword(defaultAdminEmail, 'TusherAdmin@2026!');
      const adminUser = auth.currentUser;
      
      // Create admin profile
      await db.collection('users').doc(adminUser.uid).set({
        uid: adminUser.uid,
        email: defaultAdminEmail,
        name: 'Admin',
        role: 'admin',
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        emailVerified: false,
        phone: '',
        status: 'active'
      });
      
      await db.collection('admins').doc(adminUser.uid).set({
        uid: adminUser.uid,
        email: defaultAdminEmail,
        name: 'Admin',
        role: 'admin',
        permissions: ['orders', 'customers', 'products', 'analytics', 'settings'],
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        status: 'active'
      });
      
      console.log('Default admin created. Email: admin@tushergaming.com');
    }
  } catch (error) {
    console.warn('Admin initialization:', error.message);
  }
}

// ============================================================
// HELPER FUNCTIONS
// ============================================================

async function createNewUserProfile(authUser) {
  try {
    await db.collection('users').doc(authUser.uid).set({
      uid: authUser.uid,
      email: authUser.email,
      displayName: authUser.displayName || 'Customer',
      role: 'customer',
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      emailVerified: authUser.emailVerified,
      phone: '',
      country: 'Bangladesh',
      status: 'active',
      loyaltyPoints: 0,
      totalSpent: 0,
      orderCount: 0,
      loyaltyTier: 'bronze',
      preferences: {
        newsletter: true,
        notifications: true,
        twoFactorEnabled: false
      }
    });
    
    currentUserData = {
      uid: authUser.uid,
      email: authUser.email,
      displayName: authUser.displayName || 'Customer',
      role: 'customer',
      emailVerified: authUser.emailVerified
    };
    currentUserRole = 'customer';
    
    showToast('Account created successfully!', 'success');
  } catch (error) {
    console.error('Error creating user profile:', error);
    throw error;
  }
}

function updateUIBasedOnRole() {
  const adminButtons = document.querySelectorAll('[data-admin-only]');
  const customerButtons = document.querySelectorAll('[data-customer-only]');
  
  if (currentUserRole === 'admin' || currentUserRole === 'superadmin') {
    adminButtons.forEach(btn => btn.style.display = 'block');
    customerButtons.forEach(btn => btn.style.display = 'none');
  } else {
    adminButtons.forEach(btn => btn.style.display = 'none');
    customerButtons.forEach(btn => btn.style.display = 'block');
  }
}

function hideAuthUI() {
  const authWrapper = document.getElementById('auth-wrapper');
  if (authWrapper) authWrapper.classList.add('hidden');
  
  const dashboard = document.getElementById('customer-dashboard-shell');
  if (dashboard) dashboard.classList.remove('hidden');
  
  const adminShell = document.getElementById('admin-shell');
  if (adminShell && currentUserRole === 'admin') adminShell.classList.remove('hidden');
}

function showAuthUI() {
  const authWrapper = document.getElementById('auth-wrapper');
  if (authWrapper) authWrapper.classList.remove('hidden');
  
  const dashboard = document.getElementById('customer-dashboard-shell');
  if (dashboard) dashboard.classList.add('hidden');
  
  const adminShell = document.getElementById('admin-shell');
  if (adminShell) adminShell.classList.add('hidden');
}

// Get current authenticated user
function getCurrentUser() {
  return currentUser;
}

// Get current user data
function getCurrentUserData() {
  return currentUserData;
}

// Get current user role
function getCurrentUserRole() {
  return currentUserRole;
}

// Check if user is authenticated
function isAuthenticated() {
  return currentUser !== null;
}

// Check if user has admin access
function isAdmin() {
  return currentUserRole === 'admin' || currentUserRole === 'superadmin';
}

// Logout function
async function logoutUser() {
  try {
    await auth.signOut();
    currentUser = null;
    currentUserRole = null;
    currentUserData = null;
    showToast('Logged out successfully', 'success');
  } catch (error) {
    console.error('Logout error:', error);
    showToast('Error logging out', 'error');
  }
}
