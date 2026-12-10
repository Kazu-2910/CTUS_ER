// cloud-sync.js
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

// Bật lưu đệm Offline cho App Android
syncDb.enablePersistence().catch(() => {});

let isApplyingCloudData = false;
let syncTimer = null;

// 1. Đẩy toàn bộ localStorage lên Firestore (chờ 1.5s sau lần nhập cuối mới gửi)
function scheduleCloudBackup() {
    const user = syncAuth.currentUser;
    if (!user || isApplyingCloudData) return;

    clearTimeout(syncTimer);
    syncTimer = setTimeout(async () => {
        const payload = {};
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            // Bỏ qua các key nội bộ của Firebase và theme/nhạc nền nếu không cần
            if (!k.startsWith("firebase:")) {
                payload[k] = localStorage.getItem(k);
            }
        }

        try {
            await syncDb.collection("users").doc(user.uid).set({
                appStorage: payload,
                lastSyncedAt: firebase.firestore.FieldValue.serverTimestamp()
            }, { merge: true });
            console.log("[CloudSync] Đã đồng bộ lên Firestore!");
        } catch (e) {
            console.error("[CloudSync] Lỗi ghi Firestore:", e);
        }
    }, 1500);
}

// 2. Tự động bắt sự kiện mỗi khi trang web/app lưu dữ liệu vào localStorage
const _origSetItem = localStorage.setItem;
localStorage.setItem = function(key, value) {
    _origSetItem.apply(this, arguments);
    if (!key.startsWith("firebase:") && !isApplyingCloudData) {
        scheduleCloudBackup();
    }
};

// 3. Tự động kéo dữ liệu từ Firestore về máy khi đăng nhập hoặc có thay đổi từ thiết bị khác
syncAuth.onAuthStateChanged((user) => {
    if (!user) return;

    syncDb.collection("users").doc(user.uid).onSnapshot((doc) => {
        if (!doc.exists || !doc.data().appStorage) {
            // Lần đầu tiên: đẩy toàn bộ dữ liệu cũ đang có trên máy lên mây
            scheduleCloudBackup();
            return;
        }

        const cloudStorage = doc.data().appStorage;
        isApplyingCloudData = true;
        let changed = false;

        Object.keys(cloudStorage).forEach((key) => {
            if (localStorage.getItem(key) !== cloudStorage[key]) {
                _origSetItem.call(localStorage, key, cloudStorage[key]);
                changed = true;
            }
        });

        isApplyingCloudData = false;

        // Nếu nhận được dữ liệu mới từ thiết bị kia thì tải lại trang để cập nhật giao diện
        if (changed) {
            location.reload();
        }
    });
});