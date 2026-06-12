/* ============================================================
   TUSHER GAMING & DIGITAL — Authentication Module
   ============================================================ */

// ============================================================
// AUTHENTICATION FUNCTIONS
// ============================================================

/**
 * Sign up new customer
 */
async function signupCustomer(email, password, displayName) {
  try {
    // Validate inputs
    if (!email || !password || !displayName) {
      throw new Error('All fields are required');
    }
    
    if (password.length < 8) {
      throw new Error('Password must be at least 8 characters');
    }
    
    if (!validateEmail(email)) {
      throw new Error('Invalid email address');
    }
    
    // Create user in Firebase Auth
    const result = await auth.createUserWithEmailAndPassword(email, password);
    const user = result.user;
    
    // Send verification email
    await user.sendEmailVerification({
      url: `${window.location.origin}?authAction=verifyEmail`,
      handleCodeInApp: true
    });
    
    // Create user profile in Firestore
    await createNewUserProfile(user);
    
    showToast('Account created! Please verify your email.', 'success');
    return user;
  } catch (error) {
    console.error('Signup error:', error);
    
    // Handle specific Firebase errors
    let message = error.message;
    if (error.code === 'auth/email-already-in-use') {
      message = 'Email already registered';
    } else if (error.code === 'auth/weak-password') {
      message = 'Password is too weak';
    } else if (error.code === 'auth/invalid-email') {
      message = 'Invalid email address';
    }
    
    showToast(message, 'error');
    throw error;
  }
}

/**
 * Login customer
 */
async function loginCustomer(email, password, rememberMe = false) {
  try {
    if (!email || !password) {
      throw new Error('Email and password are required');
    }
    
    const result = await auth.signInWithEmailAndPassword(email, password);
    const user = result.user;
    
    // Check email verification
    if (!user.emailVerified) {
      showToast('⚠️ Please verify your email to continue', 'warning');
      // Optionally resend verification email
    }
    
    // Remember me functionality
    if (rememberMe) {
      localStorage.setItem('tgd_remember_email', email);
    } else {
      localStorage.removeItem('tgd_remember_email');
    }
    
    showToast('Logged in successfully!', 'success');
    return user;
  } catch (error) {
    console.error('Login error:', error);
    
    let message = error.message;
    if (error.code === 'auth/user-not-found') {
      message = 'Email not found. Please sign up first.';
    } else if (error.code === 'auth/wrong-password') {
      message = 'Invalid password';
    } else if (error.code === 'auth/user-disabled') {
      message = 'This account has been disabled';
    }
    
    showToast(message, 'error');
    throw error;
  }
}

/**
 * Send password reset email
 */
async function sendPasswordReset(email) {
  try {
    if (!email) {
      throw new Error('Email is required');
    }
    
    await auth.sendPasswordResetEmail(email, {
      url: `${window.location.origin}?authAction=resetPassword`,
      handleCodeInApp: true
    });
    
    showToast('Password reset email sent. Check your inbox.', 'success');
  } catch (error) {
    console.error('Password reset error:', error);
    
    let message = error.message;
    if (error.code === 'auth/user-not-found') {
      message = 'Email not found';
    }
    
    showToast(message, 'error');
    throw error;
  }
}

/**
 * Verify password reset code and set new password
 */
async function resetPassword(oobCode, newPassword) {
  try {
    if (!oobCode || !newPassword) {
      throw new Error('Code and new password are required');
    }
    
    if (newPassword.length < 8) {
      throw new Error('Password must be at least 8 characters');
    }
    
    // Verify the code
    const email = await auth.verifyPasswordResetCode(oobCode);
    
    // Confirm password reset
    await auth.confirmPasswordReset(oobCode, newPassword);
    
    showToast('Password reset successfully! Please log in with your new password.', 'success');
  } catch (error) {
    console.error('Reset password error:', error);
    
    let message = error.message;
    if (error.code === 'auth/expired-action-code') {
      message = 'Reset link has expired. Please request a new one.';
    } else if (error.code === 'auth/invalid-action-code') {
      message = 'Invalid reset link';
    }
    
    showToast(message, 'error');
    throw error;
  }
}

/**
 * Verify email
 */
async function verifyEmail(oobCode) {
  try {
    await auth.applyActionCode(oobCode);
    
    // Reload to get updated email verification status
    await currentUser.reload();
    
    showToast('Email verified successfully!', 'success');
  } catch (error) {
    console.error('Email verification error:', error);
    showToast('Email verification failed', 'error');
    throw error;
  }
}

/**
 * Resend email verification
 */
async function resendEmailVerification() {
  try {
    if (!currentUser) {
      throw new Error('User not logged in');
    }
    
    await currentUser.sendEmailVerification({
      url: `${window.location.origin}?authAction=verifyEmail`,
      handleCodeInApp: true
    });
    
    showToast('Verification email sent. Check your inbox.', 'success');
  } catch (error) {
    console.error('Resend verification error:', error);
    showToast('Error sending verification email', 'error');
    throw error;
  }
}

/**
 * Update user profile
 */
async function updateUserProfile(data) {
  try {
    if (!currentUser) {
      throw new Error('User not logged in');
    }
    
    const userId = currentUser.uid;
    
    // Update display name if provided
    if (data.displayName) {
      await currentUser.updateProfile({
        displayName: data.displayName
      });
    }
    
    // Update user document in Firestore
    await db.collection('users').doc(userId).update({
      ...data,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    
    // Update local state
    currentUserData = {
      ...currentUserData,
      ...data
    };
    
    showToast('Profile updated successfully', 'success');
  } catch (error) {
    console.error('Update profile error:', error);
    showToast('Error updating profile', 'error');
    throw error;
  }
}

/**
 * Change password
 */
async function changePassword(currentPassword, newPassword) {
  try {
    if (!currentUser) {
      throw new Error('User not logged in');
    }
    
    if (!currentPassword || !newPassword) {
      throw new Error('Both passwords are required');
    }
    
    if (newPassword.length < 8) {
      throw new Error('New password must be at least 8 characters');
    }
    
    // Re-authenticate user
    const credential = firebase.auth.EmailAuthProvider.credential(
      currentUser.email,
      currentPassword
    );
    
    await currentUser.reauthenticateWithCredential(credential);
    
    // Update password
    await currentUser.updatePassword(newPassword);
    
    showToast('Password changed successfully', 'success');
  } catch (error) {
    console.error('Change password error:', error);
    
    let message = error.message;
    if (error.code === 'auth/wrong-password') {
      message = 'Current password is incorrect';
    } else if (error.code === 'auth/requires-recent-login') {
      message = 'Please log in again to change your password';
    }
    
    showToast(message, 'error');
    throw error;
  }
}

/**
 * Enable 2FA for user
 */
async function enable2FA() {
  try {
    if (!currentUser) {
      throw new Error('User not logged in');
    }
    
    await db.collection('users').doc(currentUser.uid).update({
      'preferences.twoFactorEnabled': true,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    
    showToast('Two-factor authentication enabled', 'success');
  } catch (error) {
    console.error('Enable 2FA error:', error);
    showToast('Error enabling 2FA', 'error');
    throw error;
  }
}

/**
 * Disable 2FA for user
 */
async function disable2FA() {
  try {
    if (!currentUser) {
      throw new Error('User not logged in');
    }
    
    await db.collection('users').doc(currentUser.uid).update({
      'preferences.twoFactorEnabled': false,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    
    showToast('Two-factor authentication disabled', 'success');
  } catch (error) {
    console.error('Disable 2FA error:', error);
    showToast('Error disabling 2FA', 'error');
    throw error;
  }
}

// ============================================================
// UTILITY FUNCTIONS
// ============================================================

/**
 * Validate email format
 */
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Check if user is verified
 */
function isEmailVerified() {
  return currentUser && currentUser.emailVerified;
}

/**
 * Get user ID token
 */
async function getUserToken() {
  try {
    if (!currentUser) return null;
    return await currentUser.getIdToken(true);
  } catch (error) {
    console.error('Error getting user token:', error);
    return null;
  }
}

/**
 * Delete user account (caution!)
 */
async function deleteUserAccount() {
  try {
    if (!currentUser) {
      throw new Error('User not logged in');
    }
    
    const confirmed = confirm(
      'Are you sure? This will permanently delete your account and all data. This cannot be undone.'
    );
    
    if (!confirmed) return;
    
    const userId = currentUser.uid;
    
    // Backup user data to 'deleted_users' collection first
    const userData = await db.collection('users').doc(userId).get();
    if (userData.exists) {
      await db.collection('deleted_users').doc(userId).set({
        ...userData.data(),
        deletedAt: firebase.firestore.FieldValue.serverTimestamp()
      });
    }
    
    // Delete user from Firestore
    await db.collection('users').doc(userId).delete();
    
    // Delete user from Firebase Auth
    await currentUser.delete();
    
    showToast('Account deleted successfully', 'success');
  } catch (error) {
    console.error('Delete account error:', error);
    
    if (error.code === 'auth/requires-recent-login') {
      showToast('Please log in again to delete your account', 'error');
    } else {
      showToast('Error deleting account', 'error');
    }
    
    throw error;
  }
}

// ============================================================
// SOCIAL LOGIN (Optional - Future Enhancement)
// ============================================================

async function signInWithGoogle() {
  try {
    const provider = new firebase.auth.GoogleAuthProvider();
    const result = await auth.signInWithPopup(provider);
    
    // Check if user exists, create if not
    const userDoc = await db.collection('users').doc(result.user.uid).get();
    if (!userDoc.exists) {
      await createNewUserProfile(result.user);
    }
    
    showToast('Logged in with Google!', 'success');
  } catch (error) {
    console.error('Google login error:', error);
    showToast('Google login failed', 'error');
    throw error;
  }
}

async function signInWithFacebook() {
  try {
    const provider = new firebase.auth.FacebookAuthProvider();
    const result = await auth.signInWithPopup(provider);
    
    // Check if user exists, create if not
    const userDoc = await db.collection('users').doc(result.user.uid).get();
    if (!userDoc.exists) {
      await createNewUserProfile(result.user);
    }
    
    showToast('Logged in with Facebook!', 'success');
  } catch (error) {
    console.error('Facebook login error:', error);
    showToast('Facebook login failed', 'error');
    throw error;
  }
}
