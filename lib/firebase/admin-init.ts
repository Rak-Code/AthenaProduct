import 'server-only';
import admin from 'firebase-admin';

// Initialize Firebase Admin if not already initialized
let firebaseAdmin: admin.app.App;

export function getFirebaseAdmin(): admin.app.App {
  if (!firebaseAdmin) {
    try {
      // Check if Firebase Admin is already initialized
      if (admin.apps.length > 0) {
        firebaseAdmin = admin.apps[0] as admin.app.App;
      } else {
        // Initialize from environment variable
        const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY || '{}');
        
        if (!serviceAccount.project_id) {
          throw new Error('Firebase service account configuration is missing or invalid');
        }
        
        firebaseAdmin = admin.initializeApp({
          credential: admin.credential.cert(serviceAccount),
          projectId: serviceAccount.project_id
        });
      }
    } catch (error) {
      console.error('Failed to initialize Firebase Admin:', error);
      throw error;
    }
  }
  
  return firebaseAdmin;
}

export function getFirestore() {
  const app = getFirebaseAdmin();
  return app.firestore();
}

export { admin };