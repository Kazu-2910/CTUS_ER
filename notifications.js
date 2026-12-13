/* =========================================================================
 * TRUNG TÂM THÔNG BÁO - SỔ RÈN LUYỆN
 *  - Nhắc hoạt động có nhập giờ: trước 1 tiếng (tính từ danh sách hoạt động)
 *  - Admin gửi: được tặng mã, bị thu hồi / được trả lại huy hiệu
 *    (lưu ở users/{uid}/notifications, cần Firestore Rules tương ứng)
 * ========================================================================= */
(function () {
    const HOUR = 3600000;
    let uid = null;
    let stop = null;
    let cloud = [];
    let reminders = [];
    const scheduled = new Set();

    const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const isNative = () => Boolean(window.Capacitor?.isNativePlatform?.());
    const load = key => { try { return JSON.parse(localStorage.getItem(`${key}_${uid}`)) || []; } catch (_) { return []; } };
    const save = (key, list) => { try { localStorage.setItem(`${key}_${uid}`, JSON.stringify(list.slice(-200))); } catch (_) {} };
    const col = () => firebase.firestore().collection("users").doc(uid).collection("notifications");

    // Thông báo ra ngoài màn hình (chỉ 1 lần cho mỗi mục)
    async function popup(item) {
        const shown = load("srl_noti_shown");
        if (shown.includes(item.id)) return;
        save("srl_noti_shown", [...shown, item.id]);
        try {
            if (isNative()) {
                const { LocalNotifications } = window.Capacitor.Plugins;
                if ((await LocalNotifications.requestPermissions()).display !== "granted") return;
                await LocalNotifications.schedule({ notifications: [{
                    id: Math.floor(Math.random() * 2000000000),
                    title: item.title, body: item.body,
                    schedule: { at: new Date(Date.now() + 500), allowWhileIdle: true }
                }] });
            } else if (window.Notification && Notification.permission === "granted") {
                new Notification(item.title, { body: item.body });
            }
        } catch (err) {
            console.warn("[Thông báo] Không hiện được thông báo:", err);
        }
    }

    // Quét hoạt động: đến mốc trước 1 tiếng thì đưa vào chuông
    function checkActivities() {
        if (!uid || typeof activities === "undefined" || !Array.isArray(activities)) return;
        const now = Date.now();
        const read = load("srl_noti_read");
        const hidden = load("srl_noti_hidden");
        reminders = [];

        activities.forEach(act => {
            if (!act?.date || !act?.time) return;
            const start = new Date(`${act.date}T${act.time}:00`).getTime();
            if (Number.isNaN(start)) return;

            // App Android: đặt lịch cả cho hoạt động đồng bộ từ máy khác về
            const key = `${act.id}_${start}`;
            if (isNative() && start - HOUR > now && !scheduled.has(key) && typeof scheduleActivityNotification === "function") {
                scheduled.add(key);
                scheduleActivityNotification(act);
            }

            if (now < start - HOUR || now > start + 24 * HOUR) return;
            const id = `act_${key}`;
            if (hidden.includes(id)) return;
            const name = (typeof getUserActivityName === "function" ? getUserActivityName(act) : "") || act.name || "Hoạt động";
            const day = act.date.split("-").reverse().join("/");
            const item = {
                id,
                type: "activity",
                title: now < start ? "⏰ Hoạt động sắp diễn ra" : "⏰ Hoạt động đã bắt đầu",
                body: `${name} — ${act.time} ngày ${day}${act.org ? `, ${act.org}` : ""}`,
                createdAt: start - HOUR,
                read: read.includes(id)
            };
            reminders.push(item);
            // App Android đã có lịch nhắc riêng nên không bắn trùng
            if (!isNative() && now < start) popup(item);
        });
        // Nhắc khi còn lượt chọn huy hiệu Tết của năm trước
        (window.SRLMembership?.getPendingTetPicks?.() || []).forEach(p => {
            const id = `tet_${p.field}_${p.year}`;
            if (hidden.includes(id)) return;
            reminders.push({
                id, type: "activity", tet: true,
                title: "🧧 Bạn còn lượt chọn huy hiệu",
                body: `${p.label}: chọn 1 huy hiệu năm trước, hạn đến hết ngày ${p.deadline.split("-").reverse().join("/")}.`,
                createdAt: now,
                read: read.includes(id)
            });
        });
        render();
    }

    const all = () => [...reminders, ...cloud].sort((a, b) => b.createdAt - a.createdAt);

    function markRead(list) {
        list.filter(i => !i.read).forEach(i => {
            i.read = true;
            if (i.type === "activity") save("srl_noti_read", [...load("srl_noti_read"), i.id]);
            else col().doc(i.id).update({ read: true }).catch(() => {});
        });
    }

    function remove(item) {
        if (item.type === "activity") {
            save("srl_noti_hidden", [...load("srl_noti_hidden"), item.id]);
            reminders = reminders.filter(i => i.id !== item.id);
        } else {
            cloud = cloud.filter(i => i.id !== item.id);
            col().doc(item.id).delete().catch(err => console.warn("[Thông báo] Không xóa được:", err));
        }
        render();
    }

    // Mở bảng huy hiệu và điền sẵn mã được tặng
    function useCode(code) {
        if (!window.SRLMembership || !window.SRL_MEMBERSHIP) return;
        closePanel();
        window.SRLMembership.openMembershipModal(window.SRL_MEMBERSHIP);
        const input = document.getElementById("srlRedeemCodeInput");
        if (input) { input.value = code; input.focus(); }
    }

    function closePanel() {
        const panel = document.getElementById("srl-noti-panel");
        if (panel) panel.hidden = true;
    }

    function render() {
        const list = all();
        const unread = list.filter(i => !i.read).length;
        const dot = document.getElementById("srl-noti-dot");
        if (dot) { dot.hidden = !unread; dot.textContent = unread > 9 ? "9+" : unread; }

        const box = document.getElementById("srl-noti-list");
        if (!box) return;
        const ago = t => {
            const m = Math.floor((Date.now() - t) / 60000);
            if (m < 1) return "Vừa xong";
            if (m < 60) return `${m} phút trước`;
            if (m < 1440) return `${Math.floor(m / 60)} giờ trước`;
            return new Date(t).toLocaleDateString("vi-VN");
        };
        box.innerHTML = list.length ? list.map(i => `
            <div class="srl-noti-item ${i.read ? "" : "is-new"}" data-id="${esc(i.id)}">
                <div style="flex:1; min-width:0;">
                    <div class="srl-noti-title">${esc(i.title)}</div>
                    <div class="srl-noti-body">${esc(i.body)}</div>
                    ${i.code ? `<button type="button" class="srl-noti-code" data-use="${esc(i.code)}">Dùng mã ${esc(i.code)}</button>` : ""}
                    ${i.tet ? `<button type="button" class="srl-noti-code" data-tet>Chọn ngay</button>` : ""}
                    <div class="srl-noti-time">${ago(i.createdAt)}</div>
                </div>
                <button type="button" class="srl-noti-x" data-del aria-label="Xóa">&times;</button>
            </div>`).join("") : `<div class="srl-noti-empty">Chưa có thông báo nào.</div>`;
    }

    function mount() {
        if (document.getElementById("srl-noti-btn")) return;
        const actions = document.querySelector(".header-actions");
        if (!actions) return;

        const style = document.createElement("style");
        style.textContent = `
            #srl-noti-btn { position: relative; width: 42px; height: 42px; padding: 0; flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center; }
            #srl-noti-dot { position: absolute; top: -6px; right: -6px; min-width: 18px; height: 18px; padding: 0 4px; box-sizing: border-box; border-radius: 999px; background: #ef4444; color: #fff; font-size: 11px; font-weight: 800; line-height: 18px; }
            #srl-noti-dot[hidden], #srl-noti-panel[hidden] { display: none !important; }
            #srl-noti-panel { position: fixed; z-index: 9000; width: 360px; max-width: calc(100vw - 24px); max-height: 70vh; display: flex; flex-direction: column; background: #fff; color: #0f172a; border: 1px solid #e2e8f0; border-radius: 14px; box-shadow: 0 16px 40px rgba(15,23,42,.22); overflow: hidden; text-align: left; }
            .srl-noti-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 12px 14px; border-bottom: 1px solid #e2e8f0; font-weight: 800; }
            .srl-noti-head button { border: none; background: none; color: #2563eb; font-size: 12px; font-weight: 700; cursor: pointer; }
            #srl-noti-list { overflow-y: auto; }
            .srl-noti-item { display: flex; gap: 8px; padding: 11px 14px; border-bottom: 1px solid #f1f5f9; cursor: pointer; }
            .srl-noti-item.is-new { background: #eff6ff; }
            .srl-noti-title { font-size: 13px; font-weight: 800; }
            .srl-noti-body { font-size: 12.5px; line-height: 1.5; color: #475569; margin-top: 2px; overflow-wrap: anywhere; }
            .srl-noti-time { font-size: 11px; color: #94a3b8; margin-top: 4px; }
            .srl-noti-code { margin-top: 6px; padding: 5px 12px; border: none; border-radius: 999px; background: #2563eb; color: #fff; font-size: 12px; font-weight: 800; cursor: pointer; }
            .srl-noti-x { border: none; background: none; color: #94a3b8; font-size: 18px; cursor: pointer; align-self: flex-start; }
            .srl-noti-empty { padding: 34px 14px; text-align: center; font-size: 13px; color: #94a3b8; }
            @media (max-width: 900px) { #srl-noti-btn { width: 40px; height: 40px; } }
            body.dark-mode #srl-noti-panel { background: #1e293b; color: #f8fafc; border-color: #334155; }
            body.dark-mode .srl-noti-head, body.dark-mode .srl-noti-item { border-color: #334155; }
            body.dark-mode .srl-noti-item.is-new { background: rgba(56,189,248,.12); }
            body.dark-mode .srl-noti-body { color: #cbd5e1; }
        `;
        document.head.appendChild(style);

        const btn = document.createElement("button");
        btn.type = "button";
        btn.id = "srl-noti-btn";
        btn.className = "btn-outline";
        btn.title = "Thông báo";
        btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.7 21a2 2 0 0 1-3.4 0"></path></svg><span id="srl-noti-dot" hidden></span>`;
        actions.insertBefore(btn, actions.firstElementChild);

        // Điện thoại: chuông nằm cùng hàng với ô Học kỳ.
        // Đặt thẳng lên phần tử vì CSS của index.html ép ô Học kỳ rộng 100%.
        const semester = actions.querySelector(".semester-selector");
        const narrow = window.matchMedia("(max-width: 900px)");
        const fitRow = () => {
            if (!semester) return;
            if (narrow.matches) {
                semester.style.setProperty("flex", "1 1 0", "important");
                semester.style.setProperty("min-width", "0", "important");
                // Ép các nút còn lại xuống hàng dưới như cũ
                rowBreak.style.display = "block";
            } else {
                semester.style.removeProperty("flex");
                semester.style.removeProperty("min-width");
                rowBreak.style.display = "none";
            }
        };
        const rowBreak = document.createElement("span");
        rowBreak.style.cssText = "flex-basis:100%; height:0; margin-top:-8px;";
        semester?.after(rowBreak);
        narrow.addEventListener("change", fitRow);
        fitRow();

        const panel = document.createElement("div");
        panel.id = "srl-noti-panel";
        panel.hidden = true;
        panel.innerHTML = `<div class="srl-noti-head"><span>Thông báo</span><button type="button" data-read-all>Đánh dấu đã đọc</button></div><div id="srl-noti-list"></div>`;
        document.body.appendChild(panel);

        btn.addEventListener("click", e => {
            e.stopPropagation();
            panel.hidden = !panel.hidden;
            if (panel.hidden) return;
            const r = btn.getBoundingClientRect();
            const width = Math.min(360, window.innerWidth - 24);
            panel.style.top = `${r.bottom + 8}px`;
            panel.style.left = `${Math.max(12, Math.min(r.right - width, window.innerWidth - width - 12))}px`;
            // Trình duyệt chỉ cho xin quyền khi người dùng bấm
            if (!isNative() && window.Notification && Notification.permission === "default") Notification.requestPermission();
            checkActivities();
        });

        panel.addEventListener("click", e => {
            e.stopPropagation();
            if (e.target.closest("[data-read-all]")) { markRead(all()); render(); return; }
            const use = e.target.closest("[data-use]");
            const row = e.target.closest("[data-id]");
            const item = row && all().find(i => i.id === row.dataset.id);
            if (!item) return;
            if (e.target.closest("[data-del]")) return remove(item);
            markRead([item]);
            render();
            if (use) useCode(use.dataset.use);
            if (e.target.closest("[data-tet]")) { closePanel(); window.SRLMembership?.openTetPicker(); }
        });
        document.addEventListener("click", closePanel);
        render();
    }

    function watch(user) {
        if (stop) { stop(); stop = null; }
        uid = user?.uid || null;
        cloud = [];
        reminders = [];
        closePanel();
        render();
        if (!uid) return;

        stop = col().orderBy("createdAt", "desc").limit(50).onSnapshot(snap => {
            cloud = snap.docs.map(d => ({ read: false, createdAt: 0, ...d.data(), id: d.id }));
            cloud.filter(i => !i.read).forEach(popup);
            render();
        }, err => console.warn("[Thông báo] Không tải được:", err));
        setTimeout(checkActivities, 4000);
    }

    window.addEventListener("DOMContentLoaded", () => {
        mount();
        if (typeof firebase !== "undefined" && firebase.auth) firebase.auth().onAuthStateChanged(watch);
        setInterval(checkActivities, 30000);
    });

    window.SRLNotifications = { refresh: checkActivities };
})();