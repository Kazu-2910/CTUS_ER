/**
 * =========================================================================
 * MODULE PHÂN HẠNG & THÀNH TỰU (MEMBERSHIP & ACHIEVEMENTS) - SỔ RÈN LUYỆN
 * Phiên bản v9.9 (Full 8-Group System + 20 Social Badges + 24 mốc Độ Hiếm):
 *  - Tích hợp trọn bộ 8 nhóm huy hiệu + Nhóm Cơ Bản (26 cấp bậc):
 *    1. Nhóm Cơ Bản (26 cấp bậc: Member -> Bedrock -> Infinity -> ?; Infinity và ? chỉ nhận qua mã code do Admin tặng)
 *    2. Nhóm Quản Trị (9 huy hiệu: Owner, Admin, Staff, Developer, Moderator, Supporter, Helper, Builder, Artist)
 *    3. Nhóm Danh Hiệu (9 huy hiệu: SV 5 Tốt, Guest, Player, Soldier, Warrior, Knight, Lord, Queen, King)
 *    4. Nhóm Độ Hiếm (19 mốc sưu tầm: Normal -> Ultra, và 5 bậc Limited; xem RARITY_LEVELS, LIMITED_LEVELS)
 *    5. Nhóm Thành Tựu (22 thành tựu: Night Owl, Early Bird, Streak 3->2000 + Streak Infinity (chỉ nhận qua mã Admin), Perfectionist, Rising Star, Max Score, Volunteer, All-Rounder, Comeback)
 *    6. Nhóm Mạng Xã Hội (26 huy hiệu: 6 cũ + 20 mới Zalo -> LeetCode)
 *    7. Nhóm Các Ngày Lễ (18 sự kiện lễ hội trong năm)
 *    8. Nhóm Thần Thú (9 thường) & Thần Thú Động (9 động, tự mở theo bảng quy tắc) & Nhóm Đặc Biệt
 *    9. Nhóm Tết Âm Lịch (13 huy hiệu 2020 -> 2031: đăng nhập từ mùng 1 đến mùng 7 Tết)
 *   10. Nhóm Tết Âm Lịch Limited (13 huy hiệu LIMITED 2020 -> 2031: đăng nhập đủ 7 ngày, mùng 1 -> mùng 7 Tết)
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

    // 1. NHÓM CƠ BẢN (26 CẤP BẬC: 24 NHẬN ĐƯỢC BÌNH THƯỜNG + INFINITY và ? CHỈ NHẬN QUA MÃ CODE)
    //    Hạng có `giftOnly: true`: người thường KHÔNG tự đạt được (check luôn false), nhưng Admin có sẵn,
    //    tạo được mã code tặng từng hạng, và người nhận mã vẫn dùng bình thường. Không nằm trong mã gộp,
    //    không tính vào tổng huy hiệu hiển thị / mốc độ hiếm. NHƯNG bắt buộc phải có để lên Bedrock
    //    (Bedrock yêu cầu mọi hạng và mọi huy hiệu, trừ 2 nhóm Tết).
    //    Muốn mở cho mọi người: xóa `giftOnly`, viết lại `check` và `condText`.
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
            id: "active", name: "Active", cssClass: "tier-active", icon: "fa-bolt",
            condText: "Tham gia đủ 15 ngày + tích lũy 7 ngày",
            check: (s) => s.acc >= 15 && s.act >= 7
        },
        {
            id: "iron", name: "Iron", cssClass: "tier-iron", icon: "fa-shield-alt",
            condText: "Tham gia đủ 20 ngày + tích lũy 12 ngày + ĐRL ≥ 50",
            check: (s) => s.acc >= 20 && s.act >= 12 && s.max >= 50
        },
        {
            id: "silver", name: "Silver", cssClass: "tier-silver", icon: "fa-shield-alt",
            condText: "Tham gia đủ 30 ngày + tích lũy 15 ngày + ĐRL ≥ 50",
            check: (s) => s.acc >= 30 && s.act >= 15 && s.max >= 50
        },
        {
            id: "titanium", name: "Titanium", cssClass: "tier-titanium", icon: "fa-atom",
            condText: "Tham gia đủ 38 ngày + tích lũy 22 ngày + ĐRL ≥ 50",
            check: (s) => s.acc >= 38 && s.act >= 22 && s.max >= 50
        },
        {
            id: "copper", name: "Copper", cssClass: "tier-copper", icon: "fa-coins",
            condText: "Tham gia đủ 45 ngày + tích lũy 30 ngày + ĐRL ≥ 50",
            check: (s) => s.acc >= 45 && s.act >= 30 && s.max >= 50
        },
        {
            id: "gold", name: "Gold", cssClass: "tier-gold", icon: "fa-medal",
            condText: "Tham gia đủ 60 ngày + tích lũy 45 ngày + ĐRL ≥ 70",
            check: (s) => s.acc >= 60 && s.act >= 45 && s.max >= 70
        },
        {
            id: "elite", name: "Elite", cssClass: "tier-elite", icon: "fa-star",
            condText: "Tham gia đủ 80 ngày + tích lũy 65 ngày + ĐRL ≥ 80",
            check: (s) => s.acc >= 80 && s.act >= 65 && s.max >= 80
        },
        {
            id: "emerald", name: "Emerald", cssClass: "tier-emerald", icon: "fa-gem",
            condText: "Tham gia đủ 100 ngày + tích lũy 90 ngày + ĐRL ≥ 90",
            check: (s) => s.acc >= 100 && s.act >= 90 && (s.max >= 90 || s.c90 >= 1)
        },
        {
            id: "legend", name: "Legend", cssClass: "tier-legend", icon: "fa-fire",
            condText: "Tham gia đủ 150 ngày + tích lũy 110 ngày + ĐRL đạt 100",
            check: (s) => s.acc >= 150 && s.act >= 110 && (s.max >= 100 || s.c100 >= 1)
        },
        {
            id: "diamond", name: "Diamond", cssClass: "tier-diamond", icon: "fa-gem",
            condText: "Tham gia đủ 180 ngày + có 2 lần đạt 90 ĐRL",
            check: (s) => s.acc >= 180 && s.c90 >= 2
        },
        {
            id: "obsidian", name: "Obsidian", cssClass: "tier-obsidian", icon: "fa-monument",
            condText: "Tham gia đủ 215 ngày + có 2 lần đạt 95 ĐRL",
            check: (s) => s.acc >= 215 && s.c95 >= 2
        },
        {
            id: "netherite", name: "Netherite", cssClass: "tier-netherite", icon: "fa-dice-d20",
            condText: "Tham gia đủ 250 ngày + có 2 lần đạt 100 ĐRL",
            check: (s) => s.acc >= 250 && s.c100 >= 2
        },
        {
            id: "mvp", name: "MVP", cssClass: "tier-mvp srl-shimmer", icon: "fa-trophy",
            condText: "Tham gia đủ 280 ngày + có 3 lần đạt 100 ĐRL",
            check: (s) => s.acc >= 280 && s.c100 >= 3
        },
        {
            id: "mvp_plus", name: "MVP+", cssClass: "tier-mvp-plus srl-shimmer", icon: "fa-trophy",
            condText: "Tham gia đủ 310 ngày + có 4 lần đạt 100 ĐRL (giữ vững MVP thêm 1 học kỳ)",
            check: (s) => s.acc >= 310 && s.c100 >= 4
        },
        {
            id: "vip", name: "VIP", cssClass: "tier-vip srl-shimmer", icon: "fa-crown",
            condText: "Tham gia đủ 340 ngày + có 5 lần đạt 100 ĐRL",
            check: (s) => s.acc >= 340 && s.c100 >= 5
        },
        {
            id: "vip_plus", name: "VIP+", cssClass: "tier-vip-plus srl-shimmer", icon: "fa-crown",
            condText: "Tham gia đủ 375 ngày + có 6 lần đạt 100 ĐRL (giữ vững VIP thêm 1 học kỳ)",
            check: (s) => s.acc >= 375 && s.c100 >= 6
        },
        {
            id: "vvip", name: "VVIP", cssClass: "tier-vvip srl-shimmer", icon: "fa-sun",
            condText: "Tham gia đủ 415 ngày + có 7 lần đạt 100 ĐRL",
            check: (s) => s.acc >= 415 && s.c100 >= 7
        },
        {
            id: "vvip_plus", name: "VVIP+", cssClass: "tier-vvip-plus srl-shimmer", icon: "fa-sun",
            condText: "Tham gia đủ 455 ngày + có 8 lần đạt 100 ĐRL (giữ vững VVIP thêm 1 học kỳ)",
            check: (s) => s.acc >= 455 && s.c100 >= 8
        },
        {
            id: "master", name: "Master", cssClass: "tier-master srl-shimmer", icon: "fa-dragon",
            condText: "Tham gia đủ 500 ngày + có 8 lần đạt 100 ĐRL",
            check: (s) => s.acc >= 500 && s.c100 >= 8
        },
        {
            id: "bedrock", name: "Bedrock", cssClass: "tier-bedrock srl-shimmer", icon: "fa-cubes",
            condText: "Sở hữu tất cả huy hiệu và tất cả các hạng trên hệ thống (trừ Nhóm Tết Âm Lịch và Nhóm Tết Âm Lịch Limited)",
            check: (s) => Boolean(s.hasAllBadges)
        },
        {
            id: "infinity", name: "Infinity", cssClass: "tier-infinity srl-shimmer", icon: "fa-infinity",
            condText: "COMING SOON",
            giftOnly: true,
            check: () => false
        },
        {
            // Hạng bí ẩn: khung đen, chỉ hiện dấu "?" ở giữa (không icon). Cách nhận cũng là "?".
            id: "mystery", name: "?", cssClass: "tier-mystery", icon: "",
            condText: "?",
            giftOnly: true,
            check: () => false
        }
    ];

    // NGÀY LỄ THAY ĐỔI THEO NĂM: mỗi hàm trả về "YYYY-MM-DD"
    const toDateStr = (y, m, d) => `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

    // Lễ Phục Sinh (công thức Gregorian)
    function getEasterDate(y) {
        const a = y % 19, b = Math.floor(y / 100), c = y % 100;
        const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
        const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
        const m = Math.floor((a + 11 * h + 22 * l) / 451);
        const n = h + l - 7 * m + 114;
        return toDateStr(y, Math.floor(n / 31), (n % 31) + 1);
    }

    // Giờ Trái Đất: thứ Bảy cuối cùng của tháng 3
    function getEarthHourDate(y) {
        const lastDow = new Date(Date.UTC(y, 2, 31)).getUTCDay();
        return toDateStr(y, 3, 31 - ((lastDow + 1) % 7));
    }

    // Rằm tháng 8 âm lịch: tra bảng, thêm năm mới thì thêm vào đây
    const MID_AUTUMN_DATES = {
        2026: "2026-09-25", 2027: "2027-09-15", 2028: "2028-10-03",
        2029: "2029-09-22", 2030: "2030-09-12", 2031: "2031-10-01"
    };
    function getMidAutumnDate(y) { return MID_AUTUMN_DATES[y] || ""; }

    // 2. NHÓM CÁC NGÀY LỄ (17 NGÀY LỄ + EXAM SURVIVOR)
    const EVENT_BADGES = [
        {
            id: "lunar_new_year",
            month: 1, day: 1,
            title: "New Year",
            badgeText: "New Year",
            emoji: "🌸",
            cssClass: "ach-lunar",
            desc: "Đăng nhập vào ngày New Year (từ 00:00 ngày 01/01)."
        },
        {
            id: "student_day",
            month: 1, day: 9,
            title: "Student Day",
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
            title: "Women's Day",
            badgeText: "Women's Day",
            emoji: "🌷",
            cssClass: "ach-womens-day",
            desc: "Đăng nhập chào mừng Ngày Quốc tế Phụ nữ (từ 00:00 ngày 08/03)."
        },
        {
            id: "youth_union",
            month: 3, day: 26,
            title: "Youth Union",
            badgeText: "Youth Union",
            emoji: "💙",
            cssClass: "ach-youth-union",
            desc: "Đăng nhập kỷ niệm Ngày thành lập Đoàn TNCS Hồ Chí Minh (từ 00:00 ngày 26/03)."
        },
        {
            id: "easter_day",
            dateOf: getEasterDate,
            title: "Easter Day",
            badgeText: "Easter Day",
            emoji: "🐰",
            cssClass: "ach-easter",
            desc: "Đăng nhập vào ngày Lễ Phục Sinh (ngày thay đổi theo năm)."
        },
        {
            id: "earth_hour",
            dateOf: getEarthHourDate,
            title: "Earth Hour",
            badgeText: "Earth Hour",
            emoji: "🌍",
            cssClass: "ach-earth",
            desc: "Đăng nhập hưởng ứng Giờ Trái Đất (thứ Bảy cuối cùng của tháng 3)."
        },
        {
            id: "reunification_day",
            month: 4, day: 30,
            title: "Reunification",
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
            dateOf: getMidAutumnDate,
            title: "Mid-Autumn Festival",
            badgeText: "Mid-Autumn",
            emoji: "🥮",
            cssClass: "ach-midautumn",
            desc: "Đăng nhập vào ngày Tết Trung Thu (Rằm tháng 8 âm lịch)."
        },
        {
            id: "national_day",
            month: 9, day: 2,
            title: "VN National Day",
            badgeText: "VN National Day",
            emoji: "🇻🇳",
            cssClass: "ach-national",
            desc: "Đăng nhập chào mừng Quốc khánh Việt Nam 2/9 (từ 00:00 ngày 02/09)."
        },
        {
            id: "back_to_school",
            month: 9, day: 5,
            title: "Back To School",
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
            title: "Teacher's Day",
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

    // 2D. HUY HIỆU TẾT ÂM LỊCH (mỗi năm 1 mẫu, tên nhóm: "Nhóm Tết Âm Lịch")
    //     Mở khi đăng nhập một ngày bất kỳ từ mùng 1 đến hết mùng 7 Tết (giờ Việt Nam UTC+7).
    //     Đang mở web đúng lúc qua 00:00 mùng 1 thì bộ đếm 60 giây ở setupAutoTrackers sẽ tự cấp.
    //     date = ngày dương lịch của mùng 1 Tết (YYYY-MM-DD). Muốn thêm năm mới: thêm 1 dòng + 1 ảnh.
    //     Các năm đã qua không còn nhận bằng cách đăng nhập được nữa, chỉ nhận qua mã Admin tặng.
    const TET_GROUP = "Nhóm Tết Âm Lịch";
    const TET_BADGES = [
        { id: "tet_2020",  date: "2020-01-25", title: "Tết Canh Tý 2020",          img: "tet_2020.webp" },
        { id: "tet_2021",  date: "2021-02-12", title: "Tết Tân Sửu 2021",          img: "tet_2021.webp" },
        { id: "tet_2022",  date: "2022-02-01", title: "Tết Nhâm Dần 2022",         img: "tet_2022.webp" },
        { id: "tet_2023",  date: "2023-01-22", title: "Tết Quý Mão 2023 (Mèo)",    img: "tet_2023.webp" },
        { id: "tet_2023b", date: "2023-01-22", title: "Tết Quý Mão 2023 (Thỏ)",    img: "tet_2023b.webp" },
        { id: "tet_2024",  date: "2024-02-10", title: "Tết Giáp Thìn 2024",        img: "tet_2024.webp" },
        { id: "tet_2025",  date: "2025-01-29", title: "Tết Ất Tỵ 2025",            img: "tet_2025.webp" },
        { id: "tet_2026",  date: "2026-02-17", title: "Tết Bính Ngọ 2026",         img: "tet_2026.webp" },
        { id: "tet_2027",  date: "2027-02-06", title: "Tết Đinh Mùi 2027",         img: "tet_2027.webp" },
        { id: "tet_2028",  date: "2028-01-26", title: "Tết Mậu Thân 2028",         img: "tet_2028.webp" },
        { id: "tet_2029",  date: "2029-02-13", title: "Tết Kỷ Dậu 2029",           img: "tet_2029.webp" },
        { id: "tet_2030",  date: "2030-02-02", title: "Tết Canh Tuất 2030",        img: "tet_2030.webp" },
        { id: "tet_2031",  date: "2031-01-23", title: "Tết Tân Hợi 2031",          img: "tet_2031.webp" }
    ];

    // 2D-2. HUY HIỆU TẾT ÂM LỊCH LIMITED (13 huy hiệu, tên nhóm: "Nhóm Tết Âm Lịch Limited")
    //     Loại LIMITED: phải đăng nhập ĐỦ 7 NGÀY, từ 00:00 mùng 1 đến hết mùng 7 Tết (giờ Việt Nam UTC+7).
    //     Mỗi ngày có đăng nhập được ghi vào users/{uid}.tetDays (mảng YYYY-MM-DD); đủ 7 ngày liền
    //     của một năm thì huy hiệu LIMITED năm đó tự mở. Thiếu dù 1 ngày thì không nhận được nữa.
    //     Đang mở web đúng lúc qua 00:00 sang ngày mới thì bộ đếm 60 giây ở setupAutoTrackers sẽ tự ghi nhận ngày.
    //     Nhóm này ĐỘC LẬP với "Nhóm Tết Âm Lịch" ở trên (huy hiệu thường chỉ cần đăng nhập 1 ngày bất kỳ trong mùng 1 -> mùng 7).
    //     date = ngày dương lịch của mùng 1 Tết (YYYY-MM-DD). Muốn thêm năm mới: thêm 1 dòng + 1 ảnh.
    //     Các năm đã qua không còn nhận bằng cách đăng nhập được nữa, chỉ nhận qua mã Admin tặng.
    //     (2 huy hiệu Quý Mão 2023 cùng ngày nên cùng mở khi đủ 7 ngày.)
    const TET_LIMITED_GROUP = "Nhóm Tết Âm Lịch Limited";
    const TET_LIMITED_BADGES = [
        { id: "tet_limited_2020",  date: "2020-01-25", tet: "Tết Canh Tý 2020",  title: "Tết Canh Tý 2020 Limited",         img: "2020_limited_tet.webp" },
        { id: "tet_limited_2021",  date: "2021-02-12", tet: "Tết Tân Sửu 2021",  title: "Tết Tân Sửu 2021 Limited",         img: "2021_limited_tet.webp" },
        { id: "tet_limited_2022",  date: "2022-02-01", tet: "Tết Nhâm Dần 2022", title: "Tết Nhâm Dần 2022 Limited",        img: "2022_limited_tet.webp" },
        { id: "tet_limited_2023",  date: "2023-01-22", tet: "Tết Quý Mão 2023",  title: "Tết Quý Mão 2023 (Mèo) Limited",   img: "2023_limited_tet.webp" },
        { id: "tet_limited_2023b", date: "2023-01-22", tet: "Tết Quý Mão 2023",  title: "Tết Quý Mão 2023 (Thỏ) Limited",   img: "2023b_limited_tet.webp" },
        { id: "tet_limited_2024",  date: "2024-02-10", tet: "Tết Giáp Thìn 2024", title: "Tết Giáp Thìn 2024 Limited",      img: "2024_limited_tet.webp" },
        { id: "tet_limited_2025",  date: "2025-01-29", tet: "Tết Ất Tỵ 2025",    title: "Tết Ất Tỵ 2025 Limited",           img: "2025_limited_tet.webp" },
        { id: "tet_limited_2026",  date: "2026-02-17", tet: "Tết Bính Ngọ 2026", title: "Tết Bính Ngọ 2026 Limited",        img: "2026_limited_tet.webp" },
        { id: "tet_limited_2027",  date: "2027-02-06", tet: "Tết Đinh Mùi 2027", title: "Tết Đinh Mùi 2027 Limited",        img: "2027_limited_tet.webp" },
        { id: "tet_limited_2028",  date: "2028-01-26", tet: "Tết Mậu Thân 2028", title: "Tết Mậu Thân 2028 Limited",        img: "2028_limited_tet.webp" },
        { id: "tet_limited_2029",  date: "2029-02-13", tet: "Tết Kỷ Dậu 2029",   title: "Tết Kỷ Dậu 2029 Limited",          img: "2029_limited_tet.webp" },
        { id: "tet_limited_2030",  date: "2030-02-02", tet: "Tết Canh Tuất 2030", title: "Tết Canh Tuất 2030 Limited",      img: "2030_limited_tet.webp" },
        { id: "tet_limited_2031",  date: "2031-01-23", tet: "Tết Tân Hợi 2031",  title: "Tết Tân Hợi 2031 Limited",         img: "2031_limited_tet.webp" }
    ];

    // Các nhóm huy hiệu theo thời hạn: không bắt buộc phải có để lên hạng Bedrock
    // (năm Tết đã qua thì không ai đăng nhập lại được ngày đó nữa).
    const TIME_LIMITED_GROUPS = [TET_GROUP, TET_LIMITED_GROUP];
    // Bedrock yêu cầu: MỌI huy hiệu (kể cả STREAK Infinity) + MỌI hạng trong Nhóm Cơ Bản (kể cả Infinity và ?),
    // chỉ trừ 2 nhóm Tết và chính hạng Bedrock (để không tự yêu cầu chính nó).
    function hasAllRequiredBadges(achievements, stats) {
        const achOk = achievements.filter(a => !TIME_LIMITED_GROUPS.includes(a.group) && !a.temporary).every(a => a.unlocked);
        const tiersOk = TIERS.filter(t => t.id !== "bedrock").every(t => hasTier(t, stats));
        return achOk && tiersOk;
    }

    // 2E. HUY HIỆU TỔNG HỢP (6 mẫu): tự mở khi sở hữu đủ bộ huy hiệu con, hoặc Admin tặng bằng mã code.
    //     - Thần Thú / Thần Thú Động: đủ 9 huy hiệu thường / đủ 9 huy hiệu động.
    //     - Thần Thú Limited: đủ 9 thường + 9 động + 2 huy hiệu tổng hợp Thần Thú & Thần Thú Động.
    //     - Thần Thú Động Limited: đủ tất cả huy hiệu Thần Thú (thường, động, 3 huy hiệu tổng hợp ở trên).
    //     - Tân Xuân: đủ 12/12 huy hiệu Tết (Quý Mão 2023 chỉ cần 1 trong 2: Mèo hoặc Thỏ).
    //     - Tân Xuân Limited: đủ 12/12 huy hiệu Tết Limited (Quý Mão 2023 chỉ cần 1 trong 2).
    //     Tên file ảnh sửa ở đây. Vị trí/kích thước ảnh trong khung chỉnh ở CSS (--set-w, --set-cx, --set-cy).
    const SET_ASSETS = {
        beast_set_normal:       "than_thu.webp",
        beast_set_anim:         "than_thu_dong.webp",
        beast_set_limited:      "than_thu_limited.webp",
        beast_set_anim_limited: "than_thu_dong_limited.webp",
        tan_xuan:               "tan_xuan.webp",
        tan_xuan_limited:       "tan_xuan_limited.webp"
    };

    // GIỜ MÁY CHỦ: mốc giờ lấy từ Firestore rồi đếm tiếp bằng performance.now(),
    // nên chỉnh đồng hồ thiết bị không làm đổi giờ dùng để cấp huy hiệu.
    let serverAnchor = null;   // (giờ máy chủ) - performance.now()

    async function refreshServerTime(userRef) {
        try {
            await userRef.set({ serverNow: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
            const snap = await userRef.get({ source: "server" });
            const serverMs = snap.data()?.serverNow?.toMillis?.();
            if (serverMs) serverAnchor = serverMs - performance.now();
        } catch (err) {
            console.warn("[Membership] Không lấy được giờ máy chủ:", err);
        }
    }

    function hasServerTime() { return serverAnchor !== null; }

    // Date đã cộng sẵn UTC+7: đọc bằng getUTC...() sẽ ra ngày giờ Việt Nam.
    // Chưa có giờ máy chủ thì tạm dùng giờ thiết bị (chỉ để hiển thị, không dùng để cấp huy hiệu).
    function getVNNow() {
        const ms = hasServerTime() ? serverAnchor + performance.now() : Date.now();
        return new Date(ms + 7 * 3600000);
    }

    // Khung giờ Night Owl: 23h -> trước 4h
    function isNightHour() {
        const h = getVNNow().getUTCHours();
        return h >= 23 || h < 4;
    }

    // Khung giờ Early Bird: 5h -> trước 7h
    function isEarlyHour() {
        const h = getVNNow().getUTCHours();
        return h >= 5 && h < 7;
    }

    // Ngày hiện tại theo giờ Việt Nam (YYYY-MM-DD)
    function getVNDateStr() {
        return getVNNow().toISOString().slice(0, 10);
    }

    // Ngày lễ này có rơi vào ngày dateStr (YYYY-MM-DD) không
    function isEventOn(ev, dateStr) {
        const year = Number(dateStr.slice(0, 4));
        const eventDate = ev.dateOf ? ev.dateOf(year) : toDateStr(year, ev.month, ev.day);
        return eventDate === dateStr;
    }

    // Số ngày phải đăng nhập để nhận huy hiệu Tết LIMITED: mùng 1 -> mùng 7 = 7 ngày
    const TET_REQUIRED_DAYS = 7;

    // Cộng/trừ ngày trên chuỗi YYYY-MM-DD (tính theo UTC nên không lệch theo múi giờ thiết bị)
    function addDaysToDateStr(dateStr, n) {
        const d = new Date(`${dateStr}T00:00:00Z`);
        d.setUTCDate(d.getUTCDate() + n);
        return d.toISOString().slice(0, 10);
    }

    // 7 ngày (mùng 1 -> mùng 7) của một huy hiệu Tết LIMITED
    function getTetWindow(t) {
        return Array.from({ length: TET_REQUIRED_DAYS }, (_, i) => addDaysToDateStr(t.date, i));
    }

    // Ghi nhận hôm nay (giờ VN) vào danh sách ngày đăng nhập nếu nằm trong tuần Tết của năm nào đó
    function recordTetLoginDay(savedDays) {
        const days = Array.isArray(savedDays) ? savedDays.filter(d => typeof d === "string") : [];
        const today = getVNDateStr();
        if (hasServerTime() && !days.includes(today) && TET_LIMITED_BADGES.some(t => getTetWindow(t).includes(today))) {
            days.push(today);
        }
        return days;
    }

    // Đã đăng nhập đủ cả 7 ngày của huy hiệu này chưa
    function hasCompletedTet(t, tetDays) {
        const set = new Set(Array.isArray(tetDays) ? tetDays : []);
        return getTetWindow(t).every(d => set.has(d));
    }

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
        { key: "thanh_phong", name: "Thanh Long", blurb: "Thần thú Thanh Long ngự gió xanh",
          normal: { img: "thanh_phong_thuong.webp", css: "beast-thuong-thanh-phong" },
          anim:   { img: "thanh_phong_dong.webp", css: "beast-dong-thanh-phong" },
          needsNormal: [],
          needsAnim: ["beast_bach_long", "beast_chu_tuoc_dong"] },
        { key: "bach_ho", name: "Bạch Hổ", blurb: "Thần thú Bạch Hổ uy mãnh",
          normal: { img: "bach_ho_thuong.webp", css: "beast-bach-ho" },
          anim:   { img: "bach_ho_dong.webp", css: "beast-dong-bach-ho" },
          needsNormal: ["beast_chu_tuoc", "beast_thanh_phong"],
          needsAnim: ["beast_chu_tuoc_dong", "beast_thanh_phong_dong"] },
        { key: "huyen_vu", name: "Huyền Vũ", blurb: "Thần thú Huyền Vũ trấn phương Bắc",
          normal: { img: "huyen_vu_thuong.webp", css: "beast-huyen-vu" },
          anim:   { img: "huyen_vu_dong.webp", css: "beast-dong-huyen-vu" },
          needsNormal: ["beast_thanh_phong", "beast_bach_ho"],
          needsAnim: ["beast_thanh_phong_dong", "beast_bach_ho_dong"] },
        { key: "hoang_nghe", name: "Hoàng Nghê", blurb: "Thần thú Hoàng Nghê oai phong ánh kim",
          normal: { img: "hoang_nghe_thuong.webp", css: "beast-hoang-nghe" },
          anim:   { img: "hoang_nghe.webp", css: "beast-hoang-nghe", animReady: false },
          needsNormal: ["beast_bach_ho", "beast_huyen_vu"],
          needsAnim: ["beast_bach_ho_dong", "beast_huyen_vu_dong"] },
        { key: "cuu_tuong", name: "Cửu Tượng", blurb: "Thần thú Cửu Tượng uy nghi",
          normal: { img: "cuu_tuong_thuong.webp", css: "beast-thuong-cuu-tuong" },
          anim:   { img: "cuu_tuong_dong.webp", css: "beast-dong-cuu-tuong" },
          needsNormal: ["beast_huyen_vu", "beast_hoang_nghe"],
          needsAnim: ["beast_huyen_vu_dong", "beast_hoang_nghe_dong"] },
        { key: "ki_lan", name: "Kỳ Lân", blurb: "Thần thú Kỳ Lân dạo bước ngân hà",
          normal: { img: "ki_lan_thuong.webp", css: "beast-ki-lan" },
          anim:   { img: "ki_lan_dong.webp", css: "beast-dong-ki-lan" },
          needsNormal: ["beast_hoang_nghe", "beast_cuu_tuong"],
          needsAnim: ["beast_hoang_nghe_dong", "beast_cuu_tuong_dong"] },
        { key: "thien_ma", name: "Thiên Mã", blurb: "Thần thú Thiên Mã sải cánh giữa trời sao",
          normal: { img: "thien_ma_thuong.webp", css: "beast-thien-ma" },
          anim:   { img: "thien_ma_dong.webp", css: "beast-dong-thien-ma" },
          needsNormal: ["beast_cuu_tuong", "beast_ki_lan"],
          needsAnim: ["beast_cuu_tuong_dong", "beast_ki_lan_dong"] },
        // id giữ nguyên beast_bach_long (không đổi dữ liệu người dùng); tên hiển thị là "Bạch Long".
        { key: "bach_long", name: "Bạch Long", blurb: "Thần thú Bạch Long ngự mây xanh",
          normal: { img: "bach_long_thuong.webp", css: "beast-thuong-bach-long" },
          anim:   { img: "long.gif", css: "beast-bach-long" },
          needsNormal: "*normal",
          needsAnim: "*all" }
    ];

    // 2c. MÃ GỘP: "all" = nhận tất cả, "group:<tên nhóm>" = nhận cả một nhóm
    const TIER_GROUP = "Nhóm Cơ Bản";
    // Quyền xem từng nhóm theo người dùng: users/{uid}.viewGroups.<mã> = true (mở) / false (khóa).
    // Chưa đặt thì theo mặc định: 3 nhóm trong DEFAULT_LOCKED_GROUPS bị khóa, còn lại mở. Admin luôn xem được.
    const ADMIN_VIEW_KEYS = {
        "Nhóm Cơ Bản": "co_ban",
        "Nhóm Thành Tựu": "thanh_tuu",
        "Nhóm Độ Hiếm": "do_hiem",
        "Nhóm Danh Hiệu": "danh_hieu",
        "Nhóm Mạng Xã Hội": "mang_xa_hoi",
        "Nhóm Quản Trị": "quan_tri",
        "Nhóm Các Ngày Lễ": "ngay_le",
        "Nhóm Tết Âm Lịch": "tet",
        "Nhóm Tết Âm Lịch Limited": "tet_limited",
        "Nhóm Thần Thú": "than_thu",
        "Nhóm Thần Thú Động": "than_thu_dong",
        "Nhóm Đặc Biệt": "dac_biet",
        "Nhóm Honkai Star Rail": "honkai_star_rail",
        "Nhóm Có Thời Hạn": "co_thoi_han"
    };
    const DEFAULT_LOCKED_GROUPS = ["Nhóm Thần Thú", "Nhóm Thần Thú Động", "Nhóm Đặc Biệt", "Nhóm Honkai Star Rail"];

    // Thứ tự nhóm dùng chung cho bảng huy hiệu và bảng Thu hồi của Admin (Nhóm Cơ Bản luôn đứng đầu)
    const GROUP_ORDER = [
        "Nhóm Thành Tựu",
        "Nhóm Độ Hiếm",
        "Nhóm Danh Hiệu",
        "Nhóm Mạng Xã Hội",
        "Nhóm Quản Trị",
        "Nhóm Các Ngày Lễ",
        "Nhóm Tết Âm Lịch",
        "Nhóm Tết Âm Lịch Limited",
        "Nhóm Thần Thú",
        "Nhóm Thần Thú Động",
        "Nhóm Đặc Biệt",
        "Nhóm Honkai Star Rail",
        "Nhóm Có Thời Hạn"
    ];
    const groupRank = (name) => {
        if (name === TIER_GROUP) return -1;
        const i = GROUP_ORDER.indexOf(name);
        return i < 0 ? GROUP_ORDER.length : i;
    };
    const isGroupOpen = (name, viewGroups) => viewGroups?.[ADMIN_VIEW_KEYS[name]] ?? !DEFAULT_LOCKED_GROUPS.includes(name);

    function hasTier(t, s) {
        if (s.revokedBadges?.[t.id]) return false;
        return Boolean(s.admin) || Boolean(s.unlockedEvents?.[t.id]) || t.check(s);
    }

    // OWNER và ADMIN không nằm trong mã gộp, chỉ tặng được bằng mã riêng từng huy hiệu
    const BUNDLE_EXCLUDED = ["role_owner", "role_admin"];

    // Trả về danh sách id được tặng bởi mã gộp, hoặc null nếu là mã 1 huy hiệu
    function resolveBundle(badgeId, achievements) {
        const id = String(badgeId || "");
        if (id === "all") return [...achievements.filter(a => !a.giftOnly).map(a => a.id), ...TIERS.filter(t => !t.giftOnly).map(t => t.id)].filter(x => !BUNDLE_EXCLUDED.includes(x));
        if (!id.startsWith("group:")) return null;
        const group = id.slice("group:".length);
        if (group === TIER_GROUP) return TIERS.filter(t => !t.giftOnly).map(t => t.id);
        return achievements.filter(a => a.group === group && a.id !== "partner" && !a.giftOnly && !BUNDLE_EXCLUDED.includes(a.id)).map(a => a.id);
    }

    // 2d. BẢNG ĐỘ HIẾM: số huy hiệu cần sở hữu để nhận từng bậc (các bậc LIMITED tính riêng, xem LIMITED_LEVELS)
    //     Muốn đổi mốc chỉ cần sửa số `need` ở đây. `key` tạo ra id `rarity_<key>` và class CSS `rarity-<key>`.
    const RARITY_LEVELS = [
        { key: "normal",    title: "NORMAL",     need: 3,   icon: "fa-circle-notch" },
        { key: "common",    title: "COMMON",     need: 5,   icon: "fa-circle" },
        { key: "uncommon",  title: "UNCOMMON",   need: 10,  icon: "fa-leaf" },
        { key: "rare",      title: "RARE",       need: 15,  icon: "fa-gem" },
        { key: "special",   title: "SPECIAL",    need: 20,  icon: "fa-gift" },
        { key: "superrare", title: "SUPER RARE", need: 25,  icon: "fa-certificate" },
        { key: "ultrarare", title: "ULTRA RARE", need: 30,  icon: "fa-rocket" },
        { key: "epic",      title: "EPIC",       need: 35,  icon: "fa-fire" },
        { key: "exotic",    title: "EXOTIC",     need: 40,  icon: "fa-snowflake" },
        { key: "luxury",    title: "LUXURY",     need: 45,  icon: "fa-wine-glass",  shimmer: true },
        { key: "legendary", title: "LEGENDARY",  need: 50,  icon: "fa-crown", shimmer: true },
        { key: "mythic",    title: "MYTHIC",     need: 58,  icon: "fa-hat-wizard", shimmer: true },
        { key: "immortal",  title: "IMMORTAL",   need: 66,  icon: "fa-ankh",       shimmer: true },
        { key: "divine",    title: "DIVINE",     need: 75,  icon: "fa-dove",       shimmer: true },
        { key: "celestial", title: "CELESTIAL",  need: 85,  icon: "fa-moon",       shimmer: true },
        { key: "ethereal",  title: "ETHEREAL",   need: 95,  icon: "fa-ghost",      shimmer: true },
        { key: "cosmic",    title: "COSMIC",     need: 105, icon: "fa-globe",      shimmer: true },
        { key: "ultimate",  title: "ULTIMATE",   need: 120, icon: "fa-dragon",     shimmer: true },
        // Mốc ULTRA phải <= tổng huy hiệu đếm được khi chưa có Bedrock (~151 không tính Tết và huy hiệu chỉ-mã), nếu cao hơn sẽ khóa luôn Bedrock
        { key: "ultra",     title: "ULTRA",      need: 140, icon: "fa-atom",       shimmer: true }
    ];

    // Các bậc LIMITED: số huy hiệu NHÓM ĐẶC BIỆT cần sở hữu (nhóm này hiện có 32 huy hiệu)
    const LIMITED_LEVELS = [
        { key: "limited",      title: "LIMITED",       need: 5,  icon: "fa-star" },
        { key: "superlimited", title: "SUPER LIMITED", need: 10, icon: "fa-bolt" },
        { key: "megalimited",  title: "MEGA LIMITED",  need: 20, icon: "fa-meteor" },
        { key: "ultralimited", title: "ULTRA LIMITED", need: 30, icon: "fa-infinity" },
        { key: "infinitylimited", title: "INFINITY LIMITED", need: 45, icon: "fa-crown" }
    ];

    function partnerDesc(until) {
        const base = "Quà chào mừng tài khoản mới, giữ trong 1 tháng.";
        return until > serverMillis() ? `${base} Còn ${Math.ceil((until - serverMillis()) / 86400000)} ngày.` : base;
    }

    // NHÓM CÓ THỜI HẠN: [mã, tên, số ngày]. Hạn tính từ lúc nhập mã, lưu ở users/{uid}.limitedUntil.<id>
    const LIMITED_TIME_GROUP = "Nhóm Có Thời Hạn";
    const LIMITED_TIME_BADGES = [
        ["curator", "Curator", 14],
        ["host", "Host", 5],
        ["speaker", "Speaker", 7],
        ["judge", "Judge", 7],
        ["advisor", "Advisor", 21],
        ["co_host", "Co-Host", 3],
        ["donation", "Donation", 7],
        ["donate", "Donate", 5],
        ["patron", "Patron", 30],
        ["affiliate", "Affiliate", 14],
        ["media", "Media", 10],
        ["organizer", "Organizer", 10],
        ["alumni", "Alumni", 30],
        ["mentor", "Mentor", 21],
        ["contributor", "Contributor", 14],
        ["creator", "Creator", 14],
        ["sponsor", "Sponsor", 30],
        ["ambassador", "Ambassador", 30],
        ["verified", "Verified", 30],
        ["influencer", "Influencer", 14],
        ["delegate", "Delegate", 7],
        ["pioneer", "Pioneer", 30]
    ].map(([key, title, days]) => ({ id: `limited_${key}`, title, days }));
    function limitedUpdates(ids) {
        const until = LIMITED_TIME_BADGES.filter(b => ids.includes(b.id)).map(b => [b.id, serverMillis() + b.days * 86400000]);
        return until.length ? { limitedUntil: Object.fromEntries(until) } : {};
    }

    // 3. TỔNG HỢP TẤT CẢ CÁC NHÓM HUY HIỆU
    function evaluateAchievements(s) {
        const isAdmin = Boolean(s.admin);
        const manual = s.unlockedEvents || {};
        const revoked = s.revokedBadges || {}; // huy hiệu bị Admin thu hồi
        const kept = s.keptBadges || {};       // phần thưởng sưu tập đã từng được cấp
        const streak = Number(s.streak || 0);

        // --- A. NHÓM ĐẶC BIỆT (huy hiệu logo full-image) ---
        const specialGroup = [
            {
                id: "cinnamoroll",
                group: "Nhóm Đặc Biệt",
                title: "Cinnamoroll",
                badgeText: "Cinnamoroll",
                img: "Cinnamoroll.png",
                fullImage: true,
                cssClass: "ach-cinnamoroll",
                desc: "Nhận từ sự kiện giới hạn Cinnamoroll.",
                unlocked: isAdmin || Boolean(manual.cinnamoroll)
            },
            {
                id: "cinnamoroll_hd",
                group: "Nhóm Đặc Biệt",
                title: "Cinnamoroll Động",
                badgeText: "Cinnamoroll Động",
                img: "cinnamoroll_HD.webp",
                fullImage: true,
                cssClass: "ach-cinnamoroll ach-cinnamoroll-hd",
                desc: "Nhận từ sự kiện giới hạn Cinnamoroll.",
                unlocked: isAdmin || Boolean(manual.cinnamoroll_hd)
            },
            {
                id: "kuromi",
                group: "Nhóm Đặc Biệt",
                title: "Kuromi",
                badgeText: "Kuromi",
                img: "kuromi.webp",
                fullImage: true,
                cssClass: "ach-cinnamoroll ach-kuromi",
                desc: "Nhận từ sự kiện giới hạn Kuromi.",
                unlocked: isAdmin || Boolean(manual.kuromi)
            },
            {
                id: "kuromi_dong",
                group: "Nhóm Đặc Biệt",
                title: "Kuromi Động",
                badgeText: "Kuromi Động",
                img: "kuromi_dong.webp",
                fullImage: true,
                cssClass: "ach-cinnamoroll ach-kuromi ach-kuromi-dong",
                desc: "Nhận từ sự kiện giới hạn Kuromi.",
                unlocked: isAdmin || Boolean(manual.kuromi_dong)
            },
            // WAVE (4 màu): ảnh wave_<mã>.webp
            ...[
                ["vang_cam", "Vàng Cam"],
                ["xanh_duong", "Xanh Dương"],
                ["tim_hong", "Tím Hồng"],
                ["cau_vong", "Cầu Vồng"]
            ].map(([key, color]) => ({
                id: `wave_${key}`,
                group: "Nhóm Đặc Biệt",
                title: "WAVE",
                adminLabel: `WAVE (${color})`,
                badgeText: "WAVE",
                img: `wave_${key}.webp`,
                fullImage: true,
                cssClass: "ach-dimension",
                desc: "Nhận từ sự kiện giới hạn WAVE.",
                unlocked: isAdmin || Boolean(manual[`wave_${key}`])
            })),
            {
                id: "jujutsu_kaisen",
                group: "Nhóm Đặc Biệt",
                title: "Jujutsu Kaisen",
                badgeText: "Jujutsu Kaisen",
                img: "jujutsu_kaisen.webp",
                fullImage: true,
                cssClass: "ach-dimension",
                desc: "Nhận từ sự kiện giới hạn Jujutsu Kaisen.",
                unlocked: isAdmin || Boolean(manual.jujutsu_kaisen)
            },
            {
                id: "attack_on_titan",
                group: "Nhóm Đặc Biệt",
                title: "Attack on Titan",
                badgeText: "Attack on Titan",
                img: "attack_on_titan.webp",
                fullImage: true,
                cssClass: "ach-dimension ach-honkai-logo",
                desc: "Nhận từ sự kiện giới hạn Attack on Titan.",
                unlocked: isAdmin || Boolean(manual.attack_on_titan)
            },
            {
                id: "sword_art_online",
                group: "Nhóm Đặc Biệt",
                title: "Sword Art Online",
                badgeText: "Sword Art Online",
                img: "sword_art_online.webp",
                fullImage: true,
                cssClass: "ach-dimension ach-sao",
                desc: "Nhận từ sự kiện giới hạn Sword Art Online.",
                unlocked: isAdmin || Boolean(manual.sword_art_online)
            },
            {
                id: "dandadan",
                group: "Nhóm Đặc Biệt",
                title: "Dandadan",
                badgeText: "Dandadan",
                img: "dandadan.webp",
                fullImage: true,
                cssClass: "ach-dimension",
                desc: "Nhận từ sự kiện giới hạn Dandadan.",
                unlocked: isAdmin || Boolean(manual.dandadan)
            },
            // Collaboration Limited (2 mẫu): ảnh collab_limited_<mã>.webp
            ...[
                ["do", "Đỏ"],
                ["cau_vong", "Cầu Vồng"]
            ].map(([key, color]) => ({
                id: `collab_limited_${key}`,
                group: "Nhóm Đặc Biệt",
                title: "Collaboration Limited",
                adminLabel: `Collaboration Limited (${color})`,
                badgeText: "Collaboration Limited",
                img: `collab_limited_${key}.webp`,
                fullImage: true,
                cssClass: "ach-dimension",
                desc: "Nhận từ sự kiện giới hạn Collaboration Limited.",
                unlocked: isAdmin || Boolean(manual[`collab_limited_${key}`])
            })),
            // Dimension Breaker (7 màu). Muốn thêm màu: thêm 1 dòng [mã, tên màu] + ảnh dimension_breaker_<mã>.webp
            ...[
                ["tim_tia", "Tím Tía"],
                ["xanh_ngoc", "Xanh Ngọc"],
                ["hong", "Hồng"],
                ["do_cam", "Đỏ Cam"],
                ["xanh_duong", "Xanh Dương"],
                ["do_xanh", "Đỏ Xanh"],
                ["hong_lam", "Hồng Lam"]
            ].map(([key, color]) => ({
                id: `dimension_breaker_${key}`,
                group: "Nhóm Đặc Biệt",
                title: "Dimension Breaker",
                adminLabel: `Dimension Breaker (${color})`,   // chỉ hiện trong danh sách Admin để phân biệt
                badgeText: "Dimension Breaker",
                img: `dimension_breaker_${key}.webp`,
                fullImage: true,
                cssClass: "ach-dimension",
                desc: "Nhận từ sự kiện giới hạn Dimension Breaker.",
                unlocked: isAdmin || Boolean(manual[`dimension_breaker_${key}`])
            })),
            // Thứ Nguyên Vệ Thần (7 màu), nhận từ sự kiện giới hạn Dimension Breaker.
            // Muốn thêm màu: thêm 1 dòng [mã, tên màu] + ảnh thu_nguyen_ve_than_<mã>.webp
            ...[
                ["lam_hong", "Lam Hồng"],
                ["xanh_tim", "Xanh Tím"],
                ["tim", "Tím"],
                ["do", "Đỏ"],
                ["xanh_duong", "Xanh Dương"],
                ["do_cam", "Đỏ Cam"],
                ["vang_xanh", "Vàng Xanh"]
            ].map(([key, color]) => ({
                id: `thu_nguyen_ve_than_${key}`,
                group: "Nhóm Đặc Biệt",
                title: "Thứ Nguyên Vệ Thần",
                adminLabel: `Thứ Nguyên Vệ Thần (${color})`,
                badgeText: "Thứ Nguyên Vệ Thần",
                img: `thu_nguyen_ve_than_${key}.webp`,
                fullImage: true,
                cssClass: "ach-dimension ach-tnvt",
                desc: "Nhận từ sự kiện giới hạn Dimension Breaker.",
                unlocked: isAdmin || Boolean(manual[`thu_nguyen_ve_than_${key}`])
            })),
            // Liên Quân Mobile (4 màu: Đen, Xanh, Đỏ, Bạc), nhận từ sự kiện giới hạn Liên Quân Mobile.
            // Muốn thêm màu: thêm 1 dòng [mã, tên màu] + ảnh lien_quan_<mã>.webp
            ...[
                ["den", "Đen"],
                ["xanh", "Xanh"],
                ["do", "Đỏ"],
                ["bac", "Bạc"]
            ].map(([key, color]) => ({
                id: `lien_quan_${key}`,
                group: "Nhóm Đặc Biệt",
                title: "Liên Quân Mobile",
                adminLabel: `Liên Quân Mobile (${color})`,
                badgeText: "Liên Quân Mobile",
                img: `lien_quan_${key}.webp`,
                fullImage: true,
                // logo Bạc màu sáng nên cần viền tối thay vì viền sáng (xem CSS .ach-lienquan-bac)
                cssClass: key === "bac" ? "ach-dimension ach-lienquan ach-lienquan-bac" : "ach-dimension ach-lienquan",
                desc: "Nhận từ sự kiện giới hạn Liên Quân Mobile.",
                unlocked: isAdmin || Boolean(manual[`lien_quan_${key}`])
            })),
        ];

        // --- NHÓM HONKAI STAR RAIL (41 logo, chỉ nhận qua mã Admin): ảnh hsr_<số>.webp
        const hsrGroup = [
            {
                id: "honkai_star_rail",
                group: "Nhóm Honkai Star Rail",
                title: "Honkai: Star Rail",
                badgeText: "Honkai Star Rail",
                img: "honkai_star_rail.webp",
                fullImage: true,
                cssClass: "ach-dimension ach-honkai-logo ach-hsr",
                desc: "Nhận từ sự kiện giới hạn Honkai: Star Rail.",
                unlocked: isAdmin || Boolean(manual.honkai_star_rail)
            },
            {
                id: "honkai_nexus_anima",
                group: "Nhóm Honkai Star Rail",
                title: "Honkai: Nexus Anima",
                badgeText: "Honkai Nexus Anima",
                img: "honkai_nexus_anima.webp",
                fullImage: true,
                cssClass: "ach-dimension ach-honkai-logo ach-hsr",
                desc: "Nhận từ sự kiện giới hạn Honkai: Nexus Anima.",
                unlocked: isAdmin || Boolean(manual.honkai_nexus_anima)
            },
            {
                id: "honkai_impact_3rd",
                group: "Nhóm Honkai Star Rail",
                title: "Honkai Impact 3rd",
                badgeText: "Honkai Impact 3rd",
                img: "honkai_impact_3rd.png",
                fullImage: true,
                cssClass: "ach-dimension ach-honkai-logo ach-hi3 ach-hsr",
                desc: "Nhận từ sự kiện giới hạn Honkai Impact 3rd.",
                unlocked: isAdmin || Boolean(manual.honkai_impact_3rd)
            },
            {
                id: "genshin_impact",
                group: "Nhóm Honkai Star Rail",
                title: "Genshin Impact",
                badgeText: "Genshin Impact",
                img: "genshin_impact.svg",
                fullImage: true,
                cssClass: "ach-dimension ach-honkai-logo ach-genshin",
                desc: "Nhận từ sự kiện giới hạn Genshin Impact.",
                unlocked: isAdmin || Boolean(manual.genshin_impact)
            },
            {
                id: "petit_planet",
                group: "Nhóm Honkai Star Rail",
                title: "Petit Planet",
                badgeText: "Petit Planet",
                img: "petit_planet.webp",
                fullImage: true,
                cssClass: "ach-dimension ach-honkai-logo ach-hsr",
                desc: "Nhận từ sự kiện giới hạn Petit Planet.",
                unlocked: isAdmin || Boolean(manual.petit_planet)
            },
            ...[
            [1, "Hồng Hoa"],
            [2, "Lục Sẫm"],
            [3, "Tím"],
            [4, "Xanh Ngọc"],
            [5, "Đỏ Vàng"],
            [6, "Xanh Tím"],
            [7, "Hồng Đào"],
            [8, "Đỏ Lửa"],
            [9, "Đa Sắc"],
            [10, "Vàng Kim"],
            [11, "Đỏ Kim"],
            [12, "Bong Bóng"],
            [13, "Tử Tinh"],
            [14, "Hoa Đào"],
            [15, "Lửa Ngọc"],
            [16, "Hoa Hồng"],
            [17, "Băng Giá"],
            [18, "Tinh Vân"],
            [19, "Hồng Phấn"],
            [20, "Hắc Lam"],
            [21, "Kim Diệp"],
            [22, "Lam Thủy"],
            [23, "Tử Ngư"],
            [24, "Neon"],
            [25, "Hồng Ngọc"],
            [26, "Kim Tuyến"],
            [27, "Xích Diễm"],
            [28, "Tinh Cầu"],
            [29, "Tử Điệp"],
            [30, "Anh Đào"],
            [31, "Chòm Sao"],
            [32, "Hỏa Diệp"],
            [33, "Hắc Kim"],
            [34, "Tử Kiếm"],
            [35, "Hồng Lam"],
            [36, "Fate"]
            ].map(([n, color]) => ({
            id: `hsr_${n}`,
            group: "Nhóm Honkai Star Rail",
            title: "Honkai: Star Rail",
            adminLabel: `Honkai: Star Rail (mẫu ${n})`,
            badgeText: "Honkai Star Rail",
            img: `hsr_${n}.webp`,
            fullImage: true,
            cssClass: "ach-dimension ach-honkai-logo ach-hsr",
            desc: "Nhận từ sự kiện giới hạn Honkai: Star Rail.",
            unlocked: isAdmin || Boolean(manual[`hsr_${n}`])
       }))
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
            // "*normal" / "*all" là phần thưởng sưu tập: tự mở 1 lần, không tiêu nguyên liệu.
            // Các dòng còn lại phải bấm "Ghép" và nguyên liệu sẽ mất.
            const collect = rule === "*normal" || rule === "*all";
            const complete = needs.length > 0 && have === needs.length;
            const unlocked = !revoked[id] && (isAdmin || Boolean(manual[id]) || (collect && complete && !kept[id]));
            const fuse = !collect && needs.length > 0 ? needs : null;
            beastOwned[id] = unlocked;
            beastLabel[id] = isAnim ? `${def.name} Động` : `${def.name} (thường)`;
            const upper = def.name.toUpperCase();
            const asset = isAnim ? def.anim : def.normal;
            const how = needs.length === 0
                ? "chỉ nhận qua mã code do Admin tặng."
                : collect
                    ? `nhận qua mã code do Admin tặng, hoặc tự mở khi sở hữu cùng lúc: ${needText} (Hiện tại: ${have}/${needs.length}).`
                    : `nhận qua mã code do Admin tặng, hoặc ghép từ ${needText} — hai huy hiệu dùng để ghép sẽ mất (Hiện có: ${have}/${needs.length}).`;
            return {
                id,
                group: isAnim ? "Nhóm Thần Thú Động" : "Nhóm Thần Thú",
                title: isAnim ? `${upper} ĐỘNG` : upper,
                badgeText: upper, // chữ trên khung: bản động cũng chỉ ghi tên thần thú (title vẫn có "ĐỘNG" để phân biệt trong danh sách/popup/Admin)
                img: asset.img,
                fullImage: true,
                cssClass: `beast-badge ${asset.css}${isAnim ? " beast-anim" : ""}`,
                desc: isAnim ? `${def.blurb} hóa động — ${how}` : `${def.blurb} — ${how}`,
                unlocked,
                autoKeep: collect,
                fuse,
                fuseText: fuse ? needText : "",
                canFuse: Boolean(fuse) && complete && !unlocked && !revoked[id]
            };
        };
        const beastGroup = BEAST_DEFS.map(d => buildBeast(d, false));
        const beastAnimGroup = BEAST_DEFS.map(d => buildBeast(d, true));

        // --- NHÓM CÓ THỜI HẠN (temporary: không tính vào độ hiếm / Bedrock) ---
        const limitedGroup = LIMITED_TIME_BADGES.map(b => {
            const until = Number(s.limitedUntil?.[b.id] || 0);
            const left = until - serverMillis();
            return {
                id: b.id,
                group: LIMITED_TIME_GROUP,
                title: b.title,
                badgeText: b.title,
                img: `${b.id}.webp`,
                fullImage: true,
                cssClass: "ach-timed",
                temporary: true,
                desc: `Có thời hạn ${b.days} ngày kể từ khi nhận.${left > 0 ? ` Còn ${Math.ceil(left / 86400000)} ngày.` : ""}`,
                unlocked: !revoked[b.id] && (isAdmin || left > 0)
            };
        });

        // --- B. NHÓM QUẢN TRỊ (9 huy hiệu) ---
        const staffGroup = [
            {
                id: "partner",
                group: LIMITED_TIME_GROUP,
                title: "PARTNER",
                badgeText: "PARTNER",
                img: PARTNER_IMG,
                fullImage: true,
                cssClass: "ach-partner",
                temporary: true,   // không tính vào độ hiếm / Bedrock vì sẽ bị thu hồi
                desc: partnerDesc(s.partnerUntil),
                unlocked: !revoked.partner && (isAdmin || serverMillis() < Number(s.partnerUntil || 0))
            },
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
                cssClass: "title-queen srl-shimmer",
                desc: "Danh hiệu đặc biệt do Admin trao tặng.",
                unlocked: isAdmin || Boolean(manual.title_queen)
            },
            {
                id: "title_king",
                group: "Nhóm Danh Hiệu",
                title: "KING",
                badgeText: "KING",
                icon: "fa-crown",
                cssClass: "title-king srl-shimmer",
                desc: "Danh hiệu đặc biệt do Admin trao tặng.",
                unlocked: isAdmin || Boolean(manual.title_king)
            }
        ];

        // --- D. NHÓM THÀNH TỰU (22 huy hiệu: 21 đạt bình thường + STREAK Infinity chỉ nhận qua mã Admin) ---
        const achievementGroup = [
            ...buildStudyBadges(s, isAdmin, manual),
            {
                id: "night_owl",
                group: "Nhóm Thành Tựu",
                title: "NIGHT OWL",
                badgeText: "NIGHT OWL",
                icon: "fa-moon",
                cssClass: "ach-night-owl",
                desc: "Vào web trong khung giờ từ 23h đêm đến 4h sáng.",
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
                id: "streak_3",
                group: "Nhóm Thành Tựu",
                title: "STREAK 3",
                badgeText: "STREAK 3",
                icon: "fa-seedling",
                cssClass: "ach-streak-3",
                desc: `Mở web liên tiếp 3 ngày không đứt quãng (Hiện tại: ${streak} ngày).`,
                unlocked: isAdmin || streak >= 3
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
                id: "streak_15",
                group: "Nhóm Thành Tựu",
                title: "STREAK 15",
                badgeText: "STREAK 15",
                icon: "fa-fire",
                cssClass: "ach-streak-15",
                desc: `Mở web liên tiếp 15 ngày không đứt quãng (Hiện tại: ${streak} ngày).`,
                unlocked: isAdmin || streak >= 15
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
                cssClass: "ach-streak-100 srl-shimmer",
                desc: `Duy trì chuỗi đăng nhập liên tiếp 100 ngày (Hiện tại: ${streak} ngày).`,
                unlocked: isAdmin || streak >= 100
            },
            {
                id: "streak_150",
                group: "Nhóm Thành Tựu",
                title: "STREAK 150",
                badgeText: "STREAK 150",
                icon: "fa-meteor",
                cssClass: "ach-streak-150 srl-shimmer",
                desc: `Duy trì chuỗi đăng nhập liên tiếp 150 ngày (Hiện tại: ${streak} ngày).`,
                unlocked: isAdmin || streak >= 150
            },
            {
                id: "streak_200",
                group: "Nhóm Thành Tựu",
                title: "STREAK 200",
                badgeText: "STREAK 200",
                icon: "fa-bolt",
                cssClass: "ach-streak-200 srl-shimmer",
                desc: `Duy trì chuỗi đăng nhập liên tiếp 200 ngày (Hiện tại: ${streak} ngày).`,
                unlocked: isAdmin || streak >= 200
            },
            {
                id: "streak_300",
                group: "Nhóm Thành Tựu",
                title: "STREAK 300",
                badgeText: "STREAK 300",
                icon: "fa-sun",
                cssClass: "ach-streak-300 srl-shimmer",
                desc: `Duy trì chuỗi đăng nhập liên tiếp 300 ngày (Hiện tại: ${streak} ngày).`,
                unlocked: isAdmin || streak >= 300
            },
            {
                id: "streak_500",
                group: "Nhóm Thành Tựu",
                title: "STREAK 500",
                badgeText: "STREAK 500",
                icon: "fa-crown",
                cssClass: "ach-streak-500 srl-shimmer",
                desc: `Duy trì chuỗi đăng nhập liên tiếp 500 ngày (Hiện tại: ${streak} ngày).`,
                unlocked: isAdmin || streak >= 500
            },
            {
                id: "streak_1000",
                group: "Nhóm Thành Tựu",
                title: "STREAK 1000",
                badgeText: "STREAK 1000",
                icon: "fa-dragon",
                cssClass: "ach-streak-1000 srl-shimmer",
                desc: `Duy trì chuỗi đăng nhập liên tiếp 1000 ngày (Hiện tại: ${streak} ngày).`,
                unlocked: isAdmin || streak >= 1000
            },
            {
                id: "streak_1500",
                group: "Nhóm Thành Tựu",
                title: "STREAK 1500",
                badgeText: "STREAK 1500",
                icon: "fa-atom",
                cssClass: "ach-streak-1500 srl-shimmer",
                desc: `Duy trì chuỗi đăng nhập liên tiếp 1500 ngày (Hiện tại: ${streak} ngày).`,
                unlocked: isAdmin || streak >= 1500
            },
            {
                id: "streak_2000",
                group: "Nhóm Thành Tựu",
                title: "STREAK 2000",
                badgeText: "STREAK 2000",
                icon: "fa-sun",
                cssClass: "ach-streak-2000 srl-shimmer",
                desc: `Duy trì chuỗi đăng nhập liên tiếp 2000 ngày (Hiện tại: ${streak} ngày).`,
                unlocked: isAdmin || streak >= 2000
            },
            {
                id: "streak_infinity",
                group: "Nhóm Thành Tựu",
                title: "STREAK Infinity",
                badgeText: "STREAK Infinity",
                icon: "fa-infinity",
                cssClass: "ach-streak-infinity srl-shimmer",
                desc: "COMING SOON",
                // giftOnly: người thường chưa tự đạt được, Admin có sẵn và tạo mã tặng được. Khi mở: xóa giftOnly, viết lại desc và unlocked.
                giftOnly: true,
                unlocked: isAdmin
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
                title: "TWITTER",
                badgeText: "TWITTER",
                icon: "fab fa-x-twitter",
                rawIcon: true,
                cssClass: "social-x-twitter",
                desc: "Huy hiệu tài khoản Twitter (do Admin cấp).",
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

        // --- G. NHÓM TẾT ÂM LỊCH (mỗi năm 1 huy hiệu, mở khi đăng nhập trong mùng 1 -> mùng 7 Tết) ---
        const vnTodayStr = getVNDateStr();
        const tetGroup = TET_BADGES.map(t => {
            const [ty, tm, td] = t.date.split("-");
            const base = `Đăng nhập từ 00:00 mùng 1 đến hết mùng 7 ${t.title.replace(/ \(.*\)$/, "")} (mùng 1 là ${td}/${tm}/${ty}).`;
            return {
                id: t.id,
                group: TET_GROUP,
                title: t.title,
                badgeText: t.title.replace(/\s*\([^)]*\)/, ""),
                img: t.img,
                fullImage: true,
                cssClass: "ach-tet",
                desc: vnTodayStr > t.date ? `${base} Sự kiện đã kết thúc, chỉ còn nhận qua mã Admin tặng.` : base,
                unlocked: isAdmin || Boolean(manual[t.id])
            };
        });

        // --- H. NHÓM TẾT ÂM LỊCH LIMITED (13 huy hiệu, đăng nhập đủ 7 ngày mùng 1 -> mùng 7) ---
        const tetLoginDays = Array.isArray(s.tetDays) ? s.tetDays : [];
        const fmtTetDate = (d) => { const [y, m, dd] = d.split("-"); return `${dd}/${m}/${y}`; };
        const tetLimitedGroup = TET_LIMITED_BADGES.map(t => {
            const win = getTetWindow(t);
            const start = win[0];
            const end = win[win.length - 1];
            const base = `LIMITED — Đăng nhập đủ ${TET_REQUIRED_DAYS} ngày, từ 00:00 mùng 1 (${fmtTetDate(start)}) đến hết mùng 7 (${fmtTetDate(end)}) ${t.tet}.`;
            let desc = base;
            if (vnTodayStr > end) {
                desc = `${base} Sự kiện đã kết thúc, chỉ còn nhận qua mã Admin tặng.`;
            } else if (vnTodayStr >= start) {
                const done = win.filter(d => tetLoginDays.includes(d)).length;
                desc = `${base} Tiến độ: ${done}/${TET_REQUIRED_DAYS} ngày.`;
            }
            return {
                id: t.id,
                group: TET_LIMITED_GROUP,
                title: t.title,
                badgeText: t.title.replace(/\s*\([^)]*\)/, ""),
                img: t.img,
                fullImage: true,
                limited: true,
                cssClass: "ach-tet",
                desc,
                unlocked: isAdmin || Boolean(manual[t.id])
            };
        });

        // --- I. HUY HIỆU TỔNG HỢP (Thần Thú x4 + Tân Xuân x2), xét theo thứ tự từ trên xuống ---
        const ownedMap = { ...beastOwned };
        const baseOwned = id => !revoked[id] && (isAdmin || Boolean(manual[id]));
        const isOwned = id => (id in ownedMap) ? ownedMap[id] : baseOwned(id);
        // Mỗi yêu cầu là 1 id, hoặc mảng id = chỉ cần có 1 trong số đó
        const meetsReq = r => Array.isArray(r) ? r.some(isOwned) : isOwned(r);
        const tetNeeds = (list, mainId, altId) =>
            list.filter(t => t.id !== altId).map(t => t.id === mainId ? [mainId, altId] : t.id);

        const SET_DEFS = [
            {
                id: "beast_set_normal", group: "Nhóm Thần Thú", target: beastGroup,
                title: "THẦN THÚ", cssClass: "srl-set set-beast set-than-thu",
                needs: beastNormalIds,
                intro: `Sở hữu đủ ${beastNormalIds.length} huy hiệu Thần Thú thường`
            },
            {
                id: "beast_set_anim", group: "Nhóm Thần Thú Động", target: beastAnimGroup,
                title: "THẦN THÚ ĐỘNG", badge: "THẦN THÚ", cssClass: "srl-set set-beast set-than-thu-dong",
                needs: beastAnimIds,
                intro: `Sở hữu đủ ${beastAnimIds.length} huy hiệu Thần Thú Động`
            },
            {
                id: "beast_set_limited", group: "Nhóm Thần Thú", target: beastGroup, limited: true,
                title: "THẦN THÚ LIMITED", cssClass: "srl-set set-beast set-than-thu-limited",
                needs: [...beastNormalIds, ...beastAnimIds, "beast_set_normal", "beast_set_anim"],
                intro: "LIMITED — Sở hữu đủ Thần Thú thường, Thần Thú Động và 2 huy hiệu THẦN THÚ, THẦN THÚ ĐỘNG"
            },
            {
                id: "beast_set_anim_limited", group: "Nhóm Thần Thú Động", target: beastAnimGroup, limited: true,
                title: "THẦN THÚ ĐỘNG LIMITED", badge: "THẦN THÚ LIMITED", cssClass: "srl-set set-beast set-than-thu-dong-limited",
                needs: [...beastNormalIds, ...beastAnimIds, "beast_set_normal", "beast_set_anim", "beast_set_limited"],
                intro: "LIMITED — Sở hữu đủ tất cả huy hiệu Thần Thú (thường, động và 3 huy hiệu tổng hợp)"
            },
            {
                id: "tan_xuan", group: TET_GROUP, target: tetGroup,
                title: "TÂN XUÂN", cssClass: "srl-set set-tan-xuan",
                needs: tetNeeds(TET_BADGES, "tet_2023", "tet_2023b"),
                intro: "Sở hữu đủ 12/12 huy hiệu Tết (riêng Quý Mão 2023 chỉ cần Mèo hoặc Thỏ)"
            },
            {
                id: "tan_xuan_limited", group: TET_LIMITED_GROUP, target: tetLimitedGroup, limited: true,
                title: "TÂN XUÂN LIMITED", cssClass: "srl-set set-tan-xuan-limited",
                needs: tetNeeds(TET_LIMITED_BADGES, "tet_limited_2023", "tet_limited_2023b"),
                intro: "LIMITED — Sở hữu đủ 12/12 huy hiệu Tết Limited (riêng Quý Mão 2023 chỉ cần Mèo hoặc Thỏ)"
            }
        ];
        SET_DEFS.forEach(def => {
            const have = def.needs.filter(meetsReq).length;
            const total = def.needs.length;
            const unlocked = !revoked[def.id] && (isAdmin || Boolean(manual[def.id]) || have === total);
            ownedMap[def.id] = unlocked;
            def.target.push({
                id: def.id,
                group: def.group,
                title: def.title,
                badgeText: def.badge || def.title,
                img: SET_ASSETS[def.id],
                fullImage: true,
                limited: Boolean(def.limited),
                autoKeep: true,
                cssClass: def.cssClass,
                desc: `${def.intro} (Hiện tại: ${have}/${total}), hoặc nhận qua mã code do Admin tặng.`,
                unlocked
            });
        });

        // --- HIỆU ỨNG ÁNH SÁNG CHẠY QUA theo nhóm ---
        // Quản Trị và Ngày Lễ đã tự có dải sáng riêng trong CSS (::after + srlSweep) nên KHÔNG thêm ở đây.
        // Huy hiệu khung màu: thêm class srl-shimmer (dải sáng ::after).
        // Huy hiệu ảnh full (Thần Thú, Tết...): ảnh tràn khung nên thêm class đánh dấu srl-shine-on,
        // renderBadgeContent sẽ chèn bản sao ảnh (.srl-shine-img) để dải sáng chạy đúng theo hình ảnh.
        const addShimmer = (list) => list.forEach(a => {
            const cls = a.cssClass || "";
            if (a.fullImage) { if (cls.indexOf("srl-shine-on") === -1) a.cssClass = cls + " srl-shine-on"; }
            else if (cls.indexOf("srl-shimmer") === -1) a.cssClass = cls + " srl-shimmer";
        });
        [socialGroup, tetGroup, tetLimitedGroup, beastGroup, beastAnimGroup, specialGroup, hsrGroup].forEach(addShimmer);

        // Tính tổng số huy hiệu đã mở khóa để xét Nhóm Độ Hiếm
        const preCountList = [
            ...specialGroup,
            ...hsrGroup,
            ...beastGroup,
            ...beastAnimGroup,
            ...staffGroup,
            ...titleGroup,
            ...achievementGroup,
            ...socialGroup,
            ...holidayGroup,
            ...tetGroup,
            ...tetLimitedGroup
        ].filter(a => !a.giftOnly && !a.temporary); // huy hiệu giftOnly không tính vào tổng hiển thị / mốc độ hiếm (nhưng vẫn bắt buộc cho Bedrock)
        preCountList.forEach(a => { if (manual[a.id]) a.unlocked = true; if (revoked[a.id]) a.unlocked = false; });
        // Huy hiệu giftOnly nằm ngoài preCountList nhưng vẫn nhận được qua mã code (manual) và bị thu hồi được
        achievementGroup.filter(a => a.giftOnly).forEach(a => { if (manual[a.id]) a.unlocked = true; if (revoked[a.id]) a.unlocked = false; });
        const unlockedAchsCount = preCountList.filter(item => item.unlocked).length;
        const unlockedNonBedrockTiers = TIERS.filter(t => t.id !== "bedrock" && !t.giftOnly && hasTier(t, s)).length;
        const specialOwnedCount = specialGroup.filter(item => item.unlocked).length;

        const rarityThresholds = RARITY_LEVELS.map(r => r.need);
        // Hạng giftOnly (Infinity, ?) không tính vào tổng
        const TOTAL_BADGES = preCountList.length + TIERS.filter(t => !t.giftOnly).length + rarityThresholds.length + LIMITED_LEVELS.length;
        let totalOwnedBadges = unlockedAchsCount + unlockedNonBedrockTiers;
        const hasLimited = l => isAdmin || specialOwnedCount >= l.need || Boolean(manual[`rarity_${l.key}`]);
        const limitedUnlocked = LIMITED_LEVELS.filter(hasLimited).length;
        let prevTotal = -1;
        while (totalOwnedBadges !== prevTotal) {
            prevTotal = totalOwnedBadges;
            const rarityUnlocked = rarityThresholds.filter(th => isAdmin || totalOwnedBadges >= th).length
                + limitedUnlocked;
            // Cùng điều kiện với hasAllRequiredBadges: mọi huy hiệu + mọi hạng (trừ Bedrock), trừ 2 nhóm Tết
            const allReqAchsOwned = [...preCountList, ...achievementGroup.filter(a => a.giftOnly)].filter(a => !TIME_LIMITED_GROUPS.includes(a.group)).every(a => a.unlocked);
            const allTiersOwned = TIERS.filter(t => t.id !== "bedrock").every(t => hasTier(t, s));
            const allNonBedrockOwned = allReqAchsOwned && allTiersOwned && (rarityUnlocked === rarityThresholds.length + LIMITED_LEVELS.length);
            const bedrockUnlocked = (isAdmin || allNonBedrockOwned) ? 1 : 0;
            totalOwnedBadges = unlockedAchsCount + unlockedNonBedrockTiers + rarityUnlocked + bedrockUnlocked;
        }

        // --- G. NHÓM ĐỘ HIẾM (19 mốc sưu tầm + 5 bậc LIMITED = 24 huy hiệu) ---
        const rarityGroup = [
            ...RARITY_LEVELS.map(r => ({
                id: `rarity_${r.key}`,
                group: "Nhóm Độ Hiếm",
                title: r.title,
                badgeText: r.title,
                icon: r.icon,
                cssClass: `rarity-${r.key}${r.shimmer ? " srl-shimmer" : ""}`,
                desc: `Sở hữu ${r.need} huy hiệu (Hiện tại: ${totalOwnedBadges}/${TOTAL_BADGES} huy hiệu).`,
                unlocked: isAdmin || totalOwnedBadges >= r.need
            })),
            ...LIMITED_LEVELS.map(l => ({
                id: `rarity_${l.key}`,
                group: "Nhóm Độ Hiếm",
                title: l.title,
                badgeText: l.title,
                icon: l.icon,
                cssClass: `rarity-${l.key} srl-shimmer`,
                desc: `Sở hữu ${l.need} huy hiệu nhóm đặc biệt (Hiện tại: ${specialOwnedCount}/${l.need}).`,
                unlocked: hasLimited(l)
            }))
        ];

        rarityGroup.forEach(a => { if (manual[a.id]) a.unlocked = true; if (revoked[a.id]) a.unlocked = false; });

        // Tiến độ cho thanh "còn bao nhiêu nữa"
        rarityGroup.forEach((a, i) => {
            const limited = i >= RARITY_LEVELS.length;
            const need = limited ? LIMITED_LEVELS[i - RARITY_LEVELS.length].need : RARITY_LEVELS[i].need;
            a.progress = { have: Math.min(limited ? specialOwnedCount : totalOwnedBadges, need), need };
        });
        achievementGroup.forEach(a => {
            const m = /^STREAK (\d+)$/.exec(a.title);
            if (m) a.progress = { have: Math.min(streak, Number(m[1])), need: Number(m[1]) };
        });

        return [
            ...beastGroup,
            ...beastAnimGroup,
            ...specialGroup,
            ...hsrGroup,
            ...limitedGroup,
            ...staffGroup,
            ...titleGroup,
            ...rarityGroup,
            ...achievementGroup,
            ...socialGroup,
            ...holidayGroup,
            ...tetGroup,
            ...tetLimitedGroup
        ];
    }

    // Icon hạng (hạng "?" không có icon thì bỏ hẳn thẻ <i> để chữ nằm chính giữa)
    function tierIconHTML(icon) { return icon ? `<i class="fas ${icon}"></i>` : ""; }

    function renderBadgeContent(item, textLabel) {
        if (item.img && item.fullImage) {
            return `
                <img class="srl-full-logo-img" src="${item.img}" alt="${textLabel}">
                ${(item.cssClass || "").indexOf("srl-shine-on") !== -1 ? `<img class="srl-full-logo-img srl-shine-img" src="${item.img}" alt="" aria-hidden="true">` : ""}
                ${(item.cssClass || "").indexOf("beast-badge") !== -1 ? `<span class="srl-beast-overlay-text">${textLabel}</span>` : ""}
                ${(item.cssClass || "").indexOf("set-beast") !== -1 ? `<span class="srl-set-overlay-text">${textLabel}</span>` : ""}
                ${(item.cssClass || "").indexOf("set-tan-xuan") !== -1 ? `<span class="srl-set-overlay-text" style="--tx-fs:${Math.max(7, Math.min(13, 90 / (String(textLabel).length * 0.5))).toFixed(2)}">${textLabel}</span>` : ""}
                ${(item.cssClass || "").indexOf("ach-tet") !== -1 ? `<span class="srl-tet-overlay-text" style="--tet-fs:${Math.max(7, Math.min(13, 104 / (String(textLabel).length * 0.44))).toFixed(2)}">${textLabel}</span>` : ""}
            `;
        }
        if (item.img) {
            return `<img class="srl-badge-img" src="${item.img}" alt="${textLabel}"><span>${textLabel}</span>`;
        }
        if (item.emoji) {
            return `<span class="srl-emoji">${item.emoji}</span><span>${textLabel}</span>`;
        }
        if (!item.rawIcon && !item.icon) return `<span>${textLabel}</span>`;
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
        if (!document.getElementById("srl-tet-font")) {
            const fontLink = document.createElement("link");
            fontLink.id = "srl-tet-font";
            fontLink.rel = "stylesheet";
            fontLink.href = "https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&subset=vietnamese&display=swap";
            document.head.appendChild(fontLink);
        }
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
            /* Gradient đổi màu liền mạch: gradient phải lặp lại màu đầu ở cuối, background-size 200%, góc 90deg */
            @keyframes srlGradShift { from { background-position: 0% 50%; } to { background-position: 200% 50%; } }

            /* ÁNH SÁNG CHẠY QUA cho huy hiệu ảnh full (Thần Thú, Thần Thú Động, Tết, Tết Limited).
               Khung ảnh full trong suốt + overflow visible nên không dùng ::after như .srl-shimmer được,
               vì dải sáng sẽ tràn ra ngoài. Thay vào đó renderBadgeContent chèn thêm 1 bản sao của ảnh
               (cùng class nên cùng vị trí/kích thước), ở đây đổi thành bóng trắng rồi mask bằng 1 dải sáng chạy ngang. */
            .srl-shine-on .srl-shine-img.srl-full-logo-img {
                filter: brightness(0) invert(1) !important;
                opacity: 0.6;
                -webkit-mask-image: linear-gradient(105deg, transparent 42%, #000 50%, transparent 58%);
                        mask-image: linear-gradient(105deg, transparent 42%, #000 50%, transparent 58%);
                -webkit-mask-size: 250% 100%;
                        mask-size: 250% 100%;
                -webkit-mask-repeat: no-repeat;
                        mask-repeat: no-repeat;
                animation: srlShineSweep 3.2s infinite ease-in-out;
            }
            @keyframes srlShineSweep {
                0%, 40% { -webkit-mask-position: 100% 0; mask-position: 100% 0; }
                100%    { -webkit-mask-position: 0% 0;   mask-position: 0% 0; }
            }
            @media (prefers-reduced-motion: reduce) {
                .srl-shine-img { display: none !important; }
            }

            /* =========================================================
               1. NHÓM CƠ BẢN (26 CẤP BẬC)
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
            .tier-vip { background: linear-gradient(90deg, #FF3D54, #FF9100, #ff3d54); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; border: 1px solid #FFD180; box-shadow: 0 0 14px rgba(255, 61, 84, 0.45); }
            .tier-vip-plus { background: linear-gradient(90deg, #FF1744, #FF9100, #FFD740, #ff1744); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; text-shadow: 0 1px 2px rgba(0, 0, 0, 0.45); border: 1.5px solid #FFF59D; box-shadow: 0 0 16px rgba(255, 145, 0, 0.55); }
            .tier-netherite { background: linear-gradient(135deg, #1A237E, #3949AB); color: #FFFFFF; border: 1px solid #7986CB; box-shadow: 0 0 14px rgba(57, 73, 171, 0.5); }
            .tier-vvip { background: linear-gradient(90deg, #9575CD, #FF7043, #9575cd); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; border: 1.5px solid #FFCCBC; box-shadow: 0 0 16px rgba(255, 112, 67, 0.5); }
            .tier-vvip-plus { background: linear-gradient(90deg, #6A1B9A, #FF7043, #FFCA28, #6a1b9a); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; border: 1.5px solid #FFE0B2; box-shadow: 0 0 18px rgba(255, 160, 0, 0.55); }
            .tier-obsidian { background: linear-gradient(135deg, #4A148C, #8E24AA); color: #FFFFFF; border: 1px solid #BA68C8; box-shadow: 0 0 14px rgba(142, 36, 170, 0.5); }
            .tier-mvp { background: linear-gradient(90deg, #E91E63, #651FFF, #e91e63); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; border: 1.5px solid #F48FB1; box-shadow: 0 0 16px rgba(233, 30, 99, 0.5); }
            .tier-mvp-plus { background: linear-gradient(90deg, #1E1B4B, #6D28D9, #EC4899, #1e1b4b); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; border: 1.5px solid #F9A8D4; box-shadow: 0 0 18px rgba(236, 72, 153, 0.55); }
            .tier-master { background: linear-gradient(90deg, #121212, #4A2E00, #121212); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFB300; border: 1.5px solid #FFB300; box-shadow: 0 0 16px rgba(255, 179, 0, 0.55); }
            .tier-bedrock { background: linear-gradient(90deg, #121212, #546E7A, #121212); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; border: 1.5px solid #90A4AE; box-shadow: 0 0 16px rgba(55, 71, 79, 0.65); }
            .tier-mystery { background: #000000; color: #FFFFFF; border: 1.5px solid #4A4A4A; box-shadow: 0 0 12px rgba(255, 255, 255, 0.14); justify-content: center; min-width: 58px; font-weight: 900; }
            .tier-infinity { background: linear-gradient(90deg, #000000, #1A237E, #00E5FF, #000000); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; border: 1.5px solid #80DEEA; box-shadow: 0 0 18px rgba(0, 229, 255, 0.55); }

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
            .role-owner { background: linear-gradient(90deg, #E53935, #9B0000, #e53935); background-size: 200% 100%; animation: srlStaffAura 2.8s ease-in-out infinite, srlGradShift 6s linear infinite; color: #FFFFFF; border: 1.5px solid #FFCDD2; box-shadow: 0 0 14px rgba(229, 57, 53, 0.65); }
            .role-admin {
                background: linear-gradient(90deg, #450a0a 0%, #991b1b 25%, #dc2626 50%, #991b1b 75%, #450a0a 100%);
                background-size: 200% 100%;
                color: #fff;
                border: 1.5px solid #ff4d4d;
                box-shadow:
                    0 0 12px rgba(220, 38, 38, 0.8),
                    0 0 22px rgba(153, 27, 27, 0.55),
                    inset 0 0 8px rgba(0, 0, 0, 0.65);
                animation: srlAdminPulse 2.4s infinite ease-in-out, srlGradShift 6s linear infinite;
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
               4. NHÓM ĐỘ HIẾM (24 HUY HIỆU)
               ========================================================= */
            .rarity-common { background: linear-gradient(135deg, #757575, #BDBDBD); color: #FFFFFF; border: 1px solid #E0E0E0; }
            .rarity-uncommon { background: linear-gradient(135deg, #689F38, #9CCC65); color: #FFFFFF; border: 1px solid #DCEDC8; }
            .rarity-rare { background: linear-gradient(135deg, #00838F, #26C6DA); color: #FFFFFF; border: 1px solid #B2EBF2; }
            .rarity-superrare { background: linear-gradient(135deg, #1565C0, #2979FF); color: #FFFFFF; border: 1px solid #82B1FF; box-shadow: 0 0 12px rgba(41, 121, 255, 0.45); }
            .rarity-epic { background: linear-gradient(135deg, #C2185B, #EC407A); color: #FFFFFF; border: 1px solid #F8BBD0; box-shadow: 0 0 12px rgba(236, 64, 122, 0.45); }
            .rarity-legendary { background: linear-gradient(90deg, #EF6C00, #FFB300, #ef6c00); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; border: 1px solid #FFE082; box-shadow: 0 0 14px rgba(255, 179, 0, 0.5); }
            .rarity-ultimate { background: linear-gradient(90deg, #B71C1C, #E53935, #b71c1c); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; border: 1.5px solid #FFCDD2; box-shadow: 0 0 16px rgba(229, 57, 53, 0.55); }
            .rarity-normal { background: linear-gradient(135deg, #607D8B, #B0BEC5); color: #FFFFFF; border: 1px solid #CFD8DC; }
            .rarity-special { background: linear-gradient(135deg, #00897B, #80CBC4); color: #FFFFFF; border: 1px solid #B2DFDB; box-shadow: 0 0 10px rgba(0, 137, 123, 0.4); }
            .rarity-ultrarare { background: linear-gradient(135deg, #4527A0, #9575CD); color: #FFFFFF; border: 1px solid #D1C4E9; box-shadow: 0 0 12px rgba(126, 87, 194, 0.5); }
            .rarity-exotic { background: linear-gradient(135deg, #AD1457, #FF7043); color: #FFFFFF; border: 1px solid #FFCCBC; box-shadow: 0 0 14px rgba(255, 112, 67, 0.5); }
            .rarity-mythic { background: linear-gradient(90deg, #6A1B9A, #E040FB, #6a1b9a); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; border: 1.5px solid #F3E5F5; box-shadow: 0 0 16px rgba(224, 64, 251, 0.55); }
            .rarity-immortal { background: linear-gradient(90deg, #0D47A1, #00B8D4, #00E5FF, #0d47a1); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; border: 1.5px solid #B2EBF2; box-shadow: 0 0 16px rgba(0, 229, 255, 0.55); }
            .rarity-divine { background: linear-gradient(90deg, #F9A825, #FFF59D, #f9a825); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #5D4037; border: 1.5px solid #FFF9C4; box-shadow: 0 0 18px rgba(255, 213, 79, 0.65); }
            .rarity-celestial { background: linear-gradient(90deg, #1A237E, #7C4DFF, #40C4FF, #1a237e); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; border: 1.5px solid #B39DDB; box-shadow: 0 0 18px rgba(124, 77, 255, 0.6); }
            .rarity-ethereal { background: linear-gradient(90deg, #00BFA5, #B388FF, #F8BBD0, #00bfa5); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #1A1A1A; border: 1.5px solid #E1BEE7; box-shadow: 0 0 18px rgba(179, 136, 255, 0.55); }
            .rarity-cosmic { background: linear-gradient(90deg, #0B0B2B, #311B92, #C51162, #0b0b2b); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; border: 1.5px solid #EA80FC; box-shadow: 0 0 20px rgba(234, 128, 252, 0.6); }
            .rarity-ultra { background: linear-gradient(90deg, #FF1744, #FF9100, #FFEA00, #00E676, #00B0FF, #D500F9, #FF1744); background-size: 200% 100%; animation: srlGradShift 6s linear infinite;  color: #FFFFFF; text-shadow: 0 1px 3px rgba(0,0,0,0.65); border: 2px solid #FFFFFF; box-shadow: 0 0 22px rgba(213, 0, 249, 0.65); }
            .rarity-limited { background: linear-gradient(90deg, #004D40, #00BFA5, #FFD54F, #004d40); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; border: 1.5px solid #FFE082; box-shadow: 0 0 16px rgba(0, 191, 165, 0.55); }
            .rarity-luxury { background: linear-gradient(90deg, #3E2723, #BF9B30, #FFF1B8, #3e2723); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; text-shadow: 0 1px 3px rgba(0,0,0,0.65); border: 1.5px solid #FFE9A8; box-shadow: 0 0 18px rgba(191, 155, 48, 0.6); }
            .rarity-superlimited { background: linear-gradient(90deg, #01579B, #00E5FF, #1DE9B6, #01579b); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; text-shadow: 0 1px 3px rgba(0,0,0,0.65); border: 1.5px solid #B2EBF2; box-shadow: 0 0 18px rgba(0, 229, 255, 0.6); }
            .rarity-megalimited { background: linear-gradient(90deg, #4A148C, #FF4081, #FFAB40, #4a148c); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; text-shadow: 0 1px 3px rgba(0,0,0,0.65); border: 1.5px solid #FF80AB; box-shadow: 0 0 18px rgba(255, 64, 129, 0.6); }
            .rarity-ultralimited { background: linear-gradient(90deg, #000000, #D50000, #FFD600, #000000); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; text-shadow: 0 1px 3px rgba(0,0,0,0.65); border: 1.5px solid #FFF176; box-shadow: 0 0 18px rgba(255, 214, 0, 0.6); }
            .ach-pill.ach-study { background: linear-gradient(135deg, #0f766e, #2563eb) !important; color: #fff !important; border: 1.5px solid #99f6e4 !important; }
            .ach-pill.ach-partner { background: transparent !important; border: none !important; box-shadow: none !important; padding: 0 !important; overflow: visible !important; }
            .ach-pill.ach-partner img { height: 34px !important; width: auto !important; max-width: 100% !important; display: block; }
            .rarity-infinitylimited { background: linear-gradient(90deg, #FF1744, #FFEA00, #00E5FF, #D500F9, #000000, #FF1744); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; text-shadow: 0 1px 3px rgba(0,0,0,0.85); border: 2px solid #FFFFFF; box-shadow: 0 0 22px rgba(213, 0, 249, 0.7); }

            /* =========================================================
               5. NHÓM THÀNH TỰU (22 HUY HIỆU)
               ========================================================= */
            .ach-night-owl { background: linear-gradient(135deg, #141446, #1E1B5E); color: #FFE082; border: 1px solid rgba(255, 224, 130, 0.6); }
            .ach-early-bird { background: linear-gradient(135deg, #FFB74D, #4FC3F7); color: #0D1B2A; border: 1px solid #E1F5FE; }
            .ach-streak-3 { background: linear-gradient(135deg, #A1887F, #FFCC80); color: #FFFFFF; border: 1px solid #FFE0B2; }
            .ach-streak-15 { background: linear-gradient(135deg, #F9A825, #EF6C00); color: #FFFFFF; border: 1px solid #FFCC80; }
            .ach-streak-7 { background: linear-gradient(135deg, #FF9800, #FFC107); color: #FFFFFF; border: 1px solid #FFE082; }
            .ach-streak-30 { background: linear-gradient(135deg, #FF7A00, #E62E00); color: #FFFFFF; border: 1px solid #FFAB91; }
            .ach-streak-50 { background: linear-gradient(135deg, #D81B60, #FF5252); color: #FFFFFF; border: 1px solid #FF8A80; box-shadow: 0 0 12px rgba(216, 27, 96, 0.45); }
            .ach-streak-100 { background: linear-gradient(90deg, #B71C1C, #311B92, #b71c1c); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; border: 1px solid #B388FF; box-shadow: 0 0 14px rgba(183, 28, 28, 0.5); }
            .ach-streak-150 { background: linear-gradient(90deg, #6A1B9A, #E040FB, #6a1b9a); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; border: 1px solid #EA80FC; box-shadow: 0 0 14px rgba(224, 64, 251, 0.5); }
            .ach-streak-200 { background: linear-gradient(90deg, #00838F, #00E5FF, #00838f); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #0D1B2A; border: 1px solid #84FFFF; box-shadow: 0 0 14px rgba(0, 229, 255, 0.5); }
            .ach-streak-300 { background: linear-gradient(90deg, #FF6F00, #FFD740, #FFF8E1, #ff6f00); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #261812; border: 1.5px solid #FFE57F; box-shadow: 0 0 16px rgba(255, 215, 64, 0.55); }
            .ach-streak-500 { background: linear-gradient(90deg, #0F172A, #7C3AED, #F59E0B, #0f172a); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; border: 1.5px solid #FDE047; box-shadow: 0 0 18px rgba(124, 58, 237, 0.65); }
            .ach-streak-1000 { background: linear-gradient(90deg, #1A0033, #C51162, #FF9100, #1a0033); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; border: 1.5px solid #FFD180; box-shadow: 0 0 18px rgba(197, 17, 98, 0.6); }
            .ach-streak-1500 { background: linear-gradient(90deg, #001F3F, #00B8D4, #B2FF59, #001f3f); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #0D1B2A; border: 1.5px solid #CCFF90; box-shadow: 0 0 18px rgba(0, 184, 212, 0.6); }
            .ach-streak-2000 { background: linear-gradient(90deg, #000000, #4A148C, #FFD600, #000000); background-size: 200% 100%; animation: srlGradShift 6s linear infinite; color: #FFFFFF; border: 1.5px solid #FFF176; box-shadow: 0 0 22px rgba(255, 214, 0, 0.65); }
            .ach-streak-infinity { background: linear-gradient(90deg, #FF1744, #FF9100, #FFEA00, #00E676, #00B0FF, #D500F9, #FF1744); background-size: 200% 100%; animation: srlGradShift 6s linear infinite;  color: #FFFFFF; text-shadow: 0 1px 3px rgba(0,0,0,0.65); border: 2px solid #FFFFFF; box-shadow: 0 0 22px rgba(213, 0, 249, 0.65); }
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
            /* Huy hiệu Dimension Breaker: logo không nền, cao hơn khung một chút */
            .ach-pill.is-full-img.ach-dimension,
            .srl-badge.ach-dimension {
                background: transparent !important;
                border: none !important;
                box-shadow: none !important;
                padding: 0 !important;
                overflow: visible !important;
            }
            .ach-dimension .srl-full-logo-img {
                height: 38px !important;
                max-height: none !important;
                max-width: 100% !important;
                margin: -5px auto !important;
            }
            .sidebar-profile .ach-dimension .srl-full-logo-img { height: 32px !important; }

            /* Logo Honkai: cao hơn một chút, thêm bóng để chữ trắng không chìm trên nền sáng */
            .ach-dimension.ach-honkai-logo .srl-full-logo-img {
                height: 44px !important;
                margin: -8px auto !important;
                filter: drop-shadow(0 0 1px #1e293b) drop-shadow(0 0 1px #1e293b) !important;
            }
            .sidebar-profile .ach-dimension.ach-honkai-logo .srl-full-logo-img { height: 36px !important; }
            /* Honkai Impact 3rd: logo vuông hơn nên cần cao hơn để trông cân đối */
            .ach-dimension.ach-honkai-logo.ach-hi3 .srl-full-logo-img { height: 48px !important; }
            .ach-dimension.ach-honkai-logo.ach-genshin .srl-full-logo-img { height: 39px !important; }
            .sidebar-profile .ach-dimension.ach-honkai-logo.ach-hi3 .srl-full-logo-img { height: 39px !important; }
            .sidebar-profile .ach-dimension.ach-honkai-logo.ach-genshin .srl-full-logo-img { height: 32px !important; }

            /* Nhóm Honkai Star Rail: 36 ảnh cùng khung 400x216, chữ STAR RAIL bằng nhau */
            .ach-dimension.ach-honkai-logo.ach-hsr .srl-full-logo-img { height: 60px !important; margin: -16px auto !important; }
            .srl-mc-preview .ach-dimension.ach-honkai-logo.ach-hsr .srl-full-logo-img { height: 100px !important; margin: -32px auto !important; }
            .srl-mc-preview .ach-pill.is-full-img.ach-hsr { width: 100%; max-width: 220px; padding-left: 0; padding-right: 0; }
            .sidebar-profile .ach-dimension.ach-honkai-logo.ach-hsr .srl-full-logo-img { height: 46px !important; margin: -11px auto !important; }

            .srl-mc-preview .ach-dimension.ach-honkai-logo.ach-genshin .srl-full-logo-img { height: 52px !important; margin: -12px auto !important; }

            /* Nhóm Có Thời Hạn: cùng cỡ với huy hiệu PARTNER */
            .ach-pill.ach-timed { background: transparent !important; border: none !important; box-shadow: none !important; padding: 0 !important; overflow: visible !important; }
            .ach-pill.ach-timed img { height: 34px !important; width: auto !important; max-width: 100% !important; margin: 0 auto !important; display: block; }

            /* Thứ Nguyên Vệ Thần: logo 2 dòng (tỉ lệ ~2.2:1) nên cao hơn logo 1 dòng để chữ còn đọc được */
            .ach-dimension.ach-tnvt .srl-full-logo-img {
                height: 46px !important;
                margin: -9px auto !important;
            }
            .sidebar-profile .ach-dimension.ach-tnvt .srl-full-logo-img { height: 38px !important; margin: -7px auto !important; }

            /* Liên Quân Mobile: logo ngang (tỉ lệ ~2,7:1). Viền sáng mảnh để logo đen/xanh vẫn đọc được trên nền tối (popup chúc mừng, sidebar) */
            .ach-dimension.ach-lienquan .srl-full-logo-img {
                height: 40px !important;
                margin: -7px auto !important;
                filter: drop-shadow(0 0 1px #fff) drop-shadow(0 0 2px rgba(255,255,255,.75)) !important;
            }
            .sidebar-profile .ach-dimension.ach-lienquan .srl-full-logo-img { height: 33px !important; margin: -5px auto !important; }
            /* Liên Quân Bạc: logo xám bạc sáng, cần viền tối mảnh để không chìm trên nền sáng */
            .ach-dimension.ach-lienquan.ach-lienquan-bac .srl-full-logo-img {
                filter: drop-shadow(0 0 1px #1e293b) drop-shadow(0 0 1px #1e293b) !important;
            }

            /* Sword Art Online: logo rất ngang (tỉ lệ ~6,4:1) nên thấp hơn, viền tối để chữ xanh nhạt đọc được trên nền sáng */
            .ach-dimension.ach-sao .srl-full-logo-img {
                height: 26px !important;
                margin: -2px auto !important;
                filter: drop-shadow(0 0 1px #1e293b) drop-shadow(0 0 1px #1e293b) !important;
            }
            .sidebar-profile .ach-dimension.ach-sao .srl-full-logo-img { height: 22px !important; margin: -1px auto !important; }

            /* Vệt sáng của huy hiệu logo (Nhóm Đặc Biệt): logo thật nằm trong luồng flex nên bản sao (.srl-shine-img)
               phải đặt tuyệt đối, canh giữa, để chồng khít lên logo thay vì xếp cạnh bên. Cùng class nên cùng kích thước. */
            .ach-pill.is-full-img.ach-dimension.srl-shine-on .srl-shine-img.srl-full-logo-img {
                position: absolute !important;
                left: 50% !important;
                top: 50% !important;
                margin: 0 !important;
                transform: translate(-50%, -50%) !important;
                pointer-events: none !important;
                z-index: 1 !important;
            }

            /* Huy hiệu Tết Âm Lịch: ảnh có khung sẵn (chữ "Tết ... năm" nằm trong ảnh).
               Ảnh 520x220, thân khung rộng 440px nằm chính giữa ảnh nên hiển thị rộng 109,79% ô chứa
               (= 0.929 x 520/440): thân khung chiếm ~93% bề rộng ô 152px như các khung thần thú,
               phần đầu con vật + vầng sáng tràn ra ngoài ô (overflow visible). */
            .ach-pill.is-full-img.ach-tet,
            .srl-badge.ach-tet {
                --tet-w: 152px;
                position: relative !important;
                width: var(--tet-w) !important;
                min-width: var(--tet-w) !important;
                max-width: var(--tet-w) !important;
                height: 28px !important;
                padding: 0 !important;
                background: transparent !important;
                border: none !important;
                box-shadow: none !important;
                overflow: visible !important;
            }
            .sidebar-profile .ach-pill.is-full-img.ach-tet,
            .sidebar-profile .srl-badge.ach-tet {
                --tet-w: 124px;
                height: 23px !important;
            }
            /* Chữ tên huy hiệu Tết (TẾT 2024 / LIMITED 2024...) phủ lên khung ảnh.
               Chỉnh vị trí: --tet-text-x (ngang), --tet-text-y (dọc). Cỡ chữ tự co theo độ dài (--tet-fs). */
            .ach-tet { --tet-text-x: 50%; --tet-text-y: 49%; --tet-k: 1; }
            .sidebar-profile .ach-tet { --tet-k: 0.8158; }
            .ach-tet .srl-tet-overlay-text {
                position: absolute !important;
                left: var(--tet-text-x) !important;
                top: var(--tet-text-y) !important;
                transform: translate(-50%, -50%) !important;
                z-index: 2 !important;
                font-size: calc(var(--tet-fs, 11) * 1px * var(--tet-k, 1)) !important;
                font-family: "Dancing Script", "Pacifico", "Lobster", "Brush Script MT", cursive !important;
                font-weight: 700 !important;
                letter-spacing: 0.2px !important;
                color: #ffffff !important;
                text-shadow:
                    0 1px 3px rgba(0, 0, 0, 0.98),
                    0 0 8px rgba(185, 28, 28, 0.95) !important;
                pointer-events: none !important;
                white-space: nowrap !important;
            }
            .ach-tet .srl-full-logo-img {
                position: absolute !important;
                left: 50% !important;
                top: 50% !important;
                width: calc(var(--tet-w) * 1.0979) !important;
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
               HUY HIỆU TỔNG HỢP: Thần Thú / Thần Thú Động (+ Limited) và Tân Xuân (+ Limited)
               Ảnh là banner có khung sẵn, tràn ra ngoài ô chứa (overflow visible).
               Chỉnh từng mẫu bằng 3 biến:
                 --set-w  : bề rộng ảnh = --set-w x bề rộng khung (152px, sidebar 124px)
                 --set-cx : vị trí ngang của TÂM ô chữ nhật giữa trong ảnh (0 = mép trái, 1 = mép phải)
                 --set-cy : vị trí dọc của TÂM ô chữ nhật giữa trong ảnh (0 = mép trên, 1 = mép dưới)
               ========================================================= */
            .ach-pill.is-full-img.srl-set,
            .srl-badge.srl-set {
                --st-w: 152px;
                --st-k: 1;
                position: relative !important;
                width: var(--st-w) !important;
                min-width: var(--st-w) !important;
                max-width: var(--st-w) !important;
                height: 28px !important;
                padding: 0 !important;
                background: transparent !important;
                border: none !important;
                box-shadow: none !important;
                overflow: visible !important;
            }
            .sidebar-profile .ach-pill.is-full-img.srl-set,
            .sidebar-profile .srl-badge.srl-set {
                --st-w: 124px;
                --st-k: 0.8158;
                height: 23px !important;
            }
            .srl-set .srl-full-logo-img {
                position: absolute !important;
                left: 50% !important;
                top: 50% !important;
                width: calc(var(--st-w) * var(--set-w, 1.4)) !important;
                height: auto !important;
                max-width: none !important;
                max-height: none !important;
                object-fit: fill !important;
                filter: none !important;
                transform: translate(calc(var(--set-cx, 0.5) * -100%), calc(var(--set-cy, 0.5) * -100%)) !important;
                pointer-events: none !important;
                z-index: 1 !important;
            }
            .srl-set .srl-set-overlay-text {
                position: absolute !important;
                left: calc(50% + (var(--set-px, 0.5) - 0.5) * var(--st-w) * var(--set-w, 1)) !important;
                top: 50% !important;
                transform: translate(-50%, -50%) !important;
                z-index: 2 !important;
                font-size: calc(12px * var(--st-k, 1)) !important;
                font-weight: 900 !important;
                letter-spacing: 0.5px !important;
                color: #ffffff !important;
                text-shadow:
                    0 1px 3px rgba(0, 0, 0, 0.98),
                    0 0 8px rgba(88, 28, 135, 0.95) !important;
                pointer-events: none !important;
                white-space: nowrap !important;
            }
            /* Số đo đo từ ảnh gốc. Ảnh luôn được căn GIỮA theo chiều ngang (--set-cx: 0.5) để cánh/đuôi không bị cắt ở mép bảng.
               --set-cy = tâm dọc của khung; --set-px = tâm ngang của ô chữ nhật giữa (dùng để đặt chữ). */
            .set-than-thu              { --set-w: 0.92; --set-cx: 0.5; --set-cy: 0.60;  --set-px: 0.59; }  /* phượng, ảnh rộng */
            .set-than-thu-dong         { --set-w: 0.92; --set-cx: 0.5; --set-cy: 0.53;  --set-px: 0.59; }  /* phượng, ảnh động */
            .set-than-thu-limited      { --set-w: 0.95; --set-cx: 0.5; --set-cy: 0.52;  --set-px: 0.52; }  /* rồng, ảnh rộng */
            .set-than-thu-dong-limited { --set-w: 0.95; --set-cx: 0.5; --set-cy: 0.52;  --set-px: 0.52; }  /* rồng, ảnh động */
            .set-tan-xuan              { --set-w: 1.0;  --set-cx: 0.5; --set-cy: 0.52; }
            .set-tan-xuan-limited      { --set-w: 1.0;  --set-cx: 0.5; --set-cy: 0.45; }
            /* 4 huy hiệu tổng hợp Thần Thú (thường + động) dùng chung 1 cỡ chữ, căn giữa thân khung */
            .set-beast .srl-set-overlay-text { font-size: calc(12px * var(--st-k, 1)) !important; letter-spacing: 0.6px !important; top: 52% !important; }
            /* Chữ TÂN XUÂN / TÂN XUÂN LIMITED: cùng kiểu chữ viết tay như chữ "TẾT ..." của huy hiệu Tết.
               Đổi cỡ chữ: --tx-fs (tự co theo độ dài tên, tối đa 13px). */
            .srl-set.set-tan-xuan .srl-set-overlay-text,
            .srl-set.set-tan-xuan-limited .srl-set-overlay-text {
                left: 50% !important;
                top: 50% !important;
                font-family: "Dancing Script", "Pacifico", "Lobster", "Brush Script MT", cursive !important;
                font-weight: 700 !important;
                letter-spacing: 0.2px !important;
                font-size: calc(var(--tx-fs, 11) * 1px * var(--st-k, 1)) !important;
                text-shadow:
                    0 1px 3px rgba(0, 0, 0, 0.98),
                    0 0 8px rgba(185, 28, 28, 0.95) !important;
            }
            /* Tên mọi huy hiệu viết IN HOA */
            .ach-pill, .srl-badge, .srl-mc-title, .srl-beast-overlay-text, .srl-set-overlay-text, .srl-tet-overlay-text,
            .srl-celeb-card h3 { text-transform: uppercase !important; }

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

            /* Bản ĐỘNG mới (ảnh *_dong.webp, đo từ chính file; thân khung nằm giữa ảnh nên không cần --bl-text-dy) */
            .beast-dong-thanh-phong  { --bl-img-w: 0.953; --bl-img-shift: 0.024; --bl-text-x: 56%; --bl-text-y: 52%; }
            .beast-dong-huyen-vu     { --bl-img-w: 0.9438; --bl-img-shift: 0.0332; --bl-text-x: 57%; --bl-text-y: 52%; }
            .beast-dong-bach-ho      { --bl-img-w: 0.9529; --bl-img-shift: 0.0373; --bl-text-x: 57%; --bl-text-y: 52%; }
            .beast-dong-ki-lan       { --bl-img-w: 0.9378; --bl-img-shift: 0.0293; --bl-text-x: 57%; --bl-text-y: 52%; }
            .beast-dong-thien-ma     { --bl-img-w: 0.9407; --bl-img-shift: -0.0059; --bl-text-x: 57.5%; --bl-text-y: 50%; }
            .beast-dong-cuu-tuong    { --bl-img-w: 0.9683; --bl-img-shift: 0.0363; --bl-text-x: 56%; --bl-text-y: 52%; }

            /* Căn lại chữ theo chiều dọc cho Thần Thú Động còn dùng ảnh tạm (--bl-text-dy: âm = đẩy chữ LÊN, dương = đẩy chữ XUỐNG;
               đơn vị = tỉ lệ bề rộng khung, 0.01 ~ 1.5px ở khung 152px) */
            .beast-anim.beast-hoang-nghe { --bl-text-dy: -0.012; }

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
                width: 157px !important;
                transform: translate(-50%, -50%) !important;
            }
            .sidebar-profile .ach-cinnamoroll.ach-cinnamoroll-hd .srl-full-logo-img {
                width: 128px !important;
                transform: translate(-50%, -50%) !important;
            }

            .ach-cinnamoroll.ach-kuromi .srl-full-logo-img {
                width: 140px !important;
                transform: translate(-50%, -50%) !important;
            }
            .sidebar-profile .ach-cinnamoroll.ach-kuromi .srl-full-logo-img {
                width: 114px !important;
            }

            /* Kuromi Động: ảnh có thêm hạt lấp lánh quanh chữ nên tăng bề rộng cho bằng bản tĩnh */
            .ach-cinnamoroll.ach-kuromi.ach-kuromi-dong .srl-full-logo-img { width: 168px !important; }
            .sidebar-profile .ach-cinnamoroll.ach-kuromi.ach-kuromi-dong .srl-full-logo-img { width: 137px !important; }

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
               BẢNG CHỌN HUY HIỆU — 2 CỘT: NHÓM (TRÁI) | HUY HIỆU (PHẢI)
               Phía trên: thống kê, nhập code, nút Admin (Mã code / Thu hồi)
               ========================================================= */
            .srl-mm [hidden] { display: none !important; }
            .srl-mem-modal.srl-mm {
                max-width: 1040px;
                width: 100%;
                height: min(88vh, 780px);
                max-height: 92vh;
                padding: 0;
                overflow: hidden;
                display: flex;
                flex-direction: column;
                border-radius: 22px;
            }

            /* --- Đầu bảng --- */
            .srl-mm-head {
                display: flex; justify-content: space-between; align-items: flex-start; gap: 12px;
                padding: 18px 22px 12px; flex-shrink: 0;
            }
            .srl-mm-head h3 { margin: 0; font-size: 18px; font-weight: 800; color: inherit; }
            .srl-mm-sub { font-size: 12px; color: #64748b; margin-top: 2px; }
            .srl-mm-close {
                width: 34px; height: 34px; flex-shrink: 0;
                border: none; border-radius: 50%;
                background: #f1f5f9; color: #475569;
                font-size: 22px; line-height: 1; cursor: pointer;
                transition: background 0.15s, color 0.15s;
            }
            .srl-mm-close:hover { background: #fee2e2; color: #b91c1c; }

            /* --- Thanh trên: thống kê + nhập code + Admin --- */
            .srl-mm-top {
                display: flex; flex-direction: column; gap: 10px;
                padding: 0 22px 14px; flex-shrink: 0;
                border-bottom: 1px solid #e2e8f0;
            }
            .srl-mm-stats { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
            .srl-mm-chip {
                display: inline-flex; align-items: baseline; gap: 6px;
                padding: 6px 11px; border-radius: 999px;
                background: #f1f5f9; color: #334155; font-size: 12px;
            }
            .srl-mm-chip span { color: #64748b; font-weight: 600; }
            .srl-mm-chip strong { font-weight: 800; color: #0f172a; }
            .srl-mm-equipped {
                margin-left: auto; display: inline-flex; align-items: center; gap: 10px;
                padding: 9px 16px 9px 14px; border-radius: 999px;
                background: #eff6ff; border: 1px solid #bfdbfe;
            }
            .srl-mm-equipped > span:first-child {
                font-size: 11px; font-weight: 800; text-transform: uppercase;
                letter-spacing: 0.4px; color: #1d4ed8;
            }
            .srl-mm-tools { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; }
            .srl-mm-top .srl-redeem-bar.srl-mm-redeem { flex: 1 1 340px; margin: 0; min-width: 0; }
            .srl-mm-admin-tabs { display: inline-flex; gap: 6px; flex-shrink: 0; }
            .srl-mm-admin-btn {
                height: 38px; padding: 0 14px; border-radius: 11px;
                border: 1.5px solid rgba(220, 38, 38, 0.4);
                background: rgba(220, 38, 38, 0.06); color: #b91c1c;
                font-size: 12.5px; font-weight: 800; cursor: pointer; white-space: nowrap;
                transition: background 0.15s, color 0.15s;
            }
            .srl-mm-admin-btn:hover { background: rgba(220, 38, 38, 0.14); }
            .srl-mm-admin-btn.active { background: #dc2626; border-color: #dc2626; color: #ffffff; }

            /* --- Ngăn kéo Admin --- */
            .srl-mm-drawer {
                flex-shrink: 0; max-height: 40vh; overflow-y: auto; scrollbar-width: none; -ms-overflow-style: none;
                padding: 12px 22px; background: rgba(254, 242, 242, 0.55);
                border-bottom: 1px solid #fecaca;
            }
            .srl-mm-drawer .srl-admin-code-box { margin-bottom: 0; }
            .srl-mm-drawer .srl-admin-code-head { cursor: default; }

            /* --- Thân bảng: 2 cột --- */
            .srl-mm-body { flex: 1; min-height: 0; display: flex; }
            .srl-mm-nav {
                width: 276px; flex-shrink: 0; overflow-y: auto;
                padding: 14px 12px 16px;
                display: flex; flex-direction: column; gap: 4px;
                background: #f8fafc; border-right: 1px solid #e2e8f0;
                scrollbar-width: none; -ms-overflow-style: none;
            }
            .srl-mm-nav-title {
                font-size: 11px; font-weight: 800; text-transform: uppercase;
                letter-spacing: 0.6px; color: #94a3b8; padding: 2px 8px 6px;
            }
            .srl-nav-item {
                display: flex; align-items: center; gap: 10px; width: 100%;
                padding: 9px 10px; border-radius: 12px;
                border: 1px solid transparent; background: transparent;
                color: #334155; text-align: left; cursor: pointer;
                transition: background 0.15s, border-color 0.15s;
            }
            .srl-nav-item:hover { background: #eef2f7; }
            .srl-nav-item.active {
                background: #ffffff; border-color: #3b82f6; color: #1d4ed8;
                box-shadow: 0 2px 8px rgba(37, 99, 235, 0.14);
            }
            .srl-nav-ico { width: 22px; text-align: center; font-size: 17px; flex-shrink: 0; }
            .srl-nav-txt { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px; }
            .srl-nav-name {
                font-size: 13px; font-weight: 700; line-height: 1.2;
                overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
            }
            .srl-nav-bar { display: block; height: 4px; border-radius: 999px; background: #e2e8f0; overflow: hidden; }
            .srl-nav-bar i { display: block; height: 100%; border-radius: 999px; background: linear-gradient(90deg, #38bdf8, #2563eb); }
            .srl-nav-count { font-size: 11.5px; font-weight: 800; color: #64748b; flex-shrink: 0; width: 56px; text-align: right; font-variant-numeric: tabular-nums; }
            .srl-nav-item.active .srl-nav-count { color: #1d4ed8; }

            /* --- Cột phải: lưới huy hiệu --- */
            .srl-mm-main { flex: 1; min-width: 0; display: flex; flex-direction: column; min-height: 0; }
            .srl-mm-main-head {
                display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
                gap: 10px 14px; padding: 14px 20px 10px; flex-shrink: 0;
            }
            .srl-mm-main-titles { display: flex; align-items: baseline; gap: 10px; min-width: 0; }
            .srl-mm-main-titles h4 { margin: 0; font-size: 16px; font-weight: 800; color: inherit; }
            .srl-mm-main-titles span { font-size: 12px; font-weight: 700; color: #64748b; white-space: nowrap; }
            .srl-mm-main-tools { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
            .srl-mm-filter { display: inline-flex; gap: 2px; padding: 3px; border-radius: 999px; background: #f1f5f9; }
            .srl-mm-fbtn {
                padding: 5px 12px; border: none; border-radius: 999px; background: transparent;
                color: #64748b; font-size: 12px; font-weight: 700; cursor: pointer; white-space: nowrap;
            }
            .srl-mm-fbtn.active { background: #ffffff; color: #1d4ed8; box-shadow: 0 1px 4px rgba(15, 23, 42, 0.14); }
            .srl-mm-search {
                width: 170px; height: 34px; padding: 0 13px; box-sizing: border-box;
                border-radius: 999px; border: 1.5px solid #cbd5e1;
                background: #ffffff; color: #0f172a; font-size: 12.5px; font-weight: 600; outline: none;
            }
            .srl-mm-search:focus { border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.16); }

            .srl-mm-scroll { flex: 1; min-height: 0; overflow-y: auto; padding: 2px 20px 22px; scrollbar-width: none; -ms-overflow-style: none; }
            .srl-mm-nav::-webkit-scrollbar, .srl-mm-scroll::-webkit-scrollbar, .srl-mm-drawer::-webkit-scrollbar { display: none; width: 0; height: 0; }
            .srl-mm-pane + .srl-mm-pane { margin-top: 6px; }
            .srl-mm-pane-title {
                font-size: 12px; font-weight: 800; text-transform: uppercase;
                letter-spacing: 0.4px; color: #64748b; margin: 14px 0 8px;
            }
            .srl-mm-pane-title span { font-weight: 700; }
            .srl-mm-grid {
                display: grid; gap: 12px;
                grid-template-columns: repeat(auto-fill, minmax(232px, 1fr));
            }
            .srl-mc {
                display: flex; flex-direction: column; gap: 8px; padding: 12px;
                border-radius: 14px; background: #f8fafc; border: 1px solid #e2e8f0;
                transition: border-color 0.18s, box-shadow 0.18s, transform 0.18s;
            }
            .srl-mc:hover { border-color: #93c5fd; box-shadow: 0 6px 16px rgba(37, 99, 235, 0.1); transform: translateY(-1px); }
            .srl-mc.is-equipped { background: #eff6ff; border-color: #3b82f6; box-shadow: 0 0 0 1px #3b82f6; }
            .srl-mc-preview {
                display: flex; align-items: center; justify-content: center;
                min-height: 74px; padding: 14px 6px; border-radius: 10px;
                background: #ffffff; border: 1px dashed #dbe3ee; overflow: visible;
            }
            .srl-mc.is-locked .srl-mc-preview { opacity: 0.6; filter: grayscale(0.35); }
            .srl-mc-title { font-size: 13px; font-weight: 800; color: #0f172a; line-height: 1.3; }
            .srl-mc-desc { text-align: justify; text-justify: inter-word; flex: 1; font-size: 11.5px; line-height: 1.55; color: #475569; }
            .srl-mc .srl-equip-btn { width: 100%; padding: 8px 10px; font-size: 12px; }
            .srl-mc-lock {
                padding: 8px 10px; border-radius: 999px; text-align: center;
                background: #f1f5f9; color: #64748b; font-size: 12px; font-weight: 800;
            }
            .srl-mm-empty { padding: 48px 12px; text-align: center; font-size: 13px; font-weight: 600; color: #94a3b8; }

            /* --- Chế độ tối --- */
            body.dark-mode .srl-mm-sub { color: #94a3b8; }
            body.dark-mode .srl-mm-close { background: rgba(255,255,255,0.08); color: #cbd5e1; }
            body.dark-mode .srl-mm-close:hover { background: rgba(239,68,68,0.25); color: #fecaca; }
            body.dark-mode .srl-mm-top { border-bottom-color: rgba(255,255,255,0.1); }
            body.dark-mode .srl-mm-chip { background: rgba(15,23,42,0.55); color: #e2e8f0; }
            body.dark-mode .srl-mm-chip span { color: #94a3b8; }
            body.dark-mode .srl-mm-chip strong { color: #f8fafc; }
            body.dark-mode .srl-mm-equipped { background: rgba(56,189,248,0.12); border-color: rgba(56,189,248,0.4); }
            body.dark-mode .srl-mm-equipped > span:first-child { color: #7dd3fc; }
            body.dark-mode .srl-mm-admin-btn { background: rgba(248,113,113,0.1); border-color: rgba(248,113,113,0.45); color: #fca5a5; }
            body.dark-mode .srl-mm-admin-btn.active { background: #dc2626; border-color: #dc2626; color: #ffffff; }
            body.dark-mode .srl-mm-drawer { background: rgba(127,29,29,0.16); border-bottom-color: rgba(248,113,113,0.3); }
            body.dark-mode .srl-mm-nav { background: rgba(15,23,42,0.4); border-right-color: rgba(255,255,255,0.1); }
            body.dark-mode .srl-nav-item { color: #cbd5e1; }
            body.dark-mode .srl-nav-item:hover { background: rgba(255,255,255,0.06); }
            body.dark-mode .srl-nav-item.active { background: rgba(56,189,248,0.14); border-color: #38bdf8; color: #7dd3fc; box-shadow: none; }
            body.dark-mode .srl-nav-bar { background: rgba(255,255,255,0.12); }
            body.dark-mode .srl-nav-count { color: #94a3b8; }
            body.dark-mode .srl-nav-item.active .srl-nav-count { color: #7dd3fc; }
            body.dark-mode .srl-mm-main-titles span { color: #94a3b8; }
            body.dark-mode .srl-mm-filter { background: rgba(15,23,42,0.6); }
            body.dark-mode .srl-mm-fbtn { color: #94a3b8; }
            body.dark-mode .srl-mm-fbtn.active { background: rgba(56,189,248,0.2); color: #7dd3fc; box-shadow: none; }
            body.dark-mode .srl-mm-search { background: rgba(15,23,42,0.75); border-color: rgba(255,255,255,0.18); color: #f8fafc; }
            body.dark-mode .srl-mm-search:focus { border-color: #38bdf8; box-shadow: 0 0 0 3px rgba(56,189,248,0.18); }
            body.dark-mode .srl-mm-pane-title { color: #94a3b8; }
            body.dark-mode .srl-mc { background: rgba(255,255,255,0.04); border-color: rgba(255,255,255,0.08); }
            body.dark-mode .srl-mc:hover { border-color: #38bdf8; box-shadow: 0 6px 16px rgba(0,0,0,0.25); }
            body.dark-mode .srl-mc.is-equipped { background: rgba(56,189,248,0.14); border-color: #38bdf8; box-shadow: 0 0 0 1px #38bdf8; }
            body.dark-mode .srl-mc-preview { background: rgba(15,23,42,0.55); border-color: rgba(255,255,255,0.1); }
            body.dark-mode .srl-mc-title { color: #f8fafc; }
            body.dark-mode .srl-mc-desc { color: #94a3b8; }
            body.dark-mode .srl-mc-lock { background: rgba(255,255,255,0.06); color: #94a3b8; }

            /* --- Điện thoại / màn hình hẹp: cột Nhóm chuyển thành thanh cuộn ngang phía trên --- */
            @media (max-width: 760px) {
                .srl-mem-modal.srl-mm { height: 92vh !important; max-height: 92vh !important; padding: 0 !important; border-radius: 18px !important; }
                .srl-mm-head { padding: 14px 14px 8px; align-items: center; }
                .srl-mm-sub { display: none; }
                .srl-mm-top { padding: 0 14px 12px; gap: 8px; }
                .srl-mm-stats { flex-wrap: nowrap; overflow-x: auto; padding: 8px 0 6px; scrollbar-width: none; }
                .srl-mm-stats::-webkit-scrollbar { display: none; }
                .srl-mm-chip, .srl-mm-equipped { flex-shrink: 0; }
                .srl-mm-equipped { margin-left: 0; order: -1; }
                /* Khung "Đang gắn" chiếm trọn một hàng, các ô thống kê nằm hàng dưới */
                .srl-mm-stats .srl-mm-equipped { flex: 0 0 100%; box-sizing: border-box; justify-content: center; min-height: 52px; }
                .srl-mm-stats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); overflow: visible; }
                .srl-mm-stats .srl-mm-equipped { grid-column: 1 / -1; }
                .srl-mm-stats .srl-mm-chip { display: flex; justify-content: space-between; align-items: center; gap: 6px; box-sizing: border-box; white-space: nowrap; }
                .srl-mm-tools { gap: 8px; }
                .srl-mm-admin-tabs { width: 100%; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
                .srl-mm-admin-btn { flex: 1; min-width: 0; }
                .srl-mm-drawer { padding: 10px 14px; max-height: 44vh; }
                .srl-mm-body { flex-direction: column; }
                .srl-mm-nav {
                    width: auto; flex-direction: row; gap: 6px; overflow-x: auto; overflow-y: hidden;
                    padding: 10px 12px; border-right: none; border-bottom: 1px solid #e2e8f0; flex-shrink: 0;
                }
                body.dark-mode .srl-mm-nav { border-bottom-color: rgba(255,255,255,0.1); }
                .srl-mm-nav-title, .srl-nav-bar { display: none; }
                .srl-nav-item { width: auto; flex-shrink: 0; padding: 7px 11px; gap: 6px; }
                .srl-nav-txt { flex: none; }
                .srl-nav-count { width: auto; }
                .srl-nav-name { overflow: visible; }
                .srl-mm-main-head { padding: 12px 14px 8px; }
                .srl-mm-main-tools { width: 100%; }
                .srl-mm-search { flex: 1; width: auto; min-width: 0; }
                .srl-mm-scroll { padding: 2px 14px 18px; }
                .srl-mm-grid { grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); }
            }

            /* Điện thoại: cả bảng cuộn chung 1 khối, chỉ ghim tiêu đề và thanh Nhóm */
            @media (max-width: 760px) {
                .srl-mem-modal.srl-mm { display: block !important; overflow-x: hidden !important; overflow-x: clip !important; overflow-y: auto !important; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; scrollbar-width: none; }
                .srl-mm-head { position: sticky; top: 0; z-index: 30; background: inherit; height: 56px; box-sizing: border-box; padding: 8px 14px; align-items: center; }
                .srl-mm-head h3 { font-size: 16px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
                .srl-mm-head > div { min-width: 0; }
                .srl-mm-drawer { max-height: none; overflow: visible; }
                .srl-mm-body, .srl-mm-main { display: block; }
                .srl-mm-nav { position: sticky; top: 56px; z-index: 20; background: #f8fafc; }
                body.dark-mode .srl-mm-nav { background: #0f172a; }
                .srl-mm-scroll { overflow: visible; }
                .srl-mm-grid { grid-template-columns: repeat(auto-fill, minmax(168px, 1fr)); gap: 8px; }
                .srl-mc { padding: 8px; gap: 6px; }
                .srl-mc:hover { transform: none; }
                .srl-mc-preview { min-height: 56px; padding: 10px 2px; }
                .srl-mc-preview .ach-dimension.ach-honkai-logo.ach-hsr .srl-full-logo-img { height: 84px !important; margin: -24px auto !important; }
                #srlRevokeUserInput { flex: 1 1 0 !important; width: 0 !important; }
                #srlViewUserBtn { flex: 0 0 auto !important; width: auto !important; }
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
    let showingCelebration = null;   // popup đang hiển thị, để không xếp hàng trùng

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
        const isSame = q => q && q.type === entry.type && q.item.id === entry.item.id;
        if (isSame(showingCelebration) || celebrationQueue.some(isSame)) return;
        celebrationQueue.push(entry);
        if (!isCelebrating) {
            processNextCelebration();
        }
    }

    function processNextCelebration() {
        if (celebrationQueue.length === 0) {
            isCelebrating = false;
            showingCelebration = null;
            return;
        }

        isCelebrating = true;
        const current = celebrationQueue.shift();
        showingCelebration = current;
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
            : `<span class="srl-badge ${item.cssClass}">${tierIconHTML(item.icon)}<span>${item.name}</span></span>`;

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
            showingCelebration = null;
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
                : `<span class="srl-badge ${item.cssClass}">${tierIconHTML(item.icon)}<span>${item.name}</span></span>`)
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

        const fail = (title, message) => {
            showRedeemResultPopup({ success: false, title, message });
            return { ok: false };
        };

        const user = typeof firebase !== "undefined" && firebase.auth && firebase.firestore
            ? firebase.auth().currentUser : null;
        if (!user) {
            return fail("Bạn chưa đăng nhập", "Vui lòng đăng nhập để đổi mã. Mã chưa bị tính là đã dùng.");
        }

        const db = firebase.firestore();
        const userRef = db.collection("users").doc(user.uid);
        const codeRef = db.collection("rewardCodes").doc(cleanCode);
        const state = window.SRL_MEMBERSHIP;
        const achs = state ? state.achievements : evaluateAchievements({ admin: true, streak: 500 });
        const storageKey = `srl_seen_mem_${user.uid}`;
        let seenBefore;   // để trả lại nếu ghi thất bại

        const invalid = () => ({ error: ["Mã quà tặng không chính xác!",
            "Mã bạn vừa nhập không tồn tại hoặc đã hết hạn sử dụng. Vui lòng liên hệ Ban Quản Trị / Bộ phận Hỗ trợ Sổ Rèn Luyện để được cấp mã hợp lệ."] });

        let result;
        try {
            // Kiểm tra, cấp huy hiệu và tăng lượt dùng trong CÙNG một transaction
            result = await db.runTransaction(async tx => {
                const codeSnap = await tx.get(codeRef);
                const userSnap = await tx.get(userRef);
                const data = userSnap.exists ? userSnap.data() : {};

                let matched;
                if (codeSnap.exists) {
                    const d = codeSnap.data();
                    if (d.deleted === true || d.active === false
                        || (d.maxUses && Number(d.usedCount || 0) >= Number(d.maxUses))) return invalid();
                    if (d.expiresAt && serverMillis() > d.expiresAt) {
                        return { error: ["Mã đã hết hạn", "Mã quà tặng này đã quá hạn sử dụng."] };
                    }
                    if (d.giftedTo && d.giftedTo !== user.uid) {
                        return { error: ["Mã này không dành cho bạn",
                            "Mã quà tặng này được tặng riêng cho một tài khoản khác."] };
                    }
                    matched = { badgeId: d.badgeId, label: d.label || d.badgeId };
                } else {
                    matched = REWARD_CODES.find(c => c.code === cleanCode);
                    if (!matched) return invalid();
                }

                const usedCodes = Array.isArray(data.usedRewardCodes) ? data.usedRewardCodes : [];
                if (usedCodes.includes(cleanCode)) {
                    return { error: ["Mã quà tặng đã được sử dụng!",
                        `Tài khoản của bạn đã kích hoạt mã <strong>${cleanCode}</strong> trước đó rồi. Mỗi mã chỉ được đổi thưởng 1 lần.`] };
                }

                const targetAch = achs.find(a => a.id === matched.badgeId);
                const targetTier = TIERS.find(t => t.id === matched.badgeId);
                const bundleIds = resolveBundle(matched.badgeId, achs);
                if (!targetAch && !targetTier && !bundleIds?.length) {
                    return { error: ["Mã quà tặng không chính xác!",
                        "Phần thưởng gắn với mã này chưa được kích hoạt. Vui lòng liên hệ Ban Quản Trị để được hỗ trợ."] };
                }

                const revoked = data.revokedBadges || {};
                if ((bundleIds || [matched.badgeId]).every(id => revoked[id])) {
                    return { error: ["Huy hiệu đã bị thu hồi",
                        "Phần thưởng của mã này đã bị Ban Quản Trị thu hồi khỏi tài khoản của bạn. Mã chưa bị tính là đã dùng."] };
                }

                const updates = { usedRewardCodes: [...usedCodes, cleanCode] };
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

                // Đánh dấu "đã thấy" trước khi ghi để không hiện thêm hiệu ứng chúc mừng trùng
                try {
                    if (seenBefore === undefined) seenBefore = localStorage.getItem(storageKey);
                    const seen = JSON.parse(seenBefore) || { tierId: "member", tierIds: ["member"], achIds: [] };
                    if (targetAch && !seen.achIds.includes(targetAch.id)) seen.achIds.push(targetAch.id);
                    if (targetTier && !seen.tierIds.includes(targetTier.id)) seen.tierIds.push(targetTier.id);
                    (bundleIds || []).forEach(id => {
                        const list = TIERS.some(t => t.id === id) ? seen.tierIds : seen.achIds;
                        if (!list.includes(id)) list.push(id);
                    });
                    localStorage.setItem(storageKey, JSON.stringify(seen));
                } catch (_) {}

                Object.assign(updates, limitedUpdates(bundleIds || [matched.badgeId]));
                tx.set(userRef, updates, { merge: true });
                if (codeSnap.exists) {
                    tx.update(codeRef, { usedCount: firebase.firestore.FieldValue.increment(1) });
                }
                return { matched, targetAch, targetTier, bundleIds };
            });
        } catch (err) {
            console.warn("[Membership] Đổi mã thất bại:", err);
            try {
                if (seenBefore === null) localStorage.removeItem(storageKey);
                else if (seenBefore !== undefined) localStorage.setItem(storageKey, seenBefore);
            } catch (_) {}
            return fail("Chưa đổi được mã", "Không lưu được phần thưởng (lỗi mạng hoặc quyền truy cập). Mã chưa bị tính là đã dùng, vui lòng thử lại.");
        }

        if (result.error) return fail(...result.error);

        const { matched, targetAch, targetTier, bundleIds } = result;
        const rewardItem = targetAch || targetTier;
        await syncMembership(user);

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
    function calcAccountDays(createdAt) {
        if (!createdAt) return 0;
        const start = createdAt.toDate ? createdAt.toDate() : new Date(createdAt);
        return Math.max(0, Math.floor((Date.now() - start.getTime()) / 86400000));
    }

    // Sắp xếp học kỳ theo (năm học, học kỳ) đọc từ khóa dạng "HK1_2526" (xem semesterData)
    function sortedSemesters(semesters) {
        if (!semesters || typeof semesters !== "object") return [];
        const order = key => {
            const m = key.match(/^HK(\d)_(\d{4})$/i);
            return m ? Number(m[2]) * 10 + Number(m[1]) : 0;
        };
        return Object.keys(semesters)
            .sort((a, b) => order(a) - order(b))
            .map(key => semesters[key]);
    }

    function extractScoreStats(userData) {
        let maxScore = 0;
        let count90 = 0;
        let count95 = 0;
        let count100 = 0;
        let risingStar = false;

        const history = Array.isArray(userData.drlHistory) ? userData.drlHistory
                      : sortedSemesters(userData.semesters);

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

    function checkTodayEventBadges(existingEvents = {}, tetDays = []) {
        // Chưa xác minh được giờ máy chủ thì không cấp huy hiệu theo ngày
        const now = getVNNow();
        const curMonth = hasServerTime() ? now.getUTCMonth() + 1 : 0;
        const updated = { ...existingEvents };

        EVENT_BADGES.forEach(ev => {
            if (hasServerTime() && isEventOn(ev, getVNDateStr())) {
                updated[ev.id] = true;
            }
        });

        // Huy hiệu Tết Âm Lịch: cấp khi hôm nay (giờ Việt Nam) nằm trong mùng 1 -> mùng 7 Tết của năm đó
        const vnToday = getVNDateStr();
        TET_BADGES.forEach(t => {
            if (hasServerTime() && isInTetDays(t, vnToday, TET_REQUIRED_DAYS)) updated[t.id] = true;
        });

        // Huy hiệu Tết Âm Lịch LIMITED: chỉ cấp khi đã đăng nhập đủ 7 ngày, mùng 1 -> mùng 7 (giờ Việt Nam)
        TET_LIMITED_BADGES.forEach(t => {
            if (hasCompletedTet(t, tetDays)) updated[t.id] = true;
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
    // QUÀ ĐẦU THÁNG: lần đầu vào web trong tháng, tặng ngẫu nhiên 1 huy hiệu Nhóm Có Thời Hạn (PARTNER không nằm trong danh sách này).
    // users/{uid}.monthlyGift = { month: "YYYY-MM", id, at }. Transaction để 2 thiết bị mở cùng lúc chỉ nhận 1 lần.
    async function grantMonthlyBadge(db, userRef, month) {
        return db.runTransaction(async tx => {
            const snap = await tx.get(userRef);
            const data = snap.exists ? snap.data() : {};
            if (data.monthlyGift?.month >= month) return null;
            // Ưu tiên huy hiệu chưa bị thu hồi và đang không sở hữu
            const allowed = LIMITED_TIME_BADGES.filter(b => !data.revokedBadges?.[b.id]);
            const idle = allowed.filter(b => !(Number(data.limitedUntil?.[b.id] || 0) > serverMillis()));
            const pool = idle.length ? idle : allowed;
            if (!pool.length) return null;
            const badge = pool[Math.floor(Math.random() * pool.length)];
            const changes = { monthlyGift: { month, id: badge.id, at: serverMillis() }, ...limitedUpdates([badge.id]) };
            tx.set(userRef, changes, { merge: true });
            return { badge, changes };
        });
    }

    async function syncMembership(user) {
        if (!user || typeof firebase === "undefined" || !firebase.firestore) return;
        injectStyles();

        const db = firebase.firestore();
        const userRef = db.collection("users").doc(user.uid);
        try {
            await refreshServerTime(userRef);
            // Ngày lấy theo giờ máy chủ (giờ VN), phải đọc SAU khi đã đồng bộ giờ
            const today = getVNDateStr();
            const yesterday = addDaysToDateStr(today, -1);
            const snap = await userRef.get();
            const data = snap.exists ? snap.data() : {};

            // Chỉ tặng khi có giờ máy chủ, tránh chỉnh đồng hồ máy để nhận thêm
            const month = today.slice(0, 7);
            if (hasServerTime() && !(data.monthlyGift?.month >= month)) {
                try {
                    const gift = await grantMonthlyBadge(db, userRef, month);
                    if (gift) {
                        data.limitedUntil = { ...(data.limitedUntil || {}), ...gift.changes.limitedUntil };
                        data.monthlyGift = gift.changes.monthlyGift;
                        userRef.collection("notifications").doc(`monthly_${month}`).set({
                            type: "restore",
                            title: "🎁 Quà đầu tháng",
                            body: `Bạn nhận được huy hiệu ${gift.badge.title}, dùng trong ${gift.badge.days} ngày.`,
                            read: false,
                            createdAt: Date.now()
                        }).catch(err => console.warn("[Membership] Không gửi được thông báo quà tháng:", err));
                    }
                } catch (err) {
                    console.warn("[Membership] Không tặng được quà tháng:", err);
                }
            }

            const createdAt = data.createdAt || user.metadata?.creationTime || new Date().toISOString();
            let activeDays = Number(data.activeDays || 0);
            let streak = Number(data.streak || 0);
            const lastActiveDate = data.lastActiveDate || "";
            let isComeback = Boolean(data.comeback);

            // Chỉ tính ngày mới khi có giờ máy chủ; không có thì giữ nguyên số liệu cũ
            const isNewDay = hasServerTime() && today > lastActiveDate;

            if (lastActiveDate && isNewDay) {
                const diffDays = Math.floor((new Date(today) - new Date(lastActiveDate)) / 86400000);
                if (diffDays > 30) isComeback = true;
            }

            if (isNewDay) {
                activeDays += 1;
                streak = (lastActiveDate === yesterday) ? (streak + 1) : 1;
            }

            const isAdmin = ADMIN_UIDS.includes(user.uid) || (user.email && ADMIN_EMAILS.includes(user.email.toLowerCase()));
            // Night Owl: chỉ cần mở web từ 23h đến trước 4h (giờ Việt Nam, theo giờ máy chủ)
            const isNightOwl = Boolean(data.nightOwl) || (hasServerTime() && isNightHour());
            const isEarlyBird = Boolean(data.earlyBird) || (hasServerTime() && isEarlyHour());
            const isSv5t = Boolean(data.sv5tCompleted);
            // Gom lại các trường bị lưu sai tên "unlockedEvents.xxx" từ phiên bản cũ
            const brokenKeys = Object.keys(data).filter(k => k.startsWith("unlockedEvents."));
            const savedEvents = { ...(data.unlockedEvents || {}) };
            brokenKeys.forEach(k => {
                if (data[k] === true) savedEvents[k.slice("unlockedEvents.".length)] = true;
            });
            const tetDays = recordTetLoginDay(data.tetDays);
            const unlockedEvents = checkTodayEventBadges(savedEvents, tetDays);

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
                partnerUntil: partnerUntilFrom(user.metadata?.creationTime || createdAt),
                study: studyStats(data.activities),
                unlockedEvents,
                tetDays,
                keptBadges: { ...(data.keptBadges || {}) },
                tetPicks: data.tetPicks || {},
                tetLimitedPicks: data.tetLimitedPicks || {},
                revokedBadges: data.revokedBadges || {},
                limitedUntil: data.limitedUntil || {},
                viewGroups: data.viewGroups || {},
                usedRewardCodes: Array.isArray(data.usedRewardCodes) ? data.usedRewardCodes : []
            };

            const achievements = evaluateAchievements(stats);
            stats.hasAllBadges = isAdmin || hasAllRequiredBadges(achievements, stats);

            // Phần thưởng sưu tập / tổng hợp: đã đạt thì lưu lại để ghép sau đó không bị mất
            if (!isAdmin) {
                achievements.filter(a => a.autoKeep && a.unlocked && !unlockedEvents[a.id]).forEach(a => {
                    unlockedEvents[a.id] = true;
                    stats.keptBadges[a.id] = true;
                });
            }
            // Chỉ ghi các huy hiệu MỚI, tránh ghi đè làm sống lại huy hiệu vừa bị tiêu khi ghép
            const stored = data.unlockedEvents || {};
            const newEvents = Object.fromEntries(Object.entries(unlockedEvents).filter(([k, v]) => stored[k] !== v));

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
                ...(isNewDay ? { lastActiveDate: today } : {}),
                nightOwl: isNightOwl,
                earlyBird: isEarlyBird,
                comeback: isComeback,
                ...(Object.keys(newEvents).length ? { unlockedEvents: newEvents } : {}),
                ...(Object.keys(stats.keptBadges).length ? { keptBadges: stats.keptBadges } : {}),
                tetDays,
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
            scheduleStreakReminder(stats.streak);
            checkAndTriggerCelebration(user.uid, stats, currentTier, achievements);
            offerTetPick();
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
    // Theo dõi realtime collection rewardCodes: mã mới tạo / vừa được đổi hiện ngay, không cần mở lại bảng
    let stopCodesWatch = null;

    function unwatchRewardCodes() {
        if (stopCodesWatch) { stopCodesWatch(); stopCodesWatch = null; }
    }

    function loadAdminRewardCodesList(containerEl) {
        unwatchRewardCodes();
        if (!containerEl) return;
        if (typeof firebase === "undefined" || !firebase.firestore) {
            renderAdminRewardCodes(containerEl, null);
            return;
        }
        containerEl.innerHTML = `<div style="font-size:11.5px; color:#64748b; text-align:center; padding:8px;">Đang tải danh sách mã...</div>`;
        stopCodesWatch = firebase.firestore().collection("rewardCodes").limit(100).onSnapshot(snap => {
            // Bảng đã đóng hoặc đã vẽ lại thì ngừng theo dõi
            if (!containerEl.isConnected) { unwatchRewardCodes(); return; }
            const scrollTop = containerEl.scrollTop;
            renderAdminRewardCodes(containerEl, snap);
            containerEl.scrollTop = scrollTop;
        }, err => {
            console.warn("[AdminCodes] Không thể tải rewardCodes:", err);
            renderAdminRewardCodes(containerEl, null);
        });
    }

    function renderAdminRewardCodes(containerEl, snap) {
        const firestoreMap = new Map();
        const dynamicItems = [];

        snap?.forEach(doc => {
            const data = { code: doc.id, ...doc.data() };
            firestoreMap.set(doc.id, data);
            if (!REWARD_CODES.some(rc => rc.code === doc.id) && data.deleted !== true) {
                dynamicItems.push({ ...data, isDynamic: true });
            }
        });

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
                            Trạng thái: <strong>${isActive ? "Đang hoạt động" : "Tạm khóa"}</strong> • Đã dùng: <strong>${usageText}</strong>${item.expiresAt ? ` • ${serverMillis() > item.expiresAt ? "Đã hết hạn" : "Hạn " + new Date(item.expiresAt).toLocaleString("vi-VN")}` : ""}
                        </div>
                    </div>
                    <div style="display:flex; align-items:center; gap:4px; flex-shrink:0;">
                        <button type="button" class="srl-mini-act" data-send-code="${item.code}" data-label="${item.label || item.badgeId}" title="Tặng mã cho người dùng">
                            <i class="fas fa-paper-plane"></i>
                        </button>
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

        containerEl.querySelectorAll("[data-send-code]").forEach(btn => {
            const code = btn.getAttribute("data-send-code");
            const label = btn.getAttribute("data-label");
            btn.onclick = () => chooseGiftMethod(`Tặng mã ${code}`,
                () => sendCodeToUser(code, label),
                () => showQrPopup(code, label));
        });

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
                        logAdmin(nextActive ? "Mở mã" : "Tạm khóa mã", c, label);
                    } catch (err) {
                        console.error("[AdminCodes] Lỗi cập nhật trạng thái mã:", err);
                        alert("Không thể cập nhật trạng thái mã. Vui lòng kiểm tra quyền ghi Firestore cho collection rewardCodes.");
                    }
                }
            };
        });

        containerEl.querySelectorAll("[data-delete-code]").forEach(btn => {
            const logDelete = () => logAdmin("Xóa mã", btn.getAttribute("data-delete-code"), "");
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
                        logDelete();
                    } catch (err) {
                        console.error("[AdminCodes] Lỗi xóa mã:", err);
                        alert("Không thể xóa mã code. Vui lòng kiểm tra quyền ghi Firestore cho collection rewardCodes.");
                    }
                }
            };
        });
    }

    // 9B-QR. MÃ QR ĐỔI THƯỞNG: QR chứa link SITE_URL?redeem=MÃ, quét bằng camera điện thoại là mở web để nhận
    const SITE_URL = "https://kazu-2910.github.io/CTUS_ER/";
    const QR_LIB_URL = "https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js";
    const PENDING_REDEEM_KEY = "srl_pending_redeem";
    let qrLibPromise = null;

    const buildRedeemLink = code => `${SITE_URL}?redeem=${encodeURIComponent(code)}`;
    const escapeText = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

    function loadQrLib() {
        if (typeof window.qrcode === "function") return Promise.resolve();
        if (!qrLibPromise) {
            qrLibPromise = new Promise((resolve, reject) => {
                const el = document.createElement("script");
                el.src = QR_LIB_URL;
                el.onload = resolve;
                el.onerror = () => { qrLibPromise = null; el.remove(); reject(new Error("Không tải được thư viện QR, hãy kiểm tra mạng.")); };
                document.head.appendChild(el);
            });
        }
        return qrLibPromise;
    }

    // Vẽ thẻ QR (tên phần thưởng + QR + mã) ra canvas để hiển thị và tải ảnh
    function drawQrCard(code, label) {
        const qr = window.qrcode(0, "M");
        qr.addData(buildRedeemLink(code));
        qr.make();
        const count = qr.getModuleCount();
        const cell = Math.floor(520 / count);
        const size = cell * count;
        const canvas = document.createElement("canvas");
        canvas.width = 640; canvas.height = 800;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.textAlign = "center";
        ctx.fillStyle = "#0f172a";
        ctx.font = "bold 30px sans-serif";
        ctx.fillText("SỔ RÈN LUYỆN • QUÀ TẶNG", 320, 58);
        ctx.font = "26px sans-serif";
        ctx.fillText(String(label), 320, 104, 580);
        const left = Math.round((640 - size) / 2), top = 140;
        for (let r = 0; r < count; r++) {
            for (let c = 0; c < count; c++) {
                if (qr.isDark(r, c)) ctx.fillRect(left + c * cell, top + r * cell, cell, cell);
            }
        }
        ctx.font = "bold 44px monospace";
        ctx.fillText(code, 320, 720);
        ctx.font = "20px sans-serif";
        ctx.fillStyle = "#475569";
        ctx.fillText("Quét bằng camera điện thoại để nhận", 320, 764);
        return canvas;
    }

    // Popup dùng chung: các nút trong buttons = [{ text, onClick }], bấm ra ngoài để đóng
    function openGiftDialog(bodyHTML, buttons) {
        injectStyles();
        document.getElementById("srl-qr-overlay")?.remove();
        const overlay = document.createElement("div");
        overlay.id = "srl-qr-overlay";
        overlay.className = "srl-celeb-overlay";
        overlay.style.zIndex = "2147483647";
        overlay.innerHTML = `<div class="srl-celeb-card" style="max-height:92vh; overflow-y:auto;">${bodyHTML}<div data-btns></div></div>`;
        buttons.forEach(b => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "srl-celeb-btn";
            btn.style.cssText = "display:block; width:100%; margin-top:10px;";
            btn.textContent = b.text;
            btn.onclick = () => b.onClick(btn, () => overlay.remove());
            overlay.querySelector("[data-btns]").appendChild(btn);
        });
        overlay.onclick = e => { if (e.target === overlay) overlay.remove(); };
        document.body.appendChild(overlay);
        return overlay;
    }

    async function showQrPopup(code, label) {
        try {
            await loadQrLib();
        } catch (err) {
            alert(err.message);
            return;
        }
        const image = drawQrCard(code, label).toDataURL("image/png");
        openGiftDialog(`<img src="${image}" alt="Mã QR ${escapeText(code)}" style="width:100%; border-radius:14px;">`, [
            { text: "Tải ảnh QR", onClick: () => downloadImage(drawQrCard(code, label), `qr_${code}.png`) },
            { text: "Sao chép link", onClick: async btn => {
                const link = buildRedeemLink(code);
                try {
                    await navigator.clipboard.writeText(link);
                    btn.textContent = "Đã sao chép";
                } catch (_) {
                    prompt("Sao chép link:", link);
                }
            } },
            { text: "Đóng", onClick: (_, close) => close() }
        ]);
    }

    // Hỏi Admin muốn đưa mã đi bằng cách nào
    function chooseGiftMethod(title, onSend, onQr) {
        openGiftDialog(`<h3 style="font-size:17px; font-weight:900;">${escapeText(title)}</h3>`, [
            { text: "📨 Gửi code", onClick: (_, close) => { close(); onSend(); } },
            { text: "🔳 Mã QR", onClick: (_, close) => { close(); onQr(); } },
            { text: "Hủy", onClick: (_, close) => close() }
        ]);
    }

    // Gửi mã (tạo ở bảng quản lý mã) vào chuông thông báo của một người dùng
    async function sendCodeToUser(code, label) {
        const keyword = (prompt(`Tặng mã ${code} cho ai? Nhập email, MSSV hoặc UID:`) || "").trim();
        if (!keyword) return;
        try {
            const snap = await findUserDoc(keyword);
            if (!snap || !snap.exists) { alert("Không tìm thấy tài khoản này."); return; }
            const who = snap.data().fullName || snap.data().email || snap.id;
            if (!confirm(`Gửi mã ${code} cho ${who}?`)) return;
            await sendUserNotice(snap.ref, {
                type: "gift",
                title: "🎁 Bạn được tặng mã thưởng",
                body: `Ban Quản Trị tặng bạn mã đổi "${label}".`,
                code
            });
            alert(`Đã gửi mã cho ${who}.`);
        } catch (err) {
            console.error("[AdminCodes] Lỗi gửi mã:", err);
            alert(`Không gửi được: ${err.message}`);
        }
    }

    // Người dùng mở link từ QR: nhớ mã (30 phút, đề phòng phải đăng nhập trước) và xóa khỏi thanh địa chỉ
    function capturePendingRedeem() {
        const url = new URL(window.location.href);
        const code = (url.searchParams.get("redeem") || "").trim().toUpperCase();
        if (!code) return;
        url.searchParams.delete("redeem");
        window.history.replaceState(null, "", url.toString());
        if (/^[A-Z0-9]{8}$/.test(code)) {
            localStorage.setItem(PENDING_REDEEM_KEY, JSON.stringify({ code, at: Date.now() }));
        }
    }

    function getPendingRedeem() {
        try {
            const p = JSON.parse(localStorage.getItem(PENDING_REDEEM_KEY));
            if (p && Date.now() - p.at < 30 * 60000) return p.code;
        } catch (_) {}
        localStorage.removeItem(PENDING_REDEEM_KEY);
        return "";
    }

    // Đã đăng nhập thì hỏi xác nhận rồi mới đổi mã; chưa đăng nhập thì nhắc đăng nhập
    function promptPendingRedeem(user) {
        const code = getPendingRedeem();
        if (!code) return;
        const heading = `<h3 style="font-size:19px; font-weight:900;">🎁 Bạn có một phần quà</h3>`;
        if (!user) {
            openGiftDialog(`${heading}<p style="margin-top:8px;">Hãy đăng nhập để nhận mã <strong>${code}</strong>.</p>`,
                [{ text: "Đã hiểu", onClick: (_, close) => close() }]);
            return;
        }
        openGiftDialog(`${heading}<p style="margin-top:8px;">Nhận mã <strong>${code}</strong> vào tài khoản <strong>${escapeText(user.email)}</strong>?</p>`, [
            { text: "Nhận quà", onClick: async (btn, close) => {
                btn.disabled = true;
                localStorage.removeItem(PENDING_REDEEM_KEY);
                close();
                await redeemRewardCode(code);
            } },
            { text: "Bỏ qua", onClick: (_, close) => { localStorage.removeItem(PENDING_REDEEM_KEY); close(); } }
        ]);
    }

    // 9B-SCAN. QUÉT QR BẰNG CAMERA (hoặc chọn ảnh QR) ngay trong bảng huy hiệu
    const JSQR_URL = "https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js";
    let jsQrPromise = null;
    let closeScanner = null;

    function loadJsQr() {
        if (typeof window.jsQR === "function") return Promise.resolve();
        if (!jsQrPromise) {
            jsQrPromise = new Promise((resolve, reject) => {
                const el = document.createElement("script");
                el.src = JSQR_URL;
                el.onload = resolve;
                el.onerror = () => { jsQrPromise = null; el.remove(); reject(new Error("Không tải được thư viện quét QR, hãy kiểm tra mạng.")); };
                document.head.appendChild(el);
            });
        }
        return jsQrPromise;
    }

    // Nhận cả link ?redeem=MÃ lẫn QR chỉ chứa đúng 8 ký tự
    function parseRedeemCode(text) {
        let raw = String(text || "").trim();
        try { raw = new URL(raw).searchParams.get("redeem") || ""; } catch (_) {}
        raw = raw.toUpperCase();
        return /^[A-Z0-9]{8}$/.test(raw) ? raw : "";
    }

    // Đọc QR từ một khung hình video hoặc một ảnh
    function decodeQr(source, width, height, canvas) {
        const scale = Math.min(1, 1000 / Math.max(width, height));
        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(height * scale);
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
        return window.jsQR(ctx.getImageData(0, 0, canvas.width, canvas.height).data, canvas.width, canvas.height)?.data || "";
    }

    async function openQrScanner(onCode) {
        try {
            await loadJsQr();
        } catch (err) {
            alert(err.message);
            return;
        }
        closeScanner?.();

        let stream = null, timer = null, closed = false;
        const canvas = document.createElement("canvas");
        const stop = () => {
            closed = true;
            clearTimeout(timer);
            stream?.getTracks().forEach(t => t.stop());   // tắt đèn camera
        };
        const overlay = openGiftDialog(`
            <h3 style="font-size:17px; font-weight:900;">Quét mã QR</h3>
            <video data-video playsinline muted style="width:100%; aspect-ratio:1; object-fit:cover; border-radius:14px; background:#000; margin-top:12px;"></video>
            <p data-status style="margin-top:8px; font-size:13px; color:#cbd5e1;">Đang mở camera...</p>
            <input type="file" accept="image/*" data-file hidden>`, [
            { text: "Chọn ảnh QR", onClick: () => overlay.querySelector("[data-file]").click() },
            { text: "Đóng", onClick: () => finish() }
        ]);
        const video = overlay.querySelector("[data-video]");
        const status = overlay.querySelector("[data-status]");
        const finish = () => { stop(); overlay.remove(); closeScanner = null; };
        closeScanner = finish;
        overlay.onclick = e => { if (e.target === overlay) finish(); };

        const accept = text => {
            if (!text) return false;
            const code = parseRedeemCode(text);
            if (!code) { status.textContent = "Mã QR này không phải mã quà tặng."; return false; }
            finish();
            onCode(code);
            return true;
        };

        overlay.querySelector("[data-file]").onchange = e => {
            const file = e.target.files[0];
            e.target.value = "";
            if (!file) return;
            const url = URL.createObjectURL(file);
            const img = new Image();
            img.onload = () => {
                const text = decodeQr(img, img.naturalWidth, img.naturalHeight, canvas);
                URL.revokeObjectURL(url);
                if (!text) status.textContent = "Không tìm thấy mã QR trong ảnh.";
                else if (!closed) accept(text);
            };
            img.onerror = () => { URL.revokeObjectURL(url); status.textContent = "Không đọc được ảnh này."; };
            img.src = url;
        };

        const scan = () => {
            // Popup bị đóng từ chỗ khác thì cũng phải tắt camera
            if (closed || !overlay.isConnected) { stop(); return; }
            if (video.readyState >= 2 && accept(decodeQr(video, video.videoWidth, video.videoHeight, canvas))) return;
            timer = setTimeout(scan, 200);
        };

        try {
            const media = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
            if (closed || !overlay.isConnected) { media.getTracks().forEach(t => t.stop()); return; }
            stream = media;
            video.srcObject = media;
            await video.play();
            status.textContent = "Đưa mã QR vào giữa khung.";
            scan();
        } catch (err) {
            console.warn("[Membership] Không mở được camera:", err);
            video.style.display = "none";
            status.textContent = "Không mở được camera (chưa cấp quyền?). Bạn có thể chọn ảnh QR.";
        }
    }

    // Gửi thông báo vào chuông của một người dùng (chỉ Admin ghi được theo Rules)
    function sendUserNotice(userRef, notice) {
        return userRef.collection("notifications").add({ ...notice, read: false, createdAt: Date.now() });
    }

    // Ảnh huy hiệu PARTNER (đã xóa nền), nhúng sẵn nên không cần tải thêm file
    const PARTNER_IMG = "data:image/webp;base64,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";

    // ===== 9E. PARTNER + HUY HIỆU HỌC TẬP =====
    // PARTNER: cấp khi tạo tài khoản, chỉ giữ 1 tháng rồi tự thu hồi
    function partnerUntilFrom(createdAt) {
        const d = new Date(createdAt || "");
        if (Number.isNaN(d.getTime())) return 0;
        const day = d.getUTCDate();
        d.setUTCDate(1);
        d.setUTCMonth(d.getUTCMonth() + 1);
        const lastDay = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
        d.setUTCDate(Math.min(day, lastDay));   // 31/01 -> 28/02, không tràn sang tháng 3
        return d.getTime();
    }

    const CRITERIA_MAX = { I: 20, II: 25, III: 20, IV: 15, V: 20 };
    const hasProof = a => Boolean(a.proofImg || a.proofImgRef);

    // Điểm từng tiêu chí của một học kỳ (cùng mức trần với trang Tổng quan)
    function scoreSemester(list) {
        const byCriteria = { I: 0, II: 0, III: 0, IV: 0, V: 0 };
        const used = {};
        for (let i = list.length - 1; i >= 0; i--) {
            const a = list[i];
            if (!(a.criteria in byCriteria)) continue;
            let pts = Number(a.points) || 0;
            let key = "", max = 0;
            if (a.criteria === "I" && a.l1 === "a" && a.l2 === "a1") { key = "Ia1"; max = 6; }
            else if (a.criteria === "I" && a.l1 === "b" && a.l2 === "b1") { key = "Ib1"; max = 6; }
            else if (a.criteria === "II" && a.l1 === "a") { key = "IIa"; max = 15; }
            else if (a.criteria === "III" && a.l1 === "a") { key = "IIIa"; max = 12; }
            else if (a.criteria === "IV" && a.l1 === "a") { key = "IVa"; max = 8; }
            else if (a.criteria === "V" && a.l1 === "b") { key = "Vb"; max = 12; }
            else if (a.criteria === "IV" && a.l1 === "b" && (a.l3 == 0 || String(a.criteriaName || a.name || "").includes("Tham gia đội"))) { key = "IVb"; max = 10; }
            else if (a.criteria === "II" && a.l1 === "b") { key = `IIb_${a.l3}`; max = a.l3 == 2 ? 5 : 8; }
            else if (a.criteria === "III" && a.l1 === "c") { key = "IIIc"; max = 6; }
            if (key && pts > 0) {
                pts = Math.min(pts, Math.max(0, max - (used[key] || 0)));
                used[key] = (used[key] || 0) + pts;
            }
            if (pts > 0) pts = Math.min(pts, Math.max(0, CRITERIA_MAX[a.criteria] - byCriteria[a.criteria]));
            byCriteria[a.criteria] += pts;
        }
        return { byCriteria, total: Math.min(100, Object.values(byCriteria).reduce((s, v) => s + v, 0)) };
    }

    // Số liệu học tập dùng cho 9 huy hiệu
    function studyStats(activities) {
        const list = Array.isArray(activities) ? activities.filter(Boolean) : [];
        const dated = list.filter(a => a.date);
        const semesters = typeof semesterData !== "undefined" ? Object.values(semesterData) : [];
        const best = { I: 0, II: 0, III: 0, IV: 0, V: 0 };
        let run = 0, bestRun = 0, proofSemester = false;
        semesters.forEach(sem => {
            const inSem = dated.filter(a => a.date >= sem.start && a.date <= sem.end);
            if (inSem.length >= 5 && inSem.every(hasProof)) proofSemester = true;
            if (!inSem.length) { run = 0; return; }
            // Hoạt động không ghi ngày được tính cho mọi học kỳ, giống trang Tổng quan
            const score = scoreSemester(list.filter(a => !a.date || inSem.includes(a)));
            Object.keys(best).forEach(k => { best[k] = Math.max(best[k], score.byCriteria[k]); });
            run = score.total >= 90 ? run + 1 : 0;
            bestRun = Math.max(bestRun, run);
        });
        return {
            dated: dated.length,
            proofs: list.filter(hasProof).length,
            months: new Set(dated.map(a => String(a.date).slice(5, 7))).size,
            proofSemester,
            best,
            excellentRun: bestRun
        };
    }

    function buildStudyBadges(s, isAdmin, manual) {
        const st = s.study || studyStats([]);
        const make = (id, title, icon, desc, have, need) => ({
            id, group: "Nhóm Thành Tựu", title, badgeText: title, icon,
            cssClass: "ach-study", desc, autoKeep: true,
            progress: { have: Math.min(have, need), need },
            unlocked: isAdmin || Boolean(manual[id]) || have >= need
        });
        return [
            make("study_first_step", "FIRST STEP", "fa-shoe-prints", "Thêm hoạt động đầu tiên (có ghi ngày).", st.dated, 1),
            make("study_collector", "COLLECTOR", "fa-images", "Đính kèm 10 ảnh minh chứng.", st.proofs, 10),
            make("study_proof_master", "PROOF MASTER", "fa-file-circle-check", "Một học kỳ có từ 5 hoạt động và tất cả đều có minh chứng.", st.proofSemester ? 1 : 0, 1),
            ...["I", "II", "III", "IV", "V"].map(k => make(`study_perfect_${k.toLowerCase()}`, `PERFECT ${k}`, "fa-bullseye", `Đạt tối đa tiêu chí ${k} trong một học kỳ.`, st.best[k], CRITERIA_MAX[k])),
            make("study_excellent", "EXCELLENT", "fa-trophy", "ĐRL từ 90 điểm trong 2 học kỳ liên tiếp.", st.excellentRun, 2),
            make("study_planner", "PLANNER", "fa-calendar-check", "Có hoạt động ở đủ 12 tháng.", st.months, 12)
        ];
    }

    const activitySignature = data => JSON.stringify((data.activities || []).map(a => [a.date, a.points, a.criteria, hasProof(a)]));

    // ===== 9F. NHẮC GIỮ STREAK (chỉ trên app Capacitor) =====
    const STREAK_NOTICE_ID = 1999000001;
    async function scheduleStreakReminder(streak) {
        const notifier = window.Capacitor?.isNativePlatform?.() && window.Capacitor.Plugins?.LocalNotifications;
        if (!notifier) return;
        try {
            await notifier.cancel({ notifications: [{ id: STREAK_NOTICE_ID }] });
            if (!streak) return;
            let perm = await notifier.checkPermissions();
            if (perm.display === "prompt") perm = await notifier.requestPermissions();
            if (perm.display !== "granted") return;
            const at = new Date();
            at.setDate(at.getDate() + 1);
            at.setHours(19, 0, 0, 0);
            await notifier.schedule({ notifications: [{
                id: STREAK_NOTICE_ID,
                title: "🔥 Đừng để mất chuỗi!",
                body: `Bạn đang có chuỗi ${streak} ngày. Mở Sổ Rèn Luyện trước 0h để giữ nhé.`,
                schedule: { at, allowWhileIdle: true }
            }] });
        } catch (err) {
            console.warn("[Membership] Không đặt được nhắc streak:", err);
        }
    }

    // ===== 9G. LỊCH SỬ THAO TÁC ADMIN =====
    async function logAdmin(action, target, detail) {
        try {
            await firebase.firestore().collection("adminLogs").add({
                action, target: String(target || ""), detail: String(detail || ""),
                at: serverMillis(), by: firebase.auth().currentUser.email || ""
            });
        } catch (err) {
            console.warn("[Membership] Không ghi được lịch sử:", err);
        }
    }

    async function loadAdminLogs(panel) {
        const list = panel?.querySelector("[data-log-list]");
        if (!list) return;
        list.textContent = "Đang tải...";
        try {
            const res = await firebase.firestore().collection("adminLogs").orderBy("at", "desc").limit(50).get();
            list.innerHTML = res.empty ? "Chưa có thao tác nào." : "";
            res.forEach(doc => {
                const d = doc.data();
                const row = document.createElement("div");
                row.style.cssText = "padding:8px 0; border-top:1px solid rgba(148,163,184,0.35); overflow-wrap:anywhere;";
                row.innerHTML = `<strong>${escapeText(d.action)}</strong> • ${escapeText(d.target)}${d.detail ? `<br>${escapeText(d.detail)}` : ""}<br><span style="opacity:.7;">${new Date(d.at).toLocaleString("vi-VN")} • ${escapeText(d.by)}</span>`;
                list.appendChild(row);
            });
        } catch (err) {
            list.textContent = `Không tải được lịch sử: ${err.message}`;
        }
    }

    // ===== 9H. LƯU ẢNH (dùng cho mã QR) =====
    function downloadImage(canvas, fileName) {
        canvas.toBlob(blob => {
            // Trang chính có sẵn hàm lưu / chia sẻ chạy được cả trong app
            if (typeof saveOrShareFile === "function") { saveOrShareFile(blob, fileName); return; }
            const a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(a.href), 2000);
        }, "image/png");
    }

    // 9D. KHÓA TÀI KHOẢN VI PHẠM: users/{uid}.locked = { active, reason, at, by, until }; until = 0 là vĩnh viễn
    let stopLockWatch = null;
    let lockTimer = null;

    const serverMillis = () => getVNNow().getTime() - 7 * 3600000;
    const isLockActive = info => Boolean(info?.active) && (!info.until || serverMillis() < info.until);
    const lockUntilText = until => until
        ? `đến ${new Date(until).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}`
        : "vĩnh viễn";

    const isAdminAccount = (uid, email) => ADMIN_UIDS.includes(uid) || ADMIN_EMAILS.includes(String(email || "").toLowerCase());

    function showLockScreen(info) {
        injectStyles();
        let screen = document.getElementById("srl-lock-screen");
        if (!screen) {
            screen = document.createElement("div");
            screen.id = "srl-lock-screen";
            screen.className = "srl-celeb-overlay";
            screen.style.cssText = "z-index:2147483647; background:#0f172a;";
            document.body.appendChild(screen);
        }
        screen.innerHTML = `
            <div class="srl-celeb-card">
                <div style="font-size:46px;">🔒</div>
                <h3 style="font-size:19px; font-weight:900; margin-top:8px;">Tài khoản đã bị khóa</h3>
                <p style="margin-top:10px;">Lý do: <strong>${escapeText(info.reason || "Vi phạm quy định")}</strong></p>
                <p style="margin-top:6px;">Thời hạn: <strong>${lockUntilText(info.until)}</strong></p>
                <p style="margin:8px 0 16px; font-size:13px; color:#cbd5e1;">Liên hệ Ban Quản Trị để được giải quyết trong thời gian sớm nhất.</p>
                <button type="button" class="srl-celeb-btn" style="width:100%;">Đăng xuất</button>
            </div>`;
        screen.querySelector("button").onclick = async () => {
            await firebase.auth().signOut();
            location.reload();
        };
    }

    // Theo dõi realtime: đang dùng mà bị khóa thì chặn ngay, được mở khóa thì gỡ màn chặn
    function watchAccountLock(user) {
        if (stopLockWatch) { stopLockWatch(); stopLockWatch = null; }
        clearInterval(lockTimer);
        document.getElementById("srl-lock-screen")?.remove();
        if (!user || isAdminAccount(user.uid, user.email) || !firebase.firestore) return;
        stopLockWatch = firebase.firestore().collection("users").doc(user.uid).onSnapshot(snap => {
            const info = snap.data()?.locked;
            clearInterval(lockTimer);
            const apply = () => {
                if (isLockActive(info)) {
                    if (!document.getElementById("srl-lock-screen")) showLockScreen(info);
                } else {
                    document.getElementById("srl-lock-screen")?.remove();
                    clearInterval(lockTimer);
                }
            };
            document.getElementById("srl-lock-screen")?.remove();
            // Khóa có thời hạn thì tự mở khi đến giờ
            if (info?.active && info.until) lockTimer = setInterval(apply, 15000);
            apply();
        }, err => console.warn("[Membership] Không kiểm tra được trạng thái khóa:", err));
    }

    async function setAccountLock(ref, reason, until = 0) {
        await ref.set({
            locked: reason === null
                ? firebase.firestore.FieldValue.delete()
                : { active: true, reason, at: Date.now(), by: firebase.auth().currentUser.email || "", until }
        }, { merge: true });
    }

    // Ngăn "Khóa TK" trong bảng Admin: khóa theo email / MSSV / UID và danh sách đang bị khóa
    function setupLockPanel(panel) {
        if (!panel) return;
        const keyInput = panel.querySelector("[data-lock-key]");
        const reasonInput = panel.querySelector("[data-lock-reason]");
        const lockBtn = panel.querySelector("[data-lock-btn]");
        const durationSelect = panel.querySelector("[data-lock-duration]");
        const untilInput = panel.querySelector("[data-lock-until]");
        durationSelect.onchange = () => { untilInput.hidden = durationSelect.value !== "custom"; };
        const list = panel.querySelector("[data-lock-list]");
        const nameOf = snap => snap.data().fullName || snap.data().displayName || snap.data().email || snap.id;

        const loadList = async () => {
            list.textContent = "Đang tải...";
            try {
                const res = await firebase.firestore().collection("users").where("locked.active", "==", true).get();
                const docs = res.docs.filter(doc => isLockActive(doc.data().locked));
                list.innerHTML = docs.length ? "" : "Chưa có tài khoản nào bị khóa.";
                docs.forEach(doc => {
                    const row = document.createElement("div");
                    row.style.cssText = "display:flex; gap:8px; align-items:center; justify-content:space-between; padding:8px 0; border-top:1px solid rgba(148,163,184,0.35);";
                    row.innerHTML = `<div style="min-width:0; overflow-wrap:anywhere;"><strong>${escapeText(nameOf(doc))}</strong><br>${escapeText(doc.data().email)}<br>Lý do: ${escapeText(doc.data().locked.reason)}<br>Thời hạn: ${lockUntilText(doc.data().locked.until)}</div>
                        <button type="button" class="srl-mm-admin-btn" style="flex-shrink:0;">Mở khóa</button>`;
                    row.querySelector("button").onclick = async () => {
                        if (!confirm(`Mở khóa tài khoản ${nameOf(doc)}?`)) return;
                        try {
                            await setAccountLock(doc.ref, null);
                            logAdmin("Mở khóa", doc.data().email || doc.id, "");
                            await loadList();
                        } catch (err) {
                            alert(`Không mở khóa được: ${err.message}`);
                        }
                    };
                    list.appendChild(row);
                });
            } catch (err) {
                list.textContent = `Không tải được danh sách: ${err.message}`;
            }
        };

        lockBtn.onclick = async () => {
            const keyword = keyInput.value.trim();
            const reason = reasonInput.value.trim();
            if (!keyword || !reason) { alert("Nhập tài khoản và lý do khóa."); return; }
            const choice = durationSelect.value;
            // datetime-local không kèm múi giờ nên gắn giờ Việt Nam
            const customUntil = choice === "custom" ? Date.parse(untilInput.value + "+07:00") : 0;
            if (choice === "custom" && !(customUntil > serverMillis())) { alert("Chọn thời điểm mở khóa ở tương lai."); return; }
            lockBtn.disabled = true;
            try {
                const snap = await findUserDoc(keyword);
                if (!snap || !snap.exists) { alert("Không tìm thấy tài khoản này."); return; }
                if (snap.data().isAdmin || isAdminAccount(snap.id, snap.data().email)) { alert("Không thể khóa tài khoản Admin."); return; }
                const until = choice === "custom" ? customUntil : (Number(choice) ? serverMillis() + Number(choice) * 3600000 : 0);
                if (!confirm(`Khóa tài khoản ${nameOf(snap)} (${snap.data().email || snap.id}) ${lockUntilText(until)}?`)) return;
                await setAccountLock(snap.ref, reason, until);
                logAdmin("Khóa tài khoản", snap.data().email || snap.id, `${reason} (${lockUntilText(until)})`);
                keyInput.value = "";
                reasonInput.value = "";
                await loadList();
            } catch (err) {
                alert(`Không khóa được: ${err.message}`);
            } finally {
                lockBtn.disabled = false;
            }
        };
        loadList();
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
            partnerUntil: partnerUntilFrom(data.createdAt),
            study: studyStats(data.activities),
            unlockedEvents,
            tetDays: Array.isArray(data.tetDays) ? data.tetDays : [],
            keptBadges: data.keptBadges || {},
            revokedBadges: data.revokedBadges || {},
            limitedUntil: data.limitedUntil || {}
        };
        const achievements = evaluateAchievements(stats);
        stats.hasAllBadges = stats.admin || hasAllRequiredBadges(achievements, stats);
        return [
            ...achievements.map(a => ({
                id: a.id, title: a.title, group: a.group, owned: a.unlocked,
                revoked: Boolean(stats.revokedBadges[a.id]),
                pillHTML: `<span class="ach-pill ${a.cssClass}${a.fullImage ? " is-full-img" : ""}">${renderBadgeContent(a, a.badgeText)}</span>`
            })),
            ...TIERS.map(t => ({
                id: t.id, title: `Hạng ${t.name}`, group: TIER_GROUP, owned: hasTier(t, stats),
                revoked: Boolean(stats.revokedBadges[t.id]),
                pillHTML: `<span class="srl-badge ${t.cssClass}">${tierIconHTML(t.icon)}<span>${t.name}</span></span>`
            }))
        ];
    }

    // Bảng huy hiệu của một người: đang có = "Thu hồi", đã thu hồi = "Khôi phục", còn lại = "Chưa nhận"
    function openRevokeBoard(firstSnap) {
        document.getElementById("srl-revoke-board")?.remove();
        const ref = firstSnap.ref;
        const uid = firstSnap.id;
        const me = firebase.auth().currentUser;
        const isMe = Boolean(me) && uid === me.uid;
        let data = firstSnap.data();
        let items = [];
        let filter = "all";
        let query = "";
        let group = "";
        let busy = false;
        let changed = false;

        const normalize = v => String(v || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
        const email = data.email || (isMe ? me.email : "");
        const name = data.fullName || data.displayName || (isMe ? me.displayName : "") || email || "(chưa có tên)";

        const board = document.createElement("div");
        board.id = "srl-revoke-board";
        board.className = "srl-mem-backdrop";
        board.innerHTML = `
            <div class="srl-mem-modal srl-mm">
                <div class="srl-mm-head">
                    <div>
                        <h3>Thu Hồi: ${escapeHTML(name)}${isMe ? " (bạn)" : ""}</h3>
                        <div class="srl-mm-sub">MSSV: ${escapeHTML(data.mssv || data.studentId || "chưa có")} | Email: ${escapeHTML(email || "chưa có")} | UID: ${escapeHTML(uid)}</div>
                    </div>
                    <button type="button" class="srl-mm-close" data-close aria-label="Đóng">&times;</button>
                </div>
                <div class="srl-mm-top">
                    <div class="srl-mm-tools">
                        <button type="button" class="srl-mm-admin-btn" data-bulk="revoke-group">Thu hồi cả nhóm</button>
                        <button type="button" class="srl-mm-admin-btn" data-bulk="restore-group">Khôi phục cả nhóm</button>
                        <button type="button" class="srl-mm-admin-btn" data-bulk="revoke-all">Thu hồi tất cả</button>
                        <button type="button" class="srl-mm-admin-btn" data-bulk="restore-all">Khôi phục tất cả</button>
                        <span data-status style="font-size:12px; font-weight:700; color:#64748b;"></span>
                    </div>
                </div>
                <div class="srl-mm-body">
                    <nav class="srl-mm-nav" data-nav-box></nav>
                    <section class="srl-mm-main">
                        <div class="srl-mm-main-head">
                            <div class="srl-mm-main-titles"><h4 data-title></h4><span data-count></span></div>
                            <div class="srl-mm-main-tools">
                                <div class="srl-mm-filter">
                                    <button type="button" class="srl-mm-fbtn" data-f="all">Tất cả</button>
                                    <button type="button" class="srl-mm-fbtn" data-f="owned">Đang có</button>
                                    <button type="button" class="srl-mm-fbtn" data-f="none">Chưa nhận</button>
                                    <button type="button" class="srl-mm-fbtn" data-f="revoked">Đã thu hồi</button>
                                </div>
                                <input type="search" class="srl-mm-search" data-search autocomplete="off" placeholder="Tìm huy hiệu...">
                            </div>
                        </div>
                        <div class="srl-mm-scroll" data-scroll></div>
                    </section>
                </div>
            </div>`;
        document.body.appendChild(board);

        const q = sel => board.querySelector(sel);
        const status = q("[data-status]");
        const scroll = q("[data-scroll]");

        // Mở / khóa quyền xem từng nhóm cho người này (nút ổ khóa cạnh tên nhóm)
        const toggleView = async (btn) => {
            const g = btn.dataset.lock;
            const next = !isGroupOpen(g, data.viewGroups);
            btn.disabled = true;
            try {
                const key = ADMIN_VIEW_KEYS[g];
                await ref.set({ viewGroups: { [key]: next } }, { merge: true });
                logAdmin(next ? "Mở nhóm" : "Khóa nhóm", data.email || ref.id, g);
                data.viewGroups = { ...(data.viewGroups || {}), [key]: next };
                render();
                status.textContent = `${next ? "Đã mở" : "Đã khóa"} ${g}. Người dùng sẽ thấy ngay.`;
            } catch (err) {
                console.warn("[Membership] Không đổi được quyền xem nhóm:", err);
                status.textContent = "Không lưu được, hãy thử lại.";
                btn.disabled = false;
            }
        };

        const card = it => {
            const half = "flex:1 1 0; min-width:0; width:auto; padding-left:4px; padding-right:4px; white-space:nowrap;";
            const left = it.revoked
                ? `<button type="button" class="srl-equip-btn" data-act="restore" data-id="${it.id}" style="${half}"><i class="fas fa-undo"></i> Khôi phục</button>`
                : it.owned
                    ? `<button type="button" class="srl-equip-btn" data-act="revoke" data-id="${it.id}" style="${half} background:#dc2626; border-color:#dc2626; color:#fff;"><i class="fas fa-ban"></i> Thu hồi</button>`
                    : `<div class="srl-mc-lock" style="${half}">Chưa nhận</div>`;
            const right = it.owned
                ? `<div class="srl-mc-lock" style="${half}">Đã có</div>`
                : `<button type="button" class="srl-equip-btn" data-act="gift" data-id="${it.id}" style="${half} background:#16a34a; border-color:#16a34a; color:#fff;"><i class="fas fa-gift"></i> Tặng</button>`;
            return `
                <div class="srl-mc ${it.owned ? "" : "is-locked"}">
                    <div class="srl-mc-preview">${it.pillHTML}</div>
                    <div class="srl-mc-title">${it.title}</div>
                    <div class="srl-mc-desc">${it.revoked ? "Đã bị thu hồi" : it.owned ? "Đang sở hữu" : ""}</div>
                    <div style="display:flex; gap:6px;">${left}${right}</div>
                </div>`;
        };

        const render = () => {
            items = inspectUser(uid, { ...data, email });
            const groups = [...new Set(items.map(i => i.group))].sort((a, b) => groupRank(a) - groupRank(b));
            if (!groups.includes(group)) group = groups[0];
            const nav = q("[data-nav-box]");
            const navScroll = nav.scrollTop;
            const navLeft = nav.scrollLeft;
            nav.innerHTML = `<div class="srl-mm-nav-title">Nhóm</div>` + groups.map(g => {
                const list = items.filter(i => i.group === g);
                const owned = list.filter(i => i.owned).length;
                const open = isGroupOpen(g, data.viewGroups);
                const tip = open ? `Đang mở. Bấm để khóa ${g}` : `Đang khóa. Bấm để mở ${g}`;
                return `
                    <div style="display:flex; align-items:center; gap:4px; flex-shrink:0;">
                    <button type="button" style="flex:1; min-width:0;" class="srl-nav-item ${!query && g === group ? "active" : ""}" data-group="${g}">
                        <span class="srl-nav-ico">${(SRL_GROUP_META[g] || {}).icon || "🏅"}</span>
                        <span class="srl-nav-txt">
                            <span class="srl-nav-name">${g.replace(/^Nhóm\s+/, "")}</span>
                            <span class="srl-nav-bar"><i style="width:${Math.round(owned * 100 / list.length)}%"></i></span>
                        </span>
                        <span class="srl-nav-count">${owned}/${list.length}</span>
                    </button>
                    <button type="button" data-lock="${g}" title="${tip}" aria-label="${tip}" style="flex-shrink:0; width:32px; height:32px; border-radius:8px; cursor:pointer; border:1px solid ${open ? "#86efac" : "#fca5a5"}; background:${open ? "#f0fdf4" : "#fef2f2"};">${open ? "🔓" : "🔒"}</button>
                    </div>`;
            }).join("");
            nav.scrollTop = navScroll;
            nav.scrollLeft = navLeft;

            const tokens = normalize(query).split(/\s+/).filter(Boolean);
            const shown = items.filter(i => {
                const inScope = tokens.length
                    ? tokens.every(t => normalize(`${i.title} ${i.group}`).includes(t))
                    : i.group === group;
                const ok = filter === "all"
                    || (filter === "owned" && i.owned)
                    || (filter === "none" && !i.owned && !i.revoked)
                    || (filter === "revoked" && i.revoked);
                return inScope && ok;
            });
            q("[data-title]").textContent = tokens.length ? "Kết quả tìm kiếm" : group;
            q("[data-count]").textContent = tokens.length
                ? `${shown.length} huy hiệu`
                : `đang có ${items.filter(i => i.group === group && i.owned).length}/${items.filter(i => i.group === group).length}`;
            scroll.innerHTML = shown.length
                ? `<div class="srl-mm-grid">${shown.map(card).join("")}</div>`
                : `<div class="srl-mm-empty">Không có huy hiệu nào phù hợp.</div>`;
            board.querySelectorAll("[data-f]").forEach(el => el.classList.toggle("active", el.dataset.f === filter));
        };

        const save = async (ids, isRevoke) => {
            if (busy) return;
            busy = true;
            status.textContent = "Đang lưu...";
            try {
                const latest = (await ref.get()).data();
                const revokedBadges = { ...(latest.revokedBadges || {}) };
                ids.forEach(id => {
                    if (isRevoke) revokedBadges[id] = true;
                    else delete revokedBadges[id];
                });
                await ref.update({ revokedBadges });
                logAdmin(isRevoke ? "Thu hồi huy hiệu" : "Khôi phục huy hiệu", latest.email || ref.id, ids.join(", "));
                data = { ...latest, revokedBadges };
                changed = true;
                const top = scroll.scrollTop;
                render();
                scroll.scrollTop = top;
                status.textContent = `Đã ${isRevoke ? "thu hồi" : "khôi phục"} ${ids.length} huy hiệu.`;
                const names = ids.slice(0, 3).map(id => items.find(i => i.id === id)?.title || id).join(", ")
                    + (ids.length > 3 ? ` và ${ids.length - 3} huy hiệu khác` : "");
                try {
                    await sendUserNotice(ref, {
                        type: isRevoke ? "revoke" : "restore",
                        title: isRevoke ? "🚫 Huy hiệu bị thu hồi" : "✅ Huy hiệu được hoàn trả",
                        body: isRevoke ? `Ban Quản Trị đã thu hồi: ${names}.` : `Ban Quản Trị đã trả lại: ${names}.`
                    });
                } catch (err) {
                    console.warn("[Revoke] Không gửi được thông báo:", err);
                    status.textContent += " (Chưa gửi được thông báo, kiểm tra Firestore Rules.)";
                }
            } catch (err) {
                console.error("[Revoke] Lỗi:", err);
                status.textContent = `Không lưu được: ${err.message}`;
            } finally {
                busy = false;
            }
        };

        // TẶNG = tạo 1 mã dùng 1 lần cho huy hiệu này rồi gửi mã qua thông báo; người nhận tự nhập mã để nhận
        const gift = async (item, asQr) => {
            if (busy) return;
            busy = true;
            status.textContent = "Đang tạo mã...";
            try {
                const db = firebase.firestore();
                let code = "";
                for (let i = 0; i < 5 && !code; i++) {
                    const c = generateRandomCode8();
                    if (!(await db.collection("rewardCodes").doc(c).get()).exists) code = c;
                }
                if (!code) throw new Error("Không tạo được mã duy nhất, hãy thử lại.");

                logAdmin("Tạo mã tặng riêng", ref.id, code);
                await db.collection("rewardCodes").doc(code).set({
                    badgeId: item.id,
                    label: item.title,
                    maxUses: 1,
                    usedCount: 0,
                    active: true,
                    giftedTo: uid,
                    createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                    createdBy: me?.email || "admin"
                });
                status.textContent = `Đã tạo mã ${code} cho "${item.title}".`;
                if (asQr) {
                    await showQrPopup(code, item.title);
                    return;
                }
                try {
                    await sendUserNotice(ref, {
                        type: "gift",
                        title: "🎁 Bạn được tặng mã thưởng",
                        body: `Ban Quản Trị tặng bạn mã đổi "${item.title}".`,
                        code
                    });
                    status.textContent = `Đã gửi mã ${code} ("${item.title}") cho ${name}.`;
                } catch (err) {
                    console.warn("[Gift] Không gửi được thông báo:", err);
                    status.textContent = `Đã tạo mã ${code} nhưng chưa gửi được thông báo. Hãy gửi mã này cho ${name} thủ công.`;
                }
            } catch (err) {
                console.error("[Gift] Lỗi:", err);
                status.textContent = `Không tặng được: ${err.message}`;
            } finally {
                busy = false;
            }
        };

        const close = async () => {
            board.remove();
            // Sửa huy hiệu của chính mình thì cập nhật lại bảng chính sau khi đóng
            if (changed && isMe) {
                await syncMembership(me);
                openMembershipModal(window.SRL_MEMBERSHIP);
            }
        };

        board.addEventListener("click", e => {
            if (e.target === board || e.target.closest("[data-close]")) return close();
            const nav = e.target.closest("[data-group]");
            if (nav) {
                group = nav.dataset.group;
                query = "";
                q("[data-search]").value = "";
                render();
                scroll.scrollTop = 0;
                scrollToListTop(board);
                return;
            }
            const lock = e.target.closest("[data-lock]");
            if (lock) { toggleView(lock); return; }
            const f = e.target.closest("[data-f]");
            if (f) { filter = f.dataset.f; render(); return; }
            const one = e.target.closest("[data-act]");
            if (one) {
                const isRevoke = one.dataset.act === "revoke";
                const item = items.find(i => i.id === one.dataset.id);
                if (one.dataset.act === "gift") {
                    if (item.revoked) { status.textContent = `"${item.title}" đang bị thu hồi. Hãy bấm Khôi phục trước, rồi mới tặng mã.`; return; }
                    chooseGiftMethod(`Tặng "${item.title}" cho ${name}`, () => gift(item), () => gift(item, true));
                    return;
                }
                if (confirm(`${isRevoke ? "Thu hồi" : "Khôi phục"} "${item.title}" của ${name}?`)) save([item.id], isRevoke);
                return;
            }
            const bulk = e.target.closest("[data-bulk]");
            if (bulk) {
                const [kind, scope] = bulk.dataset.bulk.split("-");
                const isRevoke = kind === "revoke";
                const list = items.filter(i => (scope === "all" || i.group === group) && (isRevoke ? i.owned : i.revoked));
                const where = scope === "all" ? "tất cả các nhóm" : group;
                if (!list.length) { status.textContent = `Không có huy hiệu nào để ${isRevoke ? "thu hồi" : "khôi phục"} trong ${where}.`; return; }
                if (confirm(`${isRevoke ? "Thu hồi" : "Khôi phục"} ${list.length} huy hiệu (${where}) của ${name}?`)) save(list.map(i => i.id), isRevoke);
            }
        });
        q("[data-search]").addEventListener("input", e => {
            query = e.target.value.trim();
            render();
            scroll.scrollTop = 0;
        });
        render();
    }

    function bindRevokePanel(wrap) {
        const input = wrap.querySelector("#srlRevokeUserInput");
        const viewBtn = wrap.querySelector("#srlViewUserBtn");
        const status = wrap.querySelector("#srlRevokeStatus");
        if (!input || !viewBtn || !status) return;

        const search = async () => {
            viewBtn.disabled = true;
            status.textContent = "Đang tìm...";
            try {
                const snap = await findUserDoc(input.value);
                if (!snap || !snap.exists) {
                    status.textContent = "Không tìm thấy tài khoản này. Thử nhập email hoặc UID.";
                    return;
                }
                status.textContent = "";
                openRevokeBoard(snap);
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
    }

    // 10. POPUP CHỌN GẮN 1 HUY HIỆU (CHIA ĐẦY ĐỦ THEO 8 NHÓM)
    function scrollToListTop(root) {
        const modal = root.querySelector(".srl-mm");
        const body = root.querySelector(".srl-mm-body");
        if (!modal || !body) return;
        const limit = body.offsetTop - 56;
        if (modal.scrollTop > limit) modal.scrollTop = limit;
    }

    // Trạng thái giao diện bảng chọn huy hiệu (giữ nguyên khi bảng được dựng lại sau khi Gắn / đổi mã / thu hồi)
    const SRL_UI = { group: null, filter: "all", query: "", admin: null };

    const SRL_GROUP_META = {
        "Nhóm Thần Thú":            { icon: "🐲" },
        "Nhóm Thần Thú Động":       { icon: "🔥" },
        "Nhóm Đặc Biệt":            { icon: "💫" },
        "Nhóm Honkai Star Rail":    { icon: "🚂" },
        "Nhóm Có Thời Hạn":         { icon: "⌛" },
        "Nhóm Quản Trị":            { icon: "🛡️" },
        "Nhóm Danh Hiệu":           { icon: "👑" },
        "Nhóm Độ Hiếm":             { icon: "💎" },
        "Nhóm Thành Tựu":           { icon: "🏆" },
        "Nhóm Mạng Xã Hội":         { icon: "🌐" },
        "Nhóm Các Ngày Lễ":         { icon: "🎉" },
        "Nhóm Tết Âm Lịch":         { icon: "🧧" },
        "Nhóm Tết Âm Lịch Limited": { icon: "⏳" },
        "Nhóm Cơ Bản":              { icon: "🪨" }
    };

    function openMembershipModal(state) {
        const old = document.getElementById("srl-mem-modal-wrap");
        const prevScroll = old ? (old.querySelector("#srlMmScroll")?.scrollTop || 0) : 0;
        const prevModalScroll = old ? (old.querySelector(".srl-mm")?.scrollTop || 0) : 0;
        const prevNavScroll = old ? (old.querySelector("#srlMmNav")?.scrollTop || 0) : 0;
        if (old) old.remove();

        const { stats, achievements, equipped } = state;
        const groupOrder = GROUP_ORDER;

        // Bỏ dấu + hạ chữ thường để ô tìm kiếm gõ "tet", "thanh phong"... vẫn ra
        const normalizeVN = (str) => String(str || "")
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();

        // --- Gom dữ liệu: mỗi nhóm = { name, items[] } (Nhóm Cơ Bản nằm đầu) ---
        const groups = [];
        groupOrder.forEach(name => {
            const items = achievements.filter(a => a.group === name);
            if (!items.length) return;
            groups.push({
                name,
                items: items.map(a => ({
                    id: a.id,
                    title: a.title,
                    desc: a.desc,
                    progress: a.progress,
                    unlocked: a.unlocked,
                    pillHTML: `<span class="ach-pill ${a.cssClass}${a.fullImage ? " is-full-img" : ""}">${renderBadgeContent(a, a.badgeText)}</span>`
                }))
            });
        });
        groups.unshift({
            name: TIER_GROUP,
            items: TIERS.map(t => ({
                id: t.id,
                title: t.name,
                desc: t.condText,
                unlocked: hasTier(t, stats),
                pillHTML: `<span class="srl-badge ${t.cssClass}">${tierIconHTML(t.icon)}<span>${t.name}</span></span>`
            }))
        });
        groups.forEach(g => { g.unlocked = g.items.filter(i => i.unlocked).length; });

        // Nhóm đang xem: nhóm đã chọn lần trước → nhóm chứa huy hiệu đang gắn → nhóm đầu tiên
        // activeIdx = -1 là mục "Tất cả" (hiện lần lượt từng nhóm)
        const ALL_GROUP = "Tất cả";
        const allTotal = groups.reduce((n, g) => n + g.items.length, 0);
        const allUnlocked = groups.reduce((n, g) => n + g.unlocked, 0);
        let activeIdx = groups.findIndex(g => g.name === SRL_UI.group);
        if (activeIdx < 0 && SRL_UI.group !== ALL_GROUP) {
            activeIdx = groups.findIndex(g => g.items.some(i => i.id === equipped.id));
            if (activeIdx < 0) activeIdx = 0;
        }
        SRL_UI.group = activeIdx < 0 ? ALL_GROUP : groups[activeIdx].name;

        // Các nhóm chỉ Admin được xem: người khác không được dựng thẻ, chỉ thấy thông báo
        const isViewLocked = (g) => !stats.admin && !isGroupOpen(g.name, stats.viewGroups);
        // Tên nhóm bị khóa: dãy ký tự nhảy ngẫu nhiên, không chứa tên thật
        const OBF_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#$%&@?!*+=<>{}[]§¶¤«»×÷¿¡";
        const scramble = (n) => Array.from({ length: n }, () => OBF_CHARS[Math.floor(Math.random() * OBF_CHARS.length)]).join("");
        const obfHTML = (n) => `<span class="srl-obf" data-len="${n}" aria-label="Nhóm bị khóa" style="font-family:Consolas,'Courier New',monospace; white-space:pre;">${escapeHTML(scramble(n))}</span>`;

        const allNavHTML = `
            <button type="button" class="srl-nav-item" data-nav="-1" title="Tất cả huy hiệu">
                <span class="srl-nav-ico">🏅</span>
                <span class="srl-nav-txt">
                    <span class="srl-nav-name">Tất cả</span>
                    <span class="srl-nav-bar"><i style="width:${allTotal ? Math.round(allUnlocked * 100 / allTotal) : 0}%"></i></span>
                </span>
                <span class="srl-nav-count">${allUnlocked}/${allTotal}</span>
            </button>`;

        const navHTML = allNavHTML + groups.map((g, gi) => {
            const label = g.name.replace(/^Nhóm\s+/, "");
            const pct = g.items.length ? Math.round(g.unlocked * 100 / g.items.length) : 0;
            return `
                <button type="button" class="srl-nav-item" data-nav="${gi}" title="${isViewLocked(g) ? "Nhóm bị khóa" : g.name}">
                    <span class="srl-nav-ico">${(SRL_GROUP_META[g.name] || {}).icon || "🏅"}</span>
                    <span class="srl-nav-txt">
                        <span class="srl-nav-name">${isViewLocked(g) ? obfHTML(10) : label}</span>
                        <span class="srl-nav-bar"><i style="width:${isViewLocked(g) ? 0 : pct}%"></i></span>
                    </span>
                    <span class="srl-nav-count">${isViewLocked(g) ? "?/?" : `${g.unlocked}/${g.items.length}`}</span>
                </button>`;
        }).join("");

        const panesHTML = groups.map((g, gi) => `
            <div class="srl-mm-pane" data-pane="${gi}" ${isViewLocked(g) ? 'data-locked="1"' : ""}>
                <div class="srl-mm-pane-title" hidden>${(SRL_GROUP_META[g.name] || {}).icon || ""} ${isViewLocked(g) ? `${obfHTML(14)} <span>(?/?)</span>` : `${g.name} <span>(${g.unlocked}/${g.items.length})</span>`}</div>
                ${isViewLocked(g) ? `<div class="srl-mm-empty">🔒 Bạn không có quyền hạn để xem nhóm này.</div>` : ""}
                <div class="srl-mm-grid">
                    ${(isViewLocked(g) ? [] : g.items).map(it => {
                        const isEquipped = equipped.id === it.id;
                        const search = normalizeVN(`${it.title} ${it.desc} ${g.name}`);
                        const beast = state.achievements.find(a => a.id === it.id);
                        return `
                            <div class="srl-mc ${isEquipped ? "is-equipped" : ""} ${it.unlocked ? "" : "is-locked"}" data-unlocked="${it.unlocked ? 1 : 0}" data-search="${escapeHTML(search)}">
                                <div class="srl-mc-preview">${it.pillHTML}</div>
                                <div class="srl-mc-title">${it.title}</div>
                                <div class="srl-mc-desc">${it.desc}</div>
                                ${!it.unlocked && it.progress ? `<div style="font-size:11px; margin:4px 0 6px;">
                                    <div style="height:6px; border-radius:99px; background:rgba(148,163,184,0.35); overflow:hidden;"><i style="display:block; height:100%; width:${Math.round(it.progress.have * 100 / it.progress.need)}%; background:#2563eb;"></i></div>
                                    ${it.progress.have}/${it.progress.need} • còn ${it.progress.need - it.progress.have}
                                </div>` : ""}
                                ${it.unlocked
                                    ? `<button type="button" class="srl-equip-btn ${isEquipped ? "active" : ""}" data-equip-id="${it.id}">${isEquipped ? "✓ Đang gắn" : "Gắn huy hiệu"}</button>`
                                    : beast?.canFuse
                                        ? `<button type="button" class="srl-equip-btn" data-fuse-id="${it.id}" style="background:#7c3aed; border-color:#7c3aed; color:#fff;">⚗️ Ghép</button>`
                                        : `<div class="srl-mc-lock">🔒 ${g.name === TIER_GROUP ? "Khóa" : "Chưa mở"}</div>`
                                }
                            </div>`;
                    }).join("")}
                </div>
            </div>`).join("");

        const eqFull = equipped.fullImage ? " is-full-img" : "";
        const eqPillClass = equipped.type === "ach" ? `ach-pill ${equipped.cssClass}${eqFull}` : `srl-badge ${equipped.cssClass}`;
        const equippedPillHTML = `<span class="${eqPillClass}">${renderBadgeContent(equipped, equipped.label)}</span>`;

        const wrap = document.createElement("div");
        wrap.id = "srl-mem-modal-wrap";
        wrap.className = "srl-mem-backdrop";
        wrap.innerHTML = `
            <div class="srl-mem-modal srl-mm">
                <!-- ĐẦU BẢNG -->
                <div class="srl-mm-head">
                    <div>
                        <h3>Huy Hiệu &amp; Thành Tựu</h3>
                        <div class="srl-mm-sub">Chọn huy hiệu hiển thị trên hồ sơ của bạn</div>
                    </div>
                    <button type="button" id="srlMemCloseBtn" class="srl-mm-close" aria-label="Đóng">&times;</button>
                </div>

                <!-- THANH TRÊN: thống kê + huy hiệu đang gắn + nhập code + nút Admin -->
                <div class="srl-mm-top">
                    <div class="srl-mm-stats">
                        <div class="srl-mm-chip"><span>Tham gia</span><strong>${stats.acc} ngày</strong></div>
                        <div class="srl-mm-chip"><span>Tích lũy</span><strong>${stats.act} ngày</strong></div>
                        <div class="srl-mm-chip"><span>Chuỗi liên tiếp</span><strong>${stats.streak} ngày</strong></div>
                        <div class="srl-mm-chip"><span>ĐRL cao nhất</span><strong>${stats.max}đ</strong></div>
                        <div class="srl-mm-equipped"><span>Đang gắn</span>${equippedPillHTML}</div>
                    </div>
                    <div class="srl-mm-tools">
                        <div class="srl-redeem-bar srl-mm-redeem">
                            <input
                                type="text"
                                id="srlRedeemCodeInput"
                                class="srl-redeem-input"
                                maxlength="8"
                                autocomplete="off"
                                spellcheck="false"
                                placeholder="Nhập mã code thưởng (8 ký tự chữ &amp; số)..."
                            />
                            <button type="button" id="srlRedeemCodeBtn" class="srl-redeem-btn">Xác nhận</button>
                            <button type="button" id="srlRedeemScanBtn" class="srl-redeem-btn" title="Quét mã QR" aria-label="Quét mã QR" style="flex-shrink:0;"><i class="fas fa-camera"></i></button>
                        </div>
                        ${stats.admin ? `
                        <div class="srl-mm-admin-tabs">
                            <button type="button" class="srl-mm-admin-btn" data-admin-tab="codes"><i class="fas fa-crown"></i> Mã code</button>
                            <button type="button" class="srl-mm-admin-btn" data-admin-tab="revoke"><i class="fas fa-user-slash"></i> Thu hồi</button>
                            <button type="button" class="srl-mm-admin-btn" data-admin-tab="lock"><i class="fas fa-lock"></i> Khóa TK</button>
                            <button type="button" class="srl-mm-admin-btn" data-admin-tab="log"><i class="fas fa-clock-rotate-left"></i> Lịch sử</button>
                        </div>` : ""}
                    </div>
                </div>

                ${stats.admin ? `
                <!-- NGĂN KÉO ADMIN -->
                <div class="srl-mm-drawer" id="srlAdminDrawer" hidden>
                    <div data-admin-panel="lock" hidden>
                        <div class="srl-admin-code-box">
                            <div class="srl-admin-code-head" style="margin-bottom:10px;">
                                <span class="srl-admin-code-title"><i class="fas fa-lock"></i> Khóa Tài Khoản Vi Phạm (Admin)</span>
                            </div>
                            <input type="text" class="srl-admin-select" data-lock-key placeholder="Email, MSSV hoặc UID" autocomplete="off" style="width:100%; box-sizing:border-box; margin-bottom:8px;">
                            <input type="text" class="srl-admin-select" data-lock-reason placeholder="Lý do khóa (người dùng sẽ thấy)" maxlength="200" autocomplete="off" style="width:100%; box-sizing:border-box; margin-bottom:8px;">
                            <select class="srl-admin-select" data-lock-duration style="width:100%; box-sizing:border-box; margin-bottom:8px;">
                                <option value="1">Khóa 1 giờ</option>
                                <option value="24" selected>Khóa 1 ngày</option>
                                <option value="72">Khóa 3 ngày</option>
                                <option value="168">Khóa 7 ngày</option>
                                <option value="720">Khóa 30 ngày</option>
                                <option value="custom">Chọn ngày giờ mở khóa...</option>
                                <option value="0">Khóa vĩnh viễn</option>
                            </select>
                            <input type="datetime-local" class="srl-admin-select" data-lock-until hidden style="width:100%; box-sizing:border-box; margin-bottom:8px;">
                            <button type="button" class="srl-admin-create-btn" data-lock-btn style="width:100%;"><i class="fas fa-lock"></i> Khóa tài khoản</button>
                            <div data-lock-list style="margin-top:12px; font-size:12px;"></div>
                        </div>
                    </div>
                    <div data-admin-panel="log" hidden>
                        <div class="srl-admin-code-box">
                            <div class="srl-admin-code-head" style="margin-bottom:10px;">
                                <span class="srl-admin-code-title"><i class="fas fa-clock-rotate-left"></i> Lịch Sử Thao Tác (50 gần nhất)</span>
                            </div>
                            <div data-log-list style="font-size:12px;"></div>
                        </div>
                    </div>
                    <div data-admin-panel="codes" hidden>
                        <div class="srl-admin-code-box">
                            <div class="srl-admin-code-head">
                                <span class="srl-admin-code-title"><i class="fas fa-crown"></i> Quản Lý Mã Code Thưởng (Admin)</span>
                            </div>
                            <div class="srl-admin-code-body" id="srlAdminCodeBody">
                                <div class="srl-admin-grid">
                                    <select id="srlAdminBadgeSelect" class="srl-admin-select" title="Chọn huy hiệu phần thưởng">
                                        <optgroup label="Mã gộp">
                                            <option value="all" data-label="Tất cả huy hiệu">🎁 Nhận tất cả huy hiệu</option>
                                            ${[TIER_GROUP, ...groupOrder].map(g => `<option value="group:${g}" data-label="Trọn bộ ${g}">📦 Trọn bộ ${g}</option>`).join("")}
                                        </optgroup>
                                        ${groupOrder.map(gName => {
                                            const gItems = achievements.filter(a => a.group === gName && (!a.temporary || (a.group === LIMITED_TIME_GROUP && a.id !== "partner")));
                                            if (!gItems.length) return "";
                                            return `<optgroup label="${gName}">
                                                ${gItems.map(it => `<option value="${it.id}" data-label="${it.adminLabel || it.title}">${it.adminLabel || it.title}</option>`).join("")}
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

                                <select id="srlAdminExpiry" class="srl-admin-select" title="Hạn dùng mã" style="width:100%; box-sizing:border-box; margin-bottom:8px;">
                                    <option value="0" selected>Mã không hết hạn</option>
                                    <option value="1">Hết hạn sau 1 ngày</option>
                                    <option value="7">Hết hạn sau 7 ngày</option>
                                    <option value="30">Hết hạn sau 30 ngày</option>
                                </select>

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
                    </div>
                    <div data-admin-panel="revoke" hidden>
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
                            </div>
                        </div>
                    </div>
                </div>` : ""}

                <!-- THÂN BẢNG: TRÁI = NHÓM, PHẢI = HUY HIỆU -->
                <div class="srl-mm-body">
                    <nav class="srl-mm-nav" id="srlMmNav">
                        <div class="srl-mm-nav-title">Nhóm</div>
                        ${navHTML}
                    </nav>
                    <section class="srl-mm-main">
                        <div class="srl-mm-main-head">
                            <div class="srl-mm-main-titles">
                                <h4 id="srlMmTitle"></h4>
                                <span id="srlMmCount"></span>
                            </div>
                            <div class="srl-mm-main-tools">
                                <div class="srl-mm-filter">
                                    <button type="button" class="srl-mm-fbtn" data-filter="all">Tất cả</button>
                                    <button type="button" class="srl-mm-fbtn" data-filter="open">Đã mở</button>
                                    <button type="button" class="srl-mm-fbtn" data-filter="locked">Chưa mở</button>
                                </div>
                                <input type="search" id="srlMmSearch" class="srl-mm-search" autocomplete="off" spellcheck="false"
                                       placeholder="Tìm huy hiệu..." value="${escapeHTML(SRL_UI.query)}" />
                            </div>
                        </div>
                        <div class="srl-mm-scroll" id="srlMmScroll">
                            ${panesHTML}
                            <div class="srl-mm-empty" id="srlMmEmpty" hidden>Không có huy hiệu nào phù hợp.</div>
                        </div>
                    </section>
                </div>
            </div>
        `;
        document.body.appendChild(wrap);

        wrap.querySelectorAll("[data-fuse-id]").forEach(btn => {
            btn.onclick = () => fuseBeast(btn.getAttribute("data-fuse-id"), btn);
        });

        const tools = wrap.querySelector(".srl-mm-tools");
        const addTool = (label, onClick) => {
            if (!tools) return;
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "srl-mm-admin-btn";
            btn.textContent = label;
            btn.onclick = onClick;
            tools.appendChild(btn);
        };
        if (getPendingTetPicks(state.stats).length) addTool("🧧 Chọn huy hiệu Tết", () => openTetPicker());
        if (state.stats?.admin) addTool("🧧 Xem thử chọn Tết", () => openTetPicker(true));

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
            const scanBtn = wrap.querySelector("#srlRedeemScanBtn");
            if (scanBtn) {
                scanBtn.onclick = () => openQrScanner(code => {
                    // Bảng có thể đã được vẽ lại trong lúc quét nên lấy lại ô nhập và nút hiện tại
                    const input = document.getElementById("srlRedeemCodeInput");
                    if (!input) return;
                    input.value = code;
                    document.getElementById("srlRedeemCodeBtn").click();
                });
            }
            codeInput.addEventListener("keydown", (e) => {
                if (e.key === "Enter") {
                    e.preventDefault();
                    handleRedeem();
                }
            });
        }

        if (stats.admin) {
            const adminNewInput = wrap.querySelector("#srlAdminNewCodeInput");
            const adminRollBtn = wrap.querySelector("#srlAdminRollCodeBtn");
            const adminCreateBtn = wrap.querySelector("#srlAdminCreateCodeBtn");
            const adminBadgeSelect = wrap.querySelector("#srlAdminBadgeSelect");
            const adminMaxUses = wrap.querySelector("#srlAdminMaxUses");
            const adminCodeList = wrap.querySelector("#srlAdminCodeList");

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
                    const expiryDays = Number(wrap.querySelector("#srlAdminExpiry")?.value || 0);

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
                            ...(expiryDays ? { expiresAt: serverMillis() + expiryDays * 86400000 } : {}),
                            usedCount: 0,
                            active: true,
                            createdAt: firebase.firestore.FieldValue ? firebase.firestore.FieldValue.serverTimestamp() : new Date().toISOString(),
                            createdBy: firebase.auth()?.currentUser?.email || "admin"
                        });

                        logAdmin("Tạo mã", newCode, label);
                        adminNewInput.value = generateRandomCode8();
                        chooseGiftMethod(`Đã tạo mã ${newCode}`,
                            () => sendCodeToUser(newCode, label),
                            () => showQrPopup(newCode, label));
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

        // ===== NHÓM (TRÁI) ↔ HUY HIỆU (PHẢI): chuyển nhóm, lọc, tìm kiếm =====
        const navBtns = wrap.querySelectorAll("[data-nav]");
        const paneEls = wrap.querySelectorAll(".srl-mm-pane");
        const filterBtns = wrap.querySelectorAll("[data-filter]");
        const searchEl = wrap.querySelector("#srlMmSearch");
        const titleEl = wrap.querySelector("#srlMmTitle");
        const countEl = wrap.querySelector("#srlMmCount");
        const emptyEl = wrap.querySelector("#srlMmEmpty");
        const scrollEl = wrap.querySelector("#srlMmScroll");
        const navEl = wrap.querySelector("#srlMmNav");

        // Đổi ký tự liên tục; tự dừng khi bảng đã đóng hoặc được dựng lại
        if (!stats.admin) {
            const obfTimer = setInterval(() => {
                if (!wrap.isConnected) return clearInterval(obfTimer);
                wrap.querySelectorAll(".srl-obf").forEach(el => { el.textContent = scramble(Number(el.dataset.len)); });
            }, 70);
        }

        const applyView = () => {
            const q = normalizeVN(SRL_UI.query.trim());
            const tokens = q.split(/\s+/).filter(Boolean);   // gõ "tet 2024" → khớp mọi huy hiệu chứa cả "tet" lẫn "2024"
            const searching = tokens.length > 0;
            let total = 0;
            paneEls.forEach(pane => {
                const gi = Number(pane.dataset.pane);
                const inScope = searching || activeIdx < 0 || gi === activeIdx;
                let shown = 0;
                pane.querySelectorAll(".srl-mc").forEach(card => {
                    const unlocked = card.dataset.unlocked === "1";
                    const okFilter = SRL_UI.filter === "all" || (SRL_UI.filter === "open" ? unlocked : !unlocked);
                    const okQuery = !searching || tokens.every(tk => card.dataset.search.includes(tk));
                    const visible = inScope && okFilter && okQuery;
                    card.hidden = !visible;
                    if (visible) shown++;
                });
                const locked = pane.dataset.locked === "1";
                if (locked && inScope && !searching) shown = 1;   // vẫn hiện thông báo không có quyền
                pane.hidden = !inScope || shown === 0;
                const paneTitle = pane.querySelector(".srl-mm-pane-title");
                if (paneTitle) paneTitle.hidden = !(searching || activeIdx < 0);
                total += shown;
            });
            emptyEl.hidden = total !== 0;
            const g = groups[activeIdx];
            titleEl.textContent = searching ? "Kết quả tìm kiếm" : (g ? g.name : "Tất cả huy hiệu");
            if (!searching && g && isViewLocked(g)) titleEl.innerHTML = obfHTML(14);
            countEl.textContent = searching ? `${total} huy hiệu`
                : g && isViewLocked(g) ? "?/?"
                : g ? `${g.unlocked}/${g.items.length} đã mở` : `${allUnlocked}/${allTotal} đã mở`;
            navBtns.forEach(b => b.classList.toggle("active", !searching && Number(b.dataset.nav) === activeIdx));
            filterBtns.forEach(b => b.classList.toggle("active", b.dataset.filter === SRL_UI.filter));
        };

        const centerNav = btn => {
            const a = btn.getBoundingClientRect(), n = navEl.getBoundingClientRect();
            navEl.scrollLeft += a.left - n.left - (n.width - a.width) / 2;
        };
        navBtns.forEach(b => {
            b.onclick = () => {
                activeIdx = Number(b.dataset.nav);
                SRL_UI.group = activeIdx < 0 ? ALL_GROUP : groups[activeIdx].name;
                SRL_UI.query = "";
                searchEl.value = "";
                applyView();
                scrollEl.scrollTop = 0;
                scrollToListTop(wrap);
                centerNav(b);
            };
        });
        filterBtns.forEach(b => {
            b.onclick = () => { SRL_UI.filter = b.dataset.filter; applyView(); };
        });
        searchEl.addEventListener("input", () => {
            SRL_UI.query = searchEl.value;
            applyView();
            scrollEl.scrollTop = 0;
        });

        applyView();
        scrollEl.scrollTop = prevScroll;
        wrap.querySelector(".srl-mm").scrollTop = prevModalScroll;
        navEl.scrollTop = prevNavScroll;
        if (!old) {
            // Lần mở đầu: cuộn thanh Nhóm tới mục đang chọn
            const activeNav = wrap.querySelector(".srl-nav-item.active");
            if (activeNav) centerNav(activeNav);
        }

        // ===== NGĂN KÉO ADMIN (Mã code / Thu hồi) =====
        const drawer = wrap.querySelector("#srlAdminDrawer");
        if (drawer) {
            setupLockPanel(drawer.querySelector('[data-admin-panel="lock"]'));
            const tabBtns = wrap.querySelectorAll("[data-admin-tab]");
            const applyAdmin = () => {
                tabBtns.forEach(b => b.classList.toggle("active", b.dataset.adminTab === SRL_UI.admin));
                drawer.hidden = !SRL_UI.admin;
                drawer.querySelectorAll("[data-admin-panel]").forEach(panel => {
                    panel.hidden = panel.dataset.adminPanel !== SRL_UI.admin;
                });
            };
            tabBtns.forEach(b => {
                b.onclick = () => {
                    SRL_UI.admin = SRL_UI.admin === b.dataset.adminTab ? null : b.dataset.adminTab;
                    applyAdmin();
                    if (SRL_UI.admin === "log") loadAdminLogs(drawer.querySelector('[data-admin-panel="log"]'));
                };
            });
            applyAdmin();
            if (SRL_UI.admin === "log") loadAdminLogs(drawer.querySelector('[data-admin-panel="log"]'));
        }

        const closeModal = () => {
            SRL_UI.query = "";
            SRL_UI.filter = "all";
            SRL_UI.admin = null;
            wrap.remove();
        };
        wrap.querySelector("#srlMemCloseBtn").onclick = closeModal;
        wrap.onclick = (e) => { if (e.target === wrap) closeModal(); };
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
                if (hasServerTime() && isNightHour()) {
                    unlockSpecialAchievement("nightOwl");
                } else if (hasServerTime() && isEarlyHour()) {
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

        // Có mạng lại mà chưa lấy được giờ máy chủ thì đồng bộ lại
        window.addEventListener("online", () => {
            const user = typeof firebase !== "undefined" && firebase.auth ? firebase.auth().currentUser : null;
            if (user && !hasServerTime()) syncMembership(user);
        });

        setInterval(() => {
            if (typeof firebase === "undefined" || !firebase.auth) return;
            const user = firebase.auth().currentUser;
            if (!user || !window.SRL_MEMBERSHIP || !hasServerTime()) return;

            // Đang mở web sẵn mà đến 23h thì cấp luôn
            if (isNightHour() && !window.SRL_MEMBERSHIP.stats?.nightOwl) {
                syncMembership(user);
            }

            const matchedEvent = EVENT_BADGES.find(ev => isEventOn(ev, getVNDateStr()));
            if (matchedEvent && !window.SRL_MEMBERSHIP.stats?.unlockedEvents?.[matchedEvent.id]) {
                syncMembership(user);
            }

            const vnToday = getVNDateStr();
            const pendingTet = TET_BADGES.find(t => isInTetDays(t, vnToday, TET_REQUIRED_DAYS) && !window.SRL_MEMBERSHIP.stats?.unlockedEvents?.[t.id]);
            if (pendingTet) {
                syncMembership(user);
            }

            // Sang ngày mới trong tuần Tết LIMITED (mùng 1 -> mùng 7) mà chưa ghi nhận ngày đăng nhập thì đồng bộ ngay
            const trackedTetDays = window.SRL_MEMBERSHIP.stats?.tetDays || [];
            const inTetWeek = TET_LIMITED_BADGES.some(t => getTetWindow(t).includes(vnToday));
            if (inTetWeek && !trackedTetDays.includes(vnToday)) {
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

    // 15. GHÉP THẦN THÚ: tiêu 2 huy hiệu nguyên liệu để nhận 1 huy hiệu mới
    let fusing = false;
    async function fuseBeast(id, button) {
        const user = firebase.auth().currentUser;
        const target = window.SRL_MEMBERSHIP?.achievements.find(a => a.id === id);
        if (!user || !target?.canFuse || fusing) return;
        const names = target.fuse.map(x => window.SRL_MEMBERSHIP.achievements.find(a => a.id === x)?.title || x);
        if (!confirm(`Ghép ${names.join(" + ")} thành ${target.title}?\n\nHai huy hiệu dùng để ghép sẽ MẤT.`)) return;

        fusing = true;
        if (button) button.disabled = true;
        try {
            const db = firebase.firestore();
            const ref = db.collection("users").doc(user.uid);
            await db.runTransaction(async tx => {
                const data = (await tx.get(ref)).data() || {};
                const owned = data.unlockedEvents || {};
                const revoked = data.revokedBadges || {};
                if (owned[id] || revoked[id] || !target.fuse.every(x => owned[x] && !revoked[x])) {
                    throw new Error("Huy hiệu của bạn vừa thay đổi, hãy mở lại bảng và thử lại.");
                }
                const changes = { [`unlockedEvents.${id}`]: true };
                target.fuse.forEach(x => { changes[`unlockedEvents.${x}`] = firebase.firestore.FieldValue.delete(); });
                tx.update(ref, changes);
            });
            // Để lần sau nhận lại nguyên liệu vẫn có popup chúc mừng
            try {
                const key = `srl_seen_mem_${user.uid}`;
                const seen = JSON.parse(localStorage.getItem(key));
                if (seen?.achIds) {
                    seen.achIds = seen.achIds.filter(x => x !== id && !target.fuse.includes(x));
                    localStorage.setItem(key, JSON.stringify(seen));
                }
            } catch (_) {}
            await syncMembership(user);
            openMembershipModal(window.SRL_MEMBERSHIP);
        } catch (err) {
            console.error("[Fuse] Lỗi ghép:", err);
            alert(`Không ghép được: ${err.message}`);
            if (button) button.disabled = false;
        } finally {
            fusing = false;
        }
    }

    // 16. CHỌN HUY HIỆU TẾT CỦA NĂM TRƯỚC (mỗi năm 1 lượt cho mỗi loại)
    function isInTetDays(t, day, days) {
        return day >= t.date && day <= addDaysToDateStr(t.date, days - 1);
    }

    const TET_PICK_KINDS = [
        { field: "tetPicks", label: "Huy hiệu Tết", list: () => TET_BADGES, days: 7, earned: () => true },
        // Limited: phải đủ 7 ngày của năm nay, được chọn đến hết mùng 14
        { field: "tetLimitedPicks", label: "Huy hiệu Tết Limited", list: () => TET_LIMITED_BADGES, days: 14,
          earned: (t, stats) => hasCompletedTet(t, stats.tetDays) }
    ];

    function getPendingTetPicks(stats) {
        if (!stats || stats.admin) return [];
        const today = getVNDateStr();
        const result = [];
        TET_PICK_KINDS.forEach(kind => {
            const current = kind.list().find(t => isInTetDays(t, today, kind.days) && kind.earned(t, stats));
            if (!current) return;
            const year = current.date.slice(0, 4);
            if (stats[kind.field]?.[year]) return;
            const choices = kind.list().filter(t => t.date.slice(0, 4) < year
                && !stats.unlockedEvents?.[t.id] && !stats.revokedBadges?.[t.id]);
            if (choices.length) {
                result.push({ field: kind.field, label: kind.label, year, choices,
                              deadline: addDaysToDateStr(current.date, kind.days - 1) });
            }
        });
        return result;
    }

    function openTetPicker(preview = false) {
        const state = window.SRL_MEMBERSHIP;
        if (!state) return;
        document.getElementById("srl-tet-picker")?.remove();
        const year = getVNDateStr().slice(0, 4);
        const picks = preview
            ? TET_PICK_KINDS.map(k => ({ field: k.field, label: k.label, year, deadline: "",
                                         choices: k.list().filter(t => t.date.slice(0, 4) <= year) }))
            : getPendingTetPicks(state.stats);
        if (!picks.length) return;

        const card = (pick, t) => {
            const a = state.achievements.find(x => x.id === t.id);
            return `
                <div class="srl-mc">
                    <div class="srl-mc-preview"><span class="ach-pill ${a.cssClass}${a.fullImage ? " is-full-img" : ""}">${renderBadgeContent(a, a.badgeText)}</span></div>
                    <div class="srl-mc-title">${a.title}</div>
                    <button type="button" class="srl-equip-btn" data-pick="${t.id}" data-field="${pick.field}">Chọn</button>
                </div>`;
        };

        const box = document.createElement("div");
        box.id = "srl-tet-picker";
        box.className = "srl-mem-backdrop";
        box.innerHTML = `
            <div class="srl-mem-modal srl-mm">
                <div class="srl-mm-head">
                    <div>
                        <h3>🧧 Chọn huy hiệu năm trước${preview ? " (xem thử)" : ""}</h3>
                        <div class="srl-mm-sub">Mỗi mục chọn 1 huy hiệu, đã chọn thì không đổi được.</div>
                    </div>
                    <button type="button" class="srl-mm-close" data-close aria-label="Đóng">&times;</button>
                </div>
                <div style="overflow-y:auto; min-height:0; padding:0 16px 16px;">
                    ${picks.map(pick => `
                        <h4 style="margin:14px 0 8px;">${pick.label}${pick.deadline ? ` — chọn đến hết ngày ${pick.deadline.split("-").reverse().join("/")}` : ""}</h4>
                        <div class="srl-mm-grid">${pick.choices.map(t => card(pick, t)).join("")}</div>`).join("")}
                </div>
            </div>`;
        document.body.appendChild(box);

        box.addEventListener("click", async e => {
            if (e.target === box || e.target.closest("[data-close]")) return box.remove();
            const btn = e.target.closest("[data-pick]");
            if (!btn) return;
            const pick = picks.find(p => p.field === btn.dataset.field);
            const id = btn.dataset.pick;
            const title = state.achievements.find(x => x.id === id).title;
            if (preview) return alert(`Xem thử: ở đây người dùng sẽ nhận "${title}". Không có gì được lưu.`);
            if (!confirm(`Chọn "${title}"? Đã chọn thì không đổi được.`)) return;
            btn.disabled = true;
            try {
                const user = firebase.auth().currentUser;
                const db = firebase.firestore();
                const ref = db.collection("users").doc(user.uid);
                await db.runTransaction(async tx => {
                    const data = (await tx.get(ref)).data() || {};
                    if (data[pick.field]?.[pick.year]) throw new Error("Bạn đã chọn huy hiệu cho năm nay rồi.");
                    tx.update(ref, { [`unlockedEvents.${id}`]: true, [`${pick.field}.${pick.year}`]: id });
                });
                box.remove();
                await syncMembership(user);
                if (document.getElementById("srl-mem-modal-wrap")) openMembershipModal(window.SRL_MEMBERSHIP);
            } catch (err) {
                console.error("[Tet] Lỗi chọn huy hiệu:", err);
                alert(`Không chọn được: ${err.message}`);
                btn.disabled = false;
            }
        });
    }

    // Tự mở bảng chọn 1 lần mỗi phiên, đợi popup chúc mừng đóng xong
    let tetOfferTimer = null;
    function offerTetPick() {
        clearTimeout(tetOfferTimer);
        const pending = getPendingTetPicks(window.SRL_MEMBERSHIP?.stats);
        const key = "srl_tet_offered_" + pending.map(p => p.field + p.year).join("_");
        if (!pending.length || sessionStorage.getItem(key)) return;
        tetOfferTimer = setTimeout(() => {
            if (document.getElementById("srl-celeb-overlay")) return offerTetPick();
            sessionStorage.setItem(key, "1");
            openTetPicker();
        }, 2000);
    }

    // 14. THEO DÕI HỒ SƠ THỜI GIAN THỰC: bị thu hồi / được cấp huy hiệu / khóa mở nhóm thì cập nhật ngay, không cần thoát web
    let stopWatching = null;

    function badgeSignature(data) {
        const keys = obj => Object.keys(obj || {}).filter(k => obj[k]).sort();
        return JSON.stringify([keys(data.revokedBadges), keys(data.unlockedEvents), (data.usedRewardCodes || []).length, data.limitedUntil || {}, Object.entries(data.viewGroups || {}).sort()]);
    }

    function watchUserBadges(user) {
        if (stopWatching) { stopWatching(); stopWatching = null; }
        if (!user || typeof firebase === "undefined" || !firebase.firestore) return;

        let last = null;
        let lastActivities = null;
        let studyTimer = null;
        stopWatching = firebase.firestore().collection("users").doc(user.uid).onSnapshot(async (snap) => {
            if (snap.exists) {
                const sig = activitySignature(snap.data());
                if (lastActivities !== null && sig !== lastActivities) {
                    clearTimeout(studyTimer);
                    studyTimer = setTimeout(() => syncMembership(user), 4000);
                }
                lastActivities = sig;
            }
            // Bỏ qua thay đổi do chính máy này đang ghi
            if (!snap.exists || snap.metadata?.hasPendingWrites) return;
            const signature = badgeSignature(snap.data());
            const isFirst = last === null;
            const changed = signature !== last;
            last = signature;
            if (isFirst || !changed) return;

            await syncMembership(user);
            // Vẽ lại bảng huy hiệu nếu đang mở (không chen lên bảng Thu hồi của Admin)
            if (document.getElementById("srl-mem-modal-wrap") && !document.getElementById("srl-revoke-board")) {
                openMembershipModal(window.SRL_MEMBERSHIP);
            }
        }, err => console.warn("[Membership] Không theo dõi được hồ sơ:", err));
    }

    // 14b. CHUẨN HÓA KÍCH THƯỚC LOGO THỨ NGUYÊN VỆ THẦN
    // Các ảnh webp chừa lề trong suốt / quầng sáng dày mỏng khác nhau nên cùng chiều cao CSS mà logo lúc to lúc nhỏ.
    // Khi ảnh tải xong: đo phần logo thật (bỏ quầng sáng rất mờ), cắt sát, rồi phóng sao cho DIỆN TÍCH logo bằng nhau
    // (logo dẹt và logo cao nhìn mới to bằng nhau) và vẽ vào khung chung 440x200 (có chặn không tràn khung).
    // Tự chạy cho mọi ảnh thu_nguyen_ve_than_*, kể cả màu thêm sau này, không cần sửa file ảnh.
    const TNVT_BOX_W = 440, TNVT_BOX_H = 200, TNVT_ALPHA_MIN = 40;
    const TNVT_TARGET_AREA = 70000;   // diện tích logo mục tiêu (px² trong khung 440x200). Muốn tất cả to/nhỏ hơn: tăng/giảm số này
    const tnvtCache = {};

    function getNormalizedTnvt(src) {
        if (!tnvtCache[src]) {
            tnvtCache[src] = new Promise((resolve, reject) => {
                const im = new Image();
                im.onload = () => {
                    try {
                        const w = im.naturalWidth, h = im.naturalHeight;
                        const c = document.createElement("canvas");
                        c.width = w; c.height = h;
                        const ctx = c.getContext("2d");
                        ctx.drawImage(im, 0, 0);
                        const d = ctx.getImageData(0, 0, w, h).data;
                        let x0 = w, y0 = h, x1 = -1, y1 = -1;
                        for (let y = 0; y < h; y++) {
                            for (let x = 0; x < w; x++) {
                                if (d[(y * w + x) * 4 + 3] >= TNVT_ALPHA_MIN) {
                                    if (x < x0) x0 = x; if (x > x1) x1 = x;
                                    if (y < y0) y0 = y; if (y > y1) y1 = y;
                                }
                            }
                        }
                        if (x1 < 0) return reject(new Error("ảnh trống"));
                        const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
                        const k = Math.min(Math.sqrt(TNVT_TARGET_AREA / (bw * bh)), TNVT_BOX_W / bw, TNVT_BOX_H / bh);
                        const dw = Math.round(bw * k), dh = Math.round(bh * k);
                        const out = document.createElement("canvas");
                        out.width = TNVT_BOX_W; out.height = TNVT_BOX_H;
                        out.getContext("2d").drawImage(c, x0, y0, bw, bh,
                            Math.round((TNVT_BOX_W - dw) / 2), Math.round((TNVT_BOX_H - dh) / 2), dw, dh);
                        resolve(out.toDataURL("image/png"));
                    } catch (e) { reject(e); }
                };
                im.onerror = () => reject(new Error("không tải được ảnh"));
                im.src = src;
            });
        }
        return tnvtCache[src];
    }

    function normalizeTnvtImg(img) {
        const src = img.getAttribute("src") || "";
        if (img.dataset.srlNorm || src.indexOf("thu_nguyen_ve_than_") === -1) return;
        img.dataset.srlNorm = "1";
        img.style.visibility = "hidden";   // tránh nháy ảnh lệch cỡ trước khi chuẩn hóa xong
        getNormalizedTnvt(src)
            .then(url => { img.src = url; })
            .catch(err => console.warn("[Membership] Không chuẩn hóa được logo:", src, err))
            .finally(() => { img.style.visibility = ""; });
    }

    function setupTnvtNormalizer() {
        const scan = root => root.querySelectorAll("img.srl-full-logo-img").forEach(normalizeTnvtImg);
        scan(document);
        new MutationObserver(muts => muts.forEach(m => m.addedNodes.forEach(n => {
            if (n.nodeType !== 1) return;
            if (n.matches("img.srl-full-logo-img")) normalizeTnvtImg(n);
            else scan(n);
        }))).observe(document.body, { childList: true, subtree: true });
    }

    window.addEventListener("DOMContentLoaded", () => {
        setupAutoTrackers();
        setupTnvtNormalizer();
        capturePendingRedeem();
        if (typeof firebase !== "undefined" && firebase.auth) {
            firebase.auth().onAuthStateChanged((user) => {
                watchAccountLock(user);
                if (user) syncMembership(user).then(() => { watchUserBadges(user); promptPendingRedeem(user); });
                else { watchUserBadges(null); promptPendingRedeem(null); }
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
        openTetPicker,
        getPendingTetPicks: () => getPendingTetPicks(window.SRL_MEMBERSHIP?.stats),
        testCelebration
    };
})();