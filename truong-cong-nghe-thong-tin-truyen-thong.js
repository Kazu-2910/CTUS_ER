/* =====================================================================
   CHƯƠNG TRÌNH ĐÀO TẠO — TRƯỜNG CÔNG NGHỆ THÔNG TIN VÀ TRUYỀN THÔNG (K51 & K52)
   Ban hành theo Quyết định số 3268/QĐ-ĐHCT ngày 23/6/2026
   Đại trà (161 TC):  7480101 KHMT | 7480102 MMT&TTDL | 7480103 KTPM | 7480104 HTTT
                      7480107 TTNT | 7480201 CNTT (+ Cơ sở Hậu Giang) | 7480202 ATTT
                      7320104 TTĐPT (Truyền thông đa phương tiện)
   Chất lượng cao (168 TC):  7480102C | 7480103C | 7480104C | 7480201C
   Phải được nạp SAU common.js.
   ===================================================================== */
(function () {
    if (!window.CTDT) return;
    const { mk, generalEducation, generalEducationCLC } = window.CTDT;

    /* ------------------------------------------------------------------
       Tiện ích
       row = [mã, tên, số TC, LT, TH, tiên quyết, song hành]
       ------------------------------------------------------------------ */
    function rows(block, cap, list) {
        return list.map(r => mk(r[0], r[1], block, r[2], cap ? "TC" : "BB", r[3], r[4], r[5], r[6], cap || undefined));
    }

    /* Học phần điều kiện / nhóm tự chọn lấy từ common.js (đã đúng mã theo khóa) */
    function qp(n) {
        return generalEducation(n)
            .filter(c => ["QP010E", "QP011E", "QP012", "QP013"].includes(c.code))
            .map(c => c.code === "QP012" ? { ...c, lt: 24, th: 21 } : c);
    }
    function gdtc(n) { return generalEducation(n).filter(c => c.capGroup === "GDTC_3"); }
    function kl(n)   { return generalEducation(n).filter(c => c.code === "KL001E" || c.code === "KL010E"); }

    /* Ngoại ngữ (chọn 10 TC: Anh văn HOẶC Pháp văn) */
    const NN_PREREQ = {
        XH024: "XH023", XH025: "XH024", XH031: "XH025", XH032: "XH031", XH033: "XH032",
        FL002: "FL001", FL003: "FL002", FL007: "FL003", FL008: "FL007", FL009: "FL008"
    };
    function nn10(n) {
        return generalEducation(n)
            .filter(c => c.capGroup === "NN_10")
            .map(c => ({ ...c, prereq: NN_PREREQ[c.code] || "", coreq: "" }));
    }

    /* Tiếng Anh tăng cường 17 TC (hệ chất lượng cao) — khối 0 */
    function av17(n) { return generalEducationCLC(n).filter(c => c.block === 0); }

    function ml(block) {
        return rows(block, null, [
            ["ML014", "Triết học Mác - Lênin", 3, 45, 0],
            ["ML016", "Kinh tế chính trị Mác - Lênin", 2, 30, 0, "ML014"],
            ["ML018", "Chủ nghĩa xã hội khoa học", 2, 30, 0, "ML016"],
            ["ML019", "Lịch sử Đảng Cộng sản Việt Nam", 2, 30, 0, "ML018"],
            ["ML021", "Tư tưởng Hồ Chí Minh", 2, 30, 0, "ML019"]
        ]);
    }

    /* Nhóm tự chọn đại cương (chọn 2 TC) */
    const DC = {
        ML007:  ["ML007",  "Logic học đại cương", 2, 30, 0],
        XH028:  ["XH028",  "Xã hội học đại cương", 2, 30, 0],
        XH011:  ["XH011",  "Cơ sở văn hóa Việt Nam", 2, 30, 0],
        XH012:  ["XH012",  "Tiếng Việt thực hành", 2, 30, 0],
        XH014:  ["XH014",  "Văn bản và lưu trữ học đại cương", 2, 30, 0],
        KN001E: ["KN001E", "Kỹ năng mềm", 2, 20, 20],
        KN002E: ["KN002E", "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20]
    };
    function tcDc(codes) { return rows(1, "TC_DC", codes.map(c => DC[c])); }

    /* =========================================================================
       KHỐI ĐẠI CƯƠNG CHUNG — HỆ ĐẠI TRÀ (HTTT, CNTT, ATTT): 56 TC (41 BB + 15 TC)
       ========================================================================= */
    function dcDaiTra(n, ct100) {
        return [
            ...qp(n), ...gdtc(n), ...nn10(n), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011", "XH012", "XH014", "KN001E", "KN002E"]),
            ...rows(1, null, [
                ["TN001", "Vi - Tích phân A1", 3, 45, 0],
                ["TN002", "Vi - Tích phân A2", 4, 60, 0, "TN001"],
                ["TN010", "Xác suất thống kê", 3, 45, 0],
                ["TN012", "Đại số tuyến tính và hình học", 4, 60, 0],
                [ct100 || "CT100", "Kỹ năng học đại học", 2, 20, 20],
                ["CT005", "Nền tảng công nghệ số", 4, 30, 60]
            ])
        ];
    }

    /* Cơ sở ngành chung của ATTT, MMT&TTDL, KTPM, KHMT — 46 TC bắt buộc */
    function csnChung() {
        return rows(2, null, [
            ["CT172E", "Toán rời rạc", 4, 60, 0],
            ["CT101",  "Lập trình căn bản A", 4, 30, 60],
            ["CT177",  "Cấu trúc dữ liệu", 3, 30, 30, "CT101"],
            ["CT175",  "Lý thuyết đồ thị", 3, 30, 30, "CT177"],
            ["CT174",  "Phân tích và thiết kế thuật toán", 3, 30, 30, "CT177"],
            ["CT180",  "Cơ sở dữ liệu", 3, 30, 30, "CT177"],
            ["CT173",  "Kiến trúc máy tính", 3, 45, 0],
            ["CT178",  "Nguyên lý hệ điều hành", 3, 30, 30, "CT173"],
            ["CT112",  "Mạng máy tính", 3, 30, 30, "CT178"],
            ["CT176",  "Lập trình hướng đối tượng", 3, 30, 30, "CT101"],
            ["CT296",  "Phân tích và thiết kế hệ thống thông tin", 3, 30, 30, "CT180"],
            ["CT182",  "Ngôn ngữ mô hình hóa", 3, 30, 30, "CT176", "CT180"],
            ["CT179",  "Quản trị hệ thống", 3, 30, 30],
            ["CT188",  "Nhập môn lập trình Web", 3, 30, 30],
            ["CT190E", "Nhập môn trí tuệ nhân tạo", 2, 20, 20]
        ]);
    }

    /* =========================================================================
       1. HỆ THỐNG THÔNG TIN (7480104) — 161 TC
       ========================================================================= */
    function buildHTTT(n) {
        const csn = rows(2, null, [
            ["CT101",  "Lập trình căn bản A", 4, 30, 60],
            ["CT177",  "Cấu trúc dữ liệu", 3, 30, 30],
            ["CT174",  "Phân tích và thiết kế thuật toán", 3, 30, 30, "CT177"],
            ["CT172E", "Toán rời rạc", 4, 60, 0],
            ["CT175",  "Lý thuyết đồ thị", 3, 30, 30, "CT177"],
            ["CT190E", "Nhập môn trí tuệ nhân tạo", 2, 20, 20],
            ["CT180",  "Cơ sở dữ liệu", 3, 30, 30],
            ["CT182",  "Ngôn ngữ mô hình hóa", 3, 30, 30, "CT176", "CT180"],
            ["CT296",  "Phân tích và thiết kế hệ thống thông tin", 3, 30, 30, "CT180"],
            ["CT173",  "Kiến trúc máy tính", 3, 45, 0],
            ["CT178",  "Nguyên lý hệ điều hành", 3, 30, 30, "CT173"],
            ["CT112",  "Mạng máy tính", 3, 30, 30, "CT178"],
            ["CT176",  "Lập trình hướng đối tượng", 3, 30, 30, "CT101"],
            ["CT205",  "Quản trị cơ sở dữ liệu", 3, 30, 30, "CT180"],
            ["CT188",  "Nhập môn lập trình web", 3, 30, 30]
        ]);
        const cn = [
            ...rows(3, null, [
                ["CT252E", "Niên luận cơ sở ngành hệ thống thông tin", 3, 0, 90, "CT180"],
                ["CT076T", "Phân tích dữ liệu", 3, 30, 30],
                ["CT576T", "Phân tích và thiết kế hệ thống nâng cao", 3, 30, 30],
                ["CT273E", "Giao diện người - máy", 3, 30, 30, "CT296"],
                ["CT574T", "Cơ sở dữ liệu nâng cao", 3, 30, 30, "CT180"],
                ["CT291",  "Lập trình ứng dụng", 3, 30, 30, "CT180"],
                ["CT299",  "Phát triển hệ thống web", 3, 30, 30, "CT180, CT188"],
                ["CT567T", "Xử lý ngôn ngữ tự nhiên", 3, 30, 30],
                ["CT075T", "Kho dữ liệu và Khai phá dữ liệu", 3, 30, 30],
                ["CT263E", "Niên luận ngành hệ thống thông tin", 3, 0, 90, "CT296, CT291"],
                ["CT511E", "Thực tập doanh nghiệp - HTTT", 5, 0, 150, "≥ 125 TC, CT296"]
            ]),
            /* Tự chọn chuyên ngành (chọn 9 TC) */
            ...rows(3, "TC_CN_9", [
                ["CT568T",  "Chuyên đề phát triển các hệ thống thông tin thông minh", 3, 30, 30, "CT296"],
                ["CT258E",  "Phát triển hệ thống thương mại điện tử", 3, 30, 30, "CT296"],
                ["CT080ET", "Hệ thống thông tin địa lý", 3, 30, 30, "CT296"],
                ["CT569T",  "Công nghệ Blockchain", 3, 30, 30],
                ["CT561T",  "Ứng dụng thị giác máy tính trong hệ thống thông tin", 3, 30, 30, "CT296"],
                ["CT255E",  "Nghiệp vụ thông minh", 3, 30, 30, "CT296"],
                ["CT259E",  "Tổng quan về hệ thống e-learning", 3, 30, 30]
            ]),
            /* Tốt nghiệp (chọn 15 TC) */
            ...rows(3, "TC_TN_15", [
                ["CT551E", "Luận văn tốt nghiệp - HTTT", 15, 0, 450, "≥ 125 TC, CT296"],
                ["CT503E", "Tiểu luận tốt nghiệp - HTTT", 6, 0, 180, "CT296"],
                ["CT575T", "Tìm kiếm thông tin", 3, 30, 30, "CT176"],
                ["CT280",  "Cơ sở dữ liệu NoSQL", 3, 30, 30, "CT180"],
                ["CT512",  "Điện toán đám mây và IoT", 3, 30, 30, "CT112"],
                ["CT570T", "Web ngữ nghĩa", 3, 30, 30, "CT296"],
                ["CT571T", "Dữ liệu lớn", 3, 30, 30, "CT180"],
                ["CT572T", "Hệ thống quản trị tri thức", 3, 30, 30, "CT190E"],
                ["CT254E", "Bảo mật, an toàn hệ thống thông tin", 3, 30, 30, "CT296"],
                ["CT265",  "Hệ cơ sở dữ liệu đa phương tiện", 3, 30, 30, "CT180"]
            ])
        ];
        return [...dcDaiTra(n), ...csn, ...cn];
    }

    /* =========================================================================
       2. CÔNG NGHỆ THÔNG TIN (7480201) — 161 TC
       ========================================================================= */
    function buildCNTT(n) {
        const csn = rows(2, null, [
            ["CT101",  "Lập trình căn bản A", 4, 30, 60],
            ["CT177",  "Cấu trúc dữ liệu", 3, 30, 30, "CT101"],
            ["CT174",  "Phân tích và thiết kế thuật toán", 3, 30, 30, "CT177"],
            ["CT172",  "Toán rời rạc", 4, 60, 0],
            ["CT175",  "Lý thuyết đồ thị", 3, 30, 30, "CT177"],
            ["CT190",  "Nhập môn trí tuệ nhân tạo", 2, 20, 20],
            ["CT180",  "Cơ sở dữ liệu", 3, 30, 30, "CT177"],
            ["CT182",  "Ngôn ngữ mô hình hóa", 3, 30, 30, "CT176", "CT180"],
            ["CT296",  "Phân tích và thiết kế hệ thống thông tin", 3, 30, 30, "CT180"],
            ["CT173",  "Kiến trúc máy tính", 3, 45, 0],
            ["CT178",  "Nguyên lý hệ điều hành", 3, 30, 30, "CT173"],
            ["CT112",  "Mạng máy tính", 3, 30, 30, "CT178"],
            ["CT176",  "Lập trình hướng đối tượng", 3, 30, 30, "CT101"],
            ["CT179",  "Quản trị hệ thống", 3, 30, 30],
            ["CT188",  "Nhập môn lập trình web", 3, 30, 30]
        ]);
        const cn = [
            ...rows(3, null, [
                ["CT271E", "Niên luận cơ sở - CNTT", 3, 0, 90, "CT174, CT176"],
                ["CT273",  "Giao diện người - máy", 3, 30, 30],
                ["CT294",  "Máy học ứng dụng", 3, 30, 30],
                ["CT202",  "Nguyên lý máy học", 3, 30, 30],
                ["CT467",  "Quản trị dữ liệu", 3, 30, 30, "CT180"],
                ["CT293",  "Mạng và truyền thông dữ liệu", 3, 30, 30, "CT112"],
                ["CT275",  "Công nghệ Web", 3, 30, 30, "CT188"],
                ["CT300",  "Phát triển phần mềm", 3, 30, 30, "CT176"],
                ["CT223",  "Quản lý dự án phần mềm", 3, 30, 30],
                ["CT222",  "An toàn hệ thống", 3, 30, 30],
                ["CT466E", "Niên luận - CNTT", 3, 0, 90, "MIN_80"],
                ["CT518E", "Thực tập doanh nghiệp - CNTT", 5, 0, 150, "MIN_125"]
            ]),
            /* Tự chọn chuyên ngành (chọn 6 TC) */
            ...rows(3, "TC_CN_6", [
                ["CT211",  "An ninh mạng", 3, 30, 30],
                ["CT297",  "Pháp y máy tính", 3, 30, 30],
                ["CT449",  "Phát triển ứng dụng Web", 3, 30, 30],
                ["CT484",  "Phát triển ứng dụng di động", 3, 30, 30],
                ["CT522",  "Nền tảng về internet vạn vật", 3, 30, 30],
                ["CT562T", "Phân tích và thiết kế giải thuật nâng cao", 3, 30, 30],
                ["CT566T", "Phần mềm tự do mã nguồn mở", 3, 30, 30],
                ["CT279",  "Blockchain", 3, 30, 30]
            ]),
            /* Tốt nghiệp (chọn 15 TC) */
            ...rows(3, "TC_TN_15", [
                ["CT550E", "Luận văn tốt nghiệp - CNTT", 15, 0, 450, "MIN_120"],
                ["CT501E", "Tiểu luận tốt nghiệp - CNTT", 6, 0, 180, "MIN_120"],
                ["CT478",  "Trung tâm dữ liệu", 3, 30, 30],
                ["CT283",  "Hệ thống chịu lỗi", 3, 30, 30],
                ["CT233",  "Điện toán đám mây", 3, 30, 30],
                ["CT482",  "Xử lý dữ liệu lớn", 3, 30, 30],
                ["CT210",  "Thị giác máy tính", 3, 30, 30],
                ["CT219",  "Xử lý ngôn ngữ tự nhiên", 3, 30, 30],
                ["CT312",  "Khai khoáng dữ liệu", 3, 30, 30],
                ["CT563T", "Máy học nâng cao", 3, 30, 30],
                ["CT564T", "Thị giác máy tính nâng cao", 3, 30, 30],
                ["CT565T", "Xử lý ngôn ngữ tự nhiên nâng cao", 3, 30, 30]
            ])
        ];
        return [...dcDaiTra(n), ...csn, ...cn];
    }

    /* =========================================================================
       3. AN TOÀN THÔNG TIN (7480202) — 161 TC
       ========================================================================= */
    function buildATTT(n) {
        const csn = csnChung();
        const cn = [
            ...rows(3, null, [
                ["CT335",  "Thiết kế và cài đặt mạng", 3, 30, 30, "CT112"],
                ["CT428",  "Lập trình Web", 3, 30, 30, "CT180, CT188"],
                ["CT294",  "Máy học ứng dụng", 3, 30, 30],
                ["CT197",  "Cơ sở lý thuyết mật mã", 3, 30, 30, "CT177"],
                ["CT211",  "An ninh mạng", 3, 30, 30, "CT112"],
                ["CT485",  "Các kỹ thuật tấn công mạng", 3, 30, 30, "CT112"],
                ["CT489E", "Luật an ninh mạng và đạo đức trong lĩnh vực CNTT", 2, 30, 0],
                ["CT490",  "An ninh Web", 3, 30, 30, "CT428"],
                ["CT491E", "Niên luận cơ sở an toàn thông tin", 3, 0, 90, "MIN_90"],
                ["CT492E", "Niên luận an toàn thông tin", 3, 0, 90, "MIN_110"],
                ["CT493E", "Thực tập doanh nghiệp - An toàn thông tin", 5, 0, 150, "≥ 125 TC, CT211, CT296, CT335, CT490"]
            ]),
            /* Tự chọn chuyên ngành (chọn 10 TC từ nhóm N1 hoặc N2) */
            ...rows(3, "TC_CN_10", [
                ["CT297",  "Pháp y máy tính", 3, 30, 30],
                ["CT486",  "Phát hiện và phân tích mã độc", 3, 30, 30, "CT112"],
                ["CT228",  "Tường lửa", 3, 30, 30, "CT335"],
                ["CT212",  "Quản trị mạng", 3, 30, 30, "CT112"],
                ["CT127",  "Lý thuyết thông tin", 2, 30, 0],
                ["CT344",  "Giải quyết sự cố mạng", 2, 30, 0, "CT335"],
                ["CT225",  "Lập trình Python", 2, 20, 20],
                ["CT221",  "Lập trình mạng", 3, 30, 30, "CT112, CT176"],
                ["CT274",  "Lập trình cho thiết bị di động", 3, 30, 30, "CT176"],
                ["CT279",  "Blockchain", 3, 30, 30],
                ["CT098",  "Phát triển ứng dụng IoT", 3, 30, 30],
                ["CT488",  "Bảo mật hệ thống IoT", 2, 20, 20, "CT112"]
            ]),
            /* Tốt nghiệp (chọn 15 TC) */
            ...rows(3, "TC_TN_15", [
                ["CT556E", "Luận văn tốt nghiệp - ATTT", 15, 0, 450, "MIN_125"],
                ["CT520E", "Tiểu luận tốt nghiệp - ATTT", 6, 0, 180, "MIN_125"],
                ["CT338",  "Mạng không dây và di động", 2, 30, 0, "CT112"],
                ["CT232E", "Đánh giá hiệu năng mạng", 3, 30, 30, "CT112"],
                ["CT233",  "Điện toán đám mây", 3, 30, 30],
                ["CT207E", "Phát triển phần mềm mã nguồn mở", 3, 30, 30],
                ["CT223",  "Quản lý dự án phần mềm", 3, 30, 30],
                ["CT235",  "Quản trị mạng trên MS Windows", 3, 30, 30, "CT112"],
                ["CT467",  "Quản trị dữ liệu", 3, 30, 30, "CT180"],
                ["CT251",  "Phát triển ứng dụng trên Windows", 3, 30, 30, "CT180, CT176"],
                ["CT206",  "Phát triển ứng dụng trên Linux", 3, 30, 30, "CT180, CT176"],
                ["CT230",  "Phát triển ứng dụng hướng dịch vụ", 3, 30, 30, "CT428"],
                ["CT238E", "Phân lớp dữ liệu lớn", 3, 30, 30],
                ["CT482",  "Xử lý dữ liệu lớn", 3, 30, 30, "CT176"],
                ["CT332",  "Trí tuệ nhân tạo", 3, 30, 30],
                ["CT273",  "Giao diện người - máy", 3, 30, 30]
            ])
        ];
        return [...dcDaiTra(n), ...csn, ...cn];
    }

    /* =========================================================================
       4. HỆ THỐNG THÔNG TIN — CHẤT LƯỢNG CAO (7480104C) — 168 TC
          17 (Anh văn tăng cường) + 40 + 44 + 67
       ========================================================================= */
    function buildHTTTCLC(n) {
        const dc = [
            ...av17(n), ...qp(n), ...gdtc(n), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH014", "KN001E"]),
            ...rows(1, null, [
                ["CT052H", "Đại số tuyến tính và hình học", 3, 45, 0],
                ["CT053H", "Xác suất thống kê", 3, 45, 0],
                ["CT051H", "Vi - Tích phân", 4, 60, 0],
                ["CT005H", "Nền tảng công nghệ số", 4, 30, 60]
            ])
        ];
        const csn = rows(2, null, [
            ["CT054H",  "Lập trình căn bản A", 4, 30, 60],
            ["CT177H",  "Cấu trúc dữ liệu", 3, 30, 30, "CT054H"],
            ["CT109H",  "Phân tích và thiết kế thuật toán", 3, 30, 30],
            ["CT101H",  "Toán cho khoa học máy tính", 4, 60, 0],
            ["CT223HE", "Nền tảng trí tuệ nhân tạo", 3, 30, 30],
            ["CT110H",  "Cơ sở dữ liệu", 3, 30, 30],
            ["CT182H",  "Ngôn ngữ mô hình hóa", 3, 30, 30],
            ["CT112H",  "Phân tích và thiết kế hệ thống", 3, 30, 30, "CT110H"],
            ["CT104H",  "Nguyên lý hệ điều hành", 3, 30, 30],
            ["CT106H",  "Mạng máy tính", 3, 30, 30, "CT104H"],
            ["CT108H",  "Lập trình hướng đối tượng", 3, 30, 30, "CT054H"],
            ["CT353H",  "Hệ quản trị cơ sở dữ liệu", 3, 30, 30, "CT110H"],
            ["CT291H",  "Lập trình ứng dụng", 3, 30, 30, "CT110H"],
            ["CT214H",  "Lập trình Web", 3, 30, 30, "CT110H"]
        ]);
        const cn = [
            ...rows(3, null, [
                ["CT075HT", "Kho dữ liệu và khai phá dữ liệu", 3, 30, 30, "CT110H"],
                ["CT076HT", "Phân tích dữ liệu", 3, 30, 30],
                ["CT561HT", "Ứng dụng thị giác máy tính trong hệ thống thông tin", 3, 30, 30],
                ["CT308H",  "Thương mại điện tử", 3, 30, 30],
                ["CT567HT", "Xử lý ngôn ngữ tự nhiên", 3, 30, 30],
                ["CT252HE", "Niên luận cơ sở ngành HTTT-CLC", 3, 0, 90, "CT110H"],
                ["CT263HE", "Niên luận chuyên ngành HTTT-CLC", 3, 0, 90, "CT252HE"],
                ["CT511HE", "Thực tập doanh nghiệp HTTT-CLC", 5, 0, 150, "MIN_100"],
                ["CT551HE", "Luận văn tốt nghiệp HTTT-CLC", 15, 0, 450, "MIN_100"]
            ]),
            /* Tự chọn chuyên ngành (chọn 9 TC) */
            ...rows(3, "TC_CN_9", [
                ["CT078HT",  "Hệ thống thông tin di động", 3, 30, 30, "CT110H"],
                ["CT574HT",  "Cơ sở dữ liệu nâng cao", 3, 30, 30],
                ["CT568HT",  "Chuyên đề phát triển các hệ thống thông tin thông minh", 3, 30, 30, "CT075HT, CT562HT"],
                ["CT080HET", "Hệ thống thông tin địa lý", 3, 30, 30, "CT110H"],
                ["CT081HE",  "Hệ thống thông tin quản lý", 3, 30, 30, "CT112H"]
            ]),
            /* Kiến thức chuyên sâu (chọn 15 TC) */
            ...rows(3, "TC_CN_15", [
                ["CT569HT", "Công nghệ blockchain", 3, 30, 30],
                ["CT512H",  "Điện toán đám mây và IoT", 3, 30, 30],
                ["CT570HT", "Web ngữ nghĩa", 3, 30, 30],
                ["CT571HT", "Dữ liệu lớn", 3, 30, 30],
                ["CT572HT", "Hệ thống quản trị tri thức", 3, 30, 30],
                ["CT254HE", "Bảo mật, an toàn hệ thống thông tin", 3, 30, 30],
                ["CT573HT", "Tiếp thị và kinh doanh kỹ thuật số", 3, 30, 30],
                ["CT295H",  "Nền tảng phần mềm nhúng và IoT", 3, 30, 30],
                ["CT228H",  "Nền tảng An ninh mạng", 3, 30, 30],
                ["CT255H",  "Nghiệp vụ thông minh", 3, 30, 30],
                ["CT226H",  "Lập trình trí tuệ nhân tạo với Python", 3, 30, 30],
                ["CT203H",  "Quản lý dự án phần mềm", 3, 30, 30]
            ]),
            /* Kỹ năng làm việc chuyên nghiệp (chọn 2 TC) */
            ...rows(3, "TC_CN_2", [
                ["CT191",   "Luật công nghệ thông tin và đạo đức nghề nghiệp", 1, 15, 0],
                ["CT055HE", "Kỹ năng giao tiếp", 1, 10, 10],
                ["CT056HE", "Kỹ năng thuyết trình", 1, 10, 10],
                ["CT057HE", "Kỹ năng làm việc nhóm", 1, 10, 10],
                ["CT058HE", "Kỹ năng giải quyết vấn đề", 1, 10, 10],
                ["CT059HE", "Kỹ năng tư duy phản biện", 1, 10, 10],
                ["CT060HE", "Kỹ năng viết báo cáo khoa học", 1, 10, 10]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

    /* =========================================================================
       5. CÔNG NGHỆ THÔNG TIN — CHẤT LƯỢNG CAO (7480201C) — 168 TC
          17 (Anh văn tăng cường) + 44 + 34 + 73
       ========================================================================= */
    function buildCNTTCLC(n) {
        const dc = [
            ...av17(n), ...qp(n), ...gdtc(n), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH011", "XH012", "XH014", "XH028", "KN001E"]),
            ...rows(1, null, [
                ["CT005H", "Nền tảng công nghệ số", 4, 30, 60],
                ["CT051H", "Vi - Tích phân", 4, 60, 0],
                ["CT052H", "Đại số tuyến tính và hình học", 3, 45, 0],
                ["CT053H", "Xác suất thống kê", 3, 45, 0],
                ["CT054H", "Lập trình căn bản A", 4, 30, 60]
            ])
        ];
        const csn = rows(2, null, [
            ["CT101H", "Toán cho khoa học máy tính", 4, 60, 0],
            ["CT102H", "Cấu trúc dữ liệu", 4, 45, 30, "CT054H"],
            ["CT104H", "Nguyên lý hệ điều hành", 3, 30, 30, "CT005H"],
            ["CT105H", "Quản trị hệ thống", 3, 30, 30, "CT005H"],
            ["CT106H", "Mạng máy tính", 3, 30, 30, "CT005H"],
            ["CT107H", "Nhập môn công nghệ phần mềm", 3, 30, 30],
            ["CT108H", "Lập trình hướng đối tượng", 3, 30, 30, "CT101H"],
            ["CT109H", "Phân tích và thiết kế thuật toán", 3, 30, 30, "CT102H"],
            ["CT110H", "Cơ sở dữ liệu", 3, 30, 30, "CT102H"],
            ["CT100H", "Kỹ năng học đại học", 2, 30, 0],
            ["CT112H", "Phân tích và thiết kế hệ thống", 3, 30, 30, "CT110H"]
        ]);
        const cn = [
            ...rows(3, null, [
                ["CT201H", "An ninh máy tính", 3, 30, 30, "CT106H"],
                ["CT202H", "Tương tác người máy", 3, 30, 30, "CT112H"],
                ["CT203H", "Quản lý dự án phần mềm", 3, 30, 30, "CT107H"],
                ["CT204H", "Điện toán đám mây", 3, 30, 30, "CT106H"],
                ["CT205H", "Nguyên lý máy học", 3, 30, 30],
                ["CT206H", "Nguyên lý hệ quản trị cơ sở dữ liệu", 3, 30, 30, "CT102H"],
                ["CT214H", "Lập trình Web", 3, 30, 30, "CT108H, CT110H"],
                ["CT518H", "Thực tập doanh nghiệp", 5, 0, 150, "MIN_120"],
                ["CT216H", "Niên luận cơ sở", 3, 0, 90, "MIN_80"],
                ["CT501H", "Niên luận chuyên ngành", 3, 0, 90, "MIN_100"],
                ["CT550H", "Luận văn tốt nghiệp - CNTTCLC", 15, 0, 450, "MIN_120"]
            ]),
            /* Tự chọn chuyên ngành: 3 nhóm, mỗi nhóm chọn 3 TC (tổng 9 TC) */
            ...rows(3, "TC_CN_3B", [
                ["CT207H", "Hệ quản trị cơ sở dữ liệu SQL Server", 3, 30, 30, "CT102H"],
                ["CT208H", "Hệ quản trị cơ sở dữ liệu Oracle", 3, 30, 30, "CT102H"]
            ]),
            ...rows(3, "TC_CN_3C", [
                ["CT209H", "Quản trị mạng trên MS Windows", 3, 30, 30, "CT106H"],
                ["CT210H", "Quản trị mạng Linux", 3, 30, 30, "CT106H"]
            ]),
            ...rows(3, "TC_CN_3D", [
                ["CT211H",  "Phát triển ứng dụng trên Linux", 3, 30, 30, "CT108H, CT110H"],
                ["CT212H",  "Phát triển ứng dụng trên Windows", 3, 30, 30, "CT108H, CT110H"],
                ["CT213H",  "Phát triển phần mềm mã nguồn mở", 3, 30, 30, "CT108H, CT110H"],
                ["CT566HT", "Phần mềm tự do mã nguồn mở", 3, 30, 30],
                ["CT562HT", "Phân tích và thiết kế giải thuật nâng cao", 3, 30, 30]
            ]),
            /* Khối kiến thức chuyên sâu (chọn 15 TC) */
            ...rows(3, "TC_CN_15", [
                ["CT301H",  "An ninh mạng", 3, 30, 30, "CT106H"],
                ["CT302H",  "Thiết kế và cài đặt mạng", 3, 30, 30, "CT106H"],
                ["CT303H",  "Quản trị mạng Windows nâng cao", 3, 30, 30, "CT209H"],
                ["CT304H",  "Quản trị mạng Linux nâng cao", 3, 30, 30, "CT210H"],
                ["CT305H",  "Lập trình mạng", 3, 30, 30, "CT106H"],
                ["CT306H",  "Lập trình song song", 3, 30, 30, "CT106H"],
                ["CT307H",  "Mạng không dây và mạng di động", 3, 30, 30, "CT106H"],
                ["CT308H",  "Thương mại điện tử", 3, 30, 30],
                ["CT309H",  "Hệ thống hoạch định nguồn lực doanh nghiệp", 3, 30, 30],
                ["CT310H",  "Phát triển ứng dụng chuyên nghiệp với .NET", 3, 30, 30, "CT108H, CT110H"],
                ["CT311H",  "Phát triển ứng dụng Java", 3, 30, 30, "CT108H, CT110H"],
                ["CT312H",  "Lập trình cho các thiết bị di động", 3, 30, 30, "CT108H, CT110H"],
                ["CT313H",  "Công nghệ và dịch vụ Web", 3, 30, 30, "CT108H, CT110H, CT124H"],
                ["CT314H",  "Quy trình và công cụ phát triển phần mềm", 3, 30, 30, "CT107H"],
                ["CT563HT", "Máy học nâng cao", 3, 30, 30],
                ["CT564HT", "Thị giác máy tính nâng cao", 3, 30, 30],
                ["CT565HT", "Xử lý ngôn ngữ tự nhiên nâng cao", 3, 30, 30]
            ]),
            /* Kỹ năng mềm (chọn 2 TC) */
            ...rows(3, "TC_CN_2", [
                ["CT055H", "Kỹ năng giao tiếp", 1, 10, 10],
                ["CT056H", "Kỹ năng thuyết trình", 1, 10, 10],
                ["CT057H", "Kỹ năng làm việc nhóm", 1, 10, 10],
                ["CT058H", "Kỹ năng giải quyết vấn đề", 1, 10, 10],
                ["CT059H", "Kỹ năng tư duy phản biện", 1, 10, 10]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

    /* =========================================================================
       6. KHOA HỌC MÁY TÍNH (7480101) — 161 TC
       ========================================================================= */
    function buildKHMT(n) {
        const cn = [
            ...rows(3, null, [
                ["CT201E", "Niên luận cơ sở ngành Khoa học máy tính", 3, 0, 90, "CT174, CT176"]
            ]),
            ...rows(3, "TC_CN_3B", [
                ["CT199",  "Quy hoạch tuyến tính", 3, 30, 30],
                ["CT479",  "Phương pháp tính", 3, 30, 30],
                ["CT292",  "Lý thuyết thông tin", 3, 30, 30],
                ["CT577T", "Cơ sở toán cho tin học", 3, 30, 30]
            ]),
            ...rows(3, null, [
                ["CT121",  "Tin học lý thuyết", 3, 30, 30],
                ["CT332",  "Trí tuệ nhân tạo", 3, 30, 30],
                ["CT294",  "Máy học ứng dụng", 3, 30, 30],
                ["CT467",  "Quản trị dữ liệu", 3, 30, 30, "CT180"],
                ["CT204E", "An toàn và bảo mật thông tin", 3, 30, 30],
                ["CT316E", "Xử lý ảnh", 3, 30, 30, "CT176"]
            ]),
            ...rows(3, "TC_CN_3C", [
                ["CT234", "Phát triển phần mềm nhúng", 3, 30, 30],
                ["CT207", "Phát triển phần mềm mã nguồn mở", 3, 30, 30, "CT101"],
                ["CT449", "Phát triển ứng dụng web", 3, 30, 30],
                ["CT428", "Lập trình Web", 3, 30, 30]
            ]),
            ...rows(3, null, [
                ["CT208E", "Niên luận ngành Khoa học máy tính", 3, 0, 90, "CT176, CT201E"]
            ]),
            /* Định hướng CN1 (đồ họa - thị giác máy tính) hoặc CN2 (khoa học dữ liệu): chọn 9 TC */
            ...rows(3, "TC_CN_9", [
                ["CT203E", "Đồ họa máy tính", 3, 30, 30, "CT176"],
                ["CT209",  "Đồ họa nâng cao", 3, 30, 30, "CT203E"],
                ["CT220",  "Hoạt hình trên máy tính", 3, 30, 30, "CT203E"],
                ["CT210",  "Thị giác máy tính", 3, 30, 30, "CT316E"],
                ["CT578T", "Chuyên đề thị giác máy tính và xử lý ảnh", 3, 30, 30, "CT316E"],
                ["CT312E", "Khai khoáng dữ liệu", 3, 30, 30],
                ["CT202",  "Nguyên lý máy học", 3, 30, 30, "CT294"],
                ["CT282E", "Học sâu (Deep Learning)", 3, 30, 30, "CT294"],
                ["CT217",  "Phân tích dữ liệu trực quan", 3, 30, 30],
                ["CT219",  "Xử lý ngôn ngữ tự nhiên", 3, 30, 30]
            ]),
            ...rows(3, null, [
                ["CT516E", "Thực tập doanh nghiệp - KHMT", 5, 0, 150, "MIN_125"]
            ]),
            /* Tốt nghiệp (chọn 15 TC) */
            ...rows(3, "TC_TN_15", [
                ["CT552E", "Luận văn tốt nghiệp - KHMT", 15, 0, 450, "MIN_125"],
                ["CT504E", "Tiểu luận tốt nghiệp - KHMT", 6, 0, 180, "MIN_125"],
                ["CT575T", "Tìm kiếm thông tin", 3, 30, 30],
                ["CT579ET", "Hệ cơ sở tri thức", 3, 30, 30, "CT332"],
                ["CT566T", "Phần mềm tự do mã nguồn mở", 3, 30, 30],
                ["CT222",  "An toàn hệ thống", 3, 30, 30],
                ["CT275",  "Công nghệ Web", 3, 30, 30],
                ["CT274",  "Lập trình cho thiết bị di động", 3, 30, 30, "CT176"],
                ["CT290E", "Lập trình trò chơi", 3, 30, 30],
                ["CT284E", "Hệ thống hỏi đáp", 3, 30, 30],
                ["CT580T", "Khám phá tri thức và khai thác dữ liệu", 3, 30, 30],
                ["CT295",  "Nền tảng phần mềm nhúng và IoT", 3, 30, 30],
                ["CT233",  "Điện toán đám mây", 3, 30, 30, "CT112"]
            ])
        ];
        return [...dcDaiTra(n), ...csnChung(), ...cn];
    }

    /* =========================================================================
       7. TRÍ TUỆ NHÂN TẠO (7480107) — 161 TC
       ========================================================================= */
    function buildTTNT(n) {
        const csn = [
            ...rows(2, null, [
                ["CT172E", "Toán rời rạc", 4, 60, 0],
                ["CT101",  "Lập trình căn bản A", 4, 30, 60],
                ["CT177",  "Cấu trúc dữ liệu", 3, 30, 30, "CT101"],
                ["CT174",  "Phân tích và thiết kế thuật toán", 3, 30, 30, "CT177"],
                ["CT175",  "Lý thuyết đồ thị", 3, 30, 30, "CT177"],
                ["CT176",  "Lập trình hướng đối tượng", 3, 30, 30, "CT101"],
                ["CT173",  "Kiến trúc máy tính", 3, 45, 0],
                ["CT178",  "Nguyên lý hệ điều hành", 3, 30, 30, "CT173"],
                ["CT112",  "Mạng máy tính", 3, 30, 30, "CT178"],
                ["CT294",  "Máy học ứng dụng", 3, 30, 30, "CT190E"],
                ["CT180",  "Cơ sở dữ liệu", 3, 30, 30, "CT177"]
            ]),
            /* Tự chọn cơ sở ngành (chọn 3 TC) */
            ...rows(2, "TC_CSN_3", [
                ["CT199",  "Quy hoạch tuyến tính", 3, 30, 30, "CT180"],
                ["CT479",  "Phương pháp tính", 3, 30, 30],
                ["CT204E", "An toàn và bảo mật thông tin", 3, 30, 30],
                ["CT292",  "Lý thuyết thông tin", 3, 30, 30],
                ["CT577T", "Cơ sở toán cho tin học", 3, 30, 30]
            ]),
            ...rows(2, null, [
                ["CT296",  "Phân tích và thiết kế hệ thống thông tin", 3, 30, 30, "CT180"],
                ["CT190E", "Nhập môn trí tuệ nhân tạo", 2, 20, 20],
                ["CT188",  "Nhập môn lập trình Web", 3, 30, 30]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["CT559E", "Niên luận cơ sở ngành Trí tuệ nhân tạo", 3, 0, 90, "CT174, CT176"],
                ["CT542",  "Xử lý ảnh và thị giác máy tính", 3, 30, 30]
            ]),
            ...rows(3, "TC_CN_3B", [
                ["CT541",  "Trí tuệ nhân tạo cho Xử lý ngôn ngữ tự nhiên", 3, 30, 30],
                ["CT584T", "Chuyên đề xử lý ngôn ngữ tự nhiên", 3, 30, 30]
            ]),
            ...rows(3, "TC_CN_3C", [
                ["CT217",  "Phân tích dữ liệu trực quan", 3, 30, 30],
                ["CT585T", "Chuyên đề khai thác trực quan dữ liệu", 3, 30, 30]
            ]),
            ...rows(3, "TC_CN_3D", [
                ["CT549",  "Phát triển ứng dụng Trí tuệ nhân tạo", 3, 30, 30],
                ["CT540",  "Trí tuệ nhân tạo cho STEM và IoT", 3, 30, 30, "CT101"]
            ]),
            ...rows(3, "TC_CN_6", [
                ["CT543",  "Trí tuệ nhân tạo trong y học", 3, 30, 30, "CT563T"],
                ["CT544",  "Trí tuệ nhân tạo trong nông nghiệp", 3, 30, 30, "CT563T"],
                ["CT548",  "Trí tuệ nhân tạo trong giáo dục", 3, 30, 30, "CT563T"],
                ["CT545",  "Xử lý âm thanh và tiếng nói", 3, 30, 30, "CT563T"],
                ["CT546",  "Trí tuệ nhân tạo trong môi trường", 3, 30, 30, "CT563T"],
                ["CT215",  "Hệ thống gợi ý", 3, 30, 30, "CT294"],
                ["CT547",  "Trí tuệ nhân tạo trong Robotics", 3, 30, 30, "CT563T"]
            ]),
            ...rows(3, null, [
                ["CT231",  "Lập trình song song", 3, 30, 30],
                ["CT563T", "Máy học nâng cao", 3, 30, 30, "CT294"],
                ["CT586T", "Trí tuệ nhân tạo nâng cao", 3, 30, 30, "CT190E"],
                ["CT282E", "Học sâu (Deep Learning)", 3, 30, 30, "CT294"],
                ["CT428",  "Lập trình web", 3, 30, 30],
                ["CT560E", "Niên luận ngành Trí tuệ nhân tạo", 3, 0, 90, "CT176, CT559E"],
                ["CT558E", "Thực tập doanh nghiệp - Trí tuệ nhân tạo", 5, 0, 150, "MIN_125"]
            ]),
            /* Tốt nghiệp (chọn 15 TC) */
            ...rows(3, "TC_TN_15", [
                ["CT590E", "Luận văn tốt nghiệp - Trí tuệ nhân tạo", 15, 0, 450, "MIN_125"],
                ["CT561E", "Tiểu luận tốt nghiệp - Trí tuệ nhân tạo", 6, 0, 180, "MIN_125"],
                ["CT579ET", "Hệ cơ sở tri thức", 3, 30, 30, "CT190E"],
                ["CT222",  "An toàn hệ thống", 3, 30, 30],
                ["CT274",  "Lập trình cho thiết bị di động", 3, 30, 30, "CT176"],
                ["CT290E", "Lập trình trò chơi", 3, 30, 30],
                ["CT284E", "Hệ thống hỏi đáp", 3, 30, 30],
                ["CT449",  "Phát triển ứng dụng web", 3, 30, 30],
                ["CT246",  "Lập trình .NET", 3, 30, 30],
                ["CT276",  "Lập trình Java", 3, 30, 30],
                ["CT578T", "Chuyên đề thị giác máy tính và xử lý ảnh", 3, 30, 30],
                ["CT566T", "Phần mềm tự do mã nguồn mở", 3, 30, 30],
                ["CT562T", "Phân tích và thiết kế giải thuật nâng cao", 3, 30, 30],
                ["CT574T", "Cơ sở dữ liệu nâng cao", 3, 30, 30],
                ["CT580T", "Khám phá tri thức và khai thác dữ liệu", 3, 30, 30],
                ["CT575T", "Tìm kiếm thông tin", 3, 30, 30]
            ])
        ];
        return [...dcDaiTra(n, "CT100E"), ...csn, ...cn];
    }

    /* =========================================================================
       8. MẠNG MÁY TÍNH VÀ TRUYỀN THÔNG DỮ LIỆU (7480102) — 161 TC
       ========================================================================= */
    function buildMMT(n) {
        const cn = [
            ...rows(3, null, [
                ["CT335", "Thiết kế và cài đặt mạng", 3, 30, 30, "CT112"],
                ["CT212", "Quản trị mạng", 3, 30, 30, "CT112"],
                ["CT428", "Lập trình Web", 3, 30, 30, "CT180, CT188"],
                ["CT221", "Lập trình mạng", 3, 30, 30, "CT112, CT176"],
                ["CT211", "An ninh mạng", 3, 30, 30, "CT112"]
            ]),
            /* Tự chọn chuyên ngành (chọn 6 TC) */
            ...rows(3, "TC_CN_6", [
                ["CT126",  "Lý thuyết xếp hàng", 2, 30, 0],
                ["CT127",  "Lý thuyết thông tin", 2, 30, 0],
                ["CT479",  "Phương pháp tính", 3, 30, 30],
                ["CT121",  "Tin học lý thuyết", 3, 30, 30, "CT101"],
                ["CT224E", "Công nghệ J2EE", 2, 15, 30, "CT176"],
                ["CT225",  "Lập trình Python", 2, 20, 20],
                ["CT274",  "Lập trình cho thiết bị di động", 3, 30, 30, "CT176"]
            ]),
            ...rows(3, null, [
                ["CT226E", "Niên luận cơ sở mạng máy tính và truyền thông", 3, 0, 90, "MIN_90"],
                ["CT439E", "Niên luận mạng máy tính và truyền thông", 3, 0, 90, "MIN_110"],
                ["CT233",  "Điện toán đám mây", 3, 30, 30],
                ["CT517E", "Thực tập doanh nghiệp - MMT&TTDL", 5, 0, 150, "≥ 125 TC, CT428, CT296, CT112"]
            ]),
            /* Tự chọn chuyên ngành — nhóm N1 hoặc N2 (chọn 9 TC) */
            ...rows(3, "TC_CN_9", [
                ["CT227",  "Kỹ thuật phát hiện tấn công mạng", 3, 30, 30],
                ["CT228",  "Tường lửa", 3, 30, 30, "CT335"],
                ["CT490",  "An ninh Web", 3, 30, 30, "CT428"],
                ["CT222",  "An toàn hệ thống", 3, 30, 30],
                ["CT344",  "Giải quyết sự cố mạng", 2, 30, 0, "CT335"],
                ["CT232E", "Đánh giá hiệu năng mạng", 3, 30, 30, "CT112"],
                ["CT207E", "Phát triển phần mềm mã nguồn mở", 3, 30, 30],
                ["CT230",  "Phát triển ứng dụng hướng dịch vụ", 3, 30, 30, "CT428"],
                ["CT231",  "Lập trình song song", 3, 30, 30],
                ["CT098",  "Phát triển ứng dụng IoT", 3, 30, 30],
                ["CT482",  "Xử lý dữ liệu lớn", 3, 30, 30, "CT176"]
            ]),
            /* Tốt nghiệp (chọn 15 TC) */
            ...rows(3, "TC_TN_15", [
                ["CT555E", "Luận văn tốt nghiệp - TT&MMT", 15, 0, 450, "MIN_125"],
                ["CT507E", "Tiểu luận tốt nghiệp - TT&MMT", 6, 0, 180, "MIN_125"],
                ["CT338",  "Mạng không dây và di động", 2, 30, 0, "CT112"],
                ["CT223",  "Quản lý dự án phần mềm", 3, 30, 30],
                ["CT235",  "Quản trị mạng trên MS Windows", 3, 30, 30, "CT112"],
                ["CT205",  "Quản trị cơ sở dữ liệu", 3, 30, 30, "CT180"],
                ["CT297",  "Pháp y máy tính", 3, 30, 30],
                ["CT251",  "Phát triển ứng dụng trên Windows", 3, 30, 30, "CT180, CT176"],
                ["CT206",  "Phát triển ứng dụng trên Linux", 3, 30, 30, "CT180, CT176"],
                ["CT238E", "Phân lớp dữ liệu lớn", 3, 30, 30],
                ["CT332",  "Trí tuệ nhân tạo", 3, 30, 30],
                ["CT294",  "Máy học ứng dụng", 3, 30, 30],
                ["CT273",  "Giao diện người - máy", 3, 30, 30]
            ])
        ];
        return [...dcDaiTra(n), ...csnChung(), ...cn];
    }

    /* =========================================================================
       9. KỸ THUẬT PHẦN MỀM (7480103) — 161 TC
       ========================================================================= */
    function buildKTPM(n) {
        const cn = [
            /* Định hướng CN1 / CN2 / CN3 (chọn 3 TC) */
            ...rows(3, "TC_CN_3B", [
                ["CT189E", "Nhập môn mô phỏng", 3, 30, 30, "CT176"],
                ["CT295E", "Nền tảng phần mềm nhúng và IoT", 3, 30, 30, "CT176"],
                ["CT460E", "Quản lý quy trình nghiệp vụ", 3, 30, 30, "CT176"]
            ]),
            ...rows(3, null, [
                ["CT113",  "Nhập môn công nghệ phần mềm", 2, 20, 20],
                ["CT239E", "Niên luận cơ sở ngành KTPM", 3, 0, 90, "≥ 90 TC, CT174"],
                ["CT240E", "Nguyên lý xây dựng phần mềm", 3, 45, 0, "CT113, CT176, CT182"],
                ["CT241",  "Phân tích yêu cầu phần mềm", 3, 30, 30, "CT113, CT182"],
                ["CT242",  "Kiến trúc và Thiết kế phần mềm", 3, 30, 30, "CT113"],
                ["CT243",  "Đảm bảo chất lượng và Kiểm thử phần mềm", 4, 45, 30, "CT113"],
                ["CT244",  "Bảo trì phần mềm", 3, 30, 30, "CT113"],
                ["CT223",  "Quản lý dự án phần mềm", 3, 30, 30],
                ["CT287",  "Kiểm chứng mô hình", 3, 30, 30, "CT241"],
                ["CT250E", "Niên luận ngành Kỹ thuật phần mềm", 3, 0, 90, "CT241, CT242, CT243, CT223"],
                ["CT458E", "Thực tập doanh nghiệp - KTPM", 5, 0, 150, "MIN_120"],
                ["CT487",  "Học sâu cho công nghệ phần mềm", 3, 30, 30, "CT190E"]
            ]),
            ...rows(3, "TC_CN_3C", [
                ["CT276", "Lập trình Java", 3, 30, 30, "CT176"],
                ["CT246", "Lập trình .NET", 3, 30, 30, "CT176"],
                ["CT449", "Phát triển ứng dụng web", 3, 30, 30],
                ["CT483", "Chuyên đề lập trình trên di động", 3, 30, 30, "CT176"]
            ]),
            /* Tốt nghiệp (chọn 15 TC) */
            ...rows(3, "TC_TN_15", [
                ["CT446",  "Ngôn ngữ lập trình mô phỏng", 3, 30, 30, "CT189E"],
                ["CT553E", "Luận văn tốt nghiệp - KTPM", 15, 0, 450, "MIN_125"],
                ["CT505E", "Tiểu luận tốt nghiệp - KTPM", 6, 0, 180, "MIN_125"],
                ["CT457",  "Phát triển phần mềm nhúng và IoT", 3, 30, 30],
                ["CT288",  "Kiến trúc phần mềm theo mô hình Client-Server", 3, 30, 30],
                ["CT202",  "Nguyên lý máy học", 3, 30, 30],
                ["CT254",  "Bảo mật, an toàn hệ thống thông tin", 3, 30, 30, "CT296"],
                ["CT207",  "Phát triển phần mềm mã nguồn mở", 3, 30, 30, "CT176"],
                ["CT233",  "Điện toán đám mây", 3, 30, 30],
                ["CT258",  "Phát triển hệ thống thương mại điện tử", 3, 30, 30, "CT296"],
                ["CT205",  "Quản trị cơ sở dữ liệu", 3, 30, 30, "CT180"],
                ["CT255",  "Nghiệp vụ thông minh", 3, 30, 30, "CT296"]
            ])
        ];
        return [...dcDaiTra(n), ...csnChung(), ...cn];
    }

    /* =========================================================================
       10. TRUYỀN THÔNG ĐA PHƯƠNG TIỆN (7320104) — 161 TC
           Đại cương 50 (35 BB + 15 TC) + Cơ sở ngành 43 + Chuyên ngành 68
       ========================================================================= */
    function buildTTDPT(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011", "XH012", "XH014", "KN001E", "KN002E"]),
            ...rows(1, null, [
                ["CT005", "Nền tảng công nghệ số", 4, 30, 60],
                ["CT100", "Kỹ năng học đại học", 2, 20, 20],
                ["CT083", "Ngôn ngữ truyền thông", 2, 30, 0],
                ["CT043", "Nghệ thuật học đại cương", 2, 30, 0],
                ["XH446", "Tổ chức sự kiện", 2, 30, 0],
                ["XH447", "Quan hệ công chúng", 2, 30, 0]
            ])
        ];
        const csn = rows(2, null, [
            ["KL100", "Pháp luật và đạo đức báo chí truyền thông", 2, 30, 0],
            ["CT044", "Nguyên lý thiết kế đồ họa", 2, 20, 20],
            ["CT045", "Biên tập truyền thông", 2, 20, 20],
            ["CT046", "Kỹ thuật nhiếp ảnh", 2, 15, 30],
            ["CT047", "Kỹ thuật quay phim", 2, 15, 30],
            ["CT194", "Biên tập Audio và Video", 2, 15, 30],
            ["CT048", "Digital Marketing căn bản", 3, 30, 30],
            ["CT049", "Cơ sở dữ liệu trong Truyền thông đa phương tiện", 3, 30, 30],
            ["CT094", "Quy trình sáng tạo sản phẩm đa phương tiện", 3, 30, 30],
            ["CT084", "Cơ sở kỹ thuật đồ họa", 2, 15, 30],
            ["CT061", "Nền tảng Kỹ xảo điện ảnh", 3, 30, 30],
            ["CT509", "Truyền thông trên Internet", 3, 30, 30],
            ["CT085", "Nhập môn Truyền thông đa phương tiện", 3, 40, 10],
            ["CT196", "Dựng hình 2D/3D", 3, 30, 30],
            ["CT086", "Nhập môn Web Đa phương tiện", 3, 30, 30],
            ["CT062", "Nhập môn Lập trình đa phương tiện", 2, 15, 30],
            ["CT063", "Tiền kỳ trong điện ảnh", 3, 30, 30]
        ]);
        const cn = [
            ...rows(3, null, [
                ["CT499", "Thiết kế UI/UX", 3, 30, 30],
                ["CT093", "Kỹ xảo điện ảnh", 3, 30, 30],
                ["CT095", "Dự án phim hoạt hình 3D", 3, 30, 30],
                ["CT096", "Tiếp thị nội dung", 3, 30, 30],
                ["CT581", "Thực hành sản xuất chương trình", 2, 0, 60]
            ]),
            ...rows(3, "TC_CN_3B", [
                ["CT523", "Phát triển ứng dụng Web đa phương tiện", 3, 30, 30],
                ["CT524", "Hệ thống quản trị nội dung", 3, 30, 30]
            ]),
            ...rows(3, null, [
                ["CT525", "Thực tế tăng cường", 3, 30, 30],
                ["CT527", "Thiết kế đồ họa ứng dụng quảng cáo thương hiệu", 3, 30, 30],
                ["CT528", "Phát triển trò chơi đa phương tiện", 3, 30, 30],
                ["CT529", "Quản trị dự án Truyền thông đa phương tiện", 3, 30, 30]
            ]),
            ...rows(3, "TC_CN_2", [
                ["CT530", "Chuyên đề báo chí Văn hóa", 2, 30, 0],
                ["CT531", "Chuyên đề báo chí Sự kiện", 2, 30, 0],
                ["CT532", "Chuyên đề báo chí Du lịch", 2, 30, 0]
            ]),
            ...rows(3, null, [
                ["CT195",  "Thiết kế ấn phẩm báo chí", 2, 30, 0],
                ["CT495",  "Dựng phim hoạt hình", 3, 30, 30],
                ["CT496",  "Kịch bản truyền hình", 3, 30, 30],
                ["CT497",  "Thiết kế quảng cáo truyền hình", 3, 30, 30],
                ["CT500E", "Niên luận cơ sở - TTDPT", 3, 0, 90, "MIN_80"],
                ["CT502E", "Niên luận - TTDPT", 3, 0, 90, "MIN_100"],
                ["CT508E", "Thực tập doanh nghiệp - TTDPT", 5, 0, 150, "MIN_120"]
            ]),
            /* Tốt nghiệp (chọn 15 TC) */
            ...rows(3, "TC_TN_15", [
                ["CT557E", "Luận văn tốt nghiệp - TTDPT", 15, 0, 450, "MIN_120"],
                ["CT521E", "Tiểu luận tốt nghiệp - TTDPT", 6, 0, 180, "MIN_120"],
                ["CT526",  "Triển khai ứng dụng Thương mại điện tử", 3, 30, 30],
                ["CT533",  "Kỹ năng biên tập", 3, 30, 30],
                ["TV333E", "Xuất bản điện tử", 2, 30, 0],
                ["CT534",  "Thiết kế nhãn hiệu", 2, 15, 30],
                ["CT535",  "Tiếp thị trên mạng xã hội", 3, 30, 30],
                ["CT536",  "Kịch bản truyền thông", 3, 30, 30],
                ["TV319",  "Kinh doanh xuất bản phẩm", 2, 30, 0],
                ["CT537",  "Thực tế báo chí", 2, 0, 60],
                ["CT538",  "Kỹ năng truyền thông giao tiếp", 3, 30, 30],
                ["CT190E", "Nhập môn trí tuệ nhân tạo", 2, 20, 20]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

    /* =========================================================================
       11. MẠNG MÁY TÍNH VÀ TRUYỀN THÔNG DỮ LIỆU — CHẤT LƯỢNG CAO (7480102C) — 168 TC
           17 + 40 + 41 + 70
       ========================================================================= */
    function buildMMTCLC(n) {
        const dc = [
            ...av17(n), ...qp(n), ...gdtc(n), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "KN001E", "KN002E"]),
            ...rows(1, null, [
                ["CT051H", "Vi - Tích phân", 4, 60, 0],
                ["CT052H", "Đại số tuyến tính và hình học", 3, 45, 0],
                ["CT053H", "Xác suất thống kê", 3, 45, 0],
                ["CT005H", "Nền tảng Công nghệ số", 4, 30, 60]
            ])
        ];
        const csn = rows(2, null, [
            ["CT101H", "Toán cho khoa học máy tính", 4, 60, 0],
            ["CT054H", "Lập trình căn bản A", 4, 30, 60],
            ["CT102H", "Cấu trúc dữ liệu", 4, 45, 30, "CT054H"],
            ["CT175H", "Lý thuyết đồ thị", 3, 30, 30, "CT102H"],
            ["CT104H", "Nguyên lý hệ điều hành", 3, 30, 30, "CT005H"],
            ["CT115H", "Quản trị hệ thống máy tính", 3, 30, 30],
            ["CT106H", "Mạng máy tính", 3, 30, 30, "CT005H"],
            ["CT116H", "Nền tảng kiến trúc máy tính", 3, 45, 0],
            ["CT108H", "Lập trình hướng đối tượng", 3, 30, 30, "CT054H"],
            ["CT109H", "Phân tích và thiết kế thuật toán", 3, 30, 30, "CT102H"],
            ["CT110H", "Cơ sở dữ liệu", 3, 30, 30, "CT102H"],
            ["CT100H", "Kỹ năng học đại học", 2, 30, 0],
            ["CT112H", "Phân tích và thiết kế hệ thống", 3, 30, 30, "CT110H"]
        ]);
        const cn = [
            ...rows(3, null, [
                ["CT335H", "Thiết kế và triển khai hệ thống mạng", 3, 30, 30, "CT106H"],
                ["CT305H", "Lập trình mạng", 3, 30, 30, "CT106H"],
                ["CT333H", "Quản trị mạng", 3, 30, 30, "CT106H"],
                ["CT117H", "Lập trình Web cơ bản", 3, 30, 30, "CT110H"],
                ["CT204H", "Điện toán đám mây", 3, 30, 30, "CT106H"]
            ]),
            ...rows(3, "TC_CN_3B", [
                ["CT312H", "Lập trình cho các thiết bị di động", 3, 30, 30],
                ["TN232H", "Lập trình Python", 3, 30, 30],
                ["CT294H", "Máy học ứng dụng", 3, 30, 30]
            ]),
            ...rows(3, null, [
                ["CT209H", "Quản trị mạng trên MS Windows", 3, 30, 30, "CT106H"],
                ["CT301H", "An ninh mạng", 3, 30, 30, "CT106H"]
            ]),
            ...rows(3, "TC_CN_3C", [
                ["CT201H", "An ninh máy tính", 3, 30, 30, "CT106H"],
                ["CT490H", "An ninh Web", 3, 30, 30, "CT117H"]
            ]),
            ...rows(3, null, [
                ["CT517HE", "Thực tập doanh nghiệp - MMT&TTDL", 5, 0, 150, "MIN_120"],
                ["CT436HE", "Niên luận cơ sở ngành MMT&TTDL", 3, 0, 90, "MIN_80"],
                ["CT439HE", "Niên luận chuyên ngành MMT&TTDL", 3, 0, 90, "MIN_100"],
                ["CT555HE", "Luận văn tốt nghiệp - MMT&TTDL", 15, 0, 450, "MIN_120"]
            ]),
            /* Kiến thức chuyên sâu (chọn 15 TC) */
            ...rows(3, "TC_CN_15", [
                ["CT435H",  "Kỹ thuật phát hiện tấn công mạng", 3, 30, 30],
                ["CT166H",  "Tường lửa", 3, 30, 30, "CT335H"],
                ["CT344H",  "Giải quyết sự cố mạng", 3, 30, 30, "CT335H"],
                ["CT232H",  "Đánh giá hiệu năng mạng", 3, 30, 30, "CT106H"],
                ["CT566HT", "Phần mềm tự do mã nguồn mở", 3, 30, 30],
                ["CT230H",  "Phát triển ứng dụng hướng dịch vụ", 3, 30, 30],
                ["CT097H",  "Phát triển ứng dụng Web nâng cao", 3, 30, 30, "CT117H"],
                ["CT306H",  "Lập trình song song", 3, 30, 30, "CT106H"],
                ["CT482H",  "Xử lý dữ liệu lớn", 3, 30, 30],
                ["CT205H",  "Nguyên lý máy học", 3, 30, 30, "CT294H"]
            ]),
            /* Kỹ năng làm việc chuyên nghiệp (chọn 2 TC) */
            ...rows(3, "TC_CN_2", [
                ["CT055HE", "Kỹ năng giao tiếp", 1, 10, 10],
                ["CT056HE", "Kỹ năng thuyết trình", 1, 10, 10],
                ["CT057HE", "Kỹ năng làm việc nhóm", 1, 10, 10],
                ["CT058HE", "Kỹ năng giải quyết vấn đề", 1, 10, 10],
                ["CT059HE", "Kỹ năng tư duy phản biện", 1, 10, 10],
                ["CT489E",  "Luật an ninh mạng và đạo đức trong lĩnh vực CNTT", 2, 30, 0]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

    /* =========================================================================
       12. KỸ THUẬT PHẦN MỀM — CHẤT LƯỢNG CAO (7480103C) — 168 TC
           17 + 40 + 45 + 66
       ========================================================================= */
    function buildKTPMCLC(n) {
        const dc = [
            ...av17(n), ...qp(n), ...gdtc(n), ...ml(1), ...kl(n),
            ...rows(1, "TC_DC", [
                DC.ML007, DC.XH028,
                ["XH011E", "Cơ sở văn hóa Việt Nam", 2, 30, 0],
                DC.XH012, DC.XH014, DC.KN001E
            ]),
            ...rows(1, null, [
                ["CT052H", "Đại số tuyến tính và hình học", 3, 45, 0],
                ["CT053H", "Xác suất thống kê", 3, 45, 0],
                ["CT051H", "Vi - Tích phân", 4, 60, 0],
                ["CT005H", "Nền tảng Công nghệ số", 4, 30, 60]
            ])
        ];
        const csn = rows(2, null, [
            ["CT054H", "Lập trình căn bản A", 4, 30, 60],
            ["CT100H", "Kỹ năng học đại học", 2, 30, 0],
            ["CT101H", "Toán cho khoa học máy tính", 4, 60, 0],
            ["CT177H", "Cấu trúc dữ liệu", 3, 30, 30, "CT054H"],
            ["CT104H", "Nguyên lý hệ điều hành", 3, 30, 30],
            ["CT113H", "Cơ sở dữ liệu NoSQL", 3, 30, 30, "CT110H"],
            ["CT106H", "Mạng máy tính", 3, 30, 30, "CT104H"],
            ["CT114H", "Nhập môn công nghệ phần mềm", 2, 20, 20],
            ["CT108H", "Lập trình hướng đối tượng", 3, 30, 30, "CT054H"],
            ["CT109H", "Phân tích và thiết kế thuật toán", 3, 30, 30, "CT177H"],
            ["CT110H", "Cơ sở dữ liệu", 3, 30, 30, "CT177H"],
            ["CT112H", "Phân tích và thiết kế hệ thống", 3, 30, 30, "CT110H"],
            ["CT203H", "Quản lý dự án phần mềm", 3, 30, 30, "CT114H"],
            ["CT173H", "Kiến trúc máy tính", 3, 45, 0],
            ["CT175H", "Lý thuyết đồ thị", 3, 30, 30, "CT177H"]
        ]);
        const cn = [
            ...rows(3, null, [
                ["CT582H",  "Phân tích và Thiết kế phần mềm", 3, 30, 30, "CT114H"],
                ["CT583H",  "Đảm bảo chất lượng và Kiểm thử phần mềm", 3, 30, 30, "CT114H"],
                ["CT218H",  "Lập trình ứng dụng với Java", 3, 30, 30],
                ["CT219H",  "Lập trình ứng dụng với .NET", 3, 30, 30],
                ["CT244H",  "Bảo trì phần mềm", 2, 20, 20, "CT582H"],
                ["CT239HE", "Niên luận cơ sở ngành", 3, 0, 90, "CT109H, CT175H, CT110H"],
                ["CT250HE", "Niên luận chuyên ngành", 3, 0, 90, "CT582H", "CT583H"],
                ["CT222HE", "Nền tảng phát triển ứng dụng", 3, 30, 30, "CT582H", "CT250HE"],
                ["CT548HE", "Thực tập doanh nghiệp - KTPM", 5, 0, 150, "MIN_120"],
                ["CT594HE", "Luận văn tốt nghiệp - KTPMCLC", 15, 0, 450, "MIN_120"]
            ]),
            /* Tự chọn chuyên ngành (chọn 6 TC) */
            ...rows(3, "TC_CN_3A", [
                ["CT221H",  "Nguyên lý hệ quản trị cơ sở dữ liệu", 3, 30, 30, "CT110H"],
                ["CT287H",  "Kiểm chứng mô hình", 3, 30, 30, "CT582H"],
            ]),
            ...rows(3, "TC_CN_3B", [
                ["CT214H",  "Lập trình Web", 3, 30, 30, "CT108H, CT110H"],
                ["CT220HE", "Lập trình di động đa nền tảng", 3, 30, 30]
            ]),
            /* Kiến thức chuyên sâu (chọn 15 TC) */
            ...rows(3, "TC_CN_15", [
                ["CT223H", "Nền tảng Trí tuệ nhân tạo", 3, 30, 30],
                ["CT295H", "Nền tảng phần mềm nhúng và IoT", 3, 30, 30, "CT108H"],
                ["CT224H", "Phân tích dữ liệu lớn", 3, 30, 30],
                ["CT305H", "Lập trình mạng", 3, 30, 30, "CT106H"],
                ["CT228H", "Nền tảng An ninh mạng", 3, 30, 30, "CT106H"],
                ["CT226H", "Lập trình trí tuệ nhân tạo với Python", 3, 30, 30, "CT223H"],
                ["CT227H", "Máy học và ứng dụng", 3, 30, 30, "CT223H"],
                ["CT255H", "Nghiệp vụ thông minh", 3, 30, 30, "CT112H"],
                ["CT225H", "Lập trình song song với CUDA", 3, 30, 30, "CT109H"]
            ]),
            /* Kỹ năng mềm (chọn 2 TC) */
            ...rows(3, "TC_CN_2", [
                ["CT055HE", "Kỹ năng giao tiếp", 1, 10, 10],
                ["CT056HE", "Kỹ năng thuyết trình", 1, 10, 10],
                ["CT509HE", "Kỹ năng tư duy phản biện", 1, 10, 10],
                ["CT191",   "Luật công nghệ thông tin và đạo đức nghề nghiệp", 1, 15, 0]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

    /* =========================================================================
       ĐĂNG KÝ ĐƠN VỊ — K51 & K52 (Quyết định số 3268/QĐ-ĐHCT ngày 23/6/2026)
       ========================================================================= */
    const MAJORS = [
        {
            group: "Chương trình đại trà",
            items: [
                { code: "7480101",    name: "Khoa học máy tính" },
                { code: "7480102",    name: "Mạng máy tính và truyền thông dữ liệu" },
                { code: "7480103",    name: "Kỹ thuật phần mềm" },
                { code: "7480104",    name: "Hệ thống thông tin" },
                { code: "7480107",    name: "Trí tuệ nhân tạo" },
                { code: "7480201",    name: "Công nghệ thông tin" },
                { code: "7480201H", name: "Công nghệ thông tin - học tại Cơ sở Hậu Giang" },
                { code: "7480202",    name: "An toàn thông tin" },
                { code: "7320104",    name: "Truyền thông đa phương tiện" }
            ]
        },
        {
            group: "Chương trình chất lượng cao",
            items: [
                { code: "7480102C", name: "Mạng máy tính và truyền thông dữ liệu (CTCLC)" },
                { code: "7480103C", name: "Kỹ thuật phần mềm (CCTCLC)" },
                { code: "7480104C", name: "Hệ thống thông tin (CTCLC)" },
                { code: "7480201C", name: "Công nghệ thông tin (CTCLC)" }
            ]
        }
    ];

    const BOTH = ["K51", "K52"];

    window.CTDT.registerUnit({
        id: "truong-cong-nghe-thong-tin-truyen-thong",
        name: "Trường Công nghệ thông tin và Truyền thông",
        cohorts: {
            K51: { majors: MAJORS },
            K52: { majors: MAJORS }
        },
        curriculumOfMajor: {
            "7480101":    "khmt",
            "7480102":    "mmt",
            "7480103":    "ktpm",
            "7480104":    "httt",
            "7480107":    "ttnt",
            "7480201":    "cntt",
            "7480201H": "cntt",
            "7480202":    "attt",
            "7320104":    "ttdpt",
            "7480102C":   "mmt_clc",
            "7480103C":   "ktpm_clc",
            "7480104C":   "httt_clc",
            "7480201C":   "cntt_clc"
        },
        curricula: {
            khmt:     { cohorts: BOTH, build: buildKHMT },
            mmt:      { cohorts: BOTH, build: buildMMT },
            ktpm:     { cohorts: BOTH, build: buildKTPM },
            httt:     { cohorts: BOTH, build: buildHTTT },
            ttnt:     { cohorts: BOTH, build: buildTTNT },
            cntt:     { cohorts: BOTH, build: buildCNTT },
            attt:     { cohorts: BOTH, build: buildATTT },
            ttdpt:    { cohorts: BOTH, build: buildTTDPT },
            mmt_clc:  { cohorts: BOTH, build: buildMMTCLC },
            ktpm_clc: { cohorts: BOTH, build: buildKTPMCLC },
            httt_clc: { cohorts: BOTH, build: buildHTTTCLC },
            cntt_clc: { cohorts: BOTH, build: buildCNTTCLC }
        }
    });
})();