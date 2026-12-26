// firebase-config.js
// Central initialization configuration for Firebase Auth, Realtime Database, and Storage

// Default configuration for Kota Doria Original (new Firebase project: gstkdo).
let firebaseConfig = {
    apiKey: "AIzaSyADbPwceykyRj43_glEQzwYE0JId2D6ch4",
    authDomain: "gstkdo.firebaseapp.com",
    databaseURL: "https://gstkdo-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "gstkdo",
    storageBucket: "gstkdo.firebasestorage.app",
    messagingSenderId: "98536410050",
    appId: "1:98536410050:web:fc88c98cb7c46c20ece45b",
    measurementId: "G-BG05SS8V1M"
};

let firebaseInitialized = false;
if (firebaseConfig.apiKey) {
    try {
        if (!firebase.apps.length) {
            firebase.initializeApp(firebaseConfig);
        }
        firebaseInitialized = true;
    } catch (e) {
        console.error("Firebase Initialization Failed", e);
    }
}

// Global handles
const firebaseAuth = firebaseInitialized ? firebase.auth() : null;
const firebaseDb = firebaseInitialized ? firebase.database() : null;
const firebaseStorage = firebaseInitialized ? firebase.storage() : null;

// Determine path to login.html dynamically based on subdirectory depth
function getLoginUrl() {
    const isSubdir = window.location.pathname.includes('/prints/');
    return isSubdir ? '../login.html' : 'login.html';
}

// Enforces user session, redirects if not authenticated
function enforceAuth() {
    if (!firebaseInitialized) {
        console.warn("Firebase not configured. Redirecting to login for setup.");
        window.location.href = getLoginUrl();
        return;
    }
    
    firebaseAuth.onAuthStateChanged((user) => {
        if (!user) {
            sessionStorage.setItem('redirectAfterLogin', window.location.href);
            window.location.href = getLoginUrl();
        } else {
            // User is authenticated, remove the style tag hiding the body (if present)
            const guard = document.getElementById('auth-guard-style');
            if (guard) {
                guard.remove();
            } else {
                // If script ran before body, remove style on DOMContentLoaded
                document.addEventListener("DOMContentLoaded", () => {
                    const g = document.getElementById('auth-guard-style');
                    if (g) g.remove();
                });
            }
        }
    });
}

// Determine path to index.html dynamically based on subdirectory depth
function getMainUrl() {
    const isSubdir = window.location.pathname.includes('/prints/');
    return isSubdir ? '../index.html' : 'index.html';
}

// Global sign out helper
async function handleLogout(e) {
    if (e) e.preventDefault();
    if (firebaseInitialized && firebaseAuth) {
        try {
            await firebaseAuth.signOut();
        } catch (err) {
            console.error("Sign out failed", err);
        }
    }
    window.location.href = getMainUrl();
}
