/**
 * =========================================================================
 * MODULE PHÂN HẠNG & THÀNH TỰU (MEMBERSHIP & ACHIEVEMENTS) - SỔ RÈN LUYỆN
 * Phiên bản v9.1 (Full 8-Group System + 20 Social Badges):
 *  - Tích hợp trọn bộ 8 nhóm huy hiệu + Nhóm Cơ Bản (23 cấp bậc):
 *    1. Nhóm Cơ Bản (23 cấp bậc: Member -> Bedrock)
 *    2. Nhóm Quản Trị (9 huy hiệu: Owner, Admin, Staff, Developer, Moderator, Supporter, Helper, Builder, Artist)
 *    3. Nhóm Danh Hiệu (9 huy hiệu: SV 5 Tốt, Guest, Player, Soldier, Warrior, Knight, Lord, Queen, King)
 *    4. Nhóm Độ Hiếm (8 mốc sưu tầm: Common -> Ultimate & Limited)
 *    5. Nhóm Thành Tựu (16 thành tựu: Night Owl, Early Bird, Streak 7->500, Perfectionist, Rising Star, Max Score, Volunteer, All-Rounder, Comeback)
 *    6. Nhóm Mạng Xã Hội (26 huy hiệu: 6 cũ + 20 mới Zalo -> LeetCode)
 *    7. Nhóm Các Ngày Lễ (18 sự kiện lễ hội trong năm)
 *    8. Nhóm Thần Thú (9 thường) & Thần Thú Động (9 động, tự mở theo bảng quy tắc) & Nhóm Đặc Biệt
 *  - Hàng đợi chúc mừng (Celebration Queue) hiển thị lần lượt từng popup
 *  - Hiển thị đồng bộ 1 huy hiệu đang trang bị ở cả Sidebar & Welcome Card
 * =========================================================================
 */
