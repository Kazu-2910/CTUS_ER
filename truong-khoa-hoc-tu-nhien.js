/* =====================================================================
   CHƯƠNG TRÌNH ĐÀO TẠO — TRƯỜNG KHOA HỌC TỰ NHIÊN (K51, K52)
   Ban hành theo Quyết định số 3268/QĐ-ĐHCT ngày 23/6/2026
   Ngành (đều 141 TC):
     7520401 Vật lý kỹ thuật    7460112 Toán ứng dụng    7460201 Thống kê
     7420101 Sinh học           7440112 Hóa học          7720203 Hóa dược
     7460108 Khoa học dữ liệu   (chỉ áp dụng từ K52)
   Pháp luật đại cương: K51 dùng KL001E, K52 dùng KL010E (common.js tự đổi theo khóa).
   Phải được nạp SAU common.js.
   ===================================================================== */
(function () {
    if (!window.CTDT) return;
    const { mk, generalEducation, ELECTIVE_CAPS } = window.CTDT;

    /* Nhóm tự chọn riêng của đơn vị (tiền tố KHTN_ để không trùng khóa với đơn vị khác) */
    Object.assign(ELECTIVE_CAPS, {
        KHTN_NNCM_2: { max: 2,  label: "Nhóm tự chọn cơ sở ngành – Ngoại ngữ chuyên môn (Anh văn hoặc Pháp văn)" },
        KHTN_CSN_3:  { max: 3,  label: "Nhóm tự chọn cơ sở ngành" },
        KHTN_CN_6:   { max: 6,  label: "Nhóm tự chọn chuyên ngành" },
        KHTN_CN_8:   { max: 8,  label: "Nhóm tự chọn chuyên ngành" },
        KHTN_CN_10:  { max: 10, label: "Nhóm tự chọn chuyên ngành" },
        KHTN_CN_11:  { max: 11, label: "Nhóm tự chọn chuyên ngành" },
        KHTN_TN_10:  { max: 10, label: "Nhóm học phần tốt nghiệp / học phần thay thế" }
    });

    /* ------------------------------------------------------------------
       Tiện ích
       row = [mã, tên, số TC, LT, TH, tiên quyết, song hành]
       Tiên quyết theo số tín chỉ ghi dạng "MIN_105" (hiển thị "≥ 105 TC").
       ------------------------------------------------------------------ */
    function rows(block, cap, list) {
        return list.map(r => mk(r[0], r[1], block, r[2], cap ? "TC" : "BB", r[3], r[4], r[5], r[6], cap || undefined));
    }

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

    function ml() {
        return rows(1, null, [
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
        XH011E: ["XH011E", "Cơ sở văn hóa Việt Nam", 2, 30, 0],
        XH012:  ["XH012",  "Tiếng Việt thực hành", 2, 30, 0],
        XH014:  ["XH014",  "Văn bản và lưu trữ học đại cương", 2, 30, 0],
        KN001E: ["KN001E", "Kỹ năng mềm", 2, 20, 20],
        KN002E: ["KN002E", "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20]
    };

    /* Khối đại cương chung của trường: phần chung + các HP riêng của ngành (extra).
       xh011: "XH011" hoặc "XH011E" tùy văn bản của ngành.
       ct004Coreq: true nếu văn bản ghi CT003 ở cột song hành (Thống kê, KHDL, Hóa học, Hóa dược). */
    function dc(n, xh011, extra, ct004Coreq) {
        return [
            ...qp(n), ...gdtc(n), ...nn10(n),
            ...rows(1, null, [
                ["CT003", "Năng lực số ứng dụng (*)", 1, 15, 0],
                ct004Coreq ? ["CT004", "Thực hành Năng lực số ứng dụng (*)", 2, 0, 60, "", "CT003"]
                           : ["CT004", "Thực hành Năng lực số ứng dụng (*)", 2, 0, 60, "CT003"]
            ]),
            ...ml(), ...kl(n),
            ...rows(1, "TC_DC", ["ML007", "XH028", xh011, "XH012", "XH014", "KN001E", "KN002E"].map(c => DC[c])),
            ...rows(1, null, extra)
        ];
    }

    /* Ngoại ngữ chuyên môn (chọn 2 TC) */
    function nncm(code, name) {
        return rows(2, "KHTN_NNCM_2", [
            [code, name, 2, 30, 0],
            ["XH019", "Pháp văn chuyên môn - KH&CN", 2, 30, 0]
        ]);
    }

    /* =========================================================================
       1. VẬT LÝ KỸ THUẬT (7520401) — 141 TC = 48 + 36 + 57
       ========================================================================= */
    function buildVLKT(n) {
        const dcx = dc(n, "XH011E", [
            ["TN001", "Vi - Tích phân A1", 3, 45, 0],
            ["TN013", "Đại số tuyến tính", 2, 30, 0],
            ["TN019", "Hóa học đại cương", 3, 45, 0],
            ["TN020", "TT. Hóa học đại cương", 1, 0, 30, "TN019"]
        ]);
        const csn = [
            ...rows(2, null, [
                ["TN463E", "Cơ học", 3, 45, 0],
                ["TN258",  "TT. Cơ học", 1, 0, 30, "TN463E"],
                ["TN259",  "Nhiệt học", 2, 30, 0],
                ["TN260",  "TT. Nhiệt học", 1, 0, 30, "TN259"],
                ["TN261",  "Điện từ học", 3, 45, 0],
                ["TN262",  "TT. Điện từ học", 1, 0, 30, "TN261"],
                ["TN263",  "Quang học", 3, 45, 0],
                ["TN264",  "TT. Quang học", 1, 0, 30, "TN263"],
                ["TN265",  "Kỹ thuật điện", 2, 30, 0, "TN261"],
                ["TN266",  "TT. Kỹ thuật điện", 1, 0, 30, "TN265"],
                ["TN267",  "Toán cho vật lý", 3, 45, 0, "TN001"],
                ["TN088E", "Cơ học lượng tử ứng dụng", 3, 45, 0, "TN267"],
                ["TN270",  "Vật lý hạt nhân và nguyên tử", 2, 30, 0],
                ["TN271",  "Điện động lực học", 2, 30, 0, "TN261, TN267"],
                ["TN272",  "Vật lý chất rắn", 3, 45, 0, "TN267"],
                ["TN273E", "Vật lý thống kê", 3, 45, 0, "TN267"]
            ]),
            ...nncm("TN274", "Anh văn chuyên môn - VLKT")
        ];
        const cn = [
            ...rows(3, null, [
                ["TN275",  "Vật lý tính toán", 3, 45, 0],
                ["TN276",  "TT. Vật lý tính toán", 1, 0, 30, "TN275"],
                ["TN576",  "Vật lý điện tử", 2, 30, 0, "TN265"],
                ["TN577",  "Thực tập Vật lý điện tử", 1, 0, 30, "TN576"],
                ["TN279E", "Xử lý tín hiệu", 2, 15, 30],
                ["TN280",  "Nhập môn khoa học vật liệu", 3, 45, 0],
                ["TN281",  "TT. Công nghệ chế tạo vật liệu", 1, 0, 30, "TN280"],
                ["TN282E", "Quang học ứng dụng", 2, 30, 0, "TN263"],
                ["TN283",  "TT. Quang ứng dụng", 1, 0, 30, "TN282E"],
                ["TN284E", "Quang phổ học và ứng dụng", 2, 30, 0, "TN263"],
                ["TN285",  "TT. Quang phổ học", 1, 0, 30, "TN284E"],
                ["TN286",  "Cảm biến và ứng dụng", 3, 45, 0, "TN261, TN263"],
                ["TN287",  "TT. Cảm biến", 1, 0, 30, "TN286"],
                ["TN288E", "Phương pháp nghiên cứu khoa học", 1, 15, 0],
                ["TN289",  "Vật lý tinh thể", 3, 45, 0, "TN272"],
                ["TN290E", "Lý sinh học", 2, 30, 0],
                ["TN291",  "TT. Lý sinh học", 1, 0, 30, "TN290E"],
                ["TN292",  "Các phương pháp phân tích không hủy mẫu", 2, 30, 0, "TN280"],
                ["TN419",  "Vật liệu cấu trúc nano", 3, 45, 0, "TN280"],
                ["TN293",  "Thực tập thực tế - VLKT", 2, 0, 60]
            ]),
            /* Tự chọn chuyên ngành (chọn 10 TC) */
            ...rows(3, "KHTN_CN_10", [
                ["TN294",  "Kỹ thuật laser", 3, 45, 0, "TN284E"],
                ["TN295",  "Quang điện tử", 3, 45, 0, "TN263"],
                ["TN296",  "Mô phỏng quang học", 3, 30, 30, "TN284E"],
                ["TN297",  "Quang phổ Raman", 2, 30, 0, "TN284E"],
                ["TN428",  "Kỹ thuật phân tích huỳnh quang", 3, 45, 0, "TN284E"],
                ["TN298",  "Vật lý plasma và ứng dụng", 3, 45, 0, "TN284E"],
                ["TN398",  "Vật lý bán dẫn", 3, 45, 0, "TN280"],
                ["TN399",  "Vật lý màng mỏng", 3, 45, 0, "TN280"],
                ["TN430",  "Vật liệu huỳnh quang", 2, 30, 0, "TN280"],
                ["TN420",  "Vật liệu composit và polyme", 2, 30, 0, "TN280"],
                ["TN421E", "Vật liệu từ", 2, 30, 0, "TN280"],
                ["TN466",  "Niên luận - VLKT", 2, 0, 60]
            ]),
            /* Tốt nghiệp / học phần thay thế (chọn 10 TC) */
            ...rows(3, "KHTN_TN_10", [
                ["TN423",  "Luận văn tốt nghiệp - VLKT", 10, 0, 300, "MIN_105"],
                ["TN424",  "Tiểu luận tốt nghiệp - VLKT", 4, 0, 120],
                ["TN578",  "Thực tập cơ sở - VLKT", 6, 0, 180],
                ["TN425E", "Quang học phi tuyến", 3, 45, 0],
                ["TN429",  "Nhiệt động học và sự chuyển pha", 2, 30, 0],
                ["CN239",  "Công nghệ các chất hoạt động bề mặt", 2, 30, 0],
                ["TN400",  "Kỹ thuật tạo màng mỏng", 2, 15, 30],
                ["TN431E", "Vật lý địa cầu", 2, 30, 0],
                ["TN434E", "Vật lý môi trường", 3, 45, 0],
                ["TN542",  "Vật liệu tích trữ và biến đổi năng lượng", 2, 30, 0],
                ["KC363",  "Năng lượng tái tạo và quản lý", 2, 20, 20],
                ["MT150E", "Hóa môi trường ứng dụng", 2, 30, 0]
            ])
        ];
        return [...dcx, ...csn, ...cn];
    }

    /* Khối đại cương chung của Toán ứng dụng và Thống kê (44 TC) */
    function dcToan(n, coreqCT004) {
        return dc(n, "XH011", [
            ["TN100", "Phương pháp nghiên cứu khoa học - TTK", 2, 30, 0],
            ["TN079", "Lập trình Python căn bản", 3, 30, 30]
        ], coreqCT004);
    }

    /* =========================================================================
       2. TOÁN ỨNG DỤNG (7460112) — 141 TC = 44 + 40 + 57
       ========================================================================= */
    function buildTUD(n) {
        const csn = [
            ...rows(2, null, [
                ["TN066E", "Logic toán học", 2, 30, 0],
                ["TN093",  "Đại số tuyến tính - TK", 3, 45, 0],
                ["TN081",  "Phép tính vi tích phân hàm một biến", 4, 60, 0],
                ["TN440E", "Xác suất và thống kê - TTK", 4, 60, 0],
                ["TN082",  "Phép tính vi tích phân hàm nhiều biến", 3, 45, 0, "TN081"],
                ["TN160",  "Đại số đại cương", 3, 45, 0, "TN093"],
                ["SP304E", "Quy hoạch tuyến tính", 2, 30, 0],
                ["TN050",  "Phương trình vi phân - TUD", 2, 30, 0],
                ["TN464",  "Giải tích thực", 3, 45, 0, "TN082"],
                ["TN189",  "Giải tích phức", 3, 45, 0, "TN082"],
                ["TN344",  "Phương pháp tính - TTK", 3, 45, 0],
                ["TN191",  "Giải tích hàm", 3, 45, 0, "TN082"],
                ["TN164",  "Lý thuyết độ đo và tích phân", 3, 45, 0, "TN082"]
            ]),
            ...nncm("TN075E", "Anh văn chuyên môn Toán ứng dụng")
        ];
        const cn = [
            ...rows(3, null, [
                ["TN544",  "Lý thuyết đồ thị và ứng dụng", 3, 45, 0],
                ["TN372",  "Mô hình toán học", 3, 45, 0],
                ["TN556",  "Ứng dụng Matlab trong tính toán số và dữ liệu", 3, 30, 30],
                ["TN545",  "Giải tích tensor và ứng dụng", 3, 45, 0],
                ["TN346E", "Xử lý số liệu thống kê", 3, 30, 30, "TN440E"],
                ["TN546",  "Mô phỏng", 3, 45, 0, "TN440E"],
                ["TN547",  "Ứng dụng toán cho học máy", 3, 30, 30, "TN093, TN440E"],
                ["TN441",  "Thống kê nhiều chiều", 3, 30, 30, "TN440E"],
                ["TN557",  "Thực tập và thực tế - TUD", 1, 0, 30, "MIN_60"],
                ["TN539",  "Phương trình đạo hàm riêng - TUD", 3, 45, 0],
                ["TN442",  "Quá trình ngẫu nhiên", 3, 45, 0],
                ["TN548",  "Chuỗi thời gian", 3, 30, 30, "TN440E"],
                ["TN549",  "Phương pháp số cho đại số tuyến tính", 2, 30, 0, "TN093"]
            ]),
            /* Tự chọn chuyên ngành (chọn 11 TC) */
            ...rows(3, "KHTN_CN_11", [
                ["TN370",  "Xác suất nâng cao", 3, 45, 0, "TN440E"],
                ["TN558",  "Lý thuyết trò chơi ngẫu nhiên", 3, 45, 0],
                ["TN559",  "Tính toán ngẫu nhiên", 2, 30, 0],
                ["TN467E", "Phân loại và phân tích chùm", 3, 45, 0, "TN440E"],
                ["TN443",  "Thống kê kinh tế - xã hội", 3, 45, 0, "TN440E"],
                ["TN560",  "Mô hình tuyến tính", 3, 45, 0, "TN440E"],
                ["TN355",  "Thống kê Bayes", 3, 45, 0, "TN440E"],
                ["TN185",  "Cấu trúc dữ liệu - TTK", 3, 30, 30],
                ["TN495",  "Khai thác dữ liệu", 3, 30, 30],
                ["TN561",  "Học sâu", 2, 15, 30, "TN547"],
                ["TN562",  "Đại số tuyến tính ứng dụng", 3, 45, 0, "TN093"],
                ["TN426",  "Ứng dụng tin học cho toán", 3, 30, 30],
                ["TN563",  "Lý thuyết hàm đa trị", 3, 45, 0],
                ["TN564",  "Giải tích hàm khoảng", 3, 45, 0],
                ["TN354E", "Thuật toán tối ưu", 2, 30, 0, "SP304E"],
                ["TN462E", "Chuyên đề Toán ứng dụng", 2, 30, 0],
                ["TN565",  "Chuyên đề Toán ứng dụng phổ thông", 3, 45, 0]
            ]),
            /* Tốt nghiệp / học phần thay thế (chọn 10 TC) */
            ...rows(3, "KHTN_TN_10", [
                ["TN360",  "Luận văn tốt nghiệp - TTK", 10, 0, 300, "MIN_105"],
                ["TN253",  "Tiểu luận tốt nghiệp - TTK", 4, 0, 120, "MIN_105"],
                ["TN566",  "Thực tập cơ sở Toán ứng dụng", 6, 0, 180, "MIN_105"],
                ["TN080",  "Toán tài chính", 3, 45, 0],
                ["TN469E", "Phương pháp số hiện đại", 3, 45, 0, "TN344"],
                ["TN278E", "Hệ động lực", 3, 45, 0, "TN344"],
                ["TN540E", "Lý thuyết mật mã", 3, 45, 0],
                ["TN352",  "Lý thuyết quy hoạch phi tuyến", 2, 30, 0, "SP304E"],
                ["TN487E", "Chuyên đề thống kê ứng dụng", 2, 20, 20, "TN440E"],
                ["SG156",  "Ứng dụng công nghệ thông tin trong dạy học Toán", 2, 30, 0]
            ])
        ];
        return [...dcToan(n, false), ...csn, ...cn];
    }

    /* =========================================================================
       3. THỐNG KÊ (7460201) — 141 TC = 44 + 40 + 57
       ========================================================================= */
    function buildTK(n) {
        const csn = [
            ...rows(2, null, [
                ["TN066E", "Logic toán học", 2, 30, 0],
                ["TN091",  "Nhập môn xác suất", 3, 45, 0],
                ["TN092E", "Nhập môn thống kê", 3, 45, 0],
                ["TN081",  "Phép tính vi tích phân hàm một biến", 4, 60, 0],
                ["TN082",  "Phép tính vi tích phân hàm nhiều biến", 3, 45, 0, "TN081"],
                ["TN093",  "Đại số tuyến tính - TK", 3, 45, 0],
                ["TN464",  "Giải tích thực", 3, 45, 0, "TN082"],
                ["SP304E", "Quy hoạch tuyến tính", 2, 30, 0],
                ["TN191",  "Giải tích hàm", 3, 45, 0],
                ["TN493",  "Phương pháp điều tra và chọn mẫu", 3, 45, 0],
                ["TN442",  "Quá trình ngẫu nhiên", 3, 45, 0, "TN091"],
                ["TN567",  "Thiết kế thí nghiệm", 3, 45, 0],
                ["TN544",  "Lý thuyết đồ thị và ứng dụng", 3, 45, 0]
            ]),
            ...nncm("TN169E", "Anh văn chuyên môn - TTK")
        ];
        const cn = [
            ...rows(3, null, [
                ["TN346E", "Xử lý số liệu thống kê", 3, 30, 30, "TN092E"],
                ["TN556",  "Ứng dụng Matlab trong tính toán số và dữ liệu", 3, 30, 30],
                ["TN560",  "Mô hình tuyến tính", 3, 45, 0],
                ["TN370",  "Xác suất nâng cao", 3, 45, 0, "TN091"],
                ["TN368E", "Thống kê nâng cao", 3, 30, 30, "TN092E"],
                ["TN548",  "Chuỗi thời gian", 3, 30, 30],
                ["TN485E", "Nhận dạng thống kê và ứng dụng", 3, 45, 0, "TN092E"],
                ["TN355",  "Thống kê Bayes", 3, 45, 0, "TN092E"],
                ["TN441",  "Thống kê nhiều chiều", 3, 30, 30, "TN092E"],
                ["TN443",  "Thống kê kinh tế - xã hội", 3, 45, 0],
                ["TN170",  "Thực tập và thực tế - TTK", 1, 0, 30, "MIN_60"],
                ["KT203",  "Ứng dụng toán trong kinh doanh", 3, 45, 0],
                ["TN487E", "Chuyên đề thống kê ứng dụng", 2, 20, 20]
            ]),
            /* Tự chọn chuyên ngành (chọn 11 TC) */
            ...rows(3, "KHTN_CN_11", [
                ["TN080",  "Toán tài chính", 3, 45, 0],
                ["TN478",  "Mô hình và phương pháp thống kê kinh doanh", 3, 45, 0],
                ["TN495",  "Khai thác dữ liệu", 3, 30, 30],
                ["TN486",  "Thống kê phi tham số", 3, 30, 30],
                ["TN482",  "Chuyên đề thống kê kinh tế", 2, 30, 0, "TN092E"],
                ["TN568",  "Học máy thống kê", 3, 30, 30, "TN092E, TN093"],
                ["TN561",  "Học sâu", 2, 15, 30],
                ["KT101",  "Kinh tế vi mô 1", 3, 45, 0],
                ["KT102",  "Kinh tế vĩ mô 1", 3, 45, 0],
                ["KT310E", "Phân tích chính sách kinh tế", 3, 45, 0],
                ["KT314E", "Hệ thống thông tin kinh tế", 2, 30, 0],
                ["KT108",  "Nguyên lý thống kê kinh tế", 3, 45, 0]
            ]),
            /* Tốt nghiệp / học phần thay thế (chọn 10 TC) */
            ...rows(3, "KHTN_TN_10", [
                ["TN475",  "Luận văn tốt nghiệp - TK", 10, 0, 300, "MIN_105"],
                ["TN476",  "Tiểu luận tốt nghiệp - TK", 4, 0, 120, "MIN_105"],
                ["TN569",  "Thực tập cơ sở Thống kê", 6, 0, 180, "MIN_105"],
                ["TN491E", "Đề tài phân tích số liệu", 3, 45, 0],
                ["TN251",  "Các định lý giới hạn", 3, 45, 0, "TN091"],
                ["TN354E", "Thuật toán tối ưu", 2, 30, 0, "SP304E"],
                ["TN352",  "Lý thuyết quy hoạch phi tuyến", 2, 30, 0, "SP304E"],
                ["TN492",  "Thống kê doanh nghiệp", 3, 45, 0],
                ["KT337",  "Thương mại điện tử", 2, 30, 0],
                ["KT123E", "Quản trị sự thay đổi", 2, 30, 0],
                ["TN494",  "Mô hình tối ưu hóa trong kinh tế", 3, 45, 0]
            ])
        ];
        return [...dcToan(n, true), ...csn, ...cn];
    }

    /* =========================================================================
       4. KHOA HỌC DỮ LIỆU (7460108) — 141 TC = 43 + 39 + 59 (chỉ từ K52)
       ========================================================================= */
    function buildKHDL(n) {
        const dcx = dc(n, "XH011E", [
            ["KH001",  "Phương pháp nghiên cứu khoa học - KHDL", 2, 30, 0],
            ["KH002E", "Anh văn chuyên ngành Khoa học dữ liệu", 2, 30, 0]
        ], true);
        const csn = [
            ...rows(2, null, [
                ["TN066E", "Logic toán học", 2, 30, 0],
                ["TN093",  "Đại số tuyến tính - TK", 3, 45, 0],
                ["TN099",  "Vi tích phân", 4, 60, 0],
                ["TN091",  "Nhập môn xác suất", 3, 45, 0],
                ["KH100",  "Nhập môn Khoa học dữ liệu", 3, 45, 0],
                ["KH101",  "Thống kê suy diễn", 3, 45, 0],
                ["TN079",  "Lập trình Python căn bản", 3, 30, 30],
                ["TN544",  "Lý thuyết đồ thị và ứng dụng", 3, 45, 0],
                ["TN372",  "Mô hình toán học", 3, 45, 0],
                ["KH102",  "Giải tích số", 3, 30, 30],
                ["KH103",  "Cơ sở dữ liệu", 3, 30, 30],
                ["TN185",  "Cấu trúc dữ liệu - TTK", 3, 30, 30]
            ]),
            /* Tự chọn cơ sở ngành (chọn 3 TC) */
            ...rows(2, "KHTN_CSN_3", [
                ["KT103",  "Quản trị học", 3, 45, 0],
                ["KT101",  "Kinh tế vi mô 1", 3, 45, 0],
                ["KC132E", "Quản lý chuỗi cung ứng", 3, 30, 30]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["KH201E", "Lập trình cho Khoa học dữ liệu", 3, 30, 30, "TN079"],
                ["KH202E", "Trực quan hóa và xử lý dữ liệu", 3, 30, 30],
                ["KH203",  "Phân tích và thiết kế thuật toán", 3, 45, 0],
                ["TN560",  "Mô hình tuyến tính", 3, 45, 0, "KH101"],
                ["KH204",  "Tối ưu tuyến tính", 3, 45, 0],
                ["TN355",  "Thống kê Bayes", 3, 45, 0],
                ["KH205E", "Học máy và ứng dụng", 3, 30, 30, "TN093, TN091, KH101"],
                ["KH206",  "Phân tích dữ liệu lớn", 3, 30, 30],
                ["TN441",  "Thống kê nhiều chiều", 3, 30, 30],
                ["TN548",  "Chuỗi thời gian", 3, 30, 30],
                ["KH207E", "Học sâu và ứng dụng", 3, 30, 30, "", "TN548"],
                ["KH208E", "Xử lý ngôn ngữ tự nhiên", 3, 30, 30],
                ["KH209",  "Tham quan thực tế - KHDL", 1, 0, 30, "MIN_60"],
                ["KH210",  "Thực tập cơ sở - KHDL", 6, 0, 180, "MIN_105"]
            ]),
            /* Tự chọn chuyên ngành (chọn 6 TC) */
            ...rows(3, "KHTN_CN_6", [
                ["KH301",  "Phương pháp số cho Khoa học dữ liệu", 3, 45, 0],
                ["KH302",  "Đại số ma trận cho Khoa học dữ liệu", 3, 45, 0],
                ["TN546",  "Mô phỏng", 3, 45, 0],
                ["KH303E", "Trí tuệ nhân tạo", 3, 30, 30],
                ["TN443",  "Thống kê kinh tế - xã hội", 3, 45, 0],
                ["KH304",  "Phân tích dữ liệu ảnh", 3, 30, 30]
            ]),
            /* Tốt nghiệp / học phần thay thế (chọn 10 TC) */
            ...rows(3, "KHTN_TN_10", [
                ["KH401", "Khóa luận tốt nghiệp - KHDL", 10, 0, 300, "MIN_105"],
                ["KH402", "Tiểu luận tốt nghiệp - KHDL", 4, 0, 120, "MIN_105"],
                ["KH403", "Chuyên đề Tiền xử lý và khám phá dữ liệu lớn", 3, 0, 90, "MIN_60"],
                ["KH404", "Chuyên đề Phát triển và tối ưu hóa giải pháp học máy", 3, 0, 90, "MIN_60"],
                ["KH405", "Chuyên đề Đánh giá tác động và kiểm định thực nghiệm", 3, 0, 90, "MIN_80"],
                ["KH406", "Chuyên đề Đánh giá chuyên sâu và diễn giải mô hình học máy", 3, 0, 90, "MIN_80"]
            ])
        ];
        return [...dcx, ...csn, ...cn];
    }

    /* =========================================================================
       5. SINH HỌC (7420101) — 141 TC = 49 + 39 + 53
       ========================================================================= */
    function buildSH(n) {
        const dcx = dc(n, "XH011", [
            ["TN009E", "Toán cao cấp C", 2, 30, 0],
            ["TN044",  "Xác suất thống kê B", 2, 30, 0],
            ["TN048",  "Vật lý đại cương", 3, 45, 0],
            ["TN049",  "TT. Vật lý đại cương", 1, 0, 30],
            ["TN021",  "Hóa vô cơ và hữu cơ đại cương", 2, 30, 0]
        ]);
        const csn = [
            ...rows(2, null, [
                ["TN023",  "Hóa phân tích đại cương", 2, 30, 0],
                ["TN024",  "TT. Hóa phân tích đại cương", 1, 0, 30, "TN023"],
                ["TN025",  "Sinh học đại cương A1", 2, 30, 0],
                ["TN027",  "TT. Sinh học đại cương A1", 1, 0, 30, "TN025"],
                ["TN028E", "Sinh học đại cương A2", 2, 30, 0],
                ["TN030",  "TT. Sinh học đại cương A2", 1, 0, 30, "TN028E"],
                ["TN089E", "Sinh học tế bào và phân tử", 3, 45, 0, "TN025, TN028E"],
                ["TN090",  "TT. Sinh học tế bào và phân tử", 1, 0, 30, "TN089E"],
                ["TN128",  "Thống kê sinh học", 2, 30, 0],
                ["TN129",  "TT. Thống kê sinh học", 1, 0, 30, "TN128"],
                ["TN235",  "Hóa sinh học", 3, 45, 0],
                ["TN364",  "TT. Hóa sinh học", 1, 0, 30, "TN235"],
                ["TN144E", "Vi sinh vật học", 3, 45, 0],
                ["TN145",  "TT. Vi sinh vật học", 1, 0, 30, "TN144E"],
                ["TN147",  "Phương pháp nghiên cứu khoa học - SH", 2, 30, 0],
                ["TN095",  "Thực vật học", 3, 45, 0],
                ["TN096",  "TT. Thực vật học", 1, 0, 30, "TN095"],
                ["TN097",  "Động vật học", 3, 45, 0],
                ["TN098",  "TT. Động vật học", 1, 0, 30, "TN097"],
                ["TN130",  "Sinh học rong", 2, 30, 0],
                ["TN131",  "TT. Sinh học rong", 1, 0, 30, "TN130"]
            ]),
            ...nncm("TN237E", "Anh văn chuyên môn - Sinh học")
        ];
        const cn = [
            ...rows(3, null, [
                ["TN076",  "Tài nguyên sinh học", 2, 30, 0],
                ["TN077",  "Thực tập tài nguyên sinh học", 1, 0, 30],
                ["TN384E", "Thử nghiệm sinh học", 2, 30, 0],
                ["TN435",  "TT. Thử nghiệm sinh học", 1, 0, 30, "TN384E"],
                ["TN083",  "An toàn sinh học", 2, 30, 0],
                ["NN129",  "Sinh lý thực vật B", 2, 30, 0],
                ["NN130",  "TT. Sinh lý thực vật", 1, 0, 30, "NN129"],
                ["TN078",  "Sinh học cơ thể người và sinh lý người", 3, 45, 0],
                ["TN339E", "Độc chất học môi trường", 2, 30, 0],
                ["TN084",  "Mô hình thử nghiệm trong nghiên cứu y sinh", 2, 30, 0],
                ["TN397",  "Sinh học miễn dịch", 2, 30, 0],
                ["TN184",  "Di truyền học", 3, 45, 0],
                ["TN172",  "TT. Di truyền học", 1, 0, 30, "TN184"],
                ["TN148",  "TT. Đa dạng sinh học", 2, 0, 60, "TN095, TN097"],
                ["TN149",  "Mô động vật", 2, 30, 0],
                ["TN150",  "TT. Mô động vật", 1, 0, 30, "TN149"],
                ["TN151",  "Sinh học phát triển", 2, 30, 0],
                ["TN536",  "Virus học ứng dụng", 2, 30, 0],
                ["TN538",  "Thực tế cơ sở - Sinh học", 2, 0, 60]
            ]),
            /* Tự chọn chuyên ngành (chọn 8 TC) */
            ...rows(3, "KHTN_CN_8", [
                ["TN551",  "Công nghệ giải trình tự gene", 2, 30, 0],
                ["TN552",  "Ứng dụng sinh học trong phát triển bền vững", 2, 30, 0],
                ["TN553",  "Công nghệ sản xuất phân tử sinh học và vaccine", 2, 30, 0],
                ["TN554",  "Công nghệ tế bào và mô thực vật", 2, 30, 0],
                ["TN555",  "TT. Công nghệ tế bào và mô thực vật", 1, 0, 30],
                ["TN085",  "Xét nghiệm cơ bản", 2, 30, 0],
                ["CS313E", "Tin sinh học", 2, 15, 30],
                ["CS118",  "Phương pháp phân tích vi sinh vật", 2, 30, 0],
                ["CS119",  "TT. Phương pháp phân tích vi sinh vật", 1, 0, 30, "CS118"],
                ["NN359",  "Bệnh cây trồng", 2, 20, 20],
                ["NN532",  "Kiểm nghiệm dược thú y", 2, 20, 20],
                ["MT301",  "Sinh thái môi trường ứng dụng", 2, 30, 0],
                ["CS209E", "Chẩn đoán phân tử", 2, 30, 0],
                ["CS349",  "Nấm thực phẩm và dược liệu", 2, 30, 0]
            ]),
            /* Tốt nghiệp / học phần thay thế (chọn 10 TC) */
            ...rows(3, "KHTN_TN_10", [
                ["TN343",  "Luận văn tốt nghiệp - Sinh học", 10, 0, 300, "MIN_105"],
                ["TN238",  "Tiểu luận tốt nghiệp - Sinh học", 4, 0, 120, "MIN_105"],
                ["TN032E", "Con người và môi trường", 2, 30, 0],
                ["TN308",  "Các phương pháp phân tích hiện đại", 3, 45, 0],
                ["TN309",  "TT. Các phương pháp phân tích hiện đại", 1, 0, 30, "TN308"],
                ["CS311E", "Protein và Enzim học", 2, 30, 0],
                ["CS104E", "Vi sinh học công nghiệp", 2, 30, 0],
                ["CS105",  "Thực hành Vi sinh học công nghiệp", 1, 0, 30, "CS104E"],
                ["CS344",  "Công nghệ sinh học trong y dược", 2, 30, 0],
                ["CS213E", "Vi sinh học y dược", 2, 30, 0],
                ["NN180",  "Nguyên lý bảo quản và chế biến thực phẩm", 2, 30, 0],
                ["TS362",  "Công nghệ chế biến đồ hộp thủy sản", 2, 30, 0],
                ["TS114",  "Động vật không xương sống biển", 2, 20, 20],
                ["TS115",  "Động vật có xương sống biển", 2, 20, 20],
                ["TN537",  "Thực tập thực nghiệm sinh học ngoài trường", 6, 0, 180]
            ])
        ];
        return [...dcx, ...csn, ...cn];
    }

    /* Khối đại cương chung phần riêng của Hóa học / Hóa dược (khác nhau 1 HP) */
    function dcHoa(n, secondCourse) {
        return dc(n, "XH011", [
            ["TN059", "Toán cao cấp B", 3, 45, 0],
            secondCourse,
            ["TN048", "Vật lý đại cương", 3, 45, 0],
            ["TN049", "TT. Vật lý đại cương", 1, 0, 30, "", "TN048"],
            ["TN042", "Sinh học đại cương", 2, 30, 0],
            ["TN043", "TT. Sinh học đại cương", 1, 0, 30, "", "TN042"]
        ], true);
    }

    /* =========================================================================
       6. HÓA HỌC (7440112) — 141 TC = 51 + 44 + 46
       ========================================================================= */
    function buildHH(n) {
        const dcx = dcHoa(n, ["TN044", "Xác suất thống kê B", 2, 30, 0]);
        const csn = [
            ...rows(2, null, [
                ["TN427E", "An toàn và quản lý phòng thí nghiệm", 2, 30, 0],
                ["TN101",  "Hóa học đại cương 1", 2, 30, 0],
                ["TN102",  "Hóa học đại cương 2", 3, 45, 0, "TN101"],
                ["TN103",  "TT. Hóa học đại cương 2", 1, 0, 30, "", "TN102"],
                ["TN236",  "Hóa vô cơ 1", 3, 45, 0, "TN102"],
                ["TN173",  "TT. Hóa vô cơ 1", 1, 0, 30, "", "TN236"],
                ["TN247",  "Hóa vô cơ 2", 3, 45, 0, "TN236"],
                ["TN107",  "TT. Hóa vô cơ 2", 1, 0, 30, "", "TN247"],
                ["TN111",  "Hóa hữu cơ 1", 3, 45, 0],
                ["TN112",  "TT. Hóa hữu cơ 1", 1, 0, 30, "", "TN111"],
                ["TN249E", "Hóa hữu cơ 2", 3, 45, 0, "TN111"],
                ["TN178",  "TT. Hóa hữu cơ 2", 1, 0, 30, "", "TN249E"],
                ["TN108",  "Hóa lý 1", 3, 45, 0, "TN102"],
                ["TN109",  "Hóa lý 2", 3, 45, 0, "TN108"],
                ["TN110",  "TT. Hóa lý", 2, 0, 60, "", "TN109"],
                ["TN115",  "Hóa phân tích 1", 3, 45, 0, "TN102"],
                ["TN180",  "TT. Hóa phân tích 1", 1, 0, 30, "TN103", "TN115"],
                ["TN117",  "Hóa phân tích 2", 3, 45, 0, "TN115"],
                ["TN182",  "TT. Hóa phân tích 2", 1, 0, 30, "", "TN117"],
                ["TN301",  "Hóa lượng tử đại cương", 2, 30, 0]
            ]),
            ...nncm("TN163", "Anh văn chuyên môn - Hóa học")
        ];
        const cn = [
            ...rows(3, null, [
                ["TN363",  "Hóa sinh học", 2, 30, 0, "TN249E"],
                ["TN364",  "TT. Hóa sinh học", 1, 0, 30, "", "TN363"],
                ["TN437",  "Hóa môi trường", 3, 45, 0, "TN117"],
                ["TN312",  "TT. Hóa môi trường", 1, 0, 30, "TN182", "TN437"],
                ["TN438",  "Phân tích kỹ thuật", 3, 45, 0, "TN117"],
                ["TN322",  "TT. Phân tích kỹ thuật", 1, 0, 30, "TN182", "TN438"],
                ["TN308",  "Các phương pháp phân tích hiện đại", 3, 45, 0, "TN117"],
                ["TN309",  "TT. Các phương pháp phân tích hiện đại", 1, 0, 30, "", "TN308"],
                ["TN310",  "Các phương pháp phổ nghiệm hữu cơ", 3, 45, 0],
                ["TN439",  "Kiểm nghiệm dược phẩm và thực phẩm", 3, 45, 0, "TN308"],
                ["TN292",  "Các phương pháp phân tích không hủy mẫu", 2, 30, 0],
                ["TN245E", "Phương pháp phân tích độc chất và kháng sinh trong động thực vật", 2, 30, 0, "TN117"],
                ["TN319",  "Tham quan thực tế", 1, 0, 30],
                ["TN323",  "Các phương pháp thống kê hóa học", 2, 15, 30],
                ["TN496E", "Phương pháp nghiên cứu khoa học - Hóa học", 2, 30, 0]
            ]),
            /* Tự chọn chuyên ngành (chọn 6 TC) */
            ...rows(3, "KHTN_CN_6", [
                ["TN243E", "Hóa học dược liệu", 2, 30, 0],
                ["TN452",  "Hóa học hợp chất thiên nhiên", 3, 45, 0],
                ["TN379",  "TT. Hóa học hợp chất thiên nhiên", 1, 0, 30, "", "TN452"],
                ["TN395E", "Kỹ thuật tách chiết hợp chất thiên nhiên", 2, 30, 0],
                ["TN498",  "Kỹ thuật vật liệu nano", 3, 45, 0],
                ["TN473",  "TT. Tổng hợp vật liệu nano", 1, 0, 30],
                ["TN465E", "Hóa vô cơ sinh hóa", 2, 30, 0],
                ["TN313E", "Tin học ứng dụng trong hóa học", 2, 15, 30],
                ["TN339",  "Độc chất học môi trường", 2, 30, 0],
                ["TN327E", "Tổng hợp hữu cơ", 2, 30, 0],
                ["TN387E", "Tổng hợp bất đối xứng", 2, 30, 0],
                ["TN300E", "Hóa học ứng dụng", 2, 30, 0]
            ]),
            /* Tốt nghiệp / học phần thay thế (chọn 10 TC) */
            ...rows(3, "KHTN_TN_10", [
                ["TN338",  "Luận văn tốt nghiệp - Hóa học", 10, 0, 300, "MIN_105"],
                ["TN246",  "Tiểu luận tốt nghiệp - Hóa học", 4, 0, 120, "MIN_105"],
                ["TN575",  "Thực tập cơ sở - Hóa học", 6, 0, 180],
                ["TN455",  "Tổng hợp Hóa dược", 3, 45, 0],
                ["TN381",  "TT. Tổng hợp Hóa dược", 1, 0, 30, "", "TN455"],
                ["TN367E", "Hóa dược", 3, 45, 0],
                ["NS318",  "Hóa học thực phẩm", 3, 30, 30],
                ["TN522",  "Bào chế và sinh dược học", 3, 45, 0],
                ["TN523",  "TT. Bào chế và sinh dược học", 1, 0, 30, "", "TN522"],
                ["TN384E", "Thử nghiệm sinh học", 2, 30, 0],
                ["TN435",  "TT. Thử nghiệm sinh học", 1, 0, 30, "", "TN384E"],
                ["TN461E", "Vật liệu y sinh", 2, 30, 0],
                ["TN500",  "TT. Vật liệu y sinh", 1, 0, 30, "", "TN461E"]
            ])
        ];
        return [...dcx, ...csn, ...cn];
    }

    /* =========================================================================
       7. HÓA DƯỢC (7720203) — 141 TC = 51 + 40 + 50
       ========================================================================= */
    function buildHD(n) {
        const dcx = dcHoa(n, ["TN451", "Thực vật dược", 2, 30, 0]);
        const csn = [
            ...rows(2, null, [
                ["TN062",  "Hóa học đại cương - Hóa dược", 3, 45, 0],
                ["TN063",  "TT. Hóa học đại cương - Hóa dược", 1, 0, 30, "", "TN062"],
                ["TN064",  "Hóa vô cơ - Hóa dược", 3, 45, 0, "TN062"],
                ["TN065",  "TT. Hóa vô cơ - Hóa dược", 2, 0, 60, "", "TN064"],
                ["TN501",  "Hóa hữu cơ 1 - Hóa dược", 3, 45, 0, "TN062"],
                ["TN502",  "TT. Hóa hữu cơ 1 - Hóa dược", 1, 0, 30, "", "TN501"],
                ["TN503E", "Hóa hữu cơ 2 - Hóa dược", 3, 45, 0, "TN501"],
                ["TN504",  "TT. Hóa hữu cơ 2 - Hóa dược", 1, 0, 30, "", "TN503E"],
                ["TN505",  "Hóa lý dược", 3, 45, 0, "TN062"],
                ["TN506",  "TT. Hóa lý dược", 2, 0, 60, "", "TN505"],
                ["TN507",  "Hóa phân tích 1 - Hóa dược", 3, 45, 0, "TN062"],
                ["TN508",  "TT. Hóa phân tích 1 - Hóa dược", 1, 0, 30, "", "TN507"],
                ["TN509",  "Hóa phân tích 2 - Hóa dược", 3, 45, 0, "TN507"],
                ["TN510",  "TT. Hóa phân tích 2 - Hóa dược", 1, 0, 30, "", "TN509"],
                ["TN511",  "Hóa sinh học - Hóa dược", 3, 45, 0, "TN503E"],
                ["TN512",  "TT. Hóa sinh học - Hóa dược", 1, 0, 30, "", "TN511"],
                ["TN513E", "Phổ cộng hưởng từ hạt nhân và Khối phổ", 2, 30, 0, "TN503E"],
                ["TN514",  "Các phương pháp thống kê trong khoa học sức khỏe", 2, 15, 30]
            ]),
            ...nncm("TN515", "Anh văn chuyên môn - Hóa Dược")
        ];
        const cn = [
            ...rows(3, null, [
                ["TN516",  "Hợp chất tự nhiên 1", 3, 45, 0, "TN503E"],
                ["TN517E", "Hợp chất tự nhiên 2", 2, 30, 0],
                ["TN518",  "TT. Hợp chất tự nhiên", 1, 0, 30, "", "TN516"],
                ["TN519",  "Hóa dược 1", 2, 30, 0, "TN503E"],
                ["TN520",  "Hóa dược 2", 2, 30, 0, "TN519"],
                ["TN521",  "TT. Hóa dược", 1, 0, 30, "", "TN519"],
                ["TN455",  "Tổng hợp Hóa dược", 3, 45, 0],
                ["TN381",  "TT. Tổng hợp Hóa dược", 1, 0, 30, "", "TN455"],
                ["TN471",  "Thiết kế, khám phá và tổng hợp thuốc hợp lý", 2, 30, 0],
                ["TN240",  "Quan hệ cấu trúc và hoạt tính sinh học", 2, 30, 0],
                ["TN456",  "Dược lý học", 3, 45, 0],
                ["TN522",  "Bào chế và sinh dược học", 3, 45, 0],
                ["TN523",  "TT. Bào chế và sinh dược học", 1, 0, 30, "", "TN522"],
                ["TN524",  "Kỹ thuật kiểm nghiệm", 3, 45, 0, "TN509"],
                ["TN525",  "TT. Kỹ thuật kiểm nghiệm", 1, 0, 30, "", "TN524"],
                ["TN526",  "Thử nghiệm sinh học - Hóa dược", 2, 30, 0],
                ["TN527",  "TT. Thử nghiệm sinh học - Hóa dược", 1, 0, 30, "", "TN526"],
                ["TN385",  "Thực tập và thực tế - Hóa dược", 1, 0, 30]
            ]),
            /* Tự chọn chuyên ngành (chọn 6 TC) */
            ...rows(3, "KHTN_CN_6", [
                ["TN529",  "Thực phẩm hỗ trợ sức khỏe", 2, 30, 0],
                ["TN242E", "Pháp chế dược", 2, 30, 0],
                ["TN531",  "Hóa mỹ phẩm", 2, 30, 0],
                ["TN570",  "TT. Hóa mỹ phẩm", 1, 0, 30],
                ["TN532",  "Các phương pháp phân tích hóa lý", 2, 30, 0],
                ["TN449E", "Công nghiệp dược phẩm", 2, 30, 0],
                ["TN243E", "Hóa học Dược liệu", 2, 30, 0],
                ["TN390E", "Phản ứng độc hại của thuốc", 2, 30, 0],
                ["TN571",  "Kiểm nghiệm dược phẩm, mỹ phẩm và thực phẩm chức năng", 2, 30, 0],
                ["TN572",  "TT. Kiểm nghiệm dược phẩm, mỹ phẩm và thực phẩm chức năng", 1, 0, 30],
                ["TN427E", "An toàn và quản lý phòng thí nghiệm", 2, 30, 0]
            ]),
            /* Tốt nghiệp / học phần thay thế (chọn 10 TC) */
            ...rows(3, "KHTN_TN_10", [
                ["TN393",  "Luận văn tốt nghiệp - Hóa dược", 10, 0, 300, "MIN_105"],
                ["TN239",  "Tiểu luận tốt nghiệp - Hóa dược", 4, 0, 120, "MIN_105"],
                ["TN573",  "Thực tập cơ sở - Hóa dược", 6, 0, 180],
                ["TN460",  "Hóa học các chất đại phân tử", 2, 30, 0],
                ["TN388",  "Xúc tác sinh học", 2, 30, 0],
                ["TN391E", "Tương đương sinh học", 2, 30, 0],
                ["TN461E", "Vật liệu y sinh", 2, 30, 0],
                ["TN500",  "TT. Vật liệu y sinh", 1, 0, 30],
                ["TN397",  "Sinh học miễn dịch", 2, 30, 0],
                ["TN448E", "Hóa trị liệu", 2, 30, 0],
                ["TN465E", "Hóa vô cơ sinh hóa", 2, 30, 0],
                ["TN313E", "Tin học ứng dụng trong Hóa học", 2, 15, 30],
                ["TN533",  "TT. Pháp chế dược", 1, 0, 30],
                ["TN245E", "Phương pháp phân tích độc chất và kháng sinh trong động thực vật", 2, 30, 0],
                ["TN534E", "Các tiêu chuẩn thực hành tốt trong sản xuất và phân phối dược phẩm", 2, 30, 0],
                ["TN574",  "Công nghệ vi sinh trong sản xuất Dược phẩm", 2, 30, 0]
            ])
        ];
        return [...dcx, ...csn, ...cn];
    }

    /* =========================================================================
       ĐĂNG KÝ ĐƠN VỊ — K51, K52
       ========================================================================= */
    const VLKT = { code: "7520401", name: "Vật lý kỹ thuật" };
    const TUD  = { code: "7460112", name: "Toán ứng dụng" };
    const TK   = { code: "7460201", name: "Thống kê" };
    const KHDL = { code: "7460108", name: "Khoa học dữ liệu" };
    const SH   = { code: "7420101", name: "Sinh học" };
    const HH   = { code: "7440112", name: "Hóa học" };
    const HD   = { code: "7720203", name: "Hóa dược" };

    function majors(withKHDL) {
        return [
            {
                group: "Chương trình đại trà",
                items: withKHDL ? [TUD, TK, KHDL, VLKT, HH, SH, HD] : [TUD, TK, VLKT, HH, SH, HD]
            }
        ];
    }

    const BOTH = ["K51", "K52"];

    window.CTDT.registerUnit({
        id: "truong-khoa-hoc-tu-nhien",
        name: "Trường Khoa học Tự nhiên",
        cohorts: {
            K51: { majors: majors(false) },
            K52: { majors: majors(true) }
        },
        curriculumOfMajor: {
            "7520401": "vlkt",
            "7460112": "tud",
            "7460201": "tk",
            "7460108": "khdl",
            "7420101": "sh",
            "7440112": "hh",
            "7720203": "hd"
        },
        curricula: {
            vlkt: { cohorts: BOTH,    build: buildVLKT },
            tud:  { cohorts: BOTH,    build: buildTUD },
            tk:   { cohorts: BOTH,    build: buildTK },
            khdl: { cohorts: ["K52"], build: buildKHDL },
            sh:   { cohorts: BOTH,    build: buildSH },
            hh:   { cohorts: BOTH,    build: buildHH },
            hd:   { cohorts: BOTH,    build: buildHD }
        }
    });
})();