/**
 * =========================================================================
 * MODULE PHÂN HẠNG & THÀNH TỰU (MEMBERSHIP & ACHIEVEMENTS) - SỔ RÈN LUYỆN
 * Phiên bản v9:
 *  - Sửa lỗi không hiện popup chúc mừng khi mở khóa huy hiệu mới
 *  - Hàng đợi chúc mừng (Celebration Queue): Nhận nhiều huy hiệu cùng lúc sẽ
 *    hiển thị lần lượt từng popup một sau mỗi lần bấm "Tuyệt vời!"
 *  - Hiển thị đồng bộ 1 huy hiệu đang trang bị ở cả Sidebar & Welcome Card
 *  - Cho phép người dùng tự do chọn gắn bất kỳ 1 huy hiệu nào đã mở khóa
 *  - Admin sở hữu trọn bộ 12 cấp bậc + 15 huy hiệu đặc biệt & sự kiện
 * =========================================================================
 */
(function () {
    // 0. DANH SÁCH ADMIN ĐỘC QUYỀN
    const ADMIN_EMAILS = [
        "trib2510141@student.ctu.edu.vn"
    ];
    const ADMIN_UIDS = [
        // "Dán_UID_Firebase_Của_Bạn_Vào_Đây"
    ];

    // 1. CẤU HÌNH 12 CẤP BẬC CHÍNH
    const TIERS = [
        {
            id: "member", name: "Member", cssClass: "tier-member", icon: "fa-user",
            condText: "Mới lập tài khoản",
            check: () => true
        },
        {
            id: "standard", name: "Standard", cssClass: "tier-standard", icon: "fa-id-badge",
            condText: "Tham gia đủ 7 ngày + đăng nhập tích lũy 3 ngày",
            check: (s) => s.acc >= 7 && s.act >= 3
        },
        {
            id: "active", name: "Active", cssClass: "tier-active srl-shimmer", icon: "fa-bolt",
            condText: "Tham gia đủ 15 ngày + đăng nhập tích lũy 7 ngày",
            check: (s) => s.acc >= 15 && s.act >= 7
        },
        {
            id: "silver", name: "Silver", cssClass: "tier-silver srl-shimmer", icon: "fa-shield-alt",
            condText: "Tham gia đủ 30 ngày + đăng nhập tích lũy 15 ngày",
            check: (s) => s.acc >= 30 && s.act >= 15
        },
        {
            id: "gold", name: "Gold", cssClass: "tier-gold srl-shimmer", icon: "fa-medal",
            condText: "Tham gia đủ 45 ngày + tích lũy 30 ngày + ĐRL từ 50 trở lên",
            check: (s) => s.acc >= 45 && s.act >= 30 && s.max >= 50
        },
        {
            id: "elite", name: "Elite", cssClass: "tier-elite srl-shimmer", icon: "fa-star",
            condText: "Tham gia đủ 60 ngày + tích lũy 45 ngày + ĐRL từ 70 trở lên",
            check: (s) => s.acc >= 60 && s.act >= 45 && s.max >= 70
        },
        {
            id: "legend", name: "Legend", cssClass: "tier-legend", icon: "fa-fire",
            condText: "Tham gia đủ 100 ngày + tích lũy 90 ngày + ĐRL từ 90 trở lên",
            check: (s) => s.acc >= 100 && s.act >= 90 && (s.max >= 90 || s.c90 >= 1 || s.c100 >= 1)
        },
        {
            id: "diamond", name: "Diamond", cssClass: "tier-diamond srl-shimmer", icon: "fa-gem",
            condText: "Tham gia đủ 150 ngày + tích lũy 110 ngày + ĐRL đạt 100",
            check: (s) => s.acc >= 150 && s.act >= 110 && (s.max >= 100 || s.c100 >= 1)
        },
        {
            id: "vip", name: "VIP", cssClass: "tier-vip", icon: "fa-crown",
            condText: "Tham gia đủ 180 ngày + có 2 lần đạt 90 điểm rèn luyện",
            check: (s) => s.acc >= 180 && (s.c90 + s.c100) >= 2
        },
        {
            id: "vvip", name: "VVIP", cssClass: "tier-vvip", icon: "fa-sun",
            condText: "Tham gia đủ 250 ngày + có 2 lần đạt 100 điểm rèn luyện",
            check: (s) => s.acc >= 250 && s.c100 >= 2
        },
        {
            id: "master", name: "Master", cssClass: "tier-master", icon: "fa-dragon",
            condText: "Tham gia đủ 365 ngày + có 5 lần đạt 100 điểm rèn luyện",
            check: (s) => s.acc >= 365 && s.c100 >= 5
        },
        {
            id: "admin", name: "Admin", cssClass: "tier-admin", icon: "fa-crown",
            condText: "Quản trị viên (Đặc quyền sở hữu toàn bộ hệ thống)",
            check: (s) => s.admin === true
        }
    ];

    // 2. CẤU HÌNH 12 SỰ KIỆN LỄ HỘI THEO NGÀY/THÁNG (Tự mở khóa từ 00:00 ngày sự kiện)
    const EVENT_BADGES = [
        {
            id: "lunar_new_year",
            month: 1, day: 1,
            title: "Lunar New Year",
            badgeText: "Tết Nguyên Đán",
            emoji: "🌸",
            cssClass: "ach-lunar",
            desc: "Đăng nhập vào ngày Tết Nguyên Đán (từ 00:00 ngày 01/01)."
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
            title: "Reunification Day 30/4",
            badgeText: "Reunification",
            emoji: "🔴",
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
            title: "VN National Day 2/9",
            badgeText: "National Day",
            emoji: "🇻🇳",
            cssClass: "ach-national",
            desc: "Đăng nhập chào mừng Quốc khánh Việt Nam 2/9 (từ 00:00 ngày 02/09)."
        },
        {
            id: "trick_or_treat",
            month: 10, day: 1,
            title: "Trick or Treat",
            badgeText: "Trick/Treat",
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
            id: "christmas",
            month: 12, day: 24,
            title: "Christmas",
            badgeText: "Christmas",
            emoji: "🎄",
            cssClass: "ach-christmas",
            desc: "Đăng nhập vào đêm Giáng Sinh (từ 00:00 ngày 24/12)."
        }
    ];

    // 3. TỔNG HỢP THÀNH TỰU ĐẶC BIỆT (Admin tự động mở khóa toàn bộ 15/15)
    function evaluateAchievements(s) {
        const isAdmin = Boolean(s.admin);
        const isStreak30 = isAdmin || s.streak >= 30;
        const isStreak7 = isAdmin || s.streak >= 7;
        const unlockedEvents = s.unlockedEvents || {};

        const baseAchievements = [
            {
                id: "night_owl",
                title: "Cú đêm chăm chỉ",
                badgeText: "Cú Đêm",
                cssClass: "ach-night-owl",
                icon: "fa-moon",
                desc: "Đăng nhập và cập nhật sổ rèn luyện sau 23h đêm.",
                unlocked: isAdmin || Boolean(s.nightOwl)
            },
            {
                id: isStreak30 ? "streak_30" : "streak_7",
                title: isStreak30 ? "Kẻ săn chuỗi (Streak 30)" : "Kẻ săn chuỗi (Streak 7)",
                badgeText: isStreak30 ? "Streak 30 🔥" : "Streak 7",
                cssClass: isStreak30 ? "ach-streak-30" : "ach-streak-7",
                icon: "fa-fire-alt",
                desc: `Mở web liên tiếp ${isStreak30 ? 30 : 7} ngày không đứt quãng (Hiện tại: ${s.streak} ngày).`,
                unlocked: isStreak7
            },
            {
                id: "sv5t",
                title: "Sinh viên 5 Tốt",
                badgeText: "SV 5 Tốt",
                cssClass: "ach-sv5t",
                icon: "fa-star",
                desc: "Hoàn thành đủ 100% checklist tiêu chí Sinh viên 5 Tốt trong app.",
                unlocked: isAdmin || Boolean(s.sv5t)
            }
        ];

        const eventAchievements = EVENT_BADGES.map(ev => ({
            id: ev.id,
            title: ev.title,
            badgeText: ev.badgeText,
            emoji: ev.emoji,
            cssClass: ev.cssClass,
            desc: ev.desc,
            unlocked: isAdmin || Boolean(unlockedEvents[ev.id])
        }));

        return [...baseAchievements, ...eventAchievements];
    }

    function renderBadgeIcon(item) {
        if (item.emoji) {
            return `<span class="srl-emoji">${item.emoji}</span>`;
        }
        return `<i class="fas ${item.icon}"></i>`;
    }

    // 4. TÌM HUY HIỆU ĐANG ĐƯỢC GẮN (TỐI ĐA 1 CÁI DUY NHẤT)
    function resolveEquippedBadge(equippedId, highestTier, stats, achievements) {
        const isAdmin = Boolean(stats.admin);
        if (equippedId) {
            const tierMatch = TIERS.find(t => t.id === equippedId && (isAdmin || t.check(stats)));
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
                    emoji: achMatch.emoji,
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

            /* Thống nhất kích thước dài rộng đều nhau (144px x 28px) */
            .srl-badge,
            .ach-pill {
                position: relative;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 6px;
                width: 144px;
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
                transition: transform 0.2s ease;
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

            /* Phiên bản thu gọn đồng đều khi nằm dưới MSSV trong Sidebar */
            .sidebar-profile .srl-badge,
            .sidebar-profile .ach-pill {
                width: 118px;
                height: 23px;
                padding: 0 7px;
                font-size: 9px;
                gap: 4px;
            }
            .sidebar-profile .srl-emoji {
                font-size: 10.5px;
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

            /* 12 Cấp bậc */
            .tier-member { background: rgba(148,163,184,0.16); color: #475569; border: 1px solid rgba(148,163,184,0.55); }
            body.dark-mode .tier-member { color: #94a3b8; }

            .tier-standard { background: rgba(56,189,248,0.16); color: #0284c7; border: 1px solid rgba(56,189,248,0.5); }
            body.dark-mode .tier-standard { color: #38bdf8; }

            .tier-active { background: rgba(16,185,129,0.18); color: #059669; border: 1px solid rgba(16,185,129,0.55); box-shadow: 0 0 10px rgba(16,185,129,0.22); }
            body.dark-mode .tier-active { color: #10b981; }

            .tier-silver { background: linear-gradient(135deg, #cbd5e1, #f1f5f9); color: #334155; border: 1px solid #94a3b8; }
            body.dark-mode .tier-silver { background: linear-gradient(135deg, rgba(148,163,184,0.28), rgba(226,232,240,0.35)); color: #e2e8f0; border-color: rgba(226,232,240,0.65); }

            .tier-gold { background: linear-gradient(135deg, #fef3c7, #fde68a); color: #b45309; border: 1px solid #f59e0b; box-shadow: 0 0 12px rgba(245,158,11,0.25); }
            body.dark-mode .tier-gold { background: linear-gradient(135deg, rgba(245,158,11,0.25), rgba(253,224,71,0.28)); color: #fbbf24; border-color: rgba(251,191,36,0.65); }

            .tier-elite { background: linear-gradient(135deg, #2563eb, #0284c7); color: #fff; border: 1px solid #38bdf8; box-shadow: 0 0 14px rgba(37,99,235,0.4); }
            .tier-legend { background: linear-gradient(135deg, #7c3aed, #a855f7); color: #fff; border: 1px solid #c084fc; animation: srlPurple 2.6s infinite ease-in-out; }
            @keyframes srlPurple { 0%, 100% { box-shadow: 0 0 8px rgba(168,85,247,0.35); } 50% { box-shadow: 0 0 18px rgba(192,132,252,0.75); } }

            .tier-diamond { background: linear-gradient(135deg, #06b6d4 0%, #bae6fd 50%, #3b82f6 100%); color: #082f49; border: 1px solid #e0f2fe; box-shadow: 0 0 16px rgba(6,182,212,0.55); }
            .tier-vip { background: linear-gradient(135deg, #e11d48 0%, #fb7185 55%, #f59e0b 100%); color: #fff; border: 1.5px solid #fde68a; box-shadow: 0 0 16px rgba(225,29,72,0.5); }

            .tier-vvip {
                background: linear-gradient(90deg, #38bdf8, #818cf8, #ec4899, #f59e0b, #38bdf8);
                background-size: 250% auto;
                color: #fff; border: 1.5px solid rgba(255,255,255,0.75);
                box-shadow: 0 0 18px rgba(236,72,153,0.5);
                animation: srlHolo 3s linear infinite;
            }
            @keyframes srlHolo { to { background-position: 250% center; } }

            .tier-master {
                background: #0f172a; border: 1.5px solid #f97316;
                box-shadow: 0 0 16px rgba(249,115,22,0.65);
            }
            .tier-master span, .tier-master i {
                background: linear-gradient(90deg, #fde047, #f97316, #fde047);
                background-size: 200% auto;
                -webkit-background-clip: text; background-clip: text;
                -webkit-text-fill-color: transparent;
                animation: srlHolo 2.5s linear infinite;
            }

            /* Huy hiệu ADMIN: Đỏ đậm huyết dụ (Crimson Ruby) + Viền đen ánh đỏ vàng + Vương miện */
            .tier-admin {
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
            .tier-admin i {
                color: #fde047;
                filter: drop-shadow(0 0 5px rgba(253, 224, 71, 0.95));
                animation: srlAdminCrown 2.4s infinite ease-in-out;
            }
            .tier-admin span {
                background: linear-gradient(90deg, #ffffff 0%, #fef08a 50%, #ffffff 100%);
                background-size: 200% auto;
                -webkit-background-clip: text;
                background-clip: text;
                -webkit-text-fill-color: transparent;
                font-weight: 900;
                letter-spacing: 1px;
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

            /* 3 Thành tựu hoạt động */
            .ach-night-owl { background: linear-gradient(135deg, #1e1b4b, #312e81); color: #fde047; border: 1px solid rgba(253,224,71,0.65); }
            .ach-streak-7 { background: rgba(249,115,22,0.18); color: #ea580c; border: 1px solid rgba(251,146,60,0.65); }
            body.dark-mode .ach-streak-7 { color: #fb923c; }
            .ach-streak-30 { background: linear-gradient(135deg, #ea580c, #dc2626); color: #fef08a; border: 1px solid #fde047; }
            .ach-sv5t { background: linear-gradient(135deg, #0284c7, #0d9488); color: #fff; border: 1px solid #fde047; }
            .ach-sv5t i { color: #fde047; }

            /* 12 Huy hiệu Sự kiện Lễ hội */
            .ach-christmas { background: linear-gradient(135deg, #15803d, #b91c1c); color: #fff; border: 1px solid #fde047; box-shadow: 0 0 10px rgba(22,163,74,0.35); }
            .ach-lunar { background: linear-gradient(135deg, #dc2626, #f59e0b); color: #fef08a; border: 1px solid #fde047; box-shadow: 0 0 10px rgba(239,68,68,0.4); }
            .ach-halloween { background: linear-gradient(135deg, #18181b, #ea580c); color: #fed7aa; border: 1px solid #f97316; box-shadow: 0 0 10px rgba(234,88,12,0.45); }
            .ach-trick { background: linear-gradient(135deg, #6b21a8, #d97706); color: #fef3c7; border: 1px solid #fbbf24; }
            .ach-color { background: linear-gradient(90deg, #ec4899, #8b5cf6, #06b6d4, #10b981); color: #fff; border: 1px solid rgba(255,255,255,0.75); }
            .ach-midautumn { background: linear-gradient(135deg, #1e1b4b, #b45309); color: #fde68a; border: 1px solid #f59e0b; box-shadow: 0 0 10px rgba(245,158,11,0.35); }
            .ach-easter { background: linear-gradient(135deg, #ec4899, #8b5cf6); color: #fff; border: 1px solid #f9a8d4; }
            .ach-lantern { background: linear-gradient(135deg, #991b1b, #ea580c); color: #fef08a; border: 1px solid #fb923c; box-shadow: 0 0 10px rgba(234,88,12,0.35); }
            .ach-earth { background: linear-gradient(135deg, #0369a1, #059669); color: #ecfdf5; border: 1px solid #34d399; }
            .ach-valentine { background: linear-gradient(135deg, #be185d, #f43f5e); color: #fff; border: 1px solid #fda4af; box-shadow: 0 0 10px rgba(244,63,94,0.4); }
            .ach-reunification { background: linear-gradient(135deg, #b91c1c 0%, #dc2626 55%, #f59e0b 100%); color: #fef08a; border: 1px solid #fde047; box-shadow: 0 0 10px rgba(220,38,38,0.45); }
            .ach-national { background: linear-gradient(135deg, #991b1b 0%, #dc2626 50%, #eab308 100%); color: #ffffff; border: 1.5px solid #fde047; box-shadow: 0 0 12px rgba(234,179,8,0.45); }

            /* Modal Chi tiết - Ẩn thanh cuộn scrollbar nhưng vẫn cuộn chuột bình thường */
            .srl-mem-backdrop {
                position: fixed; inset: 0; z-index: 2147483640;
                background: rgba(15, 23, 42, 0.55); backdrop-filter: blur(6px);
                display: flex; align-items: center; justify-content: center; padding: 16px;
            }
            .srl-mem-modal {
                width: 100%; max-width: 490px; max-height: 85vh;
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
                margin-bottom: 16px; font-size: 12.5px; line-height: 1.7;
            }
            .srl-mem-sec-title {
                font-size: 12px; font-weight: 800; text-transform: uppercase;
                color: #64748b; margin-bottom: 8px;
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

            /* Nút Gắn huy hiệu trong Modal */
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
                transform: scale(1.4);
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
                70% { transform: scale(1.52) rotate(4deg); opacity: 1; }
                100% { transform: scale(1.4) rotate(0deg); opacity: 1; }
            }
            @keyframes srlSpinRays { to { transform: rotate(360deg); } }
            @keyframes srlConfettiFall {
                0% { transform: translateY(0) rotate(0deg); opacity: 1; }
                85% { opacity: 1; }
                100% { transform: translateY(105vh) rotate(720deg); opacity: 0; }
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

        const badgeHTML = isAchievement
            ? `<span class="ach-pill ${item.cssClass}">${renderBadgeIcon(item)}<span>${item.badgeText}</span></span>`
            : `<span class="srl-badge ${item.cssClass}"><i class="fas ${item.icon}"></i><span>${item.name}</span></span>`;

        const subTitle = isAchievement ? "MỞ KHÓA THÀNH TỰU MỚI!" : "CHÚC MỪNG THĂNG HẠNG!";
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

        overlay.querySelector("#srlCelebCloseBtn").onclick = closeAndNext;
        overlay.onclick = (e) => { if (e.target === overlay) closeAndNext(); };
    }

    function showUnlockCelebration(item, isAchievement = false) {
        enqueueCelebration({
            type: isAchievement ? "ach" : "tier",
            item
        });
    }

    function checkAndTriggerCelebration(uid, stats, currentTier, achievements) {
        const storageKey = `srl_seen_mem_${uid}`;
        let seen = null;
        try {
            seen = JSON.parse(localStorage.getItem(storageKey));
        } catch (_) {}

        const isAdmin = Boolean(stats.admin);
        const unlockedTiers = TIERS.filter(t => isAdmin || t.check(stats));
        const unlockedAchs = achievements.filter(a => a.unlocked);

        // Luôn bỏ qua 'member' mặc định, mọi huy hiệu khác chưa có trong seen đều hiện thông báo
        let seenTierIds = seen && Array.isArray(seen.tierIds) ? [...seen.tierIds] : ["member"];
        const seenAchIds = seen && Array.isArray(seen.achIds) ? [...seen.achIds] : [];

        if (!seen) {
            localStorage.setItem(storageKey, JSON.stringify({
                tierId: "member",
                tierIds: seenTierIds,
                achIds: seenAchIds
            }));
        }

        // 1. Đưa các CẤP BẬC chưa thông báo vào hàng đợi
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

        // 2. Đưa các THÀNH TỰU & SỰ KIỆN chưa thông báo vào hàng đợi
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

    // 7. HÀM XỬ LÝ NGÀY, STREAK & KIỂM TRA SỰ KIỆN LỄ HỘI (0H NGÀY SỰ KIỆN)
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
        let count100 = 0;

        const history = Array.isArray(userData.drlHistory) ? userData.drlHistory
                      : (userData.semesters && typeof userData.semesters === "object" ? Object.values(userData.semesters) : []);

        history.forEach(item => {
            const score = Number(item?.totalScore ?? item?.score ?? 0);
            if (score > maxScore) maxScore = score;
            if (score >= 90) count90++;
            if (score >= 100) count100++;
        });

        return { maxScore, count90, count100 };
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
        return updated;
    }

    // 8. CHỌN GẮN 1 HUY HIỆU DUY NHẤT LÊN HỒ SƠ
    async function equipBadge(badgeId) {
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

            if (lastActiveDate !== today) {
                activeDays += 1;
                streak = (lastActiveDate === yesterday) ? (streak + 1) : 1;
            }

            const isAdmin = ADMIN_UIDS.includes(user.uid) || (user.email && ADMIN_EMAILS.includes(user.email.toLowerCase()));
            const isNightOwl = Boolean(data.nightOwl) || (currentHour >= 23 || currentHour < 4);
            const isSv5t = Boolean(data.sv5tCompleted);
            const unlockedEvents = checkTodayEventBadges(data.unlockedEvents || {});

            const scoreStats = extractScoreStats(data);
            const stats = {
                acc: calcAccountDays(createdAt),
                act: activeDays,
                streak: streak,
                max: scoreStats.maxScore,
                c90: scoreStats.count90,
                c100: scoreStats.count100,
                nightOwl: isNightOwl,
                sv5t: isSv5t,
                admin: isAdmin,
                unlockedEvents
            };

            let currentTier = TIERS[0];
            for (const t of TIERS) {
                if (t.check(stats)) currentTier = t;
            }

            const achievements = evaluateAchievements(stats);
            const equipped = resolveEquippedBadge(data.equippedBadge, currentTier, stats, achievements);

            await userRef.set({
                createdAt,
                activeDays,
                streak,
                lastActiveDate: today,
                nightOwl: isNightOwl,
                unlockedEvents,
                tier: currentTier.id,
                equippedBadge: equipped.id
            }, { merge: true });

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
        const pillClass = equipped.type === "ach" ? `ach-pill ${equipped.cssClass}` : `srl-badge ${equipped.cssClass}`;
        const badgeHTML = `
            <span class="${pillClass}" title="${equipped.tooltip}">
                ${renderBadgeIcon(equipped)}
                <span>${equipped.label}</span>
            </span>
        `;

        // Render đồng bộ cho cả Sidebar (#user-tier-badge) và Thẻ chào mừng (#welcome-tier-badge)
        ["user-tier-badge", "welcome-tier-badge"].forEach(targetId => {
            const box = document.getElementById(targetId);
            if (!box) return;
            box.innerHTML = badgeHTML;
            box.onclick = (e) => {
                e.stopPropagation();
                openMembershipModal(state);
            };
        });
    }

    // 10. POPUP CHỌN GẮN 1 HUY HIỆU (12 CẤP BẬC + 15 THÀNH TỰU ĐẶC BIỆT)
    function openMembershipModal(state) {
        const old = document.getElementById("srl-mem-modal-wrap");
        if (old) old.remove();

        const { stats, achievements, equipped } = state;
        const wrap = document.createElement("div");
        wrap.id = "srl-mem-modal-wrap";
        wrap.className = "srl-mem-backdrop";
        wrap.innerHTML = `
            <div class="srl-mem-modal">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
                    <h3 style="font-size:17px; font-weight:800;">Chọn Huy Hiệu Hiển Thị (Tối đa 1)</h3>
                    <button id="srlMemCloseBtn" style="background:none; border:none; color:#64748b; font-size:22px; cursor:pointer; line-height:1;">&times;</button>
                </div>

                <div class="srl-mem-summary">
                    <div>• Tham gia hệ thống: <strong>${stats.acc} ngày</strong> &nbsp;|&nbsp; Tích lũy: <strong>${stats.act} ngày</strong></div>
                    <div>• Chuỗi đăng nhập liên tiếp: <strong>${stats.streak} ngày</strong> &nbsp;|&nbsp; ĐRL cao nhất: <strong>${stats.max}đ</strong></div>
                </div>

                <div class="srl-mem-sec-title">Thành tựu đặc biệt & Sự kiện (${achievements.filter(a => a.unlocked).length}/${achievements.length})</div>
                <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:16px;">
                    ${achievements.map(a => {
                        const isEquipped = equipped.id === a.id;
                        return `
                            <div class="srl-mem-row ${isEquipped ? "is-equipped" : ""}" style="opacity:${a.unlocked ? 1 : 0.72};">
                                <div>
                                    <span class="ach-pill ${a.cssClass}">${renderBadgeIcon(a)}<span>${a.badgeText}</span></span>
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

                <div class="srl-mem-sec-title">Lộ trình 12 cấp bậc</div>
                <div style="display:flex; flex-direction:column; gap:8px;">
                    ${TIERS.map(t => {
                        const unlocked = Boolean(stats.admin) || t.check(stats);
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

        wrap.querySelector("#srlMemCloseBtn").onclick = () => wrap.remove();
        wrap.onclick = (e) => { if (e.target === wrap) wrap.remove(); };
    }

    // 11. HÀM MỞ KHÓA THÀNH TỰU THỦ CÔNG / TEST SỰ KIỆN
    async function unlockSpecialAchievement(type) {
        if (typeof firebase === "undefined" || !firebase.auth) return;
        const user = firebase.auth().currentUser;
        if (!user) return;
        const db = firebase.firestore();
        const updates = {};
        if (type === "sv5t") updates.sv5tCompleted = true;
        else if (type === "nightOwl") updates.nightOwl = true;
        else {
            updates[`unlockedEvents.${type}`] = true;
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
                }
                setTimeout(() => {
                    const user = firebase.auth().currentUser;
                    if (user) syncMembership(user);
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

    // 13. HÀM TEST HIỆU ỨNG NHẬN HUY HIỆU (Hỗ trợ truyền 1 ID hoặc mảng nhiều ID để test hàng đợi)
    function testCelebration(ids = ["gold", "night_owl", "lunar_new_year"]) {
        const list = Array.isArray(ids) ? ids : [ids];
        const dummyAchs = evaluateAchievements({ admin: true, streak: 30 });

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
        openMembershipModal,
        testCelebration
    };
})();