// cloud-sync.js (Bản chống vòng lặp reload)
const _firebaseConfig = {
    apiKey: "AIzaSyAxB99R3jKMQJR2nEUUPMC6K-dYeRtqixU",
    authDomain: "ctus-er.firebaseapp.com",
    projectId: "ctus-er",
    storageBucket: "ctus-er.firebasestorage.app",
    messagingSenderId: "33938947081",
    appId: "1:33938947081:web:1e501191443f1108588cd8",
    measurementId: "G-XZPEPWWKD1"
};

if (!firebase.apps.length) {
    firebase.initializeApp(_firebaseConfig);
}

const syncAuth = firebase.auth();
const syncDb = firebase.firestore();

let isApplyingCloudData = false;
let syncTimer = null;

// Chỉ đồng bộ các key liên quan đến GPA / CTĐT / Tra cứu (bỏ qua key hệ thống của index.html)
function shouldSyncKey(key) {
    if (!key) return false;
    const ignoredPrefixes = ["firebase:", "srl_", "activities", "coreActivities", "sv5t", "studentProfile", "wordInfo"];
    return !ignoredPrefixes.some(prefix => key.startsWith(prefix));
}

// 1. Đẩy dữ liệu lên Firestore
function scheduleCloudBackup() {
    const user = syncAuth.currentUser;
    if (!user || isApplyingCloudData) return;

    clearTimeout(syncTimer);
    syncTimer = setTimeout(async () => {
        const payload = {};
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (shouldSyncKey(k)) {
                payload[k] = localStorage.getItem(k);
            }
        }

        try {
            await syncDb.collection("users").doc(user.uid).set({
                gpaStorage: payload,
                lastSyncedAt: firebase.firestore.FieldValue.serverTimestamp()
            }, { merge: true });
            console.log("[CloudSync] Đã lưu điểm lên Firestore!");
        } catch (e) {
            console.error("[CloudSync] Lỗi ghi Firestore:", e);
        }
    }, 1500);
}

// 2. Bắt sự kiện ghi/xóa localStorage
const _origSetItem = localStorage.setItem;
localStorage.setItem = function(key, value) {
    const oldVal = localStorage.getItem(key);
    _origSetItem.apply(this, arguments);
    if (shouldSyncKey(key) && !isApplyingCloudData && oldVal !== String(value)) {
        scheduleCloudBackup();
    }
};

const _origRemoveItem = localStorage.removeItem;
localStorage.removeItem = function(key) {
    _origRemoveItem.apply(this, arguments);
    if (shouldSyncKey(key) && !isApplyingCloudData) {
        scheduleCloudBackup();
    }
};

// 3. Kéo dữ liệu từ Firestore về máy (Chỉ cập nhật ngầm, KHÔNG reload trang)
syncAuth.onAuthStateChanged((user) => {
    if (!user) return;

    syncDb.collection("users").doc(user.uid).onSnapshot((doc) => {
        // Bỏ qua snapshot cục bộ do chính tab này vừa ghi lên
        if (doc.metadata.hasPendingWrites) return;

        if (!doc.exists || !doc.data().gpaStorage) {
            scheduleCloudBackup();
            return;
        }

        const cloudStorage = doc.data().gpaStorage;
        isApplyingCloudData = true;
        let changed = false;

        Object.keys(cloudStorage).forEach((key) => {
            if (shouldSyncKey(key) && localStorage.getItem(key) !== cloudStorage[key]) {
                _origSetItem.call(localStorage, key, cloudStorage[key]);
                changed = true;
            }
        });

        isApplyingCloudData = false;

        // Nếu đang ở trang GPA/CTĐT và nhận dữ liệu mới từ thiết bị khác thì chỉ reload 1 lần duy nhất
        if (changed && !window.location.pathname.endsWith("index.html")) {
            if (!sessionStorage.getItem("reloaded_once")) {
                sessionStorage.setItem("reloaded_once", "1");
                location.reload();
            }
        } else {
            sessionStorage.removeItem("reloaded_once");
        }
    });
});