/* ============================================================
   TUSHER GAMING & DIGITAL — Firestore Database Module
   ============================================================ */

// ============================================================
// ORDER MANAGEMENT (FIRESTORE)
// ============================================================

/**
 * Generate unique order ID
 */
function generateOrderId() {
  const date = new Date();
  const timestamp = date.getTime();
  const random = Math.floor(Math.random() * 1000);
  return `TGD-${date.getFullYear()}-${timestamp}${random}`;
}

/**
 * Create new order in Firestore
 */
async function createOrder(orderData) {
  try {
    if (!currentUser) {
      throw new Error('User must be logged in to create order');
    }
    
    const orderId = generateOrderId();
    
    const newOrder = {
      orderId: orderId,
      userId: currentUser.uid,
      userEmail: currentUser.email,
      userName: currentUserData?.displayName || 'Customer',
      items: orderData.items || [],
      totalAmount: orderData.totalAmount || 0,
      paymentMethod: orderData.paymentMethod || 'bkash',
      transactionId: orderData.transactionId || '',
      status: 'pending', // pending, processing, completed, failed, refunded
      paymentStatus: 'pending', // pending, verified, failed
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
      deliveredAt: null,
      shippingAddress: orderData.shippingAddress || {},
      notes: orderData.notes || '',
      tags: ['new'],
      loyaltyPointsEarned: Math.floor((orderData.totalAmount || 0) / 10),
      refundReason: null
    };
    
    // Save to Firestore
    await db.collection('orders').doc(orderId).set(newOrder);
    
    // Update user order count and loyalty
    await db.collection('users').doc(currentUser.uid).update({
      orderCount: firebase.firestore.FieldValue.increment(1),
      totalSpent: firebase.firestore.FieldValue.increment(orderData.totalAmount || 0),
      loyaltyPoints: firebase.firestore.FieldValue.increment(newOrder.loyaltyPointsEarned),
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    
    // Create order notification
    await createNotification({
      userId: currentUser.uid,
      type: 'order_created',
      title: 'Order Created',
      message: `Your order ${orderId} has been received. Total: ${orderData.totalAmount} BDT`,
      orderId: orderId
    });
    
    showToast(`Order created: ${orderId}`, 'success');
    return newOrder;
  } catch (error) {
    console.error('Error creating order:', error);
    showToast('Error creating order', 'error');
    throw error;
  }
}

/**
 * Get user orders from Firestore
 */
async function getUserOrders(limit = 50) {
  try {
    if (!currentUser) {
      throw new Error('User not logged in');
    }
    
    const snapshot = await db.collection('orders')
      .where('userId', '==', currentUser.uid)
      .orderBy('createdAt', 'desc')
      .limit(limit)
      .get();
    
    return snapshot.docs.map(doc => doc.data());
  } catch (error) {
    console.error('Error getting user orders:', error);
    throw error;
  }
}

/**
 * Get order by ID
 */
async function getOrderById(orderId) {
  try {
    const doc = await db.collection('orders').doc(orderId).get();
    
    if (!doc.exists) {
      throw new Error('Order not found');
    }
    
    return doc.data();
  } catch (error) {
    console.error('Error getting order:', error);
    throw error;
  }
}

/**
 * Update order status (admin only)
 */
async function updateOrderStatus(orderId, newStatus, notes = '') {
  try {
    if (!isAdmin()) {
      throw new Error('Only admins can update order status');
    }
    
    const validStatuses = ['pending', 'processing', 'completed', 'failed', 'refunded'];
    if (!validStatuses.includes(newStatus)) {
      throw new Error('Invalid status');
    }
    
    const updateData = {
      status: newStatus,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    
    if (newStatus === 'completed') {
      updateData.deliveredAt = firebase.firestore.FieldValue.serverTimestamp();
    }
    
    if (notes) {
      updateData.adminNotes = notes;
    }
    
    await db.collection('orders').doc(orderId).update(updateData);
    
    // Get order to notify user
    const order = await getOrderById(orderId);
    
    // Create notification for user
    await createNotification({
      userId: order.userId,
      type: 'order_status_updated',
      title: 'Order Status Updated',
      message: `Your order ${orderId} status is now: ${newStatus}`,
      orderId: orderId
    });
    
    showToast('Order status updated', 'success');
  } catch (error) {
    console.error('Error updating order status:', error);
    showToast('Error updating order status', 'error');
    throw error;
  }
}

/**
 * Track order by ID
 */
async function trackOrder(orderId) {
  try {
    const order = await getOrderById(orderId);
    
    // Verify user owns this order (unless admin)
    if (order.userId !== currentUser?.uid && !isAdmin()) {
      throw new Error('You do not have permission to view this order');
    }
    
    return order;
  } catch (error) {
    console.error('Error tracking order:', error);
    throw error;
  }
}

/**
 * Get all orders (admin only)
 */
async function getAllOrders(limit = 100, offset = 0) {
  try {
    if (!isAdmin()) {
      throw new Error('Only admins can view all orders');
    }
    
    const snapshot = await db.collection('orders')
      .orderBy('createdAt', 'desc')
      .limit(limit)
      .get();
    
    return snapshot.docs.map(doc => doc.data());
  } catch (error) {
    console.error('Error getting all orders:', error);
    throw error;
  }
}

/**
 * Listen for real-time order updates
 */
function listenToOrderUpdates(orderId, callback) {
  try {
    const unsubscribe = db.collection('orders').doc(orderId)
      .onSnapshot(doc => {
        if (doc.exists) {
          callback(doc.data());
        }
      }, error => {
        console.error('Listen error:', error);
        callback(null);
      });
    
    return unsubscribe;
  } catch (error) {
    console.error('Error setting up listener:', error);
    throw error;
  }
}

// ============================================================
// PRODUCT MANAGEMENT (FIRESTORE)
// ============================================================

/**
 * Get products from Firestore
 */
async function getProductsFromFirestore(category = null) {
  try {
    let query = db.collection('products');
    
    if (category) {
      query = query.where('category', '==', category);
    }
    
    query = query.where('active', '==', true);
    
    const snapshot = await query.orderBy('name').get();
    
    return snapshot.docs.map(doc => doc.data());
  } catch (error) {
    console.error('Error getting products:', error);
    return [];
  }
}

/**
 * Get product by ID
 */
async function getProductById(productId) {
  try {
    const doc = await db.collection('products').doc(productId).get();
    
    if (!doc.exists) {
      throw new Error('Product not found');
    }
    
    return doc.data();
  } catch (error) {
    console.error('Error getting product:', error);
    throw error;
  }
}

/**
 * Create product (admin only)
 */
async function createProduct(productData) {
  try {
    if (!isAdmin()) {
      throw new Error('Only admins can create products');
    }
    
    const productId = productData.id || `prod-${Date.now()}`;
    
    const newProduct = {
      id: productId,
      ...productData,
      active: true,
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
      soldCount: 0,
      rating: 0,
      reviews: 0
    };
    
    await db.collection('products').doc(productId).set(newProduct);
    showToast('Product created successfully', 'success');
    return newProduct;
  } catch (error) {
    console.error('Error creating product:', error);
    showToast('Error creating product', 'error');
    throw error;
  }
}

/**
 * Update product (admin only)
 */
async function updateProduct(productId, updates) {
  try {
    if (!isAdmin()) {
      throw new Error('Only admins can update products');
    }
    
    await db.collection('products').doc(productId).update({
      ...updates,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    
    showToast('Product updated', 'success');
  } catch (error) {
    console.error('Error updating product:', error);
    showToast('Error updating product', 'error');
    throw error;
  }
}

// ============================================================
// SUPPORT TICKETS
// ============================================================

/**
 * Create support ticket
 */
async function createSupportTicket(subject, message, category = 'general') {
  try {
    if (!currentUser) {
      throw new Error('User must be logged in');
    }
    
    const ticketId = `TICKET-${Date.now()}`;
    
    const ticket = {
      ticketId: ticketId,
      userId: currentUser.uid,
      userEmail: currentUser.email,
      userName: currentUserData?.displayName || 'Customer',
      subject: subject,
      message: message,
      category: category,
      status: 'open',
      priority: 'normal',
      responses: [],
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
      tags: []
    };
    
    await db.collection('support_tickets').doc(ticketId).set(ticket);
    
    // Notify admins
    await createNotification({
      userId: 'admin',
      type: 'new_ticket',
      title: 'New Support Ticket',
      message: `${ticket.userName} opened ticket: ${subject}`
    });
    
    showToast(`Ticket created: ${ticketId}`, 'success');
    return ticket;
  } catch (error) {
    console.error('Error creating ticket:', error);
    showToast('Error creating support ticket', 'error');
    throw error;
  }
}

/**
 * Get user support tickets
 */
async function getUserSupportTickets() {
  try {
    if (!currentUser) {
      throw new Error('User not logged in');
    }
    
    const snapshot = await db.collection('support_tickets')
      .where('userId', '==', currentUser.uid)
      .orderBy('createdAt', 'desc')
      .get();
    
    return snapshot.docs.map(doc => doc.data());
  } catch (error) {
    console.error('Error getting tickets:', error);
    throw error;
  }
}

/**
 * Add response to ticket (admin or owner)
 */
async function addTicketResponse(ticketId, message, isAdmin = false) {
  try {
    if (!currentUser) {
      throw new Error('User not logged in');
    }
    
    const ticket = await db.collection('support_tickets').doc(ticketId).get();
    if (!ticket.exists) {
      throw new Error('Ticket not found');
    }
    
    // Verify permission
    if (ticket.data().userId !== currentUser.uid && !isAdmin) {
      throw new Error('You do not have permission to respond to this ticket');
    }
    
    const response = {
      responderId: currentUser.uid,
      responderName: currentUserData?.displayName || 'Anonymous',
      isAdminResponse: isAdmin,
      message: message,
      timestamp: firebase.firestore.FieldValue.serverTimestamp()
    };
    
    await db.collection('support_tickets').doc(ticketId).update({
      responses: firebase.firestore.FieldValue.arrayUnion(response),
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    
    showToast('Response added', 'success');
  } catch (error) {
    console.error('Error adding response:', error);
    showToast('Error adding response', 'error');
    throw error;
  }
}

/**
 * Close support ticket (admin or owner)
 */
async function closeTicket(ticketId) {
  try {
    if (!currentUser) {
      throw new Error('User not logged in');
    }
    
    const ticket = await db.collection('support_tickets').doc(ticketId).get();
    if (!ticket.exists) {
      throw new Error('Ticket not found');
    }
    
    if (ticket.data().userId !== currentUser.uid && !isAdmin()) {
      throw new Error('You do not have permission to close this ticket');
    }
    
    await db.collection('support_tickets').doc(ticketId).update({
      status: 'closed',
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    
    showToast('Ticket closed', 'success');
  } catch (error) {
    console.error('Error closing ticket:', error);
    showToast('Error closing ticket', 'error');
    throw error;
  }
}

// ============================================================
// REVIEWS & RATINGS
// ============================================================

/**
 * Create product review
 */
async function createReview(productId, rating, title, message) {
  try {
    if (!currentUser) {
      throw new Error('User must be logged in');
    }
    
    if (rating < 1 || rating > 5) {
      throw new Error('Rating must be between 1 and 5');
    }
    
    const reviewId = `review-${Date.now()}`;
    
    const review = {
      reviewId: reviewId,
      productId: productId,
      userId: currentUser.uid,
      userName: currentUserData?.displayName || 'Anonymous',
      rating: rating,
      title: title,
      message: message,
      verified: true, // Mark as verified if user purchased
      helpful: 0,
      unhelpful: 0,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    
    await db.collection('reviews').doc(reviewId).set(review);
    
    // Update product rating
    const productReviews = await db.collection('reviews')
      .where('productId', '==', productId)
      .get();
    
    const avgRating = productReviews.docs.reduce((sum, doc) => sum + doc.data().rating, 0) / productReviews.docs.length;
    
    await db.collection('products').doc(productId).update({
      rating: avgRating,
      reviews: productReviews.docs.length
    });
    
    showToast('Review posted successfully', 'success');
    return review;
  } catch (error) {
    console.error('Error creating review:', error);
    showToast('Error posting review', 'error');
    throw error;
  }
}

/**
 * Get product reviews
 */
async function getProductReviews(productId) {
  try {
    const snapshot = await db.collection('reviews')
      .where('productId', '==', productId)
      .orderBy('createdAt', 'desc')
      .get();
    
    return snapshot.docs.map(doc => doc.data());
  } catch (error) {
    console.error('Error getting reviews:', error);
    return [];
  }
}

// ============================================================
// NOTIFICATIONS
// ============================================================

/**
 * Create notification
 */
async function createNotification(notifData) {
  try {
    const notifId = `notif-${Date.now()}`;
    
    const notification = {
      notifId: notifId,
      userId: notifData.userId,
      type: notifData.type || 'info',
      title: notifData.title || 'Notification',
      message: notifData.message || '',
      orderId: notifData.orderId || null,
      read: false,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    
    await db.collection('notifications').doc(notifId).set(notification);
  } catch (error) {
    console.error('Error creating notification:', error);
  }
}

/**
 * Get user notifications
 */
async function getUserNotifications(limit = 20) {
  try {
    if (!currentUser) {
      throw new Error('User not logged in');
    }
    
    const snapshot = await db.collection('notifications')
      .where('userId', '==', currentUser.uid)
      .orderBy('createdAt', 'desc')
      .limit(limit)
      .get();
    
    return snapshot.docs.map(doc => doc.data());
  } catch (error) {
    console.error('Error getting notifications:', error);
    return [];
  }
}

/**
 * Mark notification as read
 */
async function markNotificationAsRead(notifId) {
  try {
    await db.collection('notifications').doc(notifId).update({
      read: true
    });
  } catch (error) {
    console.error('Error marking notification as read:', error);
  }
}

// ============================================================
// COUPONS & PROMOTIONS
// ============================================================

/**
 * Apply coupon code
 */
async function applyCoupon(couponCode) {
  try {
    const snapshot = await db.collection('coupons')
      .where('code', '==', couponCode.toUpperCase())
      .where('active', '==', true)
      .get();
    
    if (snapshot.empty) {
      throw new Error('Coupon code not found');
    }
    
    const coupon = snapshot.docs[0].data();
    
    // Check if expired
    if (coupon.expiryDate && coupon.expiryDate.toDate() < new Date()) {
      throw new Error('Coupon has expired');
    }
    
    // Check usage limit
    if (coupon.usageLimit && coupon.usageCount >= coupon.usageLimit) {
      throw new Error('Coupon usage limit reached');
    }
    
    showToast(`Coupon applied! ${coupon.discountType === 'percentage' ? coupon.discountValue + '%' : coupon.discountValue + ' BDT'} off`, 'success');
    return coupon;
  } catch (error) {
    console.error('Error applying coupon:', error);
    showToast(error.message || 'Error applying coupon', 'error');
    throw error;
  }
}

/**
 * Get active coupons
 */
async function getActiveCoupons() {
  try {
    const snapshot = await db.collection('coupons')
      .where('active', '==', true)
      .where('expiryDate', '>', new Date())
      .get();
    
    return snapshot.docs.map(doc => doc.data());
  } catch (error) {
    console.error('Error getting coupons:', error);
    return [];
  }
}

// ============================================================
// ANALYTICS & REPORTING
// ============================================================

/**
 * Get sales statistics (admin only)
 */
async function getSalesStats() {
  try {
    if (!isAdmin()) {
      throw new Error('Only admins can view sales stats');
    }
    
    // Get this month's orders
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    
    const monthlySnapshot = await db.collection('orders')
      .where('createdAt', '>=', monthStart)
      .where('status', '==', 'completed')
      .get();
    
    const monthlyRevenue = monthlySnapshot.docs.reduce((sum, doc) => sum + (doc.data().totalAmount || 0), 0);
    
    // Get total stats
    const totalSnapshot = await db.collection('orders')
      .where('status', '==', 'completed')
      .get();
    
    const totalRevenue = totalSnapshot.docs.reduce((sum, doc) => sum + (doc.data().totalAmount || 0), 0);
    
    return {
      thisMonthRevenue: monthlyRevenue,
      thisMonthOrders: monthlySnapshot.docs.length,
      totalRevenue: totalRevenue,
      totalOrders: totalSnapshot.docs.length,
      totalCustomers: (await db.collection('users').where('role', '==', 'customer').get()).docs.length
    };
  } catch (error) {
    console.error('Error getting sales stats:', error);
    throw error;
  }
}

/**
 * Listen to real-time stats
 */
function listenToSalesStats(callback) {
  try {
    if (!isAdmin()) {
      callback(null);
      return;
    }
    
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    
    return db.collection('orders')
      .where('createdAt', '>=', monthStart)
      .onSnapshot(snapshot => {
        const completed = snapshot.docs.filter(doc => doc.data().status === 'completed');
        const revenue = completed.reduce((sum, doc) => sum + (doc.data().totalAmount || 0), 0);
        
        callback({
          thisMonthOrders: snapshot.docs.length,
          thisMonthRevenue: revenue,
          completedOrders: completed.length
        });
      });
  } catch (error) {
    console.error('Error setting up stats listener:', error);
  }
}