(function () {
    // 0. DANH SÁCH ADMIN ĐỘC QUYỀN
    const ADMIN_EMAILS = [
        "trib2510141@student.ctu.edu.vn"
    ];
    const ADMIN_UIDS = [
        "cKVek3768ialqYy9ojlaVExuk7m1"
    ];

    // 1. NHÓM CƠ BẢN (23 CẤP BẬC CHÍNH)
    const TIERS = [
        {
            id: "member", name: "Member", cssClass: "tier-member", icon: "fa-user",
            condText: "Mới lập tài khoản trên hệ thống",
            check: () => true
        },
        {
            id: "stone", name: "Stone", cssClass: "tier-stone", icon: "fa-cube",
            condText: "Tham gia đủ 3 ngày + tích lũy 2 ngày",
            check: (s) => s.acc >= 3 && s.act >= 2
        },
        {
            id: "standard", name: "Standard", cssClass: "tier-standard", icon: "fa-id-badge",
            condText: "Tham gia đủ 7 ngày + tích lũy 3 ngày",
            check: (s) => s.acc >= 7 && s.act >= 3
        },
        {
            id: "coal", name: "Coal", cssClass: "tier-coal", icon: "fa-burn",
            condText: "Tham gia đủ 10 ngày + tích lũy 5 ngày",
            check: (s) => s.acc >= 10 && s.act >= 5
        },
        {
            id: "active", name: "Active", cssClass: "tier-active srl-shimmer", icon: "fa-bolt",
            condText: "Tham gia đủ 15 ngày + tích lũy 7 ngày",
            check: (s) => s.acc >= 15 && s.act >= 7
        },
        {
            id: "iron", name: "Iron", cssClass: "tier-iron srl-shimmer", icon: "fa-shield-alt",
            condText: "Tham gia đủ 20 ngày + tích lũy 12 ngày + ĐRL ≥ 50",
            check: (s) => s.acc >= 20 && s.act >= 12 && s.max >= 50
        },
        {
            id: "silver", name: "Silver", cssClass: "tier-silver srl-shimmer", icon: "fa-shield-alt",
            condText: "Tham gia đủ 30 ngày + tích lũy 15 ngày + ĐRL ≥ 50",
            check: (s) => s.acc >= 30 && s.act >= 15 && s.max >= 50
        },
        {
            id: "titanium", name: "Titanium", cssClass: "tier-titanium srl-shimmer", icon: "fa-atom",
            condText: "Tham gia đủ 38 ngày + tích lũy 22 ngày + ĐRL ≥ 50",
            check: (s) => s.acc >= 38 && s.act >= 22 && s.max >= 50
        },
        {
            id: "copper", name: "Copper", cssClass: "tier-copper srl-shimmer", icon: "fa-coins",
            condText: "Tham gia đủ 45 ngày + tích lũy 30 ngày + ĐRL ≥ 50",
            check: (s) => s.acc >= 45 && s.act >= 30 && s.max >= 50
        },
        {
            id: "gold", name: "Gold", cssClass: "tier-gold srl-shimmer", icon: "fa-medal",
            condText: "Tham gia đủ 60 ngày + tích lũy 45 ngày + ĐRL ≥ 70",
            check: (s) => s.acc >= 60 && s.act >= 45 && s.max >= 70
        },
        {
            id: "elite", name: "Elite", cssClass: "tier-elite srl-shimmer", icon: "fa-star",
            condText: "Tham gia đủ 80 ngày + tích lũy 65 ngày + ĐRL ≥ 80",
            check: (s) => s.acc >= 80 && s.act >= 65 && s.max >= 80
        },
        {
            id: "emerald", name: "Emerald", cssClass: "tier-emerald srl-shimmer", icon: "fa-gem",
            condText: "Tham gia đủ 100 ngày + tích lũy 90 ngày + ĐRL ≥ 90",
            check: (s) => s.acc >= 100 && s.act >= 90 && (s.max >= 90 || s.c90 >= 1)
        },
        {
            id: "legend", name: "Legend", cssClass: "tier-legend", icon: "fa-fire",
            condText: "Tham gia đủ 150 ngày + tích lũy 110 ngày + ĐRL đạt 100",
            check: (s) => s.acc >= 150 && s.act >= 110 && (s.max >= 100 || s.c100 >= 1)
        },
        {
            id: "diamond", name: "Diamond", cssClass: "tier-diamond srl-shimmer", icon: "fa-gem",
            condText: "Tham gia đủ 180 ngày + có 2 lần đạt 90 ĐRL",
            check: (s) => s.acc >= 180 && s.c90 >= 2
        },
        {
            id: "vip", name: "VIP", cssClass: "tier-vip", icon: "fa-crown",
            condText: "Tham gia đủ 215 ngày + có 2 lần đạt 95 ĐRL",
            check: (s) => s.acc >= 215 && s.c95 >= 2
        },
        {
            id: "vip_plus", name: "VIP+", cssClass: "tier-vip-plus srl-shimmer", icon: "fa-crown",
            condText: "Giữ vững danh hiệu VIP thêm 1 học kỳ đạt từ 95 ĐRL trở lên",
            check: (s) => s.acc >= 245 && s.c95 >= 3
        },
        {
            id: "netherite", name: "Netherite", cssClass: "tier-netherite", icon: "fa-dice-d20",
            condText: "Tham gia đủ 250 ngày + có 2 lần đạt 100 ĐRL",
            check: (s) => s.acc >= 250 && s.c100 >= 2
        },
        {
            id: "vvip", name: "VVIP", cssClass: "tier-vvip", icon: "fa-sun",
            condText: "Tham gia đủ 300 ngày + có 3 lần đạt 100 ĐRL",
            check: (s) => s.acc >= 300 && s.c100 >= 3
        },
        {
            id: "obsidian", name: "Obsidian", cssClass: "tier-obsidian", icon: "fa-monument",
            condText: "Tham gia đủ 365 ngày + có 5 lần đạt 100 ĐRL",
            check: (s) => s.acc >= 365 && s.c100 >= 5
        },
        {
            id: "mvp", name: "MVP", cssClass: "tier-mvp", icon: "fa-trophy",
            condText: "Giữ vững danh hiệu VVIP thêm 2 học kỳ đạt từ 100 ĐRL trở lên",
            check: (s) => s.acc >= 400 && s.c100 >= 5
        },
        {
            id: "mvp_plus", name: "MVP+", cssClass: "tier-mvp-plus srl-shimmer", icon: "fa-trophy",
            condText: "Giữ vững danh hiệu MVP thêm 5 học kỳ đạt từ 100 ĐRL trở lên",
            check: (s) => s.acc >= 450 && s.c100 >= 7
        },
        {
            id: "master", name: "Master", cssClass: "tier-master", icon: "fa-dragon",
            condText: "Tham gia đủ 500 ngày + có 8 lần đạt 100 ĐRL",
            check: (s) => s.acc >= 500 && s.c100 >= 8
        },
        {
            id: "bedrock", name: "Bedrock", cssClass: "tier-bedrock", icon: "fa-cubes",
            condText: "Sở hữu tất cả các huy hiệu trên hệ thống",
            check: (s) => Boolean(s.hasAllBadges)
        }
    ];

    // 2. NHÓM CÁC NGÀY LỄ (17 NGÀY CỐ ĐỊNH + EXAM SURVIVOR)
    const EVENT_BADGES = [
        {
            id: "lunar_new_year",
            month: 1, day: 1,
            title: "Tết Nguyên Đán",
            badgeText: "Tết Nguyên Đán",
            emoji: "🌸",
            cssClass: "ach-lunar",
            desc: "Đăng nhập vào ngày Tết Nguyên Đán (từ 00:00 ngày 01/01)."
        },
        {
            id: "student_day",
            month: 1, day: 9,
            title: "Ngày truyền thống HSSV VN",
            badgeText: "Student Day",
            emoji: "🎓",
            cssClass: "ach-student-day",
            desc: "Đăng nhập chào mừng Ngày truyền thống HSSV Việt Nam (từ 00:00 ngày 09/01)."
        },
        {
            id: "color_festival",
            month: 1, day: 10,
            title: "Color Festival",
            badgeText: "Color Fest",
            emoji: "🎨",
            cssClass: "ach-color",
            desc: "Đăng nhập vào ngày Lễ Hội Sắc Màu (từ 00:00 ngày 10/01)."
        },
        {
            id: "valentine",
            month: 2, day: 14,
            title: "Valentine",
            badgeText: "Valentine",
            emoji: "💖",
            cssClass: "ach-valentine",
            desc: "Đăng nhập vào ngày Lễ Tình Nhân (từ 00:00 ngày 14/02)."
        },
        {
            id: "womens_day",
            month: 3, day: 8,
            title: "Women's Day 8/3",
            badgeText: "Women's Day",
            emoji: "🌷",
            cssClass: "ach-womens-day",
            desc: "Đăng nhập chào mừng Ngày Quốc tế Phụ nữ (từ 00:00 ngày 08/03)."
        },
        {
            id: "youth_union",
            month: 3, day: 26,
            title: "Ngày thành lập Đoàn 26/3",
            badgeText: "Youth Union",
            emoji: "💙",
            cssClass: "ach-youth-union",
            desc: "Đăng nhập kỷ niệm Ngày thành lập Đoàn TNCS Hồ Chí Minh (từ 00:00 ngày 26/03)."
        },
        {
            id: "easter_day",
            month: 3, day: 28,
            title: "Easter Day",
            badgeText: "Easter Day",
            emoji: "🐰",
            cssClass: "ach-easter",
            desc: "Đăng nhập vào ngày Lễ Phục Sinh (từ 00:00 ngày 28/03)."
        },
        {
            id: "earth_hour",
            month: 4, day: 22,
            title: "Earth Hour",
            badgeText: "Earth Hour",
            emoji: "🌍",
            cssClass: "ach-earth",
            desc: "Đăng nhập hưởng ứng Giờ Trái Đất (từ 00:00 ngày 22/04)."
        },
        {
            id: "reunification_day",
            month: 4, day: 30,
            title: "Giải phóng miền Nam 30/4",
            badgeText: "Reunification",
            emoji: "⭐",
            cssClass: "ach-reunification",
            desc: "Đăng nhập kỷ niệm Ngày Giải phóng miền Nam 30/4 (từ 00:00 ngày 30/04)."
        },
        {
            id: "lantern_festival",
            month: 7, day: 1,
            title: "Lantern Festival",
            badgeText: "Lantern Fest",
            emoji: "🏮",
            cssClass: "ach-lantern",
            desc: "Đăng nhập vào ngày Lễ Hội Đèn Lồng (từ 00:00 ngày 01/07)."
        },
        {
            id: "mid_autumn",
            month: 8, day: 15,
            title: "Mid-Autumn Festival",
            badgeText: "Mid-Autumn",
            emoji: "🥮",
            cssClass: "ach-midautumn",
            desc: "Đăng nhập vào ngày Tết Trung Thu (từ 00:00 ngày 15/08)."
        },
        {
            id: "national_day",
            month: 9, day: 2,
            title: "Quốc khánh Việt Nam 2/9",
            badgeText: "VN National Day",
            emoji: "🇻🇳",
            cssClass: "ach-national",
            desc: "Đăng nhập chào mừng Quốc khánh Việt Nam 2/9 (từ 00:00 ngày 02/09)."
        },
        {
            id: "back_to_school",
            month: 9, day: 5,
            title: "Khai giảng năm học mới",
            badgeText: "Back To School",
            emoji: "🎒",
            cssClass: "ach-back-to-school",
            desc: "Đăng nhập hưởng ứng ngày Khai giảng năm học mới (từ 00:00 ngày 05/09)."
        },
        {
            id: "trick_or_treat",
            month: 10, day: 1,
            title: "Trick or Treat",
            badgeText: "Trick or Treat",
            emoji: "🍬",
            cssClass: "ach-trick",
            desc: "Đăng nhập mùa lễ hội kẹo ngọt (từ 00:00 ngày 01/10)."
        },
        {
            id: "halloween",
            month: 10, day: 31,
            title: "Halloween",
            badgeText: "Halloween",
            emoji: "🎃",
            cssClass: "ach-halloween",
            desc: "Đăng nhập vào đêm hội hóa trang Halloween (từ 00:00 ngày 31/10)."
        },
        {
            id: "teachers_day",
            month: 11, day: 20,
            title: "Ngày Nhà giáo Việt Nam 20/11",
            badgeText: "Teacher's Day",
            emoji: "💐",
            cssClass: "ach-teachers-day",
            desc: "Đăng nhập tri ân Ngày Nhà giáo Việt Nam (từ 00:00 ngày 20/11)."
        },
        {
            id: "christmas",
            month: 12, day: 24,
            title: "Christmas",
            badgeText: "Christmas",
            emoji: "🎄",
            cssClass: "ach-christmas",
            desc: "Đăng nhập vào đêm Giáng Sinh (từ 00:00 ngày 24/12)."
        }
    ];

    // 2B. DANH SÁCH MÃ CODE THƯỞNG CÓ SẴN (MẶC ĐỊNH)
    //     Hiện để TRỐNG: không còn mã nào viết cứng trong code. Mã thưởng do Admin tự tạo
    //     trong bảng "Quản Lý Mã Code Thưởng (Admin)" (lưu trên Firestore, mã 8 ký tự A-Z/0-9).
    //     Nếu muốn có lại mã cố định thì thêm vào mảng dưới dạng:
    //     { code: "ABCD2026", badgeId: "id_huy_hieu", label: "TÊN HIỂN THỊ" },
    const REWARD_CODES = [
    ];

    function generateRandomCode8() {
        const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        let out = "";
        for (let i = 0; i < 8; i++) {
            out += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return out;
    }

    // 2b. THẦN THÚ: 9 BẢN THƯỜNG ("Nhóm Thần Thú") + 9 BẢN ĐỘNG ("Nhóm Thần Thú Động")
    //     Mỗi huy hiệu nhận được theo 1 trong 2 cách:
    //       (1) Admin tặng bằng mã code (kể cả mã Admin tạo trong bảng quản lý), HOẶC
    //       (2) Tự mở khi sở hữu đủ các huy hiệu trong danh sách needs (theo bảng quy tắc).
    //     - needsNormal: điều kiện của bản thường. [] = chỉ nhận qua mã code Admin tặng.
    //     - needsAnim  : điều kiện của bản động.
    //     - "*normal" = đủ các bản thường còn lại; "*all" = đủ tất cả huy hiệu thần thú còn lại.
    //     - Các dòng được xét từ trên xuống dưới nên dòng dưới dùng được kết quả của dòng trên.
    //     - animReady:false = CHƯA có ảnh động riêng, tạm dùng ảnh tĩnh. Có file động thì sửa
    //       anim.img (và anim.css nếu cần) là xong.
    const BEAST_DEFS = [
        { key: "chu_tuoc", name: "Chu Tước", blurb: "Thần thú Chu Tước ngự lửa đỏ",
          normal: { img: "chu_tuoc_thuong.webp", css: "beast-thuong-chu-tuoc" },
          anim:   { img: "chu_tuoc.webp", css: "beast-chu-tuoc" },
          needsNormal: [],
          needsAnim: ["beast_chu_tuoc", "beast_bach_long"] },
        { key: "thanh_phong", name: "Thanh Phong", blurb: "Thần thú Thanh Phong ngự gió xanh",
          normal: { img: "thanh_phong_thuong.webp", css: "beast-thuong-thanh-phong" },
          anim:   { img: "thanh_phong.webp", css: "beast-thanh-phong" },
          needsNormal: [],
          needsAnim: ["beast_bach_long", "beast_chu_tuoc_dong"] },
        { key: "bach_ho", name: "Bạch Hổ", blurb: "Thần thú Bạch Hổ uy mãnh",
          normal: { img: "bach_ho_thuong.webp", css: "beast-bach-ho" },
          anim:   { img: "bach_ho.webp", css: "beast-bach-ho", animReady: false },
          needsNormal: ["beast_chu_tuoc", "beast_thanh_phong"],
          needsAnim: ["beast_chu_tuoc_dong", "beast_thanh_phong_dong"] },
        { key: "huyen_vu", name: "Huyền Vũ", blurb: "Thần thú Huyền Vũ trấn phương Bắc",
          normal: { img: "huyen_vu_thuong.webp", css: "beast-huyen-vu" },
          anim:   { img: "huyen_vu.webp", css: "beast-huyen-vu", animReady: false },
          needsNormal: ["beast_thanh_phong", "beast_bach_ho"],
          needsAnim: ["beast_thanh_phong_dong", "beast_bach_ho_dong"] },
        { key: "hoang_nghe", name: "Hoàng Nghê", blurb: "Thần thú Hoàng Nghê oai phong ánh kim",
          normal: { img: "hoang_nghe_thuong.webp", css: "beast-hoang-nghe" },
          anim:   { img: "hoang_nghe.webp", css: "beast-hoang-nghe", animReady: false },
          needsNormal: ["beast_bach_ho", "beast_huyen_vu"],
          needsAnim: ["beast_bach_ho_dong", "beast_huyen_vu_dong"] },
        { key: "cuu_tuong", name: "Cửu Tượng", blurb: "Thần thú Cửu Tượng uy nghi",
          normal: { img: "cuu_tuong_thuong.webp", css: "beast-thuong-cuu-tuong" },
          anim:   { img: "cuu_tuong.webp", css: "beast-cuu-tuong" },
          needsNormal: ["beast_huyen_vu", "beast_hoang_nghe"],
          needsAnim: ["beast_huyen_vu_dong", "beast_hoang_nghe_dong"] },
        { key: "ki_lan", name: "Kỳ Lân", blurb: "Thần thú Kỳ Lân dạo bước ngân hà",
          normal: { img: "ki_lan_thuong.webp", css: "beast-ki-lan" },
          anim:   { img: "ki_lan.webp", css: "beast-ki-lan", animReady: false },
          needsNormal: ["beast_hoang_nghe", "beast_cuu_tuong"],
          needsAnim: ["beast_hoang_nghe_dong", "beast_cuu_tuong_dong"] },
        { key: "thien_ma", name: "Thiên Mã", blurb: "Thần thú Thiên Mã sải cánh giữa trời sao",
          normal: { img: "thien_ma_thuong.webp", css: "beast-thien-ma" },
          anim:   { img: "thien_ma.webp", css: "beast-thien-ma", animReady: false },
          needsNormal: ["beast_cuu_tuong", "beast_ki_lan"],
          needsAnim: ["beast_cuu_tuong_dong", "beast_ki_lan_dong"] },
        // id giữ nguyên beast_bach_long (không đổi dữ liệu người dùng); tên hiển thị theo bảng là "Bạch Phong".
        { key: "bach_long", name: "Bạch Phong", blurb: "Thần thú Bạch Phong ngự mây xanh",
          normal: { img: "bach_long_thuong.webp", css: "beast-thuong-bach-long" },
          anim:   { img: "long.gif", css: "beast-bach-long" },
          needsNormal: "*normal",
          needsAnim: "*all" }
    ];

    // 2c. MÃ GỘP: "all" = nhận tất cả, "group:<tên nhóm>" = nhận cả một nhóm
    const TIER_GROUP = "Nhóm Cơ Bản";

    function hasTier(t, s) {
        if (s.revokedBadges?.[t.id]) return false;
        return Boolean(s.admin) || Boolean(s.unlockedEvents?.[t.id]) || t.check(s);
    }

    // OWNER và ADMIN không nằm trong mã gộp, chỉ tặng được bằng mã riêng từng huy hiệu
    const BUNDLE_EXCLUDED = ["role_owner", "role_admin"];

    // Trả về danh sách id được tặng bởi mã gộp, hoặc null nếu là mã 1 huy hiệu
    function resolveBundle(badgeId, achievements) {
        const id = String(badgeId || "");
        if (id === "all") return [...achievements.map(a => a.id), ...TIERS.map(t => t.id)].filter(x => !BUNDLE_EXCLUDED.includes(x));
        if (!id.startsWith("group:")) return null;
        const group = id.slice("group:".length);
        if (group === TIER_GROUP) return TIERS.map(t => t.id);
        return achievements.filter(a => a.group === group && !BUNDLE_EXCLUDED.includes(a.id)).map(a => a.id);
    }

    // 3. TỔNG HỢP TẤT CẢ CÁC NHÓM HUY HIỆU
    function evaluateAchievements(s) {
        const isAdmin = Boolean(s.admin);
        const manual = s.unlockedEvents || {};
        const revoked = s.revokedBadges || {}; // huy hiệu bị Admin thu hồi
        const streak = Number(s.streak || 0);

        // --- A. NHÓM ĐẶC BIỆT (4 huy hiệu logo full-image) ---
        const specialGroup = [
            {
                id: "honkai_star_rail",
                group: "Nhóm Đặc Biệt",
                title: "Honkai: Star Rail",
                badgeText: "Honkai Star Rail",
                img: "honkai_star_rail.webp",
                fullImage: true,
                cssClass: "ach-honkai",
                desc: "Nhận từ sự kiện giới hạn Honkai: Star Rail.",
                unlocked: isAdmin || Boolean(manual.honkai_star_rail)
            },
            {
                id: "honkai_nexus_anima",
                group: "Nhóm Đặc Biệt",
                title: "Honkai: Nexus Anima",
                badgeText: "Honkai Nexus Anima",
                img: "honkai_nexus_anima.webp",
                fullImage: true,
                cssClass: "ach-honkai",
                desc: "Nhận từ sự kiện giới hạn Honkai: Nexus Anima.",
                unlocked: isAdmin || Boolean(manual.honkai_nexus_anima)
            },
            {
                id: "cinnamoroll",
                group: "Nhóm Đặc Biệt",
                title: "Cinnamoroll",
                badgeText: "Cinnamoroll",
                img: "Cinnamoroll.png",
                fullImage: true,
                cssClass: "ach-cinnamoroll",
                desc: "Huy hiệu đặc biệt Cinnamoroll — mở khóa qua sự kiện hoặc mã code thưởng.",
                unlocked: isAdmin || Boolean(manual.cinnamoroll)
            },
            {
                id: "cinnamoroll_hd",
                group: "Nhóm Đặc Biệt",
                title: "Cinnamoroll HD",
                badgeText: "Cinnamoroll HD",
                img: "cinnamoroll_HD.webp",
                fullImage: true,
                cssClass: "ach-cinnamoroll ach-cinnamoroll-hd",
                desc: "Huy hiệu đặc biệt Cinnamoroll HD — mở khóa qua sự kiện hoặc mã code thưởng.",
                unlocked: isAdmin || Boolean(manual.cinnamoroll_hd)
            },
        ];

        // --- A2. NHÓM THẦN THÚ (9 bản thường) + A3. NHÓM THẦN THÚ ĐỘNG (9 bản động) ---
        const beastNormalIds = BEAST_DEFS.map(d => `beast_${d.key}`);
        const beastAnimIds = BEAST_DEFS.map(d => `beast_${d.key}_dong`);
        const beastOwned = {};
        const beastLabel = {};
        const buildBeast = (def, isAnim) => {
            const id = isAnim ? `beast_${def.key}_dong` : `beast_${def.key}`;
            const rule = isAnim ? def.needsAnim : def.needsNormal;
            let needs, needText;
            if (rule === "*normal") {
                needs = beastNormalIds.filter(x => x !== id);
                needText = `đủ ${needs.length} huy hiệu Thần Thú thường còn lại`;
            } else if (rule === "*all") {
                needs = [...beastNormalIds, ...beastAnimIds].filter(x => x !== id);
                needText = `đủ ${needs.length} huy hiệu Thần Thú còn lại (thường + động)`;
            } else {
                needs = rule;
                needText = needs.map(x => beastLabel[x]).join(" + ");
            }
            const have = needs.filter(x => beastOwned[x]).length;
            const unlocked = !revoked[id] && (isAdmin || Boolean(manual[id]) || (needs.length > 0 && have === needs.length));
            beastOwned[id] = unlocked;
            beastLabel[id] = isAnim ? `${def.name} Động` : `${def.name} (thường)`;
            const upper = def.name.toUpperCase();
            const asset = isAnim ? def.anim : def.normal;
            const how = needs.length === 0
                ? "chỉ nhận qua mã code do Admin tặng."
                : `nhận qua mã code do Admin tặng, hoặc tự mở khi sở hữu: ${needText} (Hiện tại: ${have}/${needs.length}).`;
            return {
                id,
                group: isAnim ? "Nhóm Thần Thú Động" : "Nhóm Thần Thú",
                title: isAnim ? `${upper} ĐỘNG` : upper,
                badgeText: upper, // chữ trên khung: bản động cũng chỉ ghi tên thần thú (title vẫn có "ĐỘNG" để phân biệt trong danh sách/popup/Admin)
                img: asset.img,
                fullImage: true,
                cssClass: `beast-badge ${asset.css}${isAnim ? " beast-anim" : ""}`,
                desc: isAnim ? `${def.blurb} hóa động — ${how}` : `${def.blurb} — ${how}`,
                unlocked
            };
        };
        const beastGroup = BEAST_DEFS.map(d => buildBeast(d, false));
        const beastAnimGroup = BEAST_DEFS.map(d => buildBeast(d, true));

        // --- B. NHÓM QUẢN TRỊ (9 huy hiệu) ---
        const staffGroup = [
            {
                id: "role_owner",
                group: "Nhóm Quản Trị",
                title: "OWNER",
                badgeText: "OWNER",
                icon: "fa-chess-king",
                cssClass: "role-owner",
                desc: "Cấp cao nhất dành cho Chủ nhiệm CLB / Bí thư Chi Đoàn / Chi hội trưởng.",
                unlocked: isAdmin || Boolean(manual.role_owner)
            },
            {
                id: "role_admin",
                group: "Nhóm Quản Trị",
                title: "ADMIN",
                badgeText: "ADMIN",
                icon: "fa-crown",
                cssClass: "role-admin",
                desc: "Quản trị viên có đặc quyền sở hữu toàn bộ hệ thống.",
                unlocked: isAdmin || Boolean(manual.role_admin)
            },
            {
                id: "role_staff",
                group: "Nhóm Quản Trị",
                title: "STAFF",
                badgeText: "STAFF",
                icon: "fa-id-card-alt",
                cssClass: "role-staff",
                desc: "Thành viên Ban tổ chức / Cộng tác viên trực tiếp vận hành chấm điểm.",
                unlocked: isAdmin || Boolean(manual.role_staff)
            },
            {
                id: "role_developer",
                group: "Nhóm Quản Trị",
                title: "DEVELOPER",
                badgeText: "DEVELOPER",
                icon: "fa-code",
                cssClass: "role-developer",
                desc: "Đội ngũ kỹ thuật phát triển, bảo trì mã nguồn web.",
                unlocked: isAdmin || Boolean(manual.role_developer)
            },
            {
                id: "role_moderator",
                group: "Nhóm Quản Trị",
                title: "MODERATOR",
                badgeText: "MODERATOR",
                icon: "fa-user-shield",
                cssClass: "role-moderator",
                desc: "Ban cán sự lớp quản lý theo dõi sổ rèn luyện.",
                unlocked: isAdmin || Boolean(manual.role_moderator)
            },
            {
                id: "role_supporter",
                group: "Nhóm Quản Trị",
                title: "SUPPORTER",
                badgeText: "SUPPORTER",
                icon: "fa-headset",
                cssClass: "role-supporter",
                desc: "Đội ngũ hỗ trợ giải đáp thắc mắc về ĐRL cho sinh viên.",
                unlocked: isAdmin || Boolean(manual.role_supporter)
            },
            {
                id: "role_helper",
                group: "Nhóm Quản Trị",
                title: "HELPER",
                badgeText: "HELPER",
                icon: "fa-hands-helping",
                cssClass: "role-helper",
                desc: "Tình nguyện viên hướng dẫn tân sinh viên sử dụng sổ rèn luyện.",
                unlocked: isAdmin || Boolean(manual.role_helper)
            },
            {
                id: "role_builder",
                group: "Nhóm Quản Trị",
                title: "BUILDER",
                badgeText: "BUILDER",
                icon: "fa-hammer",
                cssClass: "role-builder",
                desc: "Người đóng góp ý tưởng tính năng, bộ tiêu chí hoặc dữ liệu hoạt động mới.",
                unlocked: isAdmin || Boolean(manual.role_builder)
            },
            {
                id: "role_artist",
                group: "Nhóm Quản Trị",
                title: "ARTIST",
                badgeText: "ARTIST",
                icon: "fa-palette",
                cssClass: "role-artist",
                desc: "Thành viên thiết kế banner, huy hiệu, ấn phẩm truyền thông cho hệ thống.",
                unlocked: isAdmin || Boolean(manual.role_artist)
            }
        ];

        // --- C. NHÓM DANH HIỆU (9 huy hiệu) ---
        const titleGroup = [
            {
                id: "sv5t",
                group: "Nhóm Danh Hiệu",
                title: "SV 5 TỐT",
                badgeText: "SV 5 TỐT",
                icon: "fa-star",
                cssClass: "title-sv5t",
                desc: "Đạt danh hiệu Sinh viên 5 Tốt cấp ĐHCT.",
                unlocked: isAdmin || Boolean(s.sv5t) || Boolean(manual.sv5t)
            },
            {
                id: "title_guest",
                group: "Nhóm Danh Hiệu",
                title: "GUEST",
                badgeText: "GUEST",
                icon: "fa-user-clock",
                cssClass: "title-guest",
                desc: "Tài khoản khách hoặc sinh viên đang chờ xác minh MSSV.",
                unlocked: isAdmin || Boolean(s.isGuest) || Boolean(manual.title_guest)
            },
            {
                id: "title_player",
                group: "Nhóm Danh Hiệu",
                title: "PLAYER",
                badgeText: "PLAYER",
                icon: "fa-user-check",
                cssClass: "title-player",
                desc: "Sinh viên đã kích hoạt hồ sơ cá nhân trên hệ thống.",
                unlocked: isAdmin || Boolean(s.profileActivated) || Boolean(manual.title_player)
            },
            {
                id: "title_soldier",
                group: "Nhóm Danh Hiệu",
                title: "SOLDIER",
                badgeText: "SOLDIER",
                icon: "fa-shield-virus",
                cssClass: "title-soldier",
                desc: "Hoàn thành tối thiểu 3 hoạt động phong trào trong kỳ.",
                unlocked: isAdmin || s.activitiesCount >= 3 || Boolean(manual.title_soldier)
            },
            {
                id: "title_warrior",
                group: "Nhóm Danh Hiệu",
                title: "WARRIOR",
                badgeText: "WARRIOR",
                icon: "fa-khanda",
                cssClass: "title-warrior",
                desc: "Hoàn thành tối thiểu 8 hoạt động phong trào trong kỳ.",
                unlocked: isAdmin || s.activitiesCount >= 8 || Boolean(manual.title_warrior)
            },
            {
                id: "title_knight",
                group: "Nhóm Danh Hiệu",
                title: "KNIGHT",
                badgeText: "KNIGHT",
                icon: "fa-chess-knight",
                cssClass: "title-knight",
                desc: "Tham gia đầy đủ các chiến dịch tình nguyện lớn (Mùa hè xanh, Xuân tình nguyện).",
                unlocked: isAdmin || Boolean(manual.title_knight)
            },
            {
                id: "title_lord",
                group: "Nhóm Danh Hiệu",
                title: "LORD",
                badgeText: "LORD",
                icon: "fa-landmark",
                cssClass: "title-lord",
                desc: "Đạt danh hiệu Sinh viên Tốt cấp khoa / viện / trường.",
                unlocked: isAdmin || Boolean(manual.title_lord)
            },
            {
                id: "title_queen",
                group: "Nhóm Danh Hiệu",
                title: "QUEEN",
                badgeText: "QUEEN",
                icon: "fa-chess-queen",
                cssClass: "title-queen",
                desc: "Danh hiệu đặc biệt do Admin trao tặng.",
                unlocked: isAdmin || Boolean(manual.title_queen)
            },
            {
                id: "title_king",
                group: "Nhóm Danh Hiệu",
                title: "KING",
                badgeText: "KING",
                icon: "fa-crown",
                cssClass: "title-king",
                desc: "Danh hiệu đặc biệt do Admin trao tặng.",
                unlocked: isAdmin || Boolean(manual.title_king)
            }
        ];

        // --- D. NHÓM THÀNH TỰU (16 huy hiệu) ---
        const achievementGroup = [
            {
                id: "night_owl",
                group: "Nhóm Thành Tựu",
                title: "NIGHT OWL",
                badgeText: "NIGHT OWL",
                icon: "fa-moon",
                cssClass: "ach-night-owl",
                desc: "Đăng nhập và cập nhật sổ rèn luyện sau 23h đêm.",
                unlocked: isAdmin || Boolean(s.nightOwl)
            },
            {
                id: "early_bird",
                group: "Nhóm Thành Tựu",
                title: "EARLY BIRD",
                badgeText: "EARLY BIRD",
                icon: "fa-sun",
                cssClass: "ach-early-bird",
                desc: "Đăng nhập và cập nhật sổ rèn luyện khung 05:00 – 07:00 sáng.",
                unlocked: isAdmin || Boolean(s.earlyBird) || Boolean(manual.early_bird)
            },
            {
                id: "streak_7",
                group: "Nhóm Thành Tựu",
                title: "STREAK 7",
                badgeText: "STREAK 7",
                icon: "fa-fire",
                cssClass: "ach-streak-7",
                desc: `Mở web liên tiếp 7 ngày không đứt quãng (Hiện tại: ${streak} ngày).`,
                unlocked: isAdmin || streak >= 7
            },
            {
                id: "streak_30",
                group: "Nhóm Thành Tựu",
                title: "STREAK 30",
                badgeText: "STREAK 30",
                icon: "fa-fire-alt",
                cssClass: "ach-streak-30",
                desc: `Mở web liên tiếp 30 ngày không đứt quãng (Hiện tại: ${streak} ngày).`,
                unlocked: isAdmin || streak >= 30
            },
            {
                id: "streak_50",
                group: "Nhóm Thành Tựu",
                title: "STREAK 50",
                badgeText: "STREAK 50",
                icon: "fa-fire-alt",
                cssClass: "ach-streak-50",
                desc: `Duy trì chuỗi đăng nhập liên tiếp 50 ngày (Hiện tại: ${streak} ngày).`,
                unlocked: isAdmin || streak >= 50
            },
            {
                id: "streak_100",
                group: "Nhóm Thành Tựu",
                title: "STREAK 100",
                badgeText: "STREAK 100",
                icon: "fa-meteor",
                cssClass: "ach-streak-100",
                desc: `Duy trì chuỗi đăng nhập liên tiếp 100 ngày (Hiện tại: ${streak} ngày).`,
                unlocked: isAdmin || streak >= 100
            },
            {
                id: "streak_150",
                group: "Nhóm Thành Tựu",
                title: "STREAK 150",
                badgeText: "STREAK 150",
                icon: "fa-meteor",
                cssClass: "ach-streak-150",
                desc: `Duy trì chuỗi đăng nhập liên tiếp 150 ngày (Hiện tại: ${streak} ngày).`,
                unlocked: isAdmin || streak >= 150
            },
            {
                id: "streak_200",
                group: "Nhóm Thành Tựu",
                title: "STREAK 200",
                badgeText: "STREAK 200",
                icon: "fa-bolt",
                cssClass: "ach-streak-200",
                desc: `Duy trì chuỗi đăng nhập liên tiếp 200 ngày (Hiện tại: ${streak} ngày).`,
                unlocked: isAdmin || streak >= 200
            },
            {
                id: "streak_300",
                group: "Nhóm Thành Tựu",
                title: "STREAK 300",
                badgeText: "STREAK 300",
                icon: "fa-sun",
                cssClass: "ach-streak-300",
                desc: `Duy trì chuỗi đăng nhập liên tiếp 300 ngày (Hiện tại: ${streak} ngày).`,
                unlocked: isAdmin || streak >= 300
            },
            {
                id: "streak_500",
                group: "Nhóm Thành Tựu",
                title: "STREAK 500",
                badgeText: "STREAK 500",
                icon: "fa-crown",
                cssClass: "ach-streak-500",
                desc: `Duy trì chuỗi đăng nhập liên tiếp 500 ngày (Hiện tại: ${streak} ngày).`,
                unlocked: isAdmin || streak >= 500
            },
            {
                id: "perfectionist",
                group: "Nhóm Thành Tựu",
                title: "PERFECTIONIST",
                badgeText: "PERFECTIONIST",
                icon: "fa-check-double",
                cssClass: "ach-perfectionist",
                desc: "Đạt 100% minh chứng hợp lệ trong một học kỳ.",
                unlocked: isAdmin || Boolean(manual.perfectionist)
            },
            {
                id: "rising_star",
                group: "Nhóm Thành Tựu",
                title: "RISING STAR",
                badgeText: "RISING STAR",
                icon: "fa-chart-line",
                cssClass: "ach-rising-star",
                desc: "Điểm rèn luyện học kỳ tăng ít nhất 15 điểm so với kỳ liền trước.",
                unlocked: isAdmin || Boolean(s.risingStar) || Boolean(manual.rising_star)
            },
            {
                id: "max_score",
                group: "Nhóm Thành Tựu",
                title: "MAX SCORE",
                badgeText: "MAX SCORE",
                icon: "fa-award",
                cssClass: "ach-max-score",
                desc: "Lần đầu tiên đạt điểm rèn luyện tuyệt đối 100/100 trong một học kỳ.",
                unlocked: isAdmin || s.c100 >= 1 || Boolean(manual.max_score)
            },
            {
                id: "volunteer",
                group: "Nhóm Thành Tựu",
                title: "VOLUNTEER",
                badgeText: "VOLUNTEER",
                icon: "fa-hand-holding-heart",
                cssClass: "ach-volunteer",
                desc: "Tích lũy từ 5 hoạt động tình nguyện / công tác xã hội trở lên.",
                unlocked: isAdmin || s.volunteerCount >= 5 || Boolean(manual.volunteer)
            },
            {
                id: "all_rounder",
                group: "Nhóm Thành Tựu",
                title: "ALL-ROUNDER",
                badgeText: "ALL-ROUNDER",
                icon: "fa-shapes",
                cssClass: "ach-all-rounder",
                desc: "Có điểm tối đa ở tất cả các mục đánh giá trong bảng ĐRL.",
                unlocked: isAdmin || Boolean(manual.all_rounder)
            },
            {
                id: "comeback",
                group: "Nhóm Thành Tựu",
                title: "COMEBACK",
                badgeText: "COMEBACK",
                icon: "fa-redo-alt",
                cssClass: "ach-comeback",
                desc: "Quay lại đăng nhập và cập nhật sổ sau hơn 30 ngày gián đoạn.",
                unlocked: isAdmin || Boolean(s.comeback) || Boolean(manual.comeback)
            }
        ];

        // --- E. NHÓM MẠNG XÃ HỘI (6 huy hiệu cũ + 20 huy hiệu mới) ---
        const socialGroup = [
            {
                id: "social_facebook",
                group: "Nhóm Mạng Xã Hội",
                title: "FACEBOOK",
                badgeText: "FACEBOOK",
                icon: "fab fa-facebook-f",
                rawIcon: true,
                cssClass: "social-facebook",
                desc: "Huy hiệu kết nối cộng đồng Facebook (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_facebook)
            },
            {
                id: "social_youtube",
                group: "Nhóm Mạng Xã Hội",
                title: "YOUTUBE",
                badgeText: "YOUTUBE",
                icon: "fab fa-youtube",
                rawIcon: true,
                cssClass: "social-youtube",
                desc: "Huy hiệu nhà sáng tạo nội dung YouTube (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_youtube)
            },
            {
                id: "social_tiktok",
                group: "Nhóm Mạng Xã Hội",
                title: "TIKTOK",
                badgeText: "TIKTOK",
                icon: "fab fa-tiktok",
                rawIcon: true,
                cssClass: "social-tiktok",
                desc: "Huy hiệu xu hướng TikTok (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_tiktok)
            },
            {
                id: "social_discord",
                group: "Nhóm Mạng Xã Hội",
                title: "DISCORD",
                badgeText: "DISCORD",
                icon: "fab fa-discord",
                rawIcon: true,
                cssClass: "social-discord",
                desc: "Huy hiệu thành viên máy chủ Discord (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_discord)
            },
            {
                id: "social_nitro",
                group: "Nhóm Mạng Xã Hội",
                title: "NITRO",
                badgeText: "NITRO",
                icon: "fa-rocket",
                cssClass: "social-nitro",
                desc: "Huy hiệu người ủng hộ Nitro Boost (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_nitro)
            },
            {
                id: "social_twitch",
                group: "Nhóm Mạng Xã Hội",
                title: "TWITCH",
                badgeText: "TWITCH",
                icon: "fab fa-twitch",
                rawIcon: true,
                cssClass: "social-twitch",
                desc: "Huy hiệu đối tác phát sóng Twitch (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_twitch)
            },
            // 20 huy hiệu mạng xã hội mới
            {
                id: "social_zalo",
                group: "Nhóm Mạng Xã Hội",
                title: "ZALO",
                badgeText: "ZALO",
                icon: "fa-comment-dots",
                cssClass: "social-zalo",
                desc: "Huy hiệu kết nối cộng đồng Zalo (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_zalo)
            },
            {
                id: "social_instagram",
                group: "Nhóm Mạng Xã Hội",
                title: "INSTAGRAM",
                badgeText: "INSTAGRAM",
                icon: "fab fa-instagram",
                rawIcon: true,
                cssClass: "social-instagram",
                desc: "Huy hiệu hồ sơ Instagram (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_instagram)
            },
            {
                id: "social_threads",
                group: "Nhóm Mạng Xã Hội",
                title: "THREADS",
                badgeText: "THREADS",
                icon: "fab fa-threads",
                rawIcon: true,
                cssClass: "social-threads",
                desc: "Huy hiệu thành viên Threads (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_threads)
            },
            {
                id: "social_linkedin",
                group: "Nhóm Mạng Xã Hội",
                title: "LINKEDIN",
                badgeText: "LINKEDIN",
                icon: "fab fa-linkedin-in",
                rawIcon: true,
                cssClass: "social-linkedin",
                desc: "Huy hiệu hồ sơ chuyên nghiệp LinkedIn (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_linkedin)
            },
            {
                id: "social_telegram",
                group: "Nhóm Mạng Xã Hội",
                title: "TELEGRAM",
                badgeText: "TELEGRAM",
                icon: "fab fa-telegram-plane",
                rawIcon: true,
                cssClass: "social-telegram",
                desc: "Huy hiệu thành viên kênh Telegram (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_telegram)
            },
            {
                id: "social_github",
                group: "Nhóm Mạng Xã Hội",
                title: "GITHUB",
                badgeText: "GITHUB",
                icon: "fab fa-github",
                rawIcon: true,
                cssClass: "social-github",
                desc: "Huy hiệu nhà phát triển GitHub (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_github)
            },
            {
                id: "social_x_twitter",
                group: "Nhóm Mạng Xã Hội",
                title: "X (TWITTER)",
                badgeText: "X (TWITTER)",
                icon: "fab fa-x-twitter",
                rawIcon: true,
                cssClass: "social-x-twitter",
                desc: "Huy hiệu tài khoản X / Twitter (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_x_twitter)
            },
            {
                id: "social_spotify",
                group: "Nhóm Mạng Xã Hội",
                title: "SPOTIFY",
                badgeText: "SPOTIFY",
                icon: "fab fa-spotify",
                rawIcon: true,
                cssClass: "social-spotify",
                desc: "Huy hiệu người nghe nhạc Spotify (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_spotify)
            },
            {
                id: "social_messenger",
                group: "Nhóm Mạng Xã Hội",
                title: "MESSENGER",
                badgeText: "MESSENGER",
                icon: "fab fa-facebook-messenger",
                rawIcon: true,
                cssClass: "social-messenger",
                desc: "Huy hiệu kết nối Messenger (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_messenger)
            },
            {
                id: "social_pinterest",
                group: "Nhóm Mạng Xã Hội",
                title: "PINTEREST",
                badgeText: "PINTEREST",
                icon: "fab fa-pinterest-p",
                rawIcon: true,
                cssClass: "social-pinterest",
                desc: "Huy hiệu bộ sưu tập ý tưởng Pinterest (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_pinterest)
            },
            {
                id: "social_reddit",
                group: "Nhóm Mạng Xã Hội",
                title: "REDDIT",
                badgeText: "REDDIT",
                icon: "fab fa-reddit-alien",
                rawIcon: true,
                cssClass: "social-reddit",
                desc: "Huy hiệu thành viên cộng đồng Reddit (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_reddit)
            },
            {
                id: "social_snapchat",
                group: "Nhóm Mạng Xã Hội",
                title: "SNAPCHAT",
                badgeText: "SNAPCHAT",
                icon: "fab fa-snapchat-ghost",
                rawIcon: true,
                cssClass: "social-snapchat",
                desc: "Huy hiệu người dùng Snapchat (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_snapchat)
            },
            {
                id: "social_whatsapp",
                group: "Nhóm Mạng Xã Hội",
                title: "WHATSAPP",
                badgeText: "WHATSAPP",
                icon: "fab fa-whatsapp",
                rawIcon: true,
                cssClass: "social-whatsapp",
                desc: "Huy hiệu kết nối WhatsApp (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_whatsapp)
            },
            {
                id: "social_soundcloud",
                group: "Nhóm Mạng Xã Hội",
                title: "SOUNDCLOUD",
                badgeText: "SOUNDCLOUD",
                icon: "fab fa-soundcloud",
                rawIcon: true,
                cssClass: "social-soundcloud",
                desc: "Huy hiệu nghệ sĩ / người nghe SoundCloud (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_soundcloud)
            },
            {
                id: "social_behance",
                group: "Nhóm Mạng Xã Hội",
                title: "BEHANCE",
                badgeText: "BEHANCE",
                icon: "fab fa-behance",
                rawIcon: true,
                cssClass: "social-behance",
                desc: "Huy hiệu portfolio thiết kế Behance (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_behance)
            },
            {
                id: "social_medium",
                group: "Nhóm Mạng Xã Hội",
                title: "MEDIUM",
                badgeText: "MEDIUM",
                icon: "fab fa-medium-m",
                rawIcon: true,
                cssClass: "social-medium",
                desc: "Huy hiệu tác giả / độc giả Medium (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_medium)
            },
            {
                id: "social_notion",
                group: "Nhóm Mạng Xã Hội",
                title: "NOTION",
                badgeText: "NOTION",
                icon: "fa-sticky-note",
                cssClass: "social-notion",
                desc: "Huy hiệu người dùng / sáng tạo workspace Notion (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_notion)
            },
            {
                id: "social_capcut",
                group: "Nhóm Mạng Xã Hội",
                title: "CAPCUT",
                badgeText: "CAPCUT",
                icon: "fa-video",
                cssClass: "social-capcut",
                desc: "Huy hiệu biên tập video CapCut (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_capcut)
            },
            {
                id: "social_steam",
                group: "Nhóm Mạng Xã Hội",
                title: "STEAM",
                badgeText: "STEAM",
                icon: "fab fa-steam",
                rawIcon: true,
                cssClass: "social-steam",
                desc: "Huy hiệu game thủ Steam (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_steam)
            },
            {
                id: "social_leetcode",
                group: "Nhóm Mạng Xã Hội",
                title: "LEETCODE",
                badgeText: "LEETCODE",
                icon: "fa-code",
                cssClass: "social-leetcode",
                desc: "Huy hiệu giải thuật toán LeetCode (do Admin cấp).",
                unlocked: isAdmin || Boolean(manual.social_leetcode)
            }
        ];

        // --- F. NHÓM CÁC NGÀY LỄ (17 ngày cố định + Exam Survivor mùa thi tháng 3-4) ---
        const holidayGroup = [
            ...EVENT_BADGES.map(ev => ({
                id: ev.id,
                group: "Nhóm Các Ngày Lễ",
                title: ev.title,
                badgeText: ev.badgeText,
                emoji: ev.emoji,
                cssClass: ev.cssClass,
                desc: ev.desc,
                unlocked: isAdmin || Boolean(manual[ev.id])
            })),
            {
                id: "exam_survivor",
                group: "Nhóm Các Ngày Lễ",
                title: "EXAM SURVIVOR",
                badgeText: "EXAM SURVIVOR",
                emoji: "📚",
                cssClass: "ach-exam-survivor",
                desc: "Đăng nhập cập nhật sổ giữa cao điểm mùa thi cuối kỳ từ tháng 3–4.",
                unlocked: isAdmin || Boolean(manual.exam_survivor)
            }
        ];

        // Tính tổng số huy hiệu đã mở khóa để xét Nhóm Độ Hiếm
        const preCountList = [
            ...specialGroup,
            ...beastGroup,
            ...beastAnimGroup,
            ...staffGroup,
            ...titleGroup,
            ...achievementGroup,
            ...socialGroup,
            ...holidayGroup
        ];
        preCountList.forEach(a => { if (manual[a.id]) a.unlocked = true; if (revoked[a.id]) a.unlocked = false; });
        const unlockedAchsCount = preCountList.filter(item => item.unlocked).length;
        const unlockedNonBedrockTiers = TIERS.filter(t => t.id !== "bedrock" && hasTier(t, s)).length;
        const specialOwnedCount = specialGroup.filter(item => item.unlocked).length;

        const rarityThresholds = [5, 10, 15, 25, 35, 55, 85];
        const TOTAL_BADGES = preCountList.length + TIERS.length + rarityThresholds.length + 1;
        let totalOwnedBadges = unlockedAchsCount + unlockedNonBedrockTiers;
        let prevTotal = -1;
        while (totalOwnedBadges !== prevTotal) {
            prevTotal = totalOwnedBadges;
            const rarityUnlocked = rarityThresholds.filter(th => isAdmin || totalOwnedBadges >= th).length
                + ((isAdmin || specialOwnedCount >= 5 || Boolean(manual.rarity_limited)) ? 1 : 0);
            const allNonBedrockOwned = (unlockedAchsCount === preCountList.length) && (rarityUnlocked === 8);
            const bedrockUnlocked = (isAdmin || allNonBedrockOwned) ? 1 : 0;
            totalOwnedBadges = unlockedAchsCount + unlockedNonBedrockTiers + rarityUnlocked + bedrockUnlocked;
        }

        // --- G. NHÓM ĐỘ HIẾM (8 huy hiệu) ---
        const rarityGroup = [
            {
                id: "rarity_common",
                group: "Nhóm Độ Hiếm",
                title: "COMMON",
                badgeText: "COMMON",
                icon: "fa-circle",
                cssClass: "rarity-common",
                desc: `Sở hữu 5 huy hiệu (Hiện tại: ${totalOwnedBadges}/${TOTAL_BADGES} huy hiệu).`,
                unlocked: isAdmin || totalOwnedBadges >= 5
            },
            {
                id: "rarity_uncommon",
                group: "Nhóm Độ Hiếm",
                title: "UNCOMMON",
                badgeText: "UNCOMMON",
                icon: "fa-leaf",
                cssClass: "rarity-uncommon",
                desc: `Sở hữu 10 huy hiệu (Hiện tại: ${totalOwnedBadges}/${TOTAL_BADGES} huy hiệu).`,
                unlocked: isAdmin || totalOwnedBadges >= 10
            },
            {
                id: "rarity_rare",
                group: "Nhóm Độ Hiếm",
                title: "RARE",
                badgeText: "RARE",
                icon: "fa-gem",
                cssClass: "rarity-rare",
                desc: `Sở hữu 15 huy hiệu (Hiện tại: ${totalOwnedBadges}/${TOTAL_BADGES} huy hiệu).`,
                unlocked: isAdmin || totalOwnedBadges >= 15
            },
            {
                id: "rarity_superrare",
                group: "Nhóm Độ Hiếm",
                title: "SUPERRARE",
                badgeText: "SUPERRARE",
                icon: "fa-certificate",
                cssClass: "rarity-superrare",
                desc: `Sở hữu 25 huy hiệu (Hiện tại: ${totalOwnedBadges}/${TOTAL_BADGES} huy hiệu).`,
                unlocked: isAdmin || totalOwnedBadges >= 25
            },
            {
                id: "rarity_epic",
                group: "Nhóm Độ Hiếm",
                title: "EPIC",
                badgeText: "EPIC",
                icon: "fa-fire",
                cssClass: "rarity-epic",
                desc: `Sở hữu 35 huy hiệu (Hiện tại: ${totalOwnedBadges}/${TOTAL_BADGES} huy hiệu).`,
                unlocked: isAdmin || totalOwnedBadges >= 35
            },
            {
                id: "rarity_legendary",
                group: "Nhóm Độ Hiếm",
                title: "LEGENDARY",
                badgeText: "LEGENDARY",
                icon: "fa-crown",
                cssClass: "rarity-legendary",
                desc: `Sở hữu 55 huy hiệu (Hiện tại: ${totalOwnedBadges}/${TOTAL_BADGES} huy hiệu).`,
                unlocked: isAdmin || totalOwnedBadges >= 55
            },
            {
                id: "rarity_ultimate",
                group: "Nhóm Độ Hiếm",
                title: "ULTIMATE",
                badgeText: "ULTIMATE",
                icon: "fa-dragon",
                cssClass: "rarity-ultimate",
                desc: `Sở hữu 85 huy hiệu (Hiện tại: ${totalOwnedBadges}/${TOTAL_BADGES} huy hiệu).`,
                unlocked: isAdmin || totalOwnedBadges >= 85
            },
            {
                id: "rarity_limited",
                group: "Nhóm Độ Hiếm",
                title: "LIMITED",
                badgeText: "LIMITED",
                icon: "fa-star",
                cssClass: "rarity-limited srl-shimmer",
                desc: `Sở hữu 5 huy hiệu nhóm đặc biệt (Hiện tại: ${specialOwnedCount}/5).`,
                unlocked: isAdmin || specialOwnedCount >= 5 || Boolean(manual.rarity_limited)
            }
        ];

        rarityGroup.forEach(a => { if (manual[a.id]) a.unlocked = true; if (revoked[a.id]) a.unlocked = false; });

        return [
            ...beastGroup,
            ...beastAnimGroup,
            ...specialGroup,
            ...staffGroup,
            ...titleGroup,
            ...rarityGroup,
            ...achievementGroup,
            ...socialGroup,
            ...holidayGroup
        ];
    }

    function renderBadgeContent(item, textLabel) {
        if (item.img && item.fullImage) {
            return `
                <img class="srl-full-logo-img" src="${item.img}" alt="${textLabel}">
                ${(item.cssClass || "").indexOf("beast-badge") !== -1 ? `<span class="srl-beast-overlay-text">${textLabel}</span>` : ""}
            `;
        }
        if (item.img) {
            return `<img class="srl-badge-img" src="${item.img}" alt="${textLabel}"><span>${textLabel}</span>`;
        }
        if (item.emoji) {
            return `<span class="srl-emoji">${item.emoji}</span><span>${textLabel}</span>`;
        }
        const iconClass = item.rawIcon ? item.icon : `fas ${item.icon}`;
        return `<i class="${iconClass}"></i><span>${textLabel}</span>`;
    }

    // 4. TÌM HUY HIỆU ĐANG ĐƯỢC GẮN (TỐI ĐA 1 CÁI DUY NHẤT)
    function resolveEquippedBadge(equippedId, highestTier, stats, achievements) {
        const isAdmin = Boolean(stats.admin);
        if (equippedId) {
            const tierMatch = TIERS.find(t => t.id === equippedId && hasTier(t, stats));
            if (tierMatch) {
                return {
                    type: "tier",
                    id: tierMatch.id,
                    label: tierMatch.name,
                    cssClass: tierMatch.cssClass,
                    icon: tierMatch.icon,
                    tooltip: `Cấp bậc: ${tierMatch.name} (Nhấn để đổi huy hiệu)`
                };
            }
            const achMatch = achievements.find(a => a.id === equippedId && a.unlocked);
            if (achMatch) {
                return {
                    type: "ach",
                    id: achMatch.id,
                    label: achMatch.badgeText,
                    cssClass: achMatch.cssClass,
                    icon: achMatch.icon,
                    rawIcon: achMatch.rawIcon,
                    emoji: achMatch.emoji,
                    img: achMatch.img,
                    fullImage: achMatch.fullImage,
                    bannerBg: achMatch.bannerBg,
                    tooltip: `${achMatch.title}: ${achMatch.desc} (Nhấn để đổi huy hiệu)`
                };
            }
        }
        return {
            type: "tier",
            id: highestTier.id,
            label: highestTier.name,
            cssClass: highestTier.cssClass,
            icon: highestTier.icon,
            tooltip: `Cấp bậc: ${highestTier.name} (Nhấn để đổi huy hiệu)`
        };
    }

    // 5. TỰ ĐỘNG NHÚNG CSS
    function injectStyles() {
        if (document.getElementById("srl-membership-css")) return;
        const style = document.createElement("style");
        style.id = "srl-membership-css";
        style.textContent = `
            #user-tier-badge,
            #welcome-tier-badge {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                vertical-align: middle;
            }

            /* Thống nhất kích thước dài rộng đều nhau (152px x 28px) */
            .srl-badge,
            .ach-pill {
                position: relative;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 6px;
                width: 152px;
                height: 28px;
                padding: 0 10px;
                border-radius: 999px;
                font-size: 10.5px;
                font-weight: 800;
                letter-spacing: 0.4px;
                text-transform: uppercase;
                white-space: nowrap;
                overflow: hidden;
                user-select: none;
                cursor: pointer;
                box-sizing: border-box;
                transition: transform 0.2s ease, box-shadow 0.2s ease;
            }
            .srl-badge:hover,
            .ach-pill:hover {
                transform: translateY(-1px);
            }
            .srl-emoji {
                font-size: 12.5px;
                line-height: 1;
                flex-shrink: 0;
            }
            .srl-badge-img {
                height: 16px;
                width: auto;
                max-width: 44px;
                object-fit: contain;
                flex-shrink: 0;
                display: block;
            }

            /* Chế độ Full-Image Badge cho Nhóm Đặc Biệt */
            .ach-pill.is-full-img {
                width: 152px;
                height: 28px;
                padding: 2px 10px;
            }
            .srl-full-logo-img {
                height: 21px;
                width: auto;
                max-width: 128px;
                object-fit: contain;
                display: block;
                filter: drop-shadow(0 1px 3px rgba(0, 0, 0, 0.55));
            }

            /* Phiên bản thu gọn trong Sidebar */
            .sidebar-profile .srl-badge,
            .sidebar-profile .ach-pill {
                width: 124px;
                height: 23px;
                padding: 0 7px;
                font-size: 9px;
                gap: 4px;
            }
            .sidebar-profile .ach-pill.is-full-img {
                width: 124px;
                height: 23px;
                padding: 2px 7px;
            }
            .sidebar-profile .srl-full-logo-img {
                height: 17px;
                max-width: 106px;
            }
            .sidebar-profile .srl-emoji {
                font-size: 10.5px;
            }
            .sidebar-profile .srl-badge-img {
                height: 13px;
                max-width: 36px;
            }

            /* Popup Chúc Mừng giữ đúng kích thước đồng bộ */
            .srl-celeb-badge-showcase .ach-pill.is-full-img {
                width: 152px;
                height: 28px;
                padding: 2px 10px;
            }
            .srl-celeb-badge-showcase .srl-full-logo-img {
                height: 21px;
                max-width: 128px;
            }

            .srl-shimmer::after {
                content: "";
                position: absolute;
                top: 0; left: -120%;
                width: 60%; height: 100%;
                background: linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent);
                transform: skewX(-22deg);
                animation: srlSweep 3.2s infinite ease-in-out;
            }
            @keyframes srlSweep { 0%, 45% { left: -120%; } 100% { left: 180%; } }
            @keyframes srlHolo { to { background-position: 250% center; } }

            /* =========================================================
               1. NHÓM CƠ BẢN (23 CẤP BẬC)
               ========================================================= */
            .tier-member { background: #ECEFF1; color: #37474F; border: 1px solid #CFD8DC; }
            .tier-stone { background: linear-gradient(135deg, #78909C, #B0BEC5); color: #FFFFFF; border: 1px solid #CFD8DC; }
            .tier-standard { background: #E1F5FE; color: #0277BD; border: 1px solid #81D4FA; }
            .tier-coal { background: linear-gradient(135deg, #263238, #455A64); color: #ECEFF1; border: 1px solid #607D8B; }
            .tier-active { background: #E0F2F1; color: #00695C; border: 1px solid #80CBC4; box-shadow: 0 0 10px rgba(0, 105, 92, 0.18); }
            .tier-iron { background: linear-gradient(135deg, #CFD8DC, #ECEFF1); color: #263238; border: 1px solid #B0BEC5; }
            .tier-silver { background: linear-gradient(135deg, #E8EAF6, #CFD8DC); color: #263238; border: 1px solid #9FA8DA; }
            .tier-titanium { background: linear-gradient(135deg, #0288D1, #00E5FF); color: #FFFFFF; border: 1px solid #84FFFF; box-shadow: 0 0 12px rgba(0, 229, 255, 0.35); }
            .tier-copper { background: linear-gradient(135deg, #BF360C, #E67E22); color: #FFFFFF; border: 1px solid #FFAB91; }
            .tier-gold { background: linear-gradient(135deg, #FFF8E1, #FFE082); color: #8D6E00; border: 1px solid #FFD54F; box-shadow: 0 0 12px rgba(255, 193, 7, 0.35); }
            .tier-elite { background: linear-gradient(135deg, #1565C0, #0288D1); color: #FFFFFF; border: 1px solid #4FC3F7; box-shadow: 0 0 12px rgba(21, 101, 192, 0.4); }
            .tier-emerald { background: linear-gradient(135deg, #2E7D32, #66BB6A); color: #FFFFFF; border: 1px solid #A5D6A7; box-shadow: 0 0 12px rgba(46, 125, 50, 0.4); }
            .tier-legend { background: linear-gradient(135deg, #7B1FA2, #9C27B0); color: #FFFFFF; border: 1px solid #CE93D8; box-shadow: 0 0 14px rgba(156, 39, 176, 0.45); }
            .tier-diamond { background: linear-gradient(135deg, #26C6DA, #42A5F5); color: #0D1B2A; border: 1px solid #B2EBF2; box-shadow: 0 0 14px rgba(38, 198, 218, 0.5); }
            .tier-vip { background: linear-gradient(135deg, #FF3D54, #FF9100); color: #FFFFFF; border: 1px solid #FFD180; box-shadow: 0 0 14px rgba(255, 61, 84, 0.45); }
            .tier-vip-plus { background: linear-gradient(135deg, #FF1744, #FF9100, #FFD740); color: #1A1A1A; border: 1.5px solid #FFF59D; box-shadow: 0 0 16px rgba(255, 145, 0, 0.55); }
            .tier-netherite { background: linear-gradient(135deg, #1A237E, #3949AB); color: #FFFFFF; border: 1px solid #7986CB; box-shadow: 0 0 14px rgba(57, 73, 171, 0.5); }
            .tier-vvip { background: linear-gradient(135deg, #9575CD, #FF7043); color: #FFFFFF; border: 1.5px solid #FFCCBC; box-shadow: 0 0 16px rgba(255, 112, 67, 0.5); }
            .tier-obsidian { background: linear-gradient(135deg, #4A148C, #8E24AA); color: #FFFFFF; border: 1px solid #BA68C8; box-shadow: 0 0 14px rgba(142, 36, 170, 0.5); }
            .tier-mvp { background: linear-gradient(135deg, #E91E63, #651FFF); color: #FFFFFF; border: 1.5px solid #F48FB1; box-shadow: 0 0 16px rgba(233, 30, 99, 0.5); }
            .tier-mvp-plus { background: linear-gradient(135deg, #1E1B4B, #6D28D9, #EC4899); color: #FFFFFF; border: 1.5px solid #F9A8D4; box-shadow: 0 0 18px rgba(236, 72, 153, 0.55); }
            .tier-master { background: linear-gradient(135deg, #121212, #261812); color: #FFB300; border: 1.5px solid #FFB300; box-shadow: 0 0 16px rgba(255, 179, 0, 0.55); }
            .tier-bedrock { background: linear-gradient(135deg, #121212, #37474F); color: #FFFFFF; border: 1.5px solid #90A4AE; box-shadow: 0 0 16px rgba(55, 71, 79, 0.65); }

            /* =========================================================
               2. NHÓM QUẢN TRỊ (9 HUY HIỆU)
               ========================================================= */
            .role-owner, .role-admin, .role-staff, .role-developer,
            .role-moderator, .role-supporter, .role-helper, .role-builder, .role-artist {
                animation: srlStaffAura 2.8s ease-in-out infinite;
            }
            .role-owner::after, .role-admin::after, .role-staff::after, .role-developer::after,
            .role-moderator::after, .role-supporter::after, .role-helper::after, .role-builder::after, .role-artist::after {
                content: "";
                position: absolute;
                top: 0; left: -120%;
                width: 55%; height: 100%;
                background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.5), transparent);
                transform: skewX(-22deg);
                animation: srlSweep 2.8s infinite ease-in-out;
                pointer-events: none;
            }
            @keyframes srlStaffAura {
                0%, 100% { filter: brightness(1); }
                50% { filter: brightness(1.16); }
            }
            .role-owner { background: linear-gradient(135deg, #E53935, #9B0000); color: #FFFFFF; border: 1.5px solid #FFCDD2; box-shadow: 0 0 14px rgba(229, 57, 53, 0.65); }
            .role-admin {
                background: linear-gradient(135deg, #450a0a 0%, #991b1b 35%, #dc2626 55%, #7f1d1d 80%, #2a0404 100%);
                background-size: 200% auto;
                color: #fff;
                border: 1.5px solid #ff4d4d;
                box-shadow:
                    0 0 12px rgba(220, 38, 38, 0.8),
                    0 0 22px rgba(153, 27, 27, 0.55),
                    inset 0 0 8px rgba(0, 0, 0, 0.65);
                animation: srlAdminPulse 2.4s infinite ease-in-out, srlHolo 4s linear infinite;
            }
            .role-admin i {
                color: #fde047;
                filter: drop-shadow(0 0 5px rgba(253, 224, 71, 0.95));
                animation: srlAdminCrown 2.4s infinite ease-in-out;
            }
            .role-admin span {
                background: linear-gradient(90deg, #ffffff 0%, #fef08a 50%, #ffffff 100%);
                background-size: 200% auto;
                -webkit-background-clip: text;
                background-clip: text;
                -webkit-text-fill-color: transparent;
                font-weight: 900;
                letter-spacing: 1px;
                text-shadow: 0 1px 8px rgba(0, 0, 0, 0.45);
                animation: srlHolo 2.5s linear infinite;
            }
            @keyframes srlAdminPulse {
                0%, 100% {
                    border-color: #ef4444;
                    box-shadow: 0 0 12px rgba(220, 38, 38, 0.75), inset 0 0 8px rgba(0, 0, 0, 0.6);
                }
                50% {
                    border-color: #fbbf24;
                    box-shadow: 0 0 18px rgba(239, 68, 68, 1), 0 0 28px rgba(251, 191, 36, 0.45), inset 0 0 6px rgba(251, 191, 36, 0.35);
                }
            }
            @keyframes srlAdminCrown {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.15); }
            }
            .role-staff { background: linear-gradient(135deg, #EF6C00, #FFA726); color: #FFFFFF; border: 1px solid #FFE0B2; }
            .role-developer { background: linear-gradient(135deg, #E65100, #FF9800); color: #FFFFFF; border: 1px solid #FFCC80; }
            .role-moderator { background: linear-gradient(135deg, #1A237E, #283593); color: #FFFFFF; border: 1px solid #9FA8DA; }
            .role-supporter { background: linear-gradient(135deg, #F57F17, #FBC02D); color: #1F1F1F; border: 1px solid #FFF59D; }
            .role-helper { background: linear-gradient(135deg, #FFB300, #FFE082); color: #263238; border: 1px solid #FFF8E1; }
            .role-builder { background: linear-gradient(135deg, #FDD835, #FFF59D); color: #263238; border: 1px solid #FFFDE7; }
            .role-artist { background: linear-gradient(135deg, #FF6F00, #EC407A); color: #FFFFFF; border: 1px solid #F8BBD0; }

            /* =========================================================
               3. NHÓM DANH HIỆU (9 HUY HIỆU)
               ========================================================= */
            .title-sv5t { background: linear-gradient(135deg, #0072B5, #00A878); color: #FFFFFF; border: 1px solid #A7F3D0; }
            .title-guest { background: linear-gradient(135deg, #424242, #757575); color: #FFFFFF; border: 1px solid #BDBDBD; }
            .title-player { background: linear-gradient(135deg, #616161, #9E9E9E); color: #FFFFFF; border: 1px solid #E0E0E0; }
            .title-soldier { background: linear-gradient(135deg, #4E5D4E, #78909C); color: #FFFFFF; border: 1px solid #B0BEC5; }
            .title-warrior { background: linear-gradient(135deg, #1976D2, #42A5F5); color: #FFFFFF; border: 1px solid #90CAF9; }
            .title-knight { background: linear-gradient(135deg, #90A4AE, #ECEFF1, #90A4AE); color: #102027; border: 1px solid #CFD8DC; }
            .title-lord { background: linear-gradient(135deg, #6A1B9A, #9C27B0); color: #FFFFFF; border: 1px solid #E1BEE7; }
            .title-queen { background: linear-gradient(135deg, #D81B60, #F06292); color: #FFFFFF; border: 1px solid #F8BBD0; box-shadow: 0 0 12px rgba(216, 27, 96, 0.45); }
            .title-king { background: linear-gradient(135deg, #C62828, #EF5350); color: #FFFFFF; border: 1.5px solid #FFD54F; box-shadow: 0 0 14px rgba(198, 40, 40, 0.5); }

            /* =========================================================
               4. NHÓM ĐỘ HIẾM (8 HUY HIỆU)
               ========================================================= */
            .rarity-common { background: linear-gradient(135deg, #757575, #BDBDBD); color: #FFFFFF; border: 1px solid #E0E0E0; }
            .rarity-uncommon { background: linear-gradient(135deg, #689F38, #9CCC65); color: #FFFFFF; border: 1px solid #DCEDC8; }
            .rarity-rare { background: linear-gradient(135deg, #00838F, #26C6DA); color: #FFFFFF; border: 1px solid #B2EBF2; }
            .rarity-superrare { background: linear-gradient(135deg, #1565C0, #2979FF); color: #FFFFFF; border: 1px solid #82B1FF; box-shadow: 0 0 12px rgba(41, 121, 255, 0.45); }
            .rarity-epic { background: linear-gradient(135deg, #C2185B, #EC407A); color: #FFFFFF; border: 1px solid #F8BBD0; box-shadow: 0 0 12px rgba(236, 64, 122, 0.45); }
            .rarity-legendary { background: linear-gradient(135deg, #EF6C00, #FFB300); color: #FFFFFF; border: 1px solid #FFE082; box-shadow: 0 0 14px rgba(255, 179, 0, 0.5); }
            .rarity-ultimate { background: linear-gradient(135deg, #B71C1C, #E53935); color: #FFFFFF; border: 1.5px solid #FFCDD2; box-shadow: 0 0 16px rgba(229, 57, 53, 0.55); }
            .rarity-limited { background: linear-gradient(135deg, #004D40, #00BFA5, #FFD54F); color: #FFFFFF; border: 1.5px solid #FFE082; box-shadow: 0 0 16px rgba(0, 191, 165, 0.55); }

            /* =========================================================
               5. NHÓM THÀNH TỰU (16 HUY HIỆU)
               ========================================================= */
            .ach-night-owl { background: linear-gradient(135deg, #141446, #1E1B5E); color: #FFE082; border: 1px solid rgba(255, 224, 130, 0.6); }
            .ach-early-bird { background: linear-gradient(135deg, #FFB74D, #4FC3F7); color: #0D1B2A; border: 1px solid #E1F5FE; }
            .ach-streak-7 { background: linear-gradient(135deg, #FF9800, #FFC107); color: #FFFFFF; border: 1px solid #FFE082; }
            .ach-streak-30 { background: linear-gradient(135deg, #FF7A00, #E62E00); color: #FFFFFF; border: 1px solid #FFAB91; }
            .ach-streak-50 { background: linear-gradient(135deg, #D81B60, #FF5252); color: #FFFFFF; border: 1px solid #FF8A80; box-shadow: 0 0 12px rgba(216, 27, 96, 0.45); }
            .ach-streak-100 { background: linear-gradient(135deg, #B71C1C, #311B92); color: #FFFFFF; border: 1px solid #B388FF; box-shadow: 0 0 14px rgba(183, 28, 28, 0.5); }
            .ach-streak-150 { background: linear-gradient(135deg, #6A1B9A, #E040FB); color: #FFFFFF; border: 1px solid #EA80FC; box-shadow: 0 0 14px rgba(224, 64, 251, 0.5); }
            .ach-streak-200 { background: linear-gradient(135deg, #00838F, #00E5FF); color: #0D1B2A; border: 1px solid #84FFFF; box-shadow: 0 0 14px rgba(0, 229, 255, 0.5); }
            .ach-streak-300 { background: linear-gradient(135deg, #FF6F00, #FFD740, #FFF8E1); color: #261812; border: 1.5px solid #FFE57F; box-shadow: 0 0 16px rgba(255, 215, 64, 0.55); }
            .ach-streak-500 { background: linear-gradient(135deg, #0F172A, #7C3AED, #F59E0B); color: #FFFFFF; border: 1.5px solid #FDE047; box-shadow: 0 0 18px rgba(124, 58, 237, 0.65); }
            .ach-perfectionist { background: linear-gradient(135deg, #00897B, #43A047); color: #FFFFFF; border: 1px solid #A5D6A7; }
            .ach-rising-star { background: linear-gradient(135deg, #5E35B1, #EC407A); color: #FFFFFF; border: 1px solid #F48FB1; }
            .ach-max-score { background: linear-gradient(135deg, #FFD600, #D50000); color: #FFFFFF; border: 1px solid #FFE57F; box-shadow: 0 0 14px rgba(213, 0, 0, 0.45); }
            .ach-volunteer { background: linear-gradient(135deg, #7CB342, #2E7D32); color: #FFFFFF; border: 1px solid #C5E1A5; }
            .ach-all-rounder { background: linear-gradient(135deg, #FF8A80, #82B1FF, #B9F6CA); color: #1A237E; border: 1px solid #FFFFFF; }
            .ach-comeback { background: linear-gradient(135deg, #8E24AA, #F06292); color: #FFFFFF; border: 1px solid #F8BBD0; }

            /* =========================================================
               6. NHÓM MẠNG XÃ HỘI (6 HUY HIỆU CŨ + 20 HUY HIỆU MỚI)
               ========================================================= */
            .social-facebook { background: linear-gradient(135deg, #1877F2, #0D47A1); color: #FFFFFF; border: 1px solid #90CAF9; }
            .social-youtube { background: linear-gradient(135deg, #FF0000, #C62828); color: #FFFFFF; border: 1px solid #FFCDD2; }
            .social-tiktok { background: linear-gradient(135deg, #111111, #263238); color: #FFFFFF; border: 1px solid #00F2FE; }
            .social-discord { background: linear-gradient(135deg, #5865F2, #404EED); color: #FFFFFF; border: 1px solid #C5CAE9; }
            .social-nitro { background: linear-gradient(135deg, #FF73FA, #B84592); color: #FFFFFF; border: 1px solid #F8BBD0; }
            .social-twitch { background: linear-gradient(135deg, #9146FF, #6441A5); color: #FFFFFF; border: 1px solid #D1C4E9; }

            /* 20 huy hiệu mạng xã hội mới */
            .social-zalo { background: linear-gradient(135deg, #0068FF, #0091FF); color: #FFFFFF; border: 1px solid #93C5FD; }
            .social-instagram { background: linear-gradient(135deg, #F58529, #DD2A7B, #8134AF); color: #FFFFFF; border: 1px solid #F9A8D4; }
            .social-threads { background: linear-gradient(135deg, #101010, #2C2C2C); color: #FFFFFF; border: 1px solid #71717A; }
            .social-linkedin { background: linear-gradient(135deg, #0A66C2, #004182); color: #FFFFFF; border: 1px solid #93C5FD; }
            .social-telegram { background: linear-gradient(135deg, #26A5E4, #0088CC); color: #FFFFFF; border: 1px solid #7DD3FC; }
            .social-github { background: linear-gradient(135deg, #24292F, #424A53); color: #FFFFFF; border: 1px solid #9CA3AF; }
            .social-x-twitter { background: linear-gradient(135deg, #000000, #1F2937); color: #FFFFFF; border: 1px solid #6B7280; }
            .social-spotify { background: linear-gradient(135deg, #1DB954, #15803D); color: #FFFFFF; border: 1px solid #86EFAC; }
            .social-messenger { background: linear-gradient(135deg, #00B2FF, #006AFF); color: #FFFFFF; border: 1px solid #93C5FD; }
            .social-pinterest { background: linear-gradient(135deg, #E60023, #AD081B); color: #FFFFFF; border: 1px solid #FDA4AF; }
            .social-reddit { background: linear-gradient(135deg, #FF4500, #D93900); color: #FFFFFF; border: 1px solid #FDBA74; }
            .social-snapchat { background: linear-gradient(135deg, #FFFC00, #FFE600); color: #111111; border: 1px solid #FEF08A; }
            .social-whatsapp { background: linear-gradient(135deg, #25D366, #128C7E); color: #FFFFFF; border: 1px solid #6EE7B7; }
            .social-soundcloud { background: linear-gradient(135deg, #FF5500, #FF3300); color: #FFFFFF; border: 1px solid #FDBA74; }
            .social-behance { background: linear-gradient(135deg, #1769FF, #0057FF); color: #FFFFFF; border: 1px solid #93C5FD; }
            .social-medium { background: linear-gradient(135deg, #12100E, #292929); color: #FFFFFF; border: 1px solid #A1A1AA; }
            .social-notion { background: linear-gradient(135deg, #2F3437, #454B4E); color: #FFFFFF; border: 1px solid #CBD5E1; }
            .social-capcut { background: linear-gradient(135deg, #18181B, #3F3F46); color: #FFFFFF; border: 1px solid #A1A1AA; }
            .social-steam { background: linear-gradient(135deg, #171A21, #2A475E); color: #FFFFFF; border: 1px solid #7DD3FC; }
            .social-leetcode { background: linear-gradient(135deg, #FFA116, #E08200); color: #111111; border: 1px solid #FDE68A; }

            /* =========================================================
               7. NHÓM CÁC NGÀY LỄ (18 HUY HIỆU)
               ========================================================= */
            .ach-lunar, .ach-student-day, .ach-color, .ach-valentine, .ach-womens-day,
            .ach-youth-union, .ach-easter, .ach-earth, .ach-reunification, .ach-exam-survivor,
            .ach-lantern, .ach-midautumn, .ach-national, .ach-back-to-school, .ach-trick,
            .ach-halloween, .ach-teachers-day, .ach-christmas {
                box-shadow: 0 0 12px rgba(255, 215, 100, 0.42);
                animation: srlHolidaySparkle 3.2s ease-in-out infinite;
            }
            .ach-lunar::after, .ach-student-day::after, .ach-color::after, .ach-valentine::after, .ach-womens-day::after,
            .ach-youth-union::after, .ach-easter::after, .ach-earth::after, .ach-reunification::after, .ach-exam-survivor::after,
            .ach-lantern::after, .ach-midautumn::after, .ach-national::after, .ach-back-to-school::after, .ach-trick::after,
            .ach-halloween::after, .ach-teachers-day::after, .ach-christmas::after {
                content: "";
                position: absolute;
                top: 0; left: -120%;
                width: 60%; height: 100%;
                background: linear-gradient(90deg, transparent, rgba(255, 250, 210, 0.55), transparent);
                transform: skewX(-22deg);
                animation: srlSweep 3.4s infinite ease-in-out;
                pointer-events: none;
            }
            .ach-lunar .srl-emoji, .ach-student-day .srl-emoji, .ach-color .srl-emoji, .ach-valentine .srl-emoji,
            .ach-womens-day .srl-emoji, .ach-youth-union .srl-emoji, .ach-easter .srl-emoji, .ach-earth .srl-emoji,
            .ach-reunification .srl-emoji, .ach-exam-survivor .srl-emoji, .ach-lantern .srl-emoji, .ach-midautumn .srl-emoji,
            .ach-national .srl-emoji, .ach-back-to-school .srl-emoji, .ach-trick .srl-emoji, .ach-halloween .srl-emoji,
            .ach-teachers-day .srl-emoji, .ach-christmas .srl-emoji {
                display: inline-block;
                animation: srlEmojiFloat 2.4s ease-in-out infinite;
            }
            @keyframes srlHolidaySparkle {
                0%, 100% { filter: brightness(1) saturate(1); }
                50% { filter: brightness(1.15) saturate(1.2); }
            }
            @keyframes srlEmojiFloat {
                0%, 100% { transform: translateY(0) scale(1); }
                50% { transform: translateY(-1.5px) scale(1.15); }
            }
            .ach-lunar { background: linear-gradient(135deg, #E52D27, #F5AF19); color: #FFFFFF; border: 1px solid #FFE082; }
            .ach-student-day { background: linear-gradient(135deg, #0052D4, #65C7F7); color: #FFFFFF; border: 1px solid #B3E5FC; }
            .ach-color { background: linear-gradient(135deg, #D53369, #00B4DB, #11998E); color: #FFFFFF; border: 1px solid rgba(255,255,255,0.75); }
            .ach-valentine { background: linear-gradient(135deg, #C31432, #F64F59); color: #FFFFFF; border: 1px solid #FFCDD2; }
            .ach-womens-day { background: linear-gradient(135deg, #EC407A, #AB47BC); color: #FFFFFF; border: 1px solid #F8BBD0; }
            .ach-youth-union { background: linear-gradient(135deg, #0D47A1, #00897B); color: #FFFFFF; border: 1px solid #80CBC4; }
            .ach-easter { background: linear-gradient(135deg, #D442B4, #8E44AD); color: #FFFFFF; border: 1px solid #F3E5F5; }
            .ach-earth { background: linear-gradient(135deg, #008080, #16A085); color: #FFFFFF; border: 1px solid #A7F3D0; }
            .ach-reunification { background: linear-gradient(135deg, #D32F2F, #F57C00); color: #FFFFFF; border: 1px solid #FFE0B2; }
            .ach-exam-survivor { background: linear-gradient(135deg, #37474F, #00B0FF); color: #FFFFFF; border: 1px solid #80D8FF; }
            .ach-lantern { background: linear-gradient(135deg, #C0392B, #E67E22); color: #FFFFFF; border: 1px solid #FAD7A0; }
            .ach-midautumn { background: linear-gradient(135deg, #2C1E38, #B76E14); color: #FFFFFF; border: 1px solid #FDE68A; }
            .ach-national { background: linear-gradient(135deg, #C62828, #F9A825); color: #FFFFFF; border: 1px solid #FFF59D; }
            .ach-back-to-school { background: linear-gradient(135deg, #2E7D32, #C0CA33); color: #FFFFFF; border: 1px solid #E6EE9C; }
            .ach-trick { background: linear-gradient(135deg, #6A1B9A, #D84315); color: #FFFFFF; border: 1px solid #FFCCBC; }
            .ach-halloween { background: linear-gradient(135deg, #2B1B17, #D35400); color: #FFFFFF; border: 1px solid #F39C12; }
            .ach-teachers-day { background: linear-gradient(135deg, #1565C0, #FFB300); color: #FFFFFF; border: 1px solid #FFE082; }
            .ach-christmas { background: linear-gradient(135deg, #1B6B3A, #A91D22); color: #FFFFFF; border: 1px solid #FDE047; }

            /* =========================================================
               8. NHÓM ĐẶC BIỆT (4 LOGO FULL-IMAGE)
               ========================================================= */
            /* Huy hiệu Honkai: ảnh động có khung sẵn (nền, viền, vầng sáng, vệt sáng quét đều nằm trong ảnh).
               Ảnh rộng 184px = 152px + 2 x 16px lề cho vầng sáng, hiển thị tràn ra ngoài ô chứa
               (overflow visible); thân huy hiệu vẫn đúng 152x28 (sidebar 124x23) như các khung khác. */
            .ach-pill.is-full-img.ach-honkai,
            .srl-badge.ach-honkai {
                --hk-w: 152px;
                position: relative !important;
                width: var(--hk-w) !important;
                min-width: var(--hk-w) !important;
                max-width: var(--hk-w) !important;
                height: 28px !important;
                padding: 0 !important;
                background: transparent !important;
                border: none !important;
                box-shadow: none !important;
                overflow: visible !important;
            }
            .sidebar-profile .ach-pill.is-full-img.ach-honkai,
            .sidebar-profile .srl-badge.ach-honkai {
                --hk-w: 124px;
                height: 23px !important;
            }
            .ach-honkai .srl-full-logo-img {
                position: absolute !important;
                left: 50% !important;
                top: 50% !important;
                width: calc(var(--hk-w) * 1.2105) !important;
                height: auto !important;
                max-width: none !important;
                max-height: none !important;
                object-fit: fill !important;
                filter: none !important;
                transform: translate(-50%, -50%) !important;
                pointer-events: none !important;
                z-index: 1 !important;
            }

            /* =========================================================
               KHUNG QUẢN LÝ MÃ CODE DÀNH RIÊNG CHO ADMIN
               ========================================================= */
            .srl-admin-code-box {
                margin-bottom: 16px;
                padding: 13px 14px;
                border-radius: 14px;
                background: linear-gradient(135deg, rgba(153, 27, 27, 0.08), rgba(220, 38, 38, 0.04));
                border: 1.5px solid rgba(220, 38, 38, 0.35);
            }
            .srl-admin-code-head {
                display: flex;
                justify-content: space-between;
                align-items: center;
                cursor: pointer;
                user-select: none;
            }
            .srl-admin-code-title {
                display: inline-flex;
                align-items: center;
                gap: 7px;
                font-size: 12.5px;
                font-weight: 900;
                color: #b91c1c;
                text-transform: uppercase;
                letter-spacing: 0.4px;
            }
            .srl-admin-code-body {
                margin-top: 11px;
                display: flex;
                flex-direction: column;
                gap: 9px;
            }
            .srl-admin-grid {
                display: grid;
                grid-template-columns: 1fr 110px;
                gap: 8px;
            }
            .srl-admin-select, .srl-admin-field {
                height: 36px;
                padding: 0 10px;
                border-radius: 10px;
                border: 1.5px solid #cbd5e1;
                background: #ffffff;
                color: #0f172a;
                font-size: 12px;
                font-weight: 700;
                outline: none;
                width: 100%;
                box-sizing: border-box;
            }
            .srl-admin-code-row {
                display: flex;
                align-items: center;
                gap: 6px;
            }
            .srl-admin-code-input {
                flex: 1;
                height: 36px;
                padding: 0 11px;
                border-radius: 10px;
                border: 1.5px solid #cbd5e1;
                background: #ffffff;
                color: #0f172a;
                font-size: 13px;
                font-weight: 900;
                letter-spacing: 1.8px;
                text-transform: uppercase;
                outline: none;
            }
            .srl-admin-icon-btn {
                height: 36px;
                padding: 0 11px;
                border-radius: 10px;
                border: 1.5px solid #cbd5e1;
                background: #f8fafc;
                color: #334155;
                font-size: 12px;
                font-weight: 800;
                cursor: pointer;
                white-space: nowrap;
                transition: all 0.15s;
            }
            .srl-admin-icon-btn:hover {
                border-color: #2563eb;
                color: #2563eb;
                background: #eff6ff;
            }
            .srl-admin-create-btn {
                height: 36px;
                padding: 0 14px;
                border: none;
                border-radius: 10px;
                background: linear-gradient(135deg, #dc2626, #991b1b);
                color: #ffffff;
                font-size: 12px;
                font-weight: 800;
                cursor: pointer;
                white-space: nowrap;
                box-shadow: 0 4px 10px rgba(220, 38, 38, 0.28);
            }
            .srl-admin-create-btn:hover {
                filter: brightness(1.08);
            }
            .srl-admin-code-list {
                max-height: 195px;
                overflow-y: auto;
                display: flex;
                flex-direction: column;
                gap: 6px;
                margin-top: 4px;
                padding-right: 2px;
            }
            .srl-admin-code-item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 8px;
                padding: 7px 10px;
                border-radius: 10px;
                background: #ffffff;
                border: 1px solid #e2e8f0;
                font-size: 11.5px;
            }
            .srl-code-tag {
                font-family: monospace;
                font-size: 12.5px;
                font-weight: 900;
                letter-spacing: 1px;
                padding: 2px 7px;
                border-radius: 6px;
                background: #fee2e2;
                color: #991b1b;
            }
            .srl-mini-act {
                padding: 4px 8px;
                border-radius: 7px;
                border: 1px solid #cbd5e1;
                background: #f8fafc;
                color: #334155;
                font-size: 10.5px;
                font-weight: 800;
                cursor: pointer;
            }
            .srl-mini-act:hover {
                border-color: #2563eb;
                color: #2563eb;
            }
            .srl-mini-act.danger:hover {
                border-color: #ef4444;
                color: #ef4444;
                background: #fef2f2;
            }
            body.dark-mode .srl-admin-code-box {
                background: linear-gradient(135deg, rgba(153, 27, 27, 0.22), rgba(30, 41, 59, 0.7));
                border-color: rgba(248, 113, 113, 0.4);
            }
            body.dark-mode .srl-admin-code-title { color: #fca5a5; }
            body.dark-mode .srl-admin-select,
            body.dark-mode .srl-admin-field,
            body.dark-mode .srl-admin-code-input {
                background: rgba(15, 23, 42, 0.85);
                border-color: rgba(255, 255, 255, 0.18);
                color: #f8fafc;
            }
            body.dark-mode .srl-admin-icon-btn,
            body.dark-mode .srl-mini-act {
                background: rgba(255, 255, 255, 0.08);
                border-color: rgba(255, 255, 255, 0.18);
                color: #e2e8f0;
            }
            body.dark-mode .srl-admin-code-item {
                background: rgba(15, 23, 42, 0.65);
                border-color: rgba(255, 255, 255, 0.1);
            }
            body.dark-mode .srl-code-tag {
                background: rgba(220, 38, 38, 0.28);
                color: #fecaca;
            }

            /* =========================================================
               9. NHÓM THẦN THÚ
               ========================================================= */
            .ach-pill.is-full-img.beast-badge,
            .srl-badge.beast-badge {
                --bl-w: 152px;
                --bl-font: 12px;
                position: relative !important;
                display: inline-flex !important;
                align-items: center !important;
                justify-content: center !important;
                width: var(--bl-w) !important;
                min-width: var(--bl-w) !important;
                max-width: var(--bl-w) !important;
                height: 28px !important;
                padding: 0 !important;
                background: transparent !important;
                border: none !important;
                border-radius: 0 !important;
                box-shadow: none !important;
                overflow: visible !important;
            }

            .beast-bach-long   { --bl-img-w: 0.98;   --bl-img-shift: 0.0176; --bl-text-x: 55%; --bl-text-y: 52%; }
            .beast-cuu-tuong   { --bl-img-w: 0.9438; --bl-img-shift: 0.0516; --bl-text-x: 56%; --bl-text-y: 52%; }
            .beast-thanh-phong { --bl-img-w: 0.9795; --bl-img-shift: 0.0406; --bl-text-x: 56%; --bl-text-y: 52%; }
            .beast-chu-tuoc    { --bl-img-w: 0.9378; --bl-img-shift: 0.0366; --bl-text-x: 56%; --bl-text-y: 52%; }
            .beast-ki-lan      { --bl-img-w: 0.9404; --bl-img-shift: 0.0183; --bl-text-x: 57%; --bl-text-y: 52%; }
            .beast-bach-ho     { --bl-img-w: 0.9404; --bl-img-shift: 0.0211; --bl-text-x: 57%; --bl-text-y: 52%; }
            .beast-huyen-vu    { --bl-img-w: 0.9403; --bl-img-shift: 0.0338; --bl-text-x: 57%; --bl-text-y: 52%; }
            .beast-hoang-nghe  { --bl-img-w: 0.9398; --bl-img-shift: 0.007; --bl-text-x: 57%; --bl-text-y: 50%; }
            .beast-thien-ma    { --bl-img-w: 0.9386; --bl-img-shift: 0.0263; --bl-text-x: 57.5%; --bl-text-y: 50%; }

            /* Bản THƯỜNG (ảnh tĩnh *_thuong.webp) của 4 thần thú có bản động riêng */
            .beast-thuong-bach-long    { --bl-img-w: 0.9461; --bl-img-shift: 0.0361; --bl-text-x: 55%; --bl-text-y: 52%; }
            .beast-thuong-thanh-phong  { --bl-img-w: 0.9474; --bl-img-shift: 0.0333; --bl-text-x: 56%; --bl-text-y: 52%; }
            .beast-thuong-chu-tuoc     { --bl-img-w: 0.9405; --bl-img-shift: 0.0353; --bl-text-x: 56%; --bl-text-y: 52%; }
            .beast-thuong-cuu-tuong    { --bl-img-w: 0.937; --bl-img-shift: 0.0288; --bl-text-x: 56%; --bl-text-y: 52%; }

            .beast-badge .srl-beast-overlay-text {
                position: absolute !important;
                left: var(--bl-text-x, 56%) !important;
                top: calc(var(--bl-text-y, 52%) + var(--bl-w) * var(--bl-text-dy, 0)) !important;
                transform: translate(-50%, -50%) !important;
                z-index: 2 !important;
                font-size: var(--bl-font, 11px) !important;
                font-weight: 900 !important;
                letter-spacing: 0.6px !important;
                color: #ffffff !important;
                text-shadow:
                    0 1px 3px rgba(0, 0, 0, 0.98),
                    0 0 8px rgba(30, 64, 175, 0.95) !important;
                pointer-events: none !important;
                white-space: nowrap !important;
            }

            .sidebar-profile .ach-pill.is-full-img.beast-badge,
            .sidebar-profile .srl-badge.beast-badge {
                --bl-w: 124px;
                --bl-font: 10px;
                height: 23px !important;
            }

            .beast-badge .srl-full-logo-img {
                position: absolute !important;
                left: 50% !important;
                top: 50% !important;
                width: calc(var(--bl-w) * var(--bl-img-w)) !important;
                height: auto !important;
                max-width: none !important;
                max-height: none !important;
                object-fit: fill !important;
                border-radius: 0 !important;
                transform: translate(-50%, calc(-50% - var(--bl-w) * var(--bl-img-shift))) !important;
                z-index: 1 !important;
                pointer-events: none !important;
            }

            .ach-pill.is-full-img.ach-cinnamoroll,
            .srl-badge.ach-cinnamoroll {
                position: relative !important;
                width: 152px !important;
                height: 28px !important;
                padding: 0 !important;
                background: transparent !important;
                border: none !important;
                box-shadow: none !important;
                overflow: visible !important;
            }
            .ach-cinnamoroll .srl-full-logo-img {
                position: absolute !important;
                left: 50% !important;
                top: 50% !important;
                width: 144px !important;
                height: auto !important;
                max-width: none !important;
                max-height: none !important;
                transform: translate(-50%, calc(-50% - 4px)) !important;
                pointer-events: none !important;
            }
            .sidebar-profile .ach-pill.is-full-img.ach-cinnamoroll,
            .sidebar-profile .srl-badge.ach-cinnamoroll {
                width: 124px !important;
                height: 23px !important;
            }
            .sidebar-profile .ach-cinnamoroll .srl-full-logo-img {
                width: 118px !important;
                transform: translate(-50%, calc(-50% - 3px)) !important;
            }

            .ach-cinnamoroll.ach-cinnamoroll-hd .srl-full-logo-img {
                width: 147px !important;
                transform: translate(-50%, -50%) !important;
            }
            .sidebar-profile .ach-cinnamoroll.ach-cinnamoroll-hd .srl-full-logo-img {
                width: 120px !important;
                transform: translate(-50%, -50%) !important;
            }

            /* =========================================================
               MODAL CHI TIẾT PHÂN NHÓM RÕ RÀNG
               ========================================================= */
            .srl-mem-backdrop {
                position: fixed; inset: 0; z-index: 2147483640;
                background: rgba(15, 23, 42, 0.55); backdrop-filter: blur(6px);
                display: flex; align-items: center; justify-content: center; padding: 16px;
            }
            .srl-mem-modal {
                width: 100%; max-width: 520px; max-height: 85vh;
                overflow-y: auto;
                scrollbar-width: none;
                -ms-overflow-style: none;
                background: #ffffff; color: #1e293b;
                border: 1px solid #e2e8f0; border-radius: 20px; padding: 22px;
                box-shadow: 0 25px 50px -12px rgba(15, 23, 42, 0.25);
            }
            .srl-mem-modal::-webkit-scrollbar {
                display: none;
            }
            .srl-mem-summary {
                padding: 12px 14px; border-radius: 14px;
                background: #f1f5f9; color: #334155;
                margin-bottom: 12px; font-size: 12.5px; line-height: 1.7;
            }
            .srl-redeem-bar {
                display: flex;
                align-items: center;
                gap: 8px;
                margin-bottom: 14px;
            }
            .srl-redeem-input {
                flex: 1;
                height: 38px;
                padding: 0 13px;
                border-radius: 11px;
                border: 1.5px solid #cbd5e1;
                background: #ffffff;
                color: #0f172a;
                font-size: 13px;
                font-weight: 800;
                letter-spacing: 1.8px;
                text-transform: uppercase;
                outline: none;
                transition: border-color 0.2s, box-shadow 0.2s;
            }
            .srl-redeem-input::placeholder {
                text-transform: none;
                letter-spacing: 0.2px;
                font-weight: 600;
                color: #94a3b8;
            }
            .srl-redeem-input:focus {
                border-color: #2563eb;
                box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.16);
            }
            .srl-redeem-input.is-error {
                border-color: #ef4444;
                animation: srlShake 0.36s ease;
            }
            .srl-redeem-btn {
                height: 38px;
                padding: 0 16px;
                border: none;
                border-radius: 11px;
                background: linear-gradient(135deg, #2563eb, #1d4ed8);
                color: #ffffff;
                font-size: 12.5px;
                font-weight: 800;
                letter-spacing: 0.3px;
                cursor: pointer;
                white-space: nowrap;
                box-shadow: 0 4px 12px rgba(37, 99, 235, 0.28);
                transition: transform 0.15s, filter 0.15s;
            }
            .srl-redeem-btn:hover {
                filter: brightness(1.08);
                transform: translateY(-1px);
            }
            .srl-redeem-btn:disabled {
                opacity: 0.6;
                cursor: not-allowed;
                transform: none;
            }
            body.dark-mode .srl-redeem-input {
                background: rgba(15, 23, 42, 0.75);
                border-color: rgba(255, 255, 255, 0.18);
                color: #f8fafc;
            }
            body.dark-mode .srl-redeem-input:focus {
                border-color: #38bdf8;
                box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.18);
            }
            @keyframes srlShake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-5px); }
                50% { transform: translateX(5px); }
                75% { transform: translateX(-4px); }
            }
            .srl-mem-sec-title {
                font-size: 12px; font-weight: 800; text-transform: uppercase;
                color: #64748b; margin: 16px 0 8px;
                letter-spacing: 0.4px;
            }
            .srl-mem-row {
                display: flex; justify-content: space-between; align-items: center; gap: 10px;
                padding: 10px 12px; border-radius: 12px;
                background: #f8fafc; border: 1px solid #e2e8f0;
                transition: border-color 0.2s, background 0.2s;
            }
            .srl-mem-row.is-equipped {
                background: #eff6ff; border-color: #3b82f6;
            }
            .srl-mem-desc {
                font-size: 12px; color: #475569; margin-top: 5px;
            }

            .srl-equip-btn {
                padding: 5px 11px;
                border-radius: 999px;
                font-size: 11px;
                font-weight: 800;
                border: 1px solid #cbd5e1;
                background: #ffffff;
                color: #334155;
                cursor: pointer;
                white-space: nowrap;
                transition: all 0.15s ease;
            }
            .srl-equip-btn:hover {
                border-color: #2563eb;
                color: #2563eb;
                background: #eff6ff;
            }
            .srl-equip-btn.active {
                background: #2563eb;
                border-color: #2563eb;
                color: #ffffff;
                cursor: default;
            }

            body.dark-mode .srl-mem-modal {
                background: #1e293b; color: #f8fafc; border-color: rgba(255,255,255,0.15);
                box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5);
            }
            body.dark-mode .srl-mem-summary {
                background: rgba(15,23,42,0.55); color: #e2e8f0;
            }
            body.dark-mode .srl-mem-sec-title { color: #94a3b8; }
            body.dark-mode .srl-mem-row {
                background: rgba(255,255,255,0.04); border-color: transparent;
            }
            body.dark-mode .srl-mem-row.is-equipped {
                background: rgba(56,189,248,0.14); border-color: #38bdf8;
            }
            body.dark-mode .srl-mem-desc { color: #94a3b8; }
            body.dark-mode .srl-equip-btn {
                background: rgba(255,255,255,0.08);
                border-color: rgba(255,255,255,0.2);
                color: #e2e8f0;
            }
            body.dark-mode .srl-equip-btn:hover {
                border-color: #38bdf8;
                color: #38bdf8;
                background: rgba(56,189,248,0.12);
            }
            body.dark-mode .srl-equip-btn.active {
                background: #0284c7;
                border-color: #38bdf8;
                color: #ffffff;
            }

            /* =========================================================
               HIỆU ỨNG CHÚC MỪNG KHI NHẬN HUY HIỆU MỚI (CELEBRATION)
               ========================================================= */
            .srl-celeb-overlay {
                position: fixed; inset: 0; z-index: 2147483645;
                background: rgba(9, 13, 24, 0.82); backdrop-filter: blur(8px);
                display: flex; align-items: center; justify-content: center; padding: 20px;
                animation: srlFadeIn 0.3s ease;
            }
            .srl-celeb-card {
                position: relative;
                width: 100%; max-width: 380px;
                background: radial-gradient(circle at top, #1e293b 0%, #0f172a 100%);
                border: 1.5px solid rgba(251, 191, 36, 0.55);
                border-radius: 26px;
                padding: 32px 24px 26px;
                text-align: center;
                color: #f8fafc;
                box-shadow: 0 0 50px rgba(245, 158, 11, 0.35), 0 25px 50px rgba(0,0,0,0.65);
                animation: srlCardPop 0.55s cubic-bezier(0.34, 1.56, 0.64, 1);
                overflow: hidden;
            }
            .srl-celeb-rays {
                position: absolute; top: -60px; left: 50%;
                width: 280px; height: 280px; margin-left: -140px;
                background: repeating-conic-gradient(
                    from 0deg,
                    rgba(251, 191, 36, 0.14) 0deg 15deg,
                    transparent 15deg 30deg
                );
                border-radius: 50%;
                animation: srlSpinRays 14s linear infinite;
                pointer-events: none;
            }
            .srl-celeb-badge-showcase {
                position: relative; z-index: 2;
                margin: 18px auto 16px;
                transform: scale(1.35);
                display: inline-block;
                animation: srlBadgeBounce 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 0.15s both;
            }
            .srl-celeb-counter {
                position: relative; z-index: 2;
                display: inline-block;
                margin-top: 6px;
                padding: 3px 10px;
                border-radius: 999px;
                font-size: 11px;
                font-weight: 700;
                background: rgba(251, 191, 36, 0.16);
                color: #fde047;
                border: 1px solid rgba(251, 191, 36, 0.35);
            }
            .srl-celeb-btn {
                position: relative; z-index: 2;
                margin-top: 20px;
                width: 100%; padding: 12px;
                border: none; border-radius: 14px;
                background: linear-gradient(135deg, #f59e0b, #ea580c);
                color: #fff; font-weight: 800; font-size: 14px;
                cursor: pointer; letter-spacing: 0.4px;
                box-shadow: 0 8px 20px rgba(245, 158, 11, 0.4);
                transition: transform 0.15s;
            }
            .srl-celeb-btn:hover { transform: scale(1.03); }
            .srl-celeb-claim-all-btn {
                position: relative; z-index: 2;
                margin-top: 10px;
                width: 100%; padding: 10px;
                border: 1px solid rgba(251, 191, 36, 0.45);
                border-radius: 14px;
                background: rgba(251, 191, 36, 0.12);
                color: #fde047; font-weight: 800; font-size: 13px;
                cursor: pointer; letter-spacing: 0.3px;
                transition: background 0.15s, transform 0.15s;
            }
            .srl-celeb-claim-all-btn:hover {
                background: rgba(251, 191, 36, 0.22);
                transform: scale(1.02);
            }

            .srl-confetti-piece {
                position: fixed;
                top: -14px;
                z-index: 2147483646;
                pointer-events: none;
                border-radius: 2px;
                animation: srlConfettiFall linear forwards;
            }

            @keyframes srlFadeIn { from { opacity: 0; } to { opacity: 1; } }
            @keyframes srlCardPop {
                0% { opacity: 0; transform: scale(0.6) translateY(30px); }
                100% { opacity: 1; transform: scale(1) translateY(0); }
            }
            @keyframes srlBadgeBounce {
                0% { transform: scale(0.3) rotate(-15deg); opacity: 0; }
                70% { transform: scale(1.48) rotate(4deg); opacity: 1; }
                100% { transform: scale(1.35) rotate(0deg); opacity: 1; }
            }
            @keyframes srlSpinRays { to { transform: rotate(360deg); } }
            @keyframes srlConfettiFall {
                0% { transform: translateY(0) rotate(0deg); opacity: 1; }
                85% { opacity: 1; }
                100% { transform: translateY(105vh) rotate(720deg); opacity: 0; }
            }

            @media (max-width: 600px) {
                .srl-mem-backdrop {
                    padding: 10px !important;
                }
                .srl-mem-modal {
                    padding: 16px 14px !important;
                    max-height: 88vh !important;
                    border-radius: 18px !important;
                }
                .srl-redeem-bar {
                    gap: 6px !important;
                }
                .srl-redeem-input {
                    min-width: 0 !important;
                    padding: 0 10px !important;
                    font-size: 12px !important;
                    letter-spacing: 1px !important;
                }
                .srl-redeem-btn {
                    padding: 0 12px !important;
                    font-size: 12px !important;
                    flex-shrink: 0 !important;
                }
                .srl-admin-code-box {
                    padding: 11px 11px !important;
                }
                .srl-admin-code-head {
                    gap: 8px !important;
                }
                .srl-admin-code-title {
                    font-size: 11.5px !important;
                }
                #srlAdminCodeChevron {
                    white-space: nowrap !important;
                    flex-shrink: 0 !important;
                }
                .srl-admin-grid {
                    grid-template-columns: 1fr !important;
                    gap: 8px !important;
                }
                .srl-admin-code-row {
                    flex-wrap: wrap !important;
                    gap: 7px !important;
                }
                .srl-admin-code-input {
                    flex: 1 1 100% !important;
                    width: 100% !important;
                    min-width: 0 !important;
                    text-align: center !important;
                }
                .srl-admin-icon-btn,
                .srl-admin-create-btn {
                    flex: 1 1 calc(50% - 4px) !important;
                    min-width: 0 !important;
                    padding: 0 8px !important;
                    display: inline-flex !important;
                    align-items: center !important;
                    justify-content: center !important;
                    gap: 5px !important;
                }
                .srl-admin-code-item {
                    flex-wrap: wrap !important;
                    gap: 6px !important;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // 6. HIỆU ỨNG BẮN PHÁO HOA GIẤY & HÀNG ĐỢI POPUP CHÚC MỪNG LẦN LƯỢT
    const celebrationQueue = [];
    let isCelebrating = false;

    function launchConfetti() {
        const colors = ["#fde047", "#38bdf8", "#f43f5e", "#10b981", "#c084fc", "#fb923c"];
        for (let i = 0; i < 65; i++) {
            const p = document.createElement("div");
            p.className = "srl-confetti-piece";
            const size = 6 + Math.random() * 6;
            p.style.width = size + "px";
            p.style.height = (size * 0.6) + "px";
            p.style.left = (Math.random() * 100) + "vw";
            p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            p.style.animationDuration = (2.2 + Math.random() * 1.8) + "s";
            p.style.animationDelay = (Math.random() * 0.4) + "s";
            document.body.appendChild(p);
            setTimeout(() => p.remove(), 4500);
        }
    }

    function enqueueCelebration(entry) {
        if (celebrationQueue.some(q => q.type === entry.type && q.item.id === entry.item.id)) return;
        celebrationQueue.push(entry);
        if (!isCelebrating) {
            processNextCelebration();
        }
    }

    function processNextCelebration() {
        if (celebrationQueue.length === 0) {
            isCelebrating = false;
            return;
        }

        isCelebrating = true;
        const current = celebrationQueue.shift();
        const remainingCount = celebrationQueue.length;
        const { item, type, onAcknowledge } = current;
        const isAchievement = type === "ach";

        injectStyles();
        const old = document.getElementById("srl-celeb-overlay");
        if (old) old.remove();

        launchConfetti();

        const fullImgClass = item.fullImage ? " is-full-img" : "";
        const badgeHTML = isAchievement
            ? `<span class="ach-pill ${item.cssClass}${fullImgClass}">${renderBadgeContent(item, item.badgeText)}</span>`
            : `<span class="srl-badge ${item.cssClass}"><i class="fas ${item.icon}"></i><span>${item.name}</span></span>`;

        const subTitle = isAchievement ? "MỞ KHÓA HUY HIỆU MỚI!" : "CHÚC MỪNG THĂNG HẠNG!";
        const mainTitle = isAchievement ? item.title : `Hạng ${item.name}`;
        const descText = isAchievement ? item.desc : item.condText;
        const btnText = remainingCount > 0 ? `Tuyệt vời! (Còn ${remainingCount} phần thưởng)` : "Tuyệt vời!";

        const overlay = document.createElement("div");
        overlay.id = "srl-celeb-overlay";
        overlay.className = "srl-celeb-overlay";
        overlay.innerHTML = `
            <div class="srl-celeb-card">
                <div class="srl-celeb-rays"></div>
                <div style="position:relative; z-index:2; font-size:11.5px; font-weight:900; letter-spacing:1.4px; color:#fbbf24;">
                    ✨ ${subTitle} ✨
                </div>
                <div class="srl-celeb-badge-showcase">
                    ${badgeHTML}
                </div>
                <h3 style="position:relative; z-index:2; font-size:21px; font-weight:900; margin-top:6px;">
                    ${mainTitle}
                </h3>
                <p style="position:relative; z-index:2; font-size:13px; color:#cbd5e1; margin-top:8px; line-height:1.5;">
                    ${descText}
                </p>
                ${remainingCount > 0 ? `<div class="srl-celeb-counter">+${remainingCount} huy hiệu mới đang chờ</div>` : ""}
                <button class="srl-celeb-btn" id="srlCelebCloseBtn">${btnText}</button>
                ${remainingCount > 0 ? `<button class="srl-celeb-claim-all-btn" id="srlCelebClaimAllBtn">Nhận tất cả (${remainingCount + 1} huy hiệu)</button>` : ""}
            </div>
        `;
        document.body.appendChild(overlay);

        let closed = false;
        const closeAndNext = () => {
            if (closed) return;
            closed = true;
            overlay.remove();
            if (typeof onAcknowledge === "function") {
                onAcknowledge();
            }
            setTimeout(() => {
                processNextCelebration();
            }, 220);
        };

        const claimAllAndClose = () => {
            if (closed) return;
            closed = true;
            overlay.remove();
            if (typeof onAcknowledge === "function") {
                onAcknowledge();
            }
            while (celebrationQueue.length > 0) {
                const nextEntry = celebrationQueue.shift();
                if (nextEntry && typeof nextEntry.onAcknowledge === "function") {
                    nextEntry.onAcknowledge();
                }
            }
            isCelebrating = false;
        };

        overlay.querySelector("#srlCelebCloseBtn").onclick = closeAndNext;
        const claimAllBtn = overlay.querySelector("#srlCelebClaimAllBtn");
        if (claimAllBtn) {
            claimAllBtn.onclick = claimAllAndClose;
        }
        overlay.onclick = (e) => { if (e.target === overlay) closeAndNext(); };
    }

    function showUnlockCelebration(item, isAchievement = false) {
        enqueueCelebration({
            type: isAchievement ? "ach" : "tier",
            item
        });
    }

    function showRedeemResultPopup({ success, title, message, item = null, isAchievement = true }) {
        injectStyles();
        const old = document.getElementById("srl-celeb-overlay");
        if (old) old.remove();

        if (success) {
            launchConfetti();
        }

        const fullImgClass = item && item.fullImage ? " is-full-img" : "";
        const badgeHTML = item
            ? (isAchievement
                ? `<span class="ach-pill ${item.cssClass}${fullImgClass}">${renderBadgeContent(item, item.badgeText)}</span>`
                : `<span class="srl-badge ${item.cssClass}"><i class="fas ${item.icon}"></i><span>${item.name}</span></span>`)
            : `<div style="width:58px; height:58px; margin:0 auto; border-radius:50%; background:rgba(239,68,68,0.18); border:1.5px solid #ef4444; display:flex; align-items:center; justify-content:center; color:#f87171; font-size:26px;">
                   <i class="fas fa-times-circle"></i>
               </div>`;

        const borderColor = success ? "rgba(251, 191, 36, 0.55)" : "rgba(239, 68, 68, 0.65)";
        const glowShadow = success
            ? "0 0 50px rgba(245, 158, 11, 0.35), 0 25px 50px rgba(0,0,0,0.65)"
            : "0 0 45px rgba(239, 68, 68, 0.35), 0 25px 50px rgba(0,0,0,0.65)";
        const headerTag = success ? "✨ ĐỔI THƯỞNG THÀNH CÔNG ✨" : "⚠️ ĐỔI THƯỞNG THẤT BẠI ⚠️";
        const headerColor = success ? "#fbbf24" : "#f87171";
        const btnBg = success
            ? "linear-gradient(135deg, #f59e0b, #ea580c)"
            : "linear-gradient(135deg, #ef4444, #b91c1c)";
        const btnShadow = success
            ? "0 8px 20px rgba(245, 158, 11, 0.4)"
            : "0 8px 20px rgba(239, 68, 68, 0.4)";

        const overlay = document.createElement("div");
        overlay.id = "srl-celeb-overlay";
        overlay.className = "srl-celeb-overlay";
        overlay.innerHTML = `
            <div class="srl-celeb-card" style="border-color:${borderColor}; box-shadow:${glowShadow};">
                ${success ? '<div class="srl-celeb-rays"></div>' : ""}
                <div style="position:relative; z-index:2; font-size:11.5px; font-weight:900; letter-spacing:1.3px; color:${headerColor};">
                    ${headerTag}
                </div>
                <div class="srl-celeb-badge-showcase" style="${item ? "" : "transform:none;"}">
                    ${badgeHTML}
                </div>
                <h3 style="position:relative; z-index:2; font-size:19px; font-weight:900; margin-top:6px;">
                    ${title}
                </h3>
                <p style="position:relative; z-index:2; font-size:13px; color:#cbd5e1; margin-top:8px; line-height:1.55;">
                    ${message}
                </p>
                <button class="srl-celeb-btn" id="srlRedeemOkBtn" style="background:${btnBg}; box-shadow:${btnShadow};">
                    ${success ? "Tuyệt vời!" : "Đã hiểu"}
                </button>
            </div>
        `;
        document.body.appendChild(overlay);

        const closeOverlay = () => {
            overlay.remove();
            if (isCelebrating) processNextCelebration();
        };
        overlay.querySelector("#srlRedeemOkBtn").onclick = closeOverlay;
        overlay.onclick = (e) => { if (e.target === overlay) closeOverlay(); };
    }

    async function redeemRewardCode(rawInput) {
        const cleanCode = String(rawInput || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");

        if (!/^[A-Z0-9]{8}$/.test(cleanCode)) {
            showRedeemResultPopup({
                success: false,
                title: "Mã quà tặng không chính xác!",
                message: "Mã đổi thưởng phải gồm đúng 8 ký tự chữ in hoa và số (không chứa ký tự đặc biệt). Vui lòng kiểm tra lại hoặc liên hệ Ban Quản Trị để được hỗ trợ."
            });
            return { ok: false };
        }

        let matched = null;
        let firestoreCodeDoc = null;
        let blockedByFirestore = false;

        if (typeof firebase !== "undefined" && firebase.firestore) {
            try {
                const docSnap = await firebase.firestore().collection("rewardCodes").doc(cleanCode).get();
                if (docSnap.exists) {
                    const d = docSnap.data();
                    if (d.deleted === true || d.active === false) {
                        blockedByFirestore = true;
                    } else if (!d.maxUses || Number(d.usedCount || 0) < Number(d.maxUses)) {
                        matched = { code: cleanCode, badgeId: d.badgeId, label: d.label || d.badgeId };
                        firestoreCodeDoc = docSnap.ref;
                    } else {
                        blockedByFirestore = true;
                    }
                }
            } catch (err) {
                console.warn("[Membership] Không thể kiểm tra mã trên Firestore:", err);
            }
        }

        if (!matched && !blockedByFirestore) {
            matched = REWARD_CODES.find(c => c.code === cleanCode) || null;
        }

        if (!matched) {
            showRedeemResultPopup({
                success: false,
                title: "Mã quà tặng không chính xác!",
                message: "Mã bạn vừa nhập không tồn tại hoặc đã hết hạn sử dụng. Vui lòng liên hệ Ban Quản Trị / Bộ phận Hỗ trợ Sổ Rèn Luyện để được cấp mã hợp lệ."
            });
            return { ok: false };
        }

        const state = window.SRL_MEMBERSHIP;
        const usedCodes = Array.isArray(state?.stats?.usedRewardCodes) ? state.stats.usedRewardCodes : [];
        if (usedCodes.includes(cleanCode)) {
            showRedeemResultPopup({
                success: false,
                title: "Mã quà tặng đã được sử dụng!",
                message: `Tài khoản của bạn đã kích hoạt mã <strong>${cleanCode}</strong> trước đó rồi. Mỗi mã chỉ được đổi thưởng 1 lần.`
            });
            return { ok: false };
        }

        const dummyAchs = state ? state.achievements : evaluateAchievements({ admin: true, streak: 500 });
        const targetAch = dummyAchs.find(a => a.id === matched.badgeId);
        const targetTier = TIERS.find(t => t.id === matched.badgeId);
        const rewardItem = targetAch || targetTier;
        const bundleIds = resolveBundle(matched.badgeId, dummyAchs);

        if (!rewardItem && !bundleIds?.length) {
            showRedeemResultPopup({
                success: false,
                title: "Mã quà tặng không chính xác!",
                message: "Phần thưởng gắn với mã này chưa được kích hoạt. Vui lòng liên hệ Ban Quản Trị để được hỗ trợ."
            });
            return { ok: false };
        }

        const revoked = state?.stats?.revokedBadges || {};
        if ((bundleIds || [matched.badgeId]).every(id => revoked[id])) {
            showRedeemResultPopup({
                success: false,
                title: "Huy hiệu đã bị thu hồi",
                message: "Phần thưởng của mã này đã bị Ban Quản Trị thu hồi khỏi tài khoản của bạn. Mã chưa bị tính là đã dùng."
            });
            return { ok: false };
        }

        if (typeof firebase !== "undefined" && firebase.auth && firebase.firestore) {
            const user = firebase.auth().currentUser;
            if (user) {
                const db = firebase.firestore();
                const userRef = db.collection("users").doc(user.uid);
                const nextUsed = Array.from(new Set([...usedCodes, cleanCode]));

                const storageKey = `srl_seen_mem_${user.uid}`;
                try {
                    const seen = JSON.parse(localStorage.getItem(storageKey)) || { tierId: "member", tierIds: ["member"], achIds: [] };
                    if (targetAch && !seen.achIds.includes(targetAch.id)) seen.achIds.push(targetAch.id);
                    if (targetTier && !seen.tierIds.includes(targetTier.id)) seen.tierIds.push(targetTier.id);
                    (bundleIds || []).forEach(id => {
                        const list = TIERS.some(t => t.id === id) ? seen.tierIds : seen.achIds;
                        if (!list.includes(id)) list.push(id);
                    });
                    localStorage.setItem(storageKey, JSON.stringify(seen));
                } catch (_) {}

                const updates = {
                    usedRewardCodes: nextUsed
                };
                if (bundleIds) {
                    updates.unlockedEvents = Object.fromEntries(bundleIds.map(id => [id, true]));
                } else if (matched.badgeId === "sv5t") {
                    updates.sv5tCompleted = true;
                } else if (matched.badgeId === "night_owl" || matched.badgeId === "nightOwl") {
                    updates.nightOwl = true;
                    updates.unlockedEvents = { night_owl: true };
                } else if (matched.badgeId === "early_bird" || matched.badgeId === "earlyBird") {
                    updates.earlyBird = true;
                    updates.unlockedEvents = { early_bird: true };
                } else {
                    updates.unlockedEvents = { [matched.badgeId]: true };
                }

                await userRef.set(updates, { merge: true });
                if (firestoreCodeDoc && firebase.firestore.FieldValue) {
                    try {
                        await firestoreCodeDoc.update({
                            usedCount: firebase.firestore.FieldValue.increment(1)
                        });
                    } catch (_) {}
                }
                await syncMembership(user);
            }
        }

        const rewardName = bundleIds
            ? `${matched.label} (${bundleIds.length} huy hiệu)`
            : (targetAch ? targetAch.title : `Hạng ${targetTier.name}`);
        showRedeemResultPopup({
            success: true,
            title: "Chúc mừng bạn đã đổi thưởng thành công!",
            message: `Bạn đã mở khóa huy hiệu <strong>${rewardName}</strong> từ mã quà tặng <strong>${cleanCode}</strong>. Bạn có thể nhấn <strong>"Gắn"</strong> ngay bên dưới để hiển thị lên hồ sơ.`,
            item: rewardItem,
            isAchievement: Boolean(targetAch)
        });

        if (document.getElementById("srl-mem-modal-wrap") && window.SRL_MEMBERSHIP) {
            openMembershipModal(window.SRL_MEMBERSHIP);
        }

        return { ok: true };
    }

    function checkAndTriggerCelebration(uid, stats, currentTier, achievements) {
        const storageKey = `srl_seen_mem_${uid}`;
        let seen = null;
        try {
            seen = JSON.parse(localStorage.getItem(storageKey));
        } catch (_) {}

        const isAdmin = Boolean(stats.admin);
        const unlockedTiers = TIERS.filter(t => hasTier(t, stats));
        const unlockedAchs = achievements.filter(a => a.unlocked);

        if (!seen && isAdmin) {
            localStorage.setItem(storageKey, JSON.stringify({
                tierId: currentTier.id,
                tierIds: unlockedTiers.map(t => t.id),
                achIds: unlockedAchs.map(a => a.id)
            }));
            return;
        }

        let seenTierIds = seen && Array.isArray(seen.tierIds) ? [...seen.tierIds] : ["member"];
        if (seen && seenTierIds.length <= 1 && seen.tierId) {
            const oldIdx = TIERS.findIndex(t => t.id === seen.tierId);
            if (oldIdx >= 0) {
                seenTierIds = TIERS.slice(0, oldIdx + 1).map(t => t.id);
            }
        }
        const seenAchIds = seen && Array.isArray(seen.achIds) ? [...seen.achIds] : [];

        if (!seen) {
            localStorage.setItem(storageKey, JSON.stringify({
                tierId: "member",
                tierIds: seenTierIds,
                achIds: seenAchIds
            }));
        }

        unlockedTiers.forEach(tier => {
            if (!seenTierIds.includes(tier.id)) {
                enqueueCelebration({
                    type: "tier",
                    item: tier,
                    onAcknowledge: () => {
                        if (!seenTierIds.includes(tier.id)) seenTierIds.push(tier.id);
                        localStorage.setItem(storageKey, JSON.stringify({
                            tierId: currentTier.id,
                            tierIds: seenTierIds,
                            achIds: seenAchIds
                        }));
                    }
                });
            }
        });

        unlockedAchs.forEach(ach => {
            if (!seenAchIds.includes(ach.id)) {
                enqueueCelebration({
                    type: "ach",
                    item: ach,
                    onAcknowledge: () => {
                        if (!seenAchIds.includes(ach.id)) seenAchIds.push(ach.id);
                        localStorage.setItem(storageKey, JSON.stringify({
                            tierId: currentTier.id,
                            tierIds: seenTierIds,
                            achIds: seenAchIds
                        }));
                    }
                });
            }
        });
    }

    // 7. HÀM XỬ LÝ NGÀY, STREAK & KIỂM TRA SỰ KIỆN LỄ HỘI / MÙA THI
    function getDateStr(offsetDays = 0) {
        const d = new Date();
        d.setDate(d.getDate() + offsetDays);
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    }

    function calcAccountDays(createdAt) {
        if (!createdAt) return 0;
        const start = createdAt.toDate ? createdAt.toDate() : new Date(createdAt);
        return Math.max(0, Math.floor((Date.now() - start.getTime()) / 86400000));
    }

    function extractScoreStats(userData) {
        let maxScore = 0;
        let count90 = 0;
        let count95 = 0;
        let count100 = 0;
        let risingStar = false;

        const history = Array.isArray(userData.drlHistory) ? userData.drlHistory
                      : (userData.semesters && typeof userData.semesters === "object" ? Object.values(userData.semesters) : []);

        let prevScore = null;
        history.forEach(item => {
            const score = Number(item?.totalScore ?? item?.score ?? 0);
            if (score > maxScore) maxScore = score;
            if (score >= 90) count90++;
            if (score >= 95) count95++;
            if (score >= 100) count100++;
            if (prevScore !== null && (score - prevScore) >= 15) {
                risingStar = true;
            }
            if (score > 0) prevScore = score;
        });

        return { maxScore, count90, count95, count100, risingStar };
    }

    function checkTodayEventBadges(existingEvents = {}) {
        const now = new Date();
        const curMonth = now.getMonth() + 1;
        const curDay = now.getDate();
        const updated = { ...existingEvents };

        EVENT_BADGES.forEach(ev => {
            if (ev.month === curMonth && ev.day === curDay) {
                updated[ev.id] = true;
            }
        });

        if (curMonth === 3 || curMonth === 4) {
            updated.exam_survivor = true;
        }
        return updated;
    }

    // 8. CHỌN GẮN 1 HUY HIỆU DUY NHẤT LÊN HỒ SƠ
    async function equipBadge(badgeId) {
        if (typeof firebase !== "undefined" && firebase.auth) {
            const user = firebase.auth().currentUser;
            if (user && badgeId) {
                localStorage.setItem(`srl_equipped_${user.uid}`, badgeId);
            }
        }

        if (window.SRL_MEMBERSHIP) {
            const { stats, currentTier, achievements } = window.SRL_MEMBERSHIP;
            const equipped = resolveEquippedBadge(badgeId, currentTier, stats, achievements);
            window.SRL_MEMBERSHIP.equipped = equipped;
            renderHeaderBadges(window.SRL_MEMBERSHIP);

            if (document.getElementById("srl-mem-modal-wrap")) {
                openMembershipModal(window.SRL_MEMBERSHIP);
            }
        }

        if (typeof firebase !== "undefined" && firebase.auth && firebase.firestore) {
            const user = firebase.auth().currentUser;
            if (user) {
                try {
                    await firebase.firestore().collection("users").doc(user.uid).set({
                        equippedBadge: badgeId
                    }, { merge: true });
                } catch (err) {
                    console.warn("[Membership] Không thể lưu huy hiệu đang gắn:", err);
                }
            }
        }
    }

    // 9. ĐỒNG BỘ VỚI FIRESTORE & HIỂN THỊ DUY NHẤT 1 HUY HIỆU ĐANG GẮN
    async function syncMembership(user) {
        if (!user || typeof firebase === "undefined" || !firebase.firestore) return;
        injectStyles();

        const db = firebase.firestore();
        const userRef = db.collection("users").doc(user.uid);
        const today = getDateStr(0);
        const yesterday = getDateStr(-1);
        const currentHour = new Date().getHours();

        try {
            const snap = await userRef.get();
            const data = snap.exists ? snap.data() : {};

            const createdAt = data.createdAt || user.metadata?.creationTime || new Date().toISOString();
            let activeDays = Number(data.activeDays || 0);
            let streak = Number(data.streak || 0);
            const lastActiveDate = data.lastActiveDate || "";
            let isComeback = Boolean(data.comeback);

            if (lastActiveDate && lastActiveDate !== today) {
                const diffDays = Math.floor((new Date(today) - new Date(lastActiveDate)) / 86400000);
                if (diffDays > 30) isComeback = true;
            }

            if (lastActiveDate !== today) {
                activeDays += 1;
                streak = (lastActiveDate === yesterday) ? (streak + 1) : 1;
            }

            const isAdmin = ADMIN_UIDS.includes(user.uid) || (user.email && ADMIN_EMAILS.includes(user.email.toLowerCase()));
            const isNightOwl = Boolean(data.nightOwl) || (currentHour >= 23 || currentHour < 4);
            const isEarlyBird = Boolean(data.earlyBird) || (currentHour >= 5 && currentHour < 7);
            const isSv5t = Boolean(data.sv5tCompleted);
            // Gom lại các trường bị lưu sai tên "unlockedEvents.xxx" từ phiên bản cũ
            const brokenKeys = Object.keys(data).filter(k => k.startsWith("unlockedEvents."));
            const savedEvents = { ...(data.unlockedEvents || {}) };
            brokenKeys.forEach(k => {
                if (data[k] === true) savedEvents[k.slice("unlockedEvents.".length)] = true;
            });
            const unlockedEvents = checkTodayEventBadges(savedEvents);

            const scoreStats = extractScoreStats(data);
            const stats = {
                acc: calcAccountDays(createdAt),
                act: activeDays,
                streak: streak,
                max: scoreStats.maxScore,
                c90: scoreStats.count90,
                c95: scoreStats.count95,
                c100: scoreStats.count100,
                risingStar: scoreStats.risingStar,
                nightOwl: isNightOwl,
                earlyBird: isEarlyBird,
                comeback: isComeback,
                sv5t: isSv5t,
                profileActivated: Boolean(data.mssv || data.studentId || data.fullName),
                activitiesCount: Number(data.activitiesCount || 0),
                volunteerCount: Number(data.volunteerCount || 0),
                admin: isAdmin,
                unlockedEvents,
                revokedBadges: data.revokedBadges || {},
                usedRewardCodes: Array.isArray(data.usedRewardCodes) ? data.usedRewardCodes : []
            };

            const achievements = evaluateAchievements(stats);
            stats.hasAllBadges = isAdmin || achievements.every(a => a.unlocked);

            let currentTier = TIERS[0];
            for (const t of TIERS) {
                if (!stats.revokedBadges[t.id] && (stats.unlockedEvents[t.id] || t.check(stats))) currentTier = t;
            }

            const localEquippedId = localStorage.getItem(`srl_equipped_${user.uid}`);
            const savedBadgeId = data.equippedBadge || localEquippedId || (isAdmin ? "role_admin" : "");
            const equipped = resolveEquippedBadge(savedBadgeId, currentTier, stats, achievements);

            if (equipped.id) {
                localStorage.setItem(`srl_equipped_${user.uid}`, equipped.id);
            }

            await userRef.set({
                ...(user.email ? { email: user.email.toLowerCase() } : {}),
                createdAt,
                activeDays,
                streak,
                lastActiveDate: today,
                nightOwl: isNightOwl,
                earlyBird: isEarlyBird,
                comeback: isComeback,
                unlockedEvents,
                tier: currentTier.id,
                equippedBadge: equipped.id
            }, { merge: true });

            // Đã chuyển sang đúng chỗ thì xóa trường cũ (FieldPath để dấu chấm không bị hiểu là lồng nhau)
            for (const k of brokenKeys) {
                try {
                    await userRef.update(new firebase.firestore.FieldPath(k), firebase.firestore.FieldValue.delete());
                } catch (cleanErr) {
                    console.warn("[Membership] Không thể xóa trường cũ:", k, cleanErr);
                }
            }

            const fullState = { stats, currentTier, achievements, equipped };
            window.SRL_MEMBERSHIP = fullState;
            renderHeaderBadges(fullState);
            checkAndTriggerCelebration(user.uid, stats, currentTier, achievements);
        } catch (err) {
            console.warn("[Membership] Lỗi đồng bộ phân hạng:", err);
        }
    }

    function renderHeaderBadges(state) {
        const { equipped } = state;
        const fullImgClass = equipped.fullImage ? " is-full-img" : "";
        const pillClass = equipped.type === "ach"
            ? `ach-pill ${equipped.cssClass}${fullImgClass}`
            : `srl-badge ${equipped.cssClass}`;
        const badgeHTML = `
            <span class="${pillClass}" title="${equipped.tooltip}">
                ${renderBadgeContent(equipped, equipped.label)}
            </span>
        `;

        ["user-tier-badge", "welcome-tier-badge", "profile-tier-badge"].forEach(targetId => {
            const box = document.getElementById(targetId);
            if (!box) return;
            box.innerHTML = badgeHTML;
            box.onclick = (e) => {
                e.stopPropagation();
                openMembershipModal(state);
            };
        });
    }

    // 9B. QUẢN LÝ MÃ CODE THƯỞNG DÀNH RIÊNG CHO ADMIN
    async function loadAdminRewardCodesList(containerEl) {
        if (!containerEl) return;
        containerEl.innerHTML = `<div style="font-size:11.5px; color:#64748b; text-align:center; padding:8px;">Đang tải danh sách mã...</div>`;

        const firestoreMap = new Map();
        const dynamicItems = [];

        if (typeof firebase !== "undefined" && firebase.firestore) {
            try {
                const snap = await firebase.firestore().collection("rewardCodes").limit(100).get();
                snap.forEach(doc => {
                    const data = { code: doc.id, ...doc.data() };
                    firestoreMap.set(doc.id, data);
                    if (!REWARD_CODES.some(rc => rc.code === doc.id) && data.deleted !== true) {
                        dynamicItems.push({ ...data, isDynamic: true });
                    }
                });
            } catch (err) {
                console.warn("[AdminCodes] Không thể tải rewardCodes:", err);
            }
        }

        const defaultItems = REWARD_CODES
            .map(c => {
                const override = firestoreMap.get(c.code);
                if (override && override.deleted === true) return null;
                return {
                    code: c.code,
                    badgeId: override?.badgeId || c.badgeId,
                    label: override?.label || c.label,
                    maxUses: Number(override?.maxUses || 0),
                    usedCount: Number(override?.usedCount || 0),
                    active: override ? override.active !== false : true,
                    isDynamic: false
                };
            })
            .filter(Boolean);

        const allRows = [...dynamicItems, ...defaultItems];

        if (allRows.length === 0) {
            containerEl.innerHTML = `<div style="font-size:11.5px; color:#64748b; text-align:center; padding:8px;">Chưa có mã code nào.</div>`;
            return;
        }

        containerEl.innerHTML = allRows.map(item => {
            const isActive = item.active !== false;
            const maxUses = Number(item.maxUses || 0);
            const usedCount = Number(item.usedCount || 0);
            const usageText = maxUses > 0 ? `${usedCount}/${maxUses} lượt` : `${usedCount}/∞ lượt`;
            const sourceTag = item.isDynamic
                ? `<span style="font-size:10px; padding:1px 6px; border-radius:999px; background:#dbeafe; color:#1d4ed8; font-weight:800;">Tạo mới</span>`
                : `<span style="font-size:10px; padding:1px 6px; border-radius:999px; background:#f1f5f9; color:#475569; font-weight:800;">Mặc định</span>`;

            return `
                <div class="srl-admin-code-item" style="opacity:${isActive ? 1 : 0.58};">
                    <div style="min-width:0; flex:1;">
                        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                            <span class="srl-code-tag">${item.code}</span>
                            <strong style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${item.label || item.badgeId}</strong>
                            ${sourceTag}
                        </div>
                        <div style="font-size:10.5px; color:#64748b; margin-top:3px;">
                            Trạng thái: <strong>${isActive ? "Đang hoạt động" : "Tạm khóa"}</strong> • Đã dùng: <strong>${usageText}</strong>
                        </div>
                    </div>
                    <div style="display:flex; align-items:center; gap:4px; flex-shrink:0;">
                        <button type="button" class="srl-mini-act" data-copy-code="${item.code}" title="Sao chép mã">
                            <i class="fas fa-copy"></i>
                        </button>
                        <button type="button" class="srl-mini-act" data-toggle-code="${item.code}" data-badge-id="${item.badgeId}" data-label="${item.label || item.badgeId}" data-next-active="${!isActive}" title="${isActive ? "Tạm khóa mã" : "Mở lại mã"}">
                            <i class="fas ${isActive ? "fa-pause" : "fa-play"}"></i>
                        </button>
                        <button type="button" class="srl-mini-act danger" data-delete-code="${item.code}" data-is-dynamic="${item.isDynamic}" title="Xóa mã">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
        }).join("");

        containerEl.querySelectorAll("[data-copy-code]").forEach(btn => {
            btn.onclick = async () => {
                const c = btn.getAttribute("data-copy-code");
                try {
                    await navigator.clipboard.writeText(c);
                    const oldHtml = btn.innerHTML;
                    btn.innerHTML = `<i class="fas fa-check" style="color:#16a34a;"></i>`;
                    setTimeout(() => { btn.innerHTML = oldHtml; }, 1200);
                } catch (_) {
                    prompt("Sao chép mã code:", c);
                }
            };
        });

        containerEl.querySelectorAll("[data-toggle-code]").forEach(btn => {
            btn.onclick = async () => {
                const c = btn.getAttribute("data-toggle-code");
                const badgeId = btn.getAttribute("data-badge-id");
                const label = btn.getAttribute("data-label");
                const nextActive = btn.getAttribute("data-next-active") === "true";
                if (typeof firebase !== "undefined" && firebase.firestore) {
                    try {
                        await firebase.firestore().collection("rewardCodes").doc(c).set({
                            badgeId,
                            label,
                            active: nextActive,
                            deleted: false
                        }, { merge: true });
                        await loadAdminRewardCodesList(containerEl);
                    } catch (err) {
                        console.error("[AdminCodes] Lỗi cập nhật trạng thái mã:", err);
                        alert("Không thể cập nhật trạng thái mã. Vui lòng kiểm tra quyền ghi Firestore cho collection rewardCodes.");
                    }
                }
            };
        });

        containerEl.querySelectorAll("[data-delete-code]").forEach(btn => {
            btn.onclick = async () => {
                const c = btn.getAttribute("data-delete-code");
                const isDynamic = btn.getAttribute("data-is-dynamic") === "true";
                if (!confirm(`Xóa vĩnh viễn mã code ${c}?`)) return;
                if (typeof firebase !== "undefined" && firebase.firestore) {
                    try {
                        const docRef = firebase.firestore().collection("rewardCodes").doc(c);
                        if (isDynamic) {
                            await docRef.delete();
                        } else {
                            await docRef.set({
                                deleted: true,
                                active: false
                            }, { merge: true });
                        }
                        await loadAdminRewardCodesList(containerEl);
                    } catch (err) {
                        console.error("[AdminCodes] Lỗi xóa mã:", err);
                        alert("Không thể xóa mã code. Vui lòng kiểm tra quyền ghi Firestore cho collection rewardCodes.");
                    }
                }
            };
        });
    }

    // 9C. ADMIN THU HỒI / KHÔI PHỤC HUY HIỆU
    async function findUserDoc(keyword) {
        const users = firebase.firestore().collection("users");
        const key = String(keyword || "").trim();
        if (!key) return users.doc(firebase.auth().currentUser.uid).get();

        const queries = key.includes("@")
            ? [["email", key.toLowerCase()]]
            : [["mssv", key], ["mssv", key.toUpperCase()], ["studentId", key], ["studentId", key.toUpperCase()]];
        for (const [field, value] of queries) {
            const res = await users.where(field, "==", value).limit(2).get();
            if (res.docs.length > 1) throw new Error("Có nhiều tài khoản trùng thông tin này, hãy nhập UID.");
            if (res.docs.length === 1) return res.docs[0];
        }
        if (key.includes("/")) return null;
        if (!key.includes("@")) {
            const byUid = await users.doc(key).get();
            if (byUid.exists) return byUid;
        }

        // Dự phòng: hồ sơ chưa lưu trường MSSV thì dò theo đuôi email trường (vd ...b2510111@)
        if (/^[a-z]\d{7}$/i.test(key)) {
            const mssv = key.toLowerCase();
            const all = await users.get();
            const hits = all.docs.filter(d => {
                const u = d.data();
                return String(u.email || "").toLowerCase().split("@")[0].endsWith(mssv)
                    || String(u.mssv || u.studentId || "").toLowerCase() === mssv;
            });
            if (hits.length > 1) throw new Error("Có nhiều tài khoản trùng MSSV này, hãy nhập UID.");
            if (hits.length === 1) return hits[0];
        }
        return null;
    }

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    }

    // Tính huy hiệu của một người từ dữ liệu đã lưu (cùng quy tắc với syncMembership)
    function inspectUser(uid, data) {
        const email = String(data.email || "").toLowerCase();
        const unlockedEvents = { ...(data.unlockedEvents || {}) };
        Object.keys(data).filter(k => k.startsWith("unlockedEvents.") && data[k] === true)
            .forEach(k => { unlockedEvents[k.slice("unlockedEvents.".length)] = true; });
        const scores = extractScoreStats(data);
        const stats = {
            acc: calcAccountDays(data.createdAt),
            act: Number(data.activeDays || 0),
            streak: Number(data.streak || 0),
            max: scores.maxScore,
            c90: scores.count90,
            c95: scores.count95,
            c100: scores.count100,
            risingStar: scores.risingStar,
            nightOwl: Boolean(data.nightOwl),
            earlyBird: Boolean(data.earlyBird),
            comeback: Boolean(data.comeback),
            sv5t: Boolean(data.sv5tCompleted),
            profileActivated: Boolean(data.mssv || data.studentId || data.fullName),
            activitiesCount: Number(data.activitiesCount || 0),
            volunteerCount: Number(data.volunteerCount || 0),
            admin: ADMIN_UIDS.includes(uid) || ADMIN_EMAILS.includes(email),
            unlockedEvents,
            revokedBadges: data.revokedBadges || {}
        };
        const achievements = evaluateAchievements(stats);
        stats.hasAllBadges = stats.admin || achievements.every(a => a.unlocked);
        const items = [
            ...achievements.map(a => ({ id: a.id, name: a.title, group: a.group, owned: a.unlocked })),
            ...TIERS.map(t => ({ id: t.id, name: `Hạng ${t.name}`, group: TIER_GROUP, owned: hasTier(t, stats) }))
        ];
        return {
            owned: items.filter(i => i.owned),
            revoked: items.filter(i => stats.revokedBadges[i.id])
        };
    }

    function bindRevokePanel(wrap) {
        const input = wrap.querySelector("#srlRevokeUserInput");
        const viewBtn = wrap.querySelector("#srlViewUserBtn");
        const status = wrap.querySelector("#srlRevokeStatus");
        const result = wrap.querySelector("#srlRevokeResult");
        if (!input || !viewBtn || !status || !result) return;

        const listHTML = (items, kind) => {
            if (!items.length) return `<div style="font-size:11.5px; color:#64748b;">Không có.</div>`;
            const groups = [...new Set(items.map(i => i.group))];
            return groups.map(g => `
                <div style="font-size:11px; font-weight:800; color:#64748b; margin:8px 0 3px;">${g}</div>
                <div style="display:flex; flex-wrap:wrap; gap:4px 12px;">
                    ${items.filter(i => i.group === g).map(i => `
                        <label style="font-size:12px; display:inline-flex; align-items:center; gap:4px; cursor:pointer;">
                            <input type="checkbox" data-kind="${kind}" value="${i.id}"> ${i.name}
                        </label>`).join("")}
                </div>`).join("");
        };

        const section = (title, items, kind, btnLabel, btnClass) => `
            <div style="margin-top:10px;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong style="font-size:12.5px;">${title} (${items.length})</strong>
                    ${items.length ? `<label style="font-size:11.5px; cursor:pointer;"><input type="checkbox" data-all="${kind}"> Chọn tất cả</label>` : ""}
                </div>
                <div style="max-height:180px; overflow-y:auto;">${listHTML(items, kind)}</div>
                ${items.length ? `<button type="button" class="${btnClass}" data-action="${kind}" style="margin-top:8px;">${btnLabel}</button>` : ""}
            </div>`;

        const show = async (keyword) => {
            result.innerHTML = "";
            status.textContent = "Đang tìm...";
            const snap = await findUserDoc(keyword);
            if (!snap || !snap.exists) {
                status.textContent = "Không tìm thấy tài khoản này. Thử nhập email hoặc UID.";
                return;
            }
            const data = snap.data();
            const me = firebase.auth().currentUser;
            const isMe = Boolean(me) && snap.id === me.uid;
            const email = data.email || (isMe ? me.email : "");
            const { owned, revoked } = inspectUser(snap.id, { ...data, email });
            const name = data.fullName || data.displayName || (isMe ? me.displayName : "") || "(chưa có tên)";

            status.textContent = "";
            result.innerHTML = `
                <div class="srl-mem-summary" style="margin-bottom:0;">
                    <div><strong>${escapeHTML(name)}</strong>${isMe ? " (bạn)" : ""}</div>
                    <div>MSSV: ${escapeHTML(data.mssv || data.studentId || "chưa có")} &nbsp;|&nbsp; Email: ${escapeHTML(email || "chưa có")}</div>
                    <div style="font-size:10.5px; color:#64748b;">UID: ${escapeHTML(snap.id)}</div>
                </div>
                ${section("Đang có", owned, "revoke", '<i class="fas fa-ban"></i> Thu hồi mục đã chọn', "srl-admin-create-btn")}
                ${section("Đã thu hồi", revoked, "restore", '<i class="fas fa-undo"></i> Khôi phục mục đã chọn', "srl-admin-icon-btn")}
            `;

            result.querySelectorAll("[data-all]").forEach(all => {
                all.onchange = () => {
                    result.querySelectorAll(`[data-kind="${all.dataset.all}"]`).forEach(cb => { cb.checked = all.checked; });
                };
            });
            result.querySelectorAll("[data-action]").forEach(btn => {
                btn.onclick = () => apply(btn, snap, name, data);
            });
        };

        const apply = async (btn, snap, name, data) => {
            const kind = btn.dataset.action;
            const ids = Array.from(result.querySelectorAll(`[data-kind="${kind}"]:checked`)).map(cb => cb.value);
            if (!ids.length) {
                status.textContent = "Hãy chọn ít nhất một huy hiệu.";
                return;
            }
            const action = kind === "revoke" ? "Thu hồi" : "Khôi phục";
            if (!confirm(`${action} ${ids.length} huy hiệu của ${name}?`)) return;
            btn.disabled = true;
            try {
                const revokedBadges = { ...(data.revokedBadges || {}) };
                ids.forEach(id => {
                    if (kind === "revoke") revokedBadges[id] = true;
                    else delete revokedBadges[id];
                });
                await snap.ref.update({ revokedBadges });

                const me = firebase.auth().currentUser;
                if (me && snap.id === me.uid) {
                    await syncMembership(me);
                    openMembershipModal(window.SRL_MEMBERSHIP);
                    alert(`Đã ${action.toLowerCase()} ${ids.length} huy hiệu.`);
                } else {
                    await show(snap.id);
                    status.textContent = `Đã ${action.toLowerCase()} ${ids.length} huy hiệu. Người này sẽ thấy thay đổi khi tải lại web.`;
                }
            } catch (err) {
                console.error("[Revoke] Lỗi:", err);
                status.textContent = `Không thể ${action.toLowerCase()}: ${err.message}`;
                btn.disabled = false;
            }
        };

        const search = async () => {
            viewBtn.disabled = true;
            try {
                await show(input.value);
            } catch (err) {
                console.error("[Revoke] Lỗi tìm tài khoản:", err);
                status.textContent = `Không thể xem tài khoản: ${err.message}`;
            } finally {
                viewBtn.disabled = false;
            }
        };
        viewBtn.onclick = search;
        input.addEventListener("keydown", e => {
            if (e.key === "Enter") { e.preventDefault(); search(); }
        });
        input.addEventListener("input", () => { result.innerHTML = ""; status.textContent = ""; });
    }

    // 10. POPUP CHỌN GẮN 1 HUY HIỆU (CHIA ĐẦY ĐỦ THEO 8 NHÓM)
    function openMembershipModal(state) {
        const old = document.getElementById("srl-mem-modal-wrap");
        if (old) old.remove();

        const { stats, achievements, equipped } = state;
        const groupOrder = [
            "Nhóm Thần Thú",
            "Nhóm Thần Thú Động",
            "Nhóm Đặc Biệt",
            "Nhóm Quản Trị",
            "Nhóm Danh Hiệu",
            "Nhóm Độ Hiếm",
            "Nhóm Thành Tựu",
            "Nhóm Mạng Xã Hội",
            "Nhóm Các Ngày Lễ"
        ];

        const groupedSectionsHTML = groupOrder.map(groupName => {
            const items = achievements.filter(a => a.group === groupName);
            if (items.length === 0) return "";
            const unlockedCount = items.filter(a => a.unlocked).length;

            return `
                <div class="srl-mem-sec-title">${groupName} (${unlockedCount}/${items.length})</div>
                <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:16px;">
                    ${items.map(a => {
                        const isEquipped = equipped.id === a.id;
                        const fullImgClass = a.fullImage ? " is-full-img" : "";
                        return `
                            <div class="srl-mem-row ${isEquipped ? "is-equipped" : ""}" style="opacity:${a.unlocked ? 1 : 0.72};">
                                <div>
                                    <span class="ach-pill ${a.cssClass}${fullImgClass}">${renderBadgeContent(a, a.badgeText)}</span>
                                    <div class="srl-mem-desc">${a.desc}</div>
                                </div>
                                ${a.unlocked
                                    ? `<button class="srl-equip-btn ${isEquipped ? "active" : ""}" data-equip-id="${a.id}">
                                           ${isEquipped ? "✓ Đang gắn" : "Gắn"}
                                       </button>`
                                    : `<span style="font-size:11px; font-weight:800; color:#64748b; white-space:nowrap;">Chưa mở</span>`
                                }
                            </div>
                        `;
                    }).join("")}
                </div>
            `;
        }).join("");

        const unlockedTierCount = TIERS.filter(t => hasTier(t, stats)).length;

        const wrap = document.createElement("div");
        wrap.id = "srl-mem-modal-wrap";
        wrap.className = "srl-mem-backdrop";
        wrap.innerHTML = `
            <div class="srl-mem-modal">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
                    <h3 style="font-size:17px; font-weight:800;">Chọn Huy Hiệu Hiển Thị</h3>
                    <button id="srlMemCloseBtn" style="background:none; border:none; color:#64748b; font-size:22px; cursor:pointer; line-height:1;">&times;</button>
                </div>

                <div class="srl-mem-summary">
                    <div>• Tham gia hệ thống: <strong>${stats.acc} ngày</strong> &nbsp;|&nbsp; Tích lũy: <strong>${stats.act} ngày</strong></div>
                    <div>• Chuỗi đăng nhập liên tiếp: <strong>${stats.streak} ngày</strong> &nbsp;|&nbsp; ĐRL cao nhất: <strong>${stats.max}đ</strong></div>
                </div>

                <div class="srl-redeem-bar">
                    <input
                        type="text"
                        id="srlRedeemCodeInput"
                        class="srl-redeem-input"
                        maxlength="8"
                        autocomplete="off"
                        spellcheck="false"
                        placeholder="Nhập mã code thưởng (8 ký tự chữ & số)..."
                    />
                    <button type="button" id="srlRedeemCodeBtn" class="srl-redeem-btn">
                        Xác nhận
                    </button>
                </div>

                ${stats.admin ? `
                <div class="srl-admin-code-box">
                    <div class="srl-admin-code-head" id="srlAdminCodeToggle">
                        <span class="srl-admin-code-title">
                            <i class="fas fa-crown"></i> Quản Lý Mã Code Thưởng (Admin)
                        </span>
                        <span id="srlAdminCodeChevron" style="font-size:11.5px; font-weight:800; color:#dc2626;">
                            Thu gọn ▲
                        </span>
                    </div>
                    <div class="srl-admin-code-body" id="srlAdminCodeBody">
                        <div class="srl-admin-grid">
                            <select id="srlAdminBadgeSelect" class="srl-admin-select" title="Chọn huy hiệu phần thưởng">
                                <optgroup label="Mã gộp">
                                    <option value="all" data-label="Tất cả huy hiệu">🎁 Nhận tất cả huy hiệu</option>
                                    ${[...groupOrder, TIER_GROUP].map(g => `<option value="group:${g}" data-label="Trọn bộ ${g}">📦 Trọn bộ ${g}</option>`).join("")}
                                </optgroup>
                                ${groupOrder.map(gName => {
                                    const gItems = achievements.filter(a => a.group === gName);
                                    if (!gItems.length) return "";
                                    return `<optgroup label="${gName}">
                                        ${gItems.map(it => `<option value="${it.id}" data-label="${it.title}">${it.title}</option>`).join("")}
                                    </optgroup>`;
                                }).join("")}
                                <optgroup label="Nhóm Cơ Bản">
                                    ${TIERS.map(t => `<option value="${t.id}" data-label="${t.name}">Hạng ${t.name}</option>`).join("")}
                                </optgroup>
                            </select>
                            <select id="srlAdminMaxUses" class="srl-admin-field" title="Số lượt sử dụng tối đa">
                                <option value="1">1 lượt dùng</option>
                                <option value="5">5 lượt dùng</option>
                                <option value="10">10 lượt dùng</option>
                                <option value="50">50 lượt dùng</option>
                                <option value="0" selected>Không giới hạn</option>
                            </select>
                        </div>

                        <div class="srl-admin-code-row">
                            <input
                                type="text"
                                id="srlAdminNewCodeInput"
                                class="srl-admin-code-input"
                                maxlength="8"
                                value="${generateRandomCode8()}"
                                placeholder="8 ký tự A-Z0-9"
                            />
                            <button type="button" id="srlAdminRollCodeBtn" class="srl-admin-icon-btn" title="Tạo mã ngẫu nhiên mới">
                                <i class="fas fa-dice"></i> Ngẫu nhiên
                            </button>
                            <button type="button" id="srlAdminCreateCodeBtn" class="srl-admin-create-btn">
                                <i class="fas fa-plus"></i> Tạo mã
                            </button>
                        </div>

                        <div class="srl-admin-code-list" id="srlAdminCodeList"></div>
                    </div>
                </div>
                <div class="srl-admin-code-box">
                    <div class="srl-admin-code-head">
                        <span class="srl-admin-code-title"><i class="fas fa-user-slash"></i> Thu Hồi Huy Hiệu (Admin)</span>
                    </div>
                    <div class="srl-admin-code-body">
                        <div class="srl-admin-code-row">
                            <input type="text" id="srlRevokeUserInput" class="srl-admin-field" style="flex:1; min-width:0;" autocomplete="off" spellcheck="false"
                                   placeholder="Email, MSSV hoặc UID (để trống = chính bạn)" />
                            <button type="button" id="srlViewUserBtn" class="srl-admin-icon-btn"><i class="fas fa-search"></i> Xem</button>
                        </div>
                        <div id="srlRevokeStatus" style="font-size:11.5px; color:#64748b;"></div>
                        <div id="srlRevokeResult"></div>
                    </div>
                </div>
                ` : ""}

                ${groupedSectionsHTML}

                <div class="srl-mem-sec-title">Nhóm Cơ Bản (${unlockedTierCount}/${TIERS.length})</div>
                <div style="display:flex; flex-direction:column; gap:8px;">
                    ${TIERS.map(t => {
                        const unlocked = hasTier(t, stats);
                        const isEquipped = equipped.id === t.id;
                        return `
                            <div class="srl-mem-row ${isEquipped ? "is-equipped" : ""}" style="opacity:${unlocked ? 1 : 0.72};">
                                <div>
                                    <span class="srl-badge ${t.cssClass}"><i class="fas ${t.icon}"></i><span>${t.name}</span></span>
                                    <div class="srl-mem-desc">${t.condText}</div>
                                </div>
                                ${unlocked
                                    ? `<button class="srl-equip-btn ${isEquipped ? "active" : ""}" data-equip-id="${t.id}">
                                           ${isEquipped ? "✓ Đang gắn" : "Gắn"}
                                       </button>`
                                    : `<span style="font-size:11px; font-weight:800; color:#64748b; white-space:nowrap;">Khóa</span>`
                                }
                            </div>
                        `;
                    }).join("")}
                </div>
            </div>
        `;
        document.body.appendChild(wrap);

        wrap.querySelectorAll("[data-equip-id]").forEach(btn => {
            btn.onclick = () => {
                const id = btn.getAttribute("data-equip-id");
                if (id && id !== equipped.id) {
                    equipBadge(id);
                }
            };
        });

        const codeInput = wrap.querySelector("#srlRedeemCodeInput");
        const codeBtn = wrap.querySelector("#srlRedeemCodeBtn");
        if (codeInput && codeBtn) {
            codeInput.addEventListener("input", () => {
                codeInput.classList.remove("is-error");
                codeInput.value = codeInput.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8);
            });
            const handleRedeem = async () => {
                if (codeBtn.disabled) return;
                codeBtn.disabled = true;
                const oldText = codeBtn.textContent;
                codeBtn.textContent = "Đang kiểm tra...";
                try {
                    const res = await redeemRewardCode(codeInput.value);
                    if (res && res.ok) {
                        codeInput.value = "";
                    } else {
                        codeInput.classList.remove("is-error");
                        void codeInput.offsetWidth;
                        codeInput.classList.add("is-error");
                    }
                } finally {
                    codeBtn.disabled = false;
                    codeBtn.textContent = oldText;
                }
            };
            codeBtn.onclick = handleRedeem;
            codeInput.addEventListener("keydown", (e) => {
                if (e.key === "Enter") {
                    e.preventDefault();
                    handleRedeem();
                }
            });
        }

        if (stats.admin) {
            const adminToggle = wrap.querySelector("#srlAdminCodeToggle");
            const adminBody = wrap.querySelector("#srlAdminCodeBody");
            const adminChevron = wrap.querySelector("#srlAdminCodeChevron");
            const adminNewInput = wrap.querySelector("#srlAdminNewCodeInput");
            const adminRollBtn = wrap.querySelector("#srlAdminRollCodeBtn");
            const adminCreateBtn = wrap.querySelector("#srlAdminCreateCodeBtn");
            const adminBadgeSelect = wrap.querySelector("#srlAdminBadgeSelect");
            const adminMaxUses = wrap.querySelector("#srlAdminMaxUses");
            const adminCodeList = wrap.querySelector("#srlAdminCodeList");

            if (adminToggle && adminBody && adminChevron) {
                adminToggle.onclick = () => {
                    const isHidden = adminBody.style.display === "none";
                    adminBody.style.display = isHidden ? "flex" : "none";
                    adminChevron.textContent = isHidden ? "Thu gọn ▲" : "Mở rộng ▼";
                };
            }

            if (adminBadgeSelect && adminMaxUses) {
                const syncMaxUses = () => {
                    const v = adminBadgeSelect.value;
                    adminMaxUses.value = (v === "all" || v.startsWith("group:")) ? "1" : "0";
                };
                adminBadgeSelect.addEventListener("change", syncMaxUses);
                syncMaxUses();
            }

            if (adminNewInput) {
                adminNewInput.addEventListener("input", () => {
                    adminNewInput.value = adminNewInput.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8);
                });
            }

            if (adminRollBtn && adminNewInput) {
                adminRollBtn.onclick = () => {
                    adminNewInput.value = generateRandomCode8();
                };
            }

            if (adminCreateBtn && adminNewInput && adminBadgeSelect) {
                adminCreateBtn.onclick = async () => {
                    const newCode = adminNewInput.value.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
                    if (!/^[A-Z0-9]{8}$/.test(newCode)) {
                        alert("Mã code phải gồm đúng 8 ký tự chữ in hoa và số!");
                        return;
                    }
                    if (typeof firebase === "undefined" || !firebase.firestore) {
                        alert("Chưa kết nối Firestore!");
                        return;
                    }

                    const selectedOpt = adminBadgeSelect.options[adminBadgeSelect.selectedIndex];
                    const badgeId = adminBadgeSelect.value;
                    const label = selectedOpt ? (selectedOpt.getAttribute("data-label") || selectedOpt.textContent) : badgeId;
                    const maxUses = Number(adminMaxUses ? adminMaxUses.value : 0);

                    adminCreateBtn.disabled = true;
                    const oldHtml = adminCreateBtn.innerHTML;
                    adminCreateBtn.innerHTML = "Đang lưu...";
                    try {
                        const db = firebase.firestore();
                        const docRef = db.collection("rewardCodes").doc(newCode);
                        const existsSnap = await docRef.get();
                        if (existsSnap.exists) {
                            alert(`Mã ${newCode} đã tồn tại trên hệ thống! Vui lòng bấm Ngẫu nhiên để tạo mã khác.`);
                            return;
                        }

                        await docRef.set({
                            badgeId,
                            label,
                            maxUses,
                            usedCount: 0,
                            active: true,
                            createdAt: firebase.firestore.FieldValue ? firebase.firestore.FieldValue.serverTimestamp() : new Date().toISOString(),
                            createdBy: firebase.auth()?.currentUser?.email || "admin"
                        });

                        adminNewInput.value = generateRandomCode8();
                        await loadAdminRewardCodesList(adminCodeList);
                    } catch (err) {
                        console.error("[AdminCodes] Lỗi tạo mã:", err);
                        alert("Không thể tạo mã code. Vui lòng kiểm tra quyền ghi Firestore cho collection rewardCodes.");
                    } finally {
                        adminCreateBtn.disabled = false;
                        adminCreateBtn.innerHTML = oldHtml;
                    }
                };
            }

            loadAdminRewardCodesList(adminCodeList);
            bindRevokePanel(wrap);
        }

        wrap.querySelector("#srlMemCloseBtn").onclick = () => wrap.remove();
        wrap.onclick = (e) => { if (e.target === wrap) wrap.remove(); };
    }

    // 11. HÀM MỞ KHÓA THÀNH TỰU THỦ CÔNG / CẤP QUYỀN
    async function unlockSpecialAchievement(type) {
        if (typeof firebase === "undefined" || !firebase.auth) return;
        const user = firebase.auth().currentUser;
        if (!user) return;
        const db = firebase.firestore();
        const updates = {};
        if (type === "sv5t") updates.sv5tCompleted = true;
        else if (type === "nightOwl") updates.nightOwl = true;
        else if (type === "earlyBird") updates.earlyBird = true;
        else {
            updates.unlockedEvents = { [type]: true };
        }
        await db.collection("users").doc(user.uid).set(updates, { merge: true });
        await syncMembership(user);
    }

    // 12. TỰ ĐỘNG BẮT SỰ KIỆN & CANH ĐÚNG 00:00 NẾU ĐANG MỞ WEB QUA NỬA ĐÊM
    function setupAutoTrackers() {
        document.addEventListener("click", (e) => {
            const btn = e.target.closest("button");
            if (!btn) return;
            const text = (btn.innerText || "").toLowerCase();
            if (text.includes("lưu") || text.includes("cập nhật") || text.includes("save")) {
                const hour = new Date().getHours();
                if (hour >= 23 || hour < 4) {
                    unlockSpecialAchievement("nightOwl");
                } else if (hour >= 5 && hour < 7) {
                    unlockSpecialAchievement("earlyBird");
                }
                setTimeout(() => {
                    if (typeof firebase !== "undefined" && firebase.auth) {
                        const user = firebase.auth().currentUser;
                        if (user) syncMembership(user);
                    }
                }, 1500);
            }
        });

        document.addEventListener("change", (e) => {
            if (e.target && e.target.type === "checkbox") {
                setTimeout(() => {
                    const sv5tContainer = document.getElementById("tab-sv5t")
                                       || document.getElementById("sv5t-section")
                                       || document.querySelector("[data-tab='sv5t']");
                    if (!sv5tContainer) return;

                    const boxes = sv5tContainer.querySelectorAll("input[type='checkbox']");
                    if (boxes.length > 0 && Array.from(boxes).every(cb => cb.checked)) {
                        unlockSpecialAchievement("sv5t");
                    }
                }, 300);
            }
        });

        setInterval(() => {
            if (typeof firebase === "undefined" || !firebase.auth) return;
            const user = firebase.auth().currentUser;
            if (!user || !window.SRL_MEMBERSHIP) return;

            const now = new Date();
            const matchedEvent = EVENT_BADGES.find(ev => ev.month === (now.getMonth() + 1) && ev.day === now.getDate());
            if (matchedEvent && !window.SRL_MEMBERSHIP.stats?.unlockedEvents?.[matchedEvent.id]) {
                syncMembership(user);
            }
        }, 60000);
    }

    // 13. HÀM TEST HIỆU ỨNG NHẬN HUY HIỆU
    function testCelebration(ids = ["honkai_star_rail", "honkai_nexus_anima", "role_owner", "gold"]) {
        const list = Array.isArray(ids) ? ids : [ids];
        const dummyAchs = evaluateAchievements({ admin: true, streak: 500 });

        list.forEach(id => {
            const tier = TIERS.find(t => t.id === id);
            if (tier) {
                showUnlockCelebration(tier, false);
                return;
            }
            const ach = dummyAchs.find(a => a.id === id);
            if (ach) {
                showUnlockCelebration(ach, true);
            }
        });
    }

    window.addEventListener("DOMContentLoaded", () => {
        setupAutoTrackers();
        if (typeof firebase !== "undefined" && firebase.auth) {
            firebase.auth().onAuthStateChanged((user) => {
                if (user) syncMembership(user);
            });
        }
    });

    window.SRLMembership = {
        syncMembership,
        equipBadge,
        unlockSpecialAchievement,
        redeemRewardCode,
        generateRandomCode8,
        openMembershipModal,
        testCelebration
    };
})();
