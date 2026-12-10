/* =============================================================================
   khoa-ngoai-ngu.js — KHOA NGOẠI NGỮ (K51 & K52 dùng chung)
   Phải được nạp SAU common.js.
   ============================================================================= */
(function () {
    if (!window.CTDT) return;
    const { mk, generalEducation } = window.CTDT;

    const BLOCK_NAMES = {
        0: "Nhóm Tiếng Anh tăng cường",
        1: "Nhóm Đại cương",
        2: "Nhóm Cơ sở ngành",
        3: "Nhóm Chuyên ngành"
    };

    /* Tiện ích tạo học phần từ danh sách chung */
    function pickFromCommon(cohortNum, codes, overrides = {}) {
        const base = generalEducation(cohortNum);
        const map = Object.fromEntries(base.map(c => [c.code, c]));
        const out = [];
        codes.forEach(code => {
            if (code === "GDTC") {
                base.filter(c => c.capGroup === "GDTC_3").forEach(c => out.push({ ...c }));
            } else if (map[code]) {
                out.push({ ...map[code], ...(overrides[code] || {}) });
            }
        });
        return out;
    }

    const QP_CODES = ["QP010E", "QP011E", "QP012", "QP013"];
    const AV_CODES = ["XH023", "XH024", "XH025", "XH031", "XH032", "XH033"];
    const PV_CODES = ["FL001", "FL002", "FL003", "FL007", "FL008", "FL009"];
    /* KL001E (K51) / KL010E (K52): common.js đổi mã theo khóa, nên liệt kê cả hai — mỗi khóa chỉ có một mã tồn tại */
    const CT_ML_CODES = ["CT003", "CT004", "ML014", "ML016", "ML018", "ML019", "ML021", "KL001E", "KL010E"];

    /* =========================================================================
       1. NGÀNH SƯ PHẠM TIẾNG PHÁP (7140233) — 141 TC (102 BB + 39 TC)
       ========================================================================= */
    function buildSuPhamTiengPhap(cohortNum) {
        const dc = [
            ...pickFromCommon(cohortNum, [...QP_CODES, "GDTC", ...AV_CODES, ...CT_ML_CODES], {
                QP012: { lt: 24, th: 21 },
                XH024: { prereq: "XH023", coreq: "" },
                XH025: { prereq: "XH024", coreq: "" },
                XH031: { prereq: "XH025", coreq: "" },
                XH032: { prereq: "XH031", coreq: "" },
                XH033: { prereq: "XH032", coreq: "" },
                CT004: { prereq: "CT003", coreq: "" }
            }),
            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH011E", "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC")
        ];

        const csn = [
            mk("SP009",  "Tâm lý học đại cương", 2, 2, "BB", 30, 0),
            mk("SP010",  "Tâm lý học sư phạm", 2, 2, "BB", 20, 20, "SP009"),
            mk("SP079",  "Giáo dục học", 2, 3, "BB", 45, 0, "SP010"),
            mk("SG011E", "Quản lý Hành chính nhà nước và quản lý ngành GD&ĐT", 2, 2, "BB", 30, 0),
            mk("SG131",  "Hoạt động giáo dục trong nhà trường phổ thông", 2, 2, "BB", 15, 30, "SP079"),
            mk("TV213",  "Ngữ pháp 1 - PV", 2, 2, "BB", 30, 0),
            mk("TV214E", "Ngữ pháp 2 - PV", 2, 2, "BB", 30, 0, "TV213"),
            mk("TV215",  "Ngữ pháp 3 - PV", 2, 2, "BB", 30, 0, "TV214E"),
            mk("TV216E", "Ngữ pháp 4 - PV", 2, 2, "BB", 30, 0, "TV215"),
            mk("TV205E", "Đọc hiểu 1 - PV", 2, 2, "BB", 30, 0),
            mk("TV206E", "Đọc hiểu 2 - PV", 2, 2, "BB", 30, 0, "TV205E"),
            mk("TV207",  "Đọc hiểu 3 - PV", 2, 2, "BB", 30, 0, "TV206E"),
            mk("TV208E", "Đọc hiểu 4 - PV", 2, 2, "BB", 30, 0, "TV207"),
            mk("TV209",  "Viết 1 - PV", 2, 2, "BB", 30, 0),
            mk("TV210",  "Viết 2 - PV", 2, 2, "BB", 30, 0, "TV209"),
            mk("TV211",  "Viết 3 - PV", 2, 2, "BB", 30, 0, "TV210"),
            mk("FL261",  "Viết 4 - PV", 2, 2, "BB", 30, 0, "TV211"),
            mk("TV201",  "Nghe Nói 1 - PV", 2, 3, "BB", 45, 0),
            mk("TV202",  "Nghe Nói 2 - PV", 2, 3, "BB", 45, 0, "TV201"),
            mk("TV203",  "Nghe Nói 3 - PV", 2, 3, "BB", 45, 0, "TV202"),
            mk("TV204",  "Nghe Nói 4 - PV", 2, 3, "BB", 45, 0, "TV203"),
            mk("FL270",  "Ngữ âm thực hành nâng cao - PV", 2, 2, "BB", 30, 0),
            /* Tự chọn Cơ sở ngành (6 TC) */
            mk("FL268",  "Phân tích tác nghiệp - PV", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2A"),
            mk("SG114E", "Giáo dục so sánh và giáo dục bền vững", 2, 2, "TC", 30, 0, "SP079", "", "TC_CSN_2A"),
            mk("FL269",  "Sử dụng tài liệu thực trong giảng dạy - PV", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2B"),
            mk("SG394E", "Giáo dục hòa nhập", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2B"),
            mk("SG421",  "Kỹ năng xử lý tình huống sư phạm", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2B"),
            mk("FL236E", "Ngữ pháp văn bản tiếng Pháp", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2C"),
            mk("TV217",  "Ngữ âm thực hành - PV", 2, 2, "BB", 30, 0, "", "", "TC_CSN_2C"),
            mk("FL257",  "Tình huống phát ngôn tiếng Pháp", 2, 2, "BB", 30, 0, "", "", "TC_CSN_2C"),
        ];

        const cn = [
            mk("FL228",  "Lý luận dạy học tiếng Pháp", 3, 2, "BB", 30, 0),
            mk("SG336",  "Phương pháp dạy học Tiếng Pháp", 3, 2, "BB", 30, 0),
            mk("FL271",  "Phát triển chương trình giảng dạy tiếng Pháp", 3, 2, "BB", 30, 0),
            mk("FL272",  "Đánh giá kết quả học tập Tiếng Pháp", 3, 3, "BB", 30, 30),
            mk("FL273E", "Khai thác học liệu trực tuyến tiếng Pháp", 3, 2, "BB", 15, 30, "CT003"),
            mk("FL274E", "Khai thác các phần mềm dạy học tiếng Pháp", 3, 2, "BB", 15, 30, "CT004"),
            mk("FL275E", "Giảng dạy từ vựng - PV", 3, 2, "BB", 30, 0),
            mk("FL226",  "Giao thoa văn hóa Tiếng Pháp", 3, 3, "BB", 30, 30),
            mk("FL277",  "Phương pháp nghiên cứu khoa học Tiếng Pháp", 3, 2, "BB", 15, 30),
            mk("FL293",  "Xây dựng kế hoạch bài dạy Tiếng Pháp", 3, 2, "BB", 30, 0, "SG336"),
            mk("SG341",  "Tập giảng Tiếng Pháp", 3, 2, "BB", 0, 60, "SG336"),
            mk("SP597",  "Kiến tập sư phạm", 3, 2, "BB", 0, 60, "SP079"),
            mk("SP598",  "Thực tập sư phạm", 3, 3, "BB", 0, 90, "", "SP597"),
            /* Tự chọn Chuyên ngành (18 TC) */
            mk("FL276",  "Giảng dạy từ vựng nâng cao - PV", 3, 2, "TC", 30, 0, "", "", "TC_CN_2A"),
            mk("SP266",  "Văn bản văn học", 3, 2, "TC", 15, 30, "TV208E", "", "TC_CN_2A"),
            mk("SP267",  "Văn bản khoa học", 3, 2, "TC", 15, 30, "FL261", "", "TC_CN_2A"),
            mk("SG347",  "Trò chơi trong dạy học tiếng Pháp", 3, 2, "TC", 30, 0, "", "", "TC_CN_2B"),
            mk("SG348",  "Dạy tiếng Pháp cho trẻ em", 3, 2, "TC", 30, 0, "", "", "TC_CN_2B"),
            mk("FL292",  "Tổ chức hoạt động trải nghiệm và hướng nghiệp trong dạy học tiếng Pháp", 3, 2, "TC", 30, 0, "", "", "TC_CN_2B"),
            mk("SP269",  "Kỹ thuật báo cáo chuyên đề", 3, 2, "TC", 0, 60, "", "", "TC_CN_2C"),
            mk("XH287",  "Ngữ dụng học - Pháp", 3, 2, "TC", 15, 30, "", "", "TC_CN_2C"),
            mk("SG367",  "Ngôn ngữ học đối chiếu - PV", 3, 2, "TC", 15, 30, "", "", "TC_CN_2D"),
            mk("TV231",  "Các loại hình văn bản", 3, 2, "TC", 30, 0, "", "", "TC_CN_2D"),
            mk("SP573",  "Luận văn tốt nghiệp", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_CN_10"),
            mk("SP572",  "Tiểu luận tốt nghiệp", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_CN_10"),
            mk("FL253",  "Tiếng Pháp du lịch", 3, 3, "TC", 30, 30, "TV204", "", "TC_CN_10"),
            mk("FL255",  "Tiếng Pháp nhà hàng và khách sạn", 3, 3, "TC", 45, 0, "TV204", "", "TC_CN_10"),
            mk("SG370",  "Kỹ thuật biên dịch tư liệu - PV", 3, 2, "TC", 15, 30, "TV208E", "", "TC_CN_10"),
            mk("FL216",  "Kỹ thuật phiên dịch tiếng Pháp", 3, 2, "TC", 15, 30, "TV204", "", "TC_CN_10"),
            mk("SP300",  "Tiếng Pháp thương mại", 3, 2, "TC", 30, 0, "TV204", "", "TC_CN_10"),
            mk("SG372",  "Văn bản báo chí - PV", 3, 2, "TC", 30, 0, "TV208E", "", "TC_CN_10"),
            mk("SG373",  "Kỹ năng tìm việc - PV", 3, 2, "TC", 30, 0, "FL261", "", "TC_CN_10")
        ];

        return [...dc, ...csn, ...cn];
    }

    /* =========================================================================
       2. NGÀNH SƯ PHẠM TIẾNG ANH (7140231) — 141 TC (114 BB + 27 TC)
       ========================================================================= */
    function buildSuPhamTiengAnh(cohortNum) {
        const dc = [
            ...pickFromCommon(cohortNum, [...QP_CODES, "GDTC", ...PV_CODES, ...CT_ML_CODES], {
                QP012: { lt: 24, th: 21 },
                FL002: { prereq: "FL001", coreq: "" },
                FL003: { prereq: "FL002", coreq: "" },
                FL007: { prereq: "FL003", coreq: "" },
                FL008: { prereq: "FL007", coreq: "" },
                FL009: { prereq: "FL008", coreq: "" },
                CT004: { prereq: "CT003", coreq: "" }
            }),
            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH011E", "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC"),
            mk("SP009",  "Tâm lý học đại cương", 1, 2, "BB", 30, 0),
            mk("SG011E", "Quản lý Hành chính nhà nước và quản lý ngành GD&ĐT", 1, 2, "BB", 30, 0)
        ];

        const csn = [
            mk("SG282",  "Ngữ âm thực hành cơ bản", 2, 2, "BB", 0, 60),
            mk("SG283",  "Ngữ âm thực hành nâng cao", 2, 2, "BB", 0, 60, "SG282"),
            mk("SG279",  "Ngữ pháp cơ bản", 2, 2, "BB", 0, 60),
            mk("SG280",  "Ngữ pháp trung cấp", 2, 2, "BB", 0, 60, "SG279"),
            mk("SG281E", "Ngữ pháp nâng cao", 2, 2, "BB", 0, 60, "SG280"),
            mk("FL219",  "Nghe - Nói B1", 2, 3, "BB", 15, 60),
            mk("FL220",  "Nghe - Nói B2.1", 2, 3, "BB", 15, 60, "FL219"),
            mk("FL221",  "Nghe - Nói B2.2", 2, 3, "BB", 15, 60, "FL220"),
            mk("FL222",  "Nghe - Nói C1.1", 2, 3, "BB", 15, 60, "FL221"),
            mk("FL223",  "Nghe - Nói C1.2", 2, 2, "BB", 0, 60, "FL222"),
            mk("FL205",  "Đọc - Viết B1", 2, 3, "BB", 15, 60),
            mk("FL206",  "Đọc - Viết B2.1", 2, 3, "BB", 15, 60, "FL205"),
            mk("FL207",  "Đọc - Viết B2.2", 2, 3, "BB", 15, 60, "FL206"),
            mk("FL208",  "Đọc - Viết C1.1", 2, 3, "BB", 15, 60, "FL207"),
            mk("FL286",  "Đọc - Viết C1.2", 2, 3, "BB", 15, 60, "FL208"),
            mk("SP010",  "Tâm lý học sư phạm", 2, 2, "BB", 20, 20, "SP009"),
            mk("SP079",  "Giáo dục học", 2, 3, "BB", 45, 0, "SP010"),
            /* Tự chọn Cơ sở ngành (2 TC) */
            mk("SG114E", "Giáo dục so sánh và giáo dục bền vững", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2A"),
            mk("SG394E", "Giáo dục hòa nhập", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2A")
        ];

        const cn = [
            mk("SG284",  "Âm vị học Tiếng Anh", 3, 2, "BB", 30, 0, "SG283"),
            mk("SG286",  "Ngôn ngữ học dẫn luận", 3, 3, "BB", 45, 0, "FL221, SG281E"),
            mk("SG288",  "Cú pháp học", 3, 2, "BB", 30, 0, "SG281E"),
            mk("FL229",  "Lý luận dạy học tiếng Anh", 3, 2, "BB", 30, 0),
            mk("SG196",  "Phương pháp dạy học Tiếng Anh", 3, 2, "BB", 15, 30, "FL229"),
            mk("FL287",  "Kỹ năng giao tiếp trong giảng dạy tiếng Anh", 3, 2, "BB", 30, 0),
            mk("SG201",  "Văn hóa các nước nói Tiếng Anh", 3, 2, "BB", 30, 0, "FL206"),
            mk("SG131",  "Hoạt động giáo dục trong nhà trường phổ thông", 3, 2, "BB", 15, 30),
            mk("FL278",  "Phát triển chương trình giáo dục môn tiếng Anh", 3, 2, "BB", 15, 30, "FL229"),
            mk("SG199E", "Đánh giá kết quả học tập tiếng Anh", 3, 2, "BB", 15, 30, "FL229"),
            mk("SG200E", "Ứng dụng công nghệ thông tin trong dạy học Tiếng Anh", 3, 2, "BB", 15, 30, "CT004, SG196"),
            mk("FL227",  "Giảng dạy các yếu tố ngôn ngữ", 3, 3, "BB", 30, 30, "SG196"),
            mk("SG285",  "Quá trình tiếp thu ngôn ngữ thứ hai", 3, 2, "BB", 30, 0, "FL207"),
            mk("FL288E", "Viết học thuật", 3, 2, "BB", 0, 60, "FL208"),
            mk("SG203",  "Giảng dạy các kỹ năng ngôn ngữ", 3, 3, "BB", 30, 30, "SG196"),
            mk("FL289",  "Phương pháp nghiên cứu khoa học trong giảng dạy tiếng Anh", 3, 2, "BB", 15, 30),
            mk("SG287",  "Phân tích diễn ngôn trong giảng dạy ngôn ngữ", 3, 2, "BB", 30, 0, "SG286"),
            mk("SP597",  "Kiến tập Sư phạm", 3, 2, "BB", 0, 60, "SG131"),
            mk("SP598",  "Thực tập Sư phạm", 3, 3, "BB", 0, 90, "FL227, SG203"),
            /* Tự chọn Chuyên ngành (10 TC) */
            mk("SP471",  "Tiểu luận tốt nghiệp - SPTA", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_CN_10"),
            mk("SP472",  "Luận văn tốt nghiệp - SPTA", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_CN_10"),
            mk("FL246E", "Quản lý hoạt động dạy học Tiếng Anh", 3, 2, "TC", 30, 0, "FL278", "", "TC_CN_10"),
            mk("FL256E", "Tiếp cận các bài thi Tiếng Anh quốc tế", 3, 2, "TC", 30, 0, "FL224, FL210", "", "TC_CN_10"),
            mk("FL203E", "Dạy học các môn khoa học bằng Tiếng Anh", 3, 2, "TC", 30, 0, "SG196", "", "TC_CN_10"),
            mk("SG291",  "Phương pháp dạy Tiếng Anh cho trẻ em", 3, 3, "TC", 45, 0, "SG196", "", "TC_CN_10"),
            mk("FL204",  "Dạy học Tiếng Anh qua nhiệm vụ và dự án", 3, 3, "TC", 45, 0, "SG196", "", "TC_CN_10"),
            mk("SG421",  "Kỹ năng xử lý tình huống sư phạm", 3, 2, "TC", 30, 0, "", "", "TC_CN_10"),
            mk("FL240",  "Phát triển năng lực tự học Tiếng Anh", 3, 2, "TC", 30, 0, "FL221", "", "TC_CN_10"),
            mk("FL294",  "Tổ chức hoạt động trải nghiệm trong giảng dạy Tiếng Anh", 3, 2, "TC", 15, 30, "", "", "TC_CN_10"),
            mk("FL290",  "Dịch thuật trong giảng dạy tiếng Anh", 3, 2, "TC", 30, 0, "", "", "TC_CN_10"),
            mk("FL291",  "Văn chương trong giảng dạy tiếng Anh", 3, 2, "TC", 30, 0, "", "", "TC_CN_10")
        ];

        return [...dc, ...csn, ...cn];
    }

    /* =========================================================================
       3. NGÀNH NGÔN NGỮ PHÁP (7220203) — 141 TC (99 BB + 42 TC)
       ========================================================================= */
    function buildNgonNguPhap(cohortNum) {
        const dc = [
            ...pickFromCommon(cohortNum, [...QP_CODES, "GDTC", ...AV_CODES, ...CT_ML_CODES], {
                QP012: { lt: 24, th: 21 },
                XH024: { prereq: "XH023", coreq: "" },
                XH025: { prereq: "XH024", coreq: "" },
                XH031: { prereq: "XH025", coreq: "" },
                XH032: { prereq: "XH023", coreq: "" },
                XH033: { prereq: "XH024", coreq: "" },
                CT004: { prereq: "CT003", coreq: "" }
            }),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH011",  "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC")
        ];

        const csn = [
            mk("TV201",  "Nghe nói 1 - PV", 2, 3, "BB", 45, 0),
            mk("TV202",  "Nghe nói 2 - PV", 2, 3, "BB", 45, 0, "TV201"),
            mk("TV203",  "Nghe nói 3 - PV", 2, 3, "BB", 45, 0, "TV202"),
            mk("TV204",  "Nghe nói 4 - PV", 2, 3, "BB", 45, 0, "TV203"),
            mk("TV205E", "Đọc hiểu 1 - PV", 2, 2, "BB", 30, 0),
            mk("TV206E", "Đọc hiểu 2 - PV", 2, 2, "BB", 30, 0, "TV205E"),
            mk("TV207",  "Đọc hiểu 3 - PV", 2, 2, "BB", 30, 0, "TV206E"),
            mk("TV208E", "Đọc hiểu 4 - PV", 2, 2, "BB", 30, 0, "TV207"),
            mk("TV209",  "Viết 1 - PV", 2, 2, "BB", 30, 0),
            mk("TV210",  "Viết 2 - PV", 2, 2, "BB", 30, 0, "TV209"),
            mk("TV211",  "Viết 3 - PV", 2, 2, "BB", 30, 0, "TV210"),
            mk("FL261",  "Viết 4 - PV", 2, 2, "BB", 30, 0, "TV211"),
            mk("TV213",  "Ngữ pháp 1 - PV", 2, 2, "BB", 30, 0),
            mk("TV214E", "Ngữ pháp 2 - PV", 2, 2, "BB", 30, 0, "TV213"),
            mk("TV215",  "Ngữ pháp 3 - PV", 2, 2, "BB", 30, 0, "TV214E"),
            mk("TV216E", "Ngữ pháp 4 - PV", 2, 2, "BB", 30, 0, "TV215"),
            mk("TV217",  "Ngữ âm thực hành - PV", 2, 2, "BB", 30, 0),
            mk("TV138",  "Từ vựng 1 - PV", 2, 2, "BB", 30, 0),
            mk("TV139E", "Từ vựng 2 - PV", 2, 2, "BB", 30, 0, "TV138")
        ];

        const cn = [
            mk("TV237E", "Sử dụng phương tiện truyền thông - PV", 3, 2, "BB", 30, 0, "TV214E"),
            mk("TV218",  "Văn hóa Pháp 1 - PV", 3, 2, "BB", 30, 0, "TV207"),
            mk("TV219E", "Văn hóa Pháp 2 - PV", 3, 2, "BB", 30, 0, "TV218"),
            mk("TV238",  "Diễn đạt nói theo tình huống", 3, 2, "BB", 30, 0, "TV203"),
            mk("TV259",  "Kỹ năng DELF B1", 3, 3, "BB", 45, 0, "TV216E"),
            mk("TV220",  "Phương pháp nghiên cứu khoa học - PV", 3, 2, "BB", 30, 0, "TV207"),
            mk("TV222",  "Biên dịch 1 - PV", 3, 2, "BB", 30, 0, "TV208E"),
            mk("TV223",  "Biên dịch 2 - PV", 3, 2, "BB", 30, 0, "TV222"),
            mk("TV224",  "Phiên dịch 1 - PV", 3, 2, "BB", 30, 0, "TV203"),
            mk("TV225",  "Phiên dịch 2 - PV", 3, 2, "BB", 30, 0, "TV224"),
            mk("FL263",  "Viết nâng cao - PV", 3, 3, "BB", 45, 0, "FL261"),
            mk("TV240",  "Hướng nghiệp chuyên môn - PV", 3, 2, "BB", 30, 0, "TV207"),
            mk("TV227",  "Diễn đạt trước công chúng - PV", 3, 2, "BB", 30, 0, "TV203"),
            mk("TV241",  "Kỹ năng DELF B2", 3, 3, "BB", 45, 0, "TV216E"),
            mk("TV230",  "Giao tiếp đa văn hóa - PV", 3, 2, "BB", 30, 0, "TV218"),
            /* Nhóm tự chọn Chuyên ngành (tổng 27 TC = 3 + 4 + 8 + 2 + 10) */
            mk("TV258",  "Thực tế ngoài trường - PV", 3, 3, "TC", 0, 90, "MIN_80", "", "TC_CN_3A"),
            mk("FL285",  "Thực tập ngoài trường - PV", 3, 3, "TC", 0, 90, "MIN_80", "", "TC_CN_3A"),
            mk("TV244",  "Cơ sở Ngữ dụng và ứng dụng", 3, 2, "TC", 30, 0, "TV216E", "", "TC_CN_4"),
            mk("TV228",  "Nghiên cứu từ vựng", 3, 2, "TC", 30, 0, "TV139E", "", "TC_CN_4"),
            mk("TV245",  "Cú pháp học - PV", 3, 2, "TC", 30, 0, "TV216E", "", "TC_CN_4"),
            mk("TV246",  "Tiếng Pháp Du lịch - khách sạn 1", 3, 2, "TC", 30, 0, "TV203", "", "TC_CN_8"),
            mk("TV247",  "Tiếng Pháp thương mại - kinh doanh 1", 3, 2, "TC", 30, 0, "TV203", "", "TC_CN_8"),
            mk("TV248",  "Tiếng Pháp hành chánh văn phòng 1", 3, 2, "TC", 30, 0, "TV203", "", "TC_CN_8"),
            mk("TV249",  "Tiếng Pháp Du lịch - khách sạn 2", 3, 2, "TC", 30, 0, "TV204", "", "TC_CN_8"),
            mk("TV250",  "Tiếng Pháp thương mại - kinh doanh 2", 3, 2, "TC", 30, 0, "TV204", "", "TC_CN_8"),
            mk("TV251",  "Tiếng Pháp hành chánh văn phòng 2", 3, 2, "TC", 30, 0, "TV204", "", "TC_CN_8"),
            mk("TV242",  "Phiên dịch 3 - PV", 3, 2, "TC", 30, 0, "TV225", "", "TC_CN_2"),
            mk("TV243",  "Phương pháp giảng dạy 1 - PV", 3, 2, "TC", 30, 0, "TV208E", "", "TC_CN_2"),
            mk("TV233",  "Tiểu luận tốt nghiệp - PV", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_CN_10"),
            mk("TV234",  "Luận văn tốt nghiệp - PV", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_CN_10"),
            mk("TV231",  "Các loại hình văn bản", 3, 2, "TC", 30, 0, "FL261", "", "TC_CN_10"),
            mk("TV252",  "Kỹ năng nghe - nói nâng cao - PV", 3, 2, "TC", 30, 0, "TV204", "", "TC_CN_10"),
            mk("TV253E", "Ngữ pháp nâng cao - PV", 3, 2, "TC", 30, 0, "TV216E", "", "TC_CN_10"),
            mk("FL213E", "Giao tiếp qua phương tiện công nghệ thông tin", 3, 2, "TC", 30, 0, "FL261", "", "TC_CN_10"),
            mk("TV255",  "Kỹ thuật trình bày tài liệu khoa học", 3, 2, "TC", 30, 0, "TV208E", "", "TC_CN_10"),
            mk("FL254E", "Tiếng Pháp lĩnh vực nhà hàng", 3, 2, "TC", 30, 0, "TV204", "", "TC_CN_10"),
            mk("TV260",  "Chuyên đề văn học Pháp", 3, 2, "TC", 30, 0, "TV208E", "", "TC_CN_10")
        ];

        return [...dc, ...csn, ...cn];
    }

    /* =========================================================================
       4. NGÀNH NGÔN NGỮ ANH (7220201 / 7220201_HG) — 141 TC (101 BB + 40 TC)
       ========================================================================= */
    function buildNgonNguAnh(cohortNum) {
        const dc = [
            ...pickFromCommon(cohortNum, [...QP_CODES, "GDTC", ...PV_CODES, ...CT_ML_CODES], {
                QP012: { lt: 24, th: 21 },
                FL002: { prereq: "FL001", coreq: "" },
                FL003: { prereq: "FL002", coreq: "" },
                FL007: { prereq: "FL003", coreq: "" },
                FL008: { prereq: "FL007", coreq: "" },
                FL009: { prereq: "FL008", coreq: "" },
                CT004: { prereq: "CT003", coreq: "" }
            }),
            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH011",  "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC")
        ];

        const csn = [
            mk("FL219",  "Nghe - Nói B1", 2, 3, "BB", 15, 60),
            mk("FL220",  "Nghe - Nói B2.1", 2, 3, "BB", 15, 60, "FL219"),
            mk("FL221",  "Nghe - Nói B2.2", 2, 3, "BB", 15, 60, "FL220"),
            mk("FL222",  "Nghe - Nói C1.1", 2, 3, "BB", 15, 60, "FL221"),
            mk("FL223",  "Nghe - Nói C1.2", 2, 2, "BB", 0, 60, "FL222"),
            mk("FL225",  "Nghe - Nói C1.3", 2, 2, "BB", 0, 60, "FL223"),
            mk("FL205",  "Đọc - Viết B1", 2, 3, "BB", 15, 60),
            mk("FL206",  "Đọc - Viết B2.1", 2, 3, "BB", 15, 60, "FL205"),
            mk("FL207",  "Đọc - Viết B2.2", 2, 3, "BB", 15, 60, "FL206"),
            mk("FL208",  "Đọc - Viết C1.1", 2, 3, "BB", 15, 60, "FL207"),
            mk("FL286",  "Đọc - Viết C1.2", 2, 3, "BB", 15, 60, "FL208"),
            mk("SG277E", "Viết báo cáo khoa học", 2, 2, "BB", 0, 60, "FL208"),
            mk("SG279",  "Ngữ pháp cơ bản", 2, 2, "BB", 0, 60),
            mk("SG280",  "Ngữ pháp trung cấp", 2, 2, "BB", 0, 60, "SG279"),
            mk("SG281E", "Ngữ pháp nâng cao", 2, 2, "BB", 0, 60, "SG280"),
            mk("SG282",  "Ngữ âm thực hành cơ bản", 2, 2, "BB", 0, 60),
            mk("SG283",  "Ngữ âm thực hành nâng cao", 2, 2, "BB", 0, 60, "SG282"),
            mk("FL211E", "Đọc phát triển kỹ năng phản biện", 2, 2, "BB", 0, 60, "FL208"),
            mk("FL215",  "Kỹ năng thuyết trình", 2, 2, "BB", 0, 60)
        ];

        const cn = [
            mk("SP466",  "Nói trước công chúng", 3, 2, "BB", 0, 60, "FL215"),
            mk("XH175",  "Phương pháp nghiên cứu khoa học - Anh văn", 3, 2, "BB", 15, 30),
            mk("XH465E", "Lý thuyết dịch", 3, 2, "BB", 30, 0),
            mk("XN332",  "Thực tế ngoài trường - Anh văn", 3, 2, "BB", 0, 60, "MIN_65"),
            mk("FL281",  "Thực tập ngoài trường - Anh văn", 3, 4, "BB", 0, 120),
            mk("XH534E", "Dẫn luận ngôn ngữ - Anh văn", 3, 2, "BB", 30, 0),
            mk("XH478",  "Dẫn luận văn chương", 3, 3, "BB", 45, 0),
            mk("XH537E", "Ngôn ngữ học đối chiếu", 3, 2, "BB", 30, 0),
            mk("XH536E", "Ngữ nghĩa học và ngữ dụng học", 3, 3, "BB", 45, 0, "XH534E"),
            mk("XH455",  "Âm vị học", 3, 2, "BB", 30, 0, "XH534E"),
            mk("FL212",  "Giao tiếp liên văn hóa", 3, 3, "BB", 45, 0, "FL221"),
            mk("XH540",  "Phê bình văn học đại cương", 3, 3, "BB", 45, 0, "XH478"),
            /* Tự chọn Chuyên ngành (25 TC = 15 TC + 10 TC) */
            mk("XH535",  "Từ pháp học và cú pháp học", 3, 3, "TC", 45, 0, "XH534E", "", "TC_CN_15"),
            mk("FL264",  "Phân tích diễn ngôn", 3, 3, "TC", 45, 0, "XH534E", "", "TC_CN_15"),
            mk("XN334E", "Văn học Anh - Mỹ", 3, 3, "TC", 45, 0, "XH540", "", "TC_CN_15"),
            mk("FL245",  "Quá trình tiếp thu ngôn ngữ thứ hai - Anh văn", 3, 3, "TC", 45, 0, "XH534E", "", "TC_CN_15"),
            mk("FL265",  "Văn hóa các nước nói tiếng Anh", 3, 3, "TC", 45, 0, "", "", "TC_CN_15"),
            mk("FL282",  "Phân tích dữ liệu nghiên cứu", 3, 3, "TC", 15, 45, "", "", "TC_CN_15"),
            mk("FL249",  "Tiếng Anh kinh doanh", 3, 3, "TC", 45, 0, "", "", "TC_CN_15"),
            mk("FL248",  "Tiếng Anh du lịch", 3, 3, "TC", 45, 0, "", "", "TC_CN_15"),
            mk("FL251",  "Tiếng Anh nhà hàng khách sạn", 3, 3, "TC", 45, 0, "", "", "TC_CN_15"),
            mk("FL250",  "Tiếng Anh marketing", 3, 3, "TC", 45, 0, "", "", "TC_CN_15"),
            mk("FL252E", "Tiếng Anh thư tín thương mại và văn phòng", 3, 3, "TC", 45, 0, "", "", "TC_CN_15"),
            mk("XH499",  "Luận văn tốt nghiệp - Anh văn", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_CN_10"),
            mk("XH498",  "Tiểu luận tốt nghiệp - Anh văn", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_CN_10"),
            mk("FL259",  "Tổng quan về giảng dạy tiếng Anh", 3, 3, "TC", 45, 0, "", "", "TC_CN_10"),
            mk("FL247E", "Tiếng Anh định hướng nghề nghiệp", 3, 3, "TC", 45, 0, "", "", "TC_CN_10"),
            mk("FL279",  "Biên dịch căn bản", 3, 3, "TC", 30, 30, "XH465E", "", "TC_CN_10"),
            mk("FL231",  "Phiên dịch nối tiếp căn bản", 3, 3, "TC", 30, 30, "XH465E", "", "TC_CN_10"),
            mk("XN321E", "Biên dịch báo chí", 3, 3, "TC", 30, 30, "", "", "TC_CN_10")
        ];

        return [...dc, ...csn, ...cn];
    }

    /* =========================================================================
       5. NGÔN NGỮ ANH - CHUYÊN NGÀNH PHIÊN DỊCH - BIÊN DỊCH TIẾNG ANH
          (7220201_BD) — 141 TC (116 BB + 25 TC)
       ========================================================================= */
    function buildNgonNguAnhBienPhienDich(cohortNum) {
        const dc = [
            ...pickFromCommon(cohortNum, [...QP_CODES, "GDTC", ...PV_CODES, ...CT_ML_CODES], {
                QP012: { lt: 24, th: 21 },
                FL002: { prereq: "FL001", coreq: "" },
                FL003: { prereq: "FL002", coreq: "" },
                FL007: { prereq: "FL003", coreq: "" },
                FL008: { prereq: "FL007", coreq: "" },
                FL009: { prereq: "FL008", coreq: "" },
                CT004: { prereq: "CT003", coreq: "" }
            }),
            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH011",  "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC")
        ];

        const csn = [
            mk("FL219",  "Nghe - Nói B1", 2, 3, "BB", 15, 60),
            mk("FL205",  "Đọc - Viết B1", 2, 3, "BB", 15, 60),
            mk("FL220",  "Nghe - Nói B2.1", 2, 3, "BB", 15, 60, "FL219"),
            mk("FL206",  "Đọc - Viết B2.1", 2, 3, "BB", 15, 60, "FL205"),
            mk("FL221",  "Nghe - Nói B2.2", 2, 3, "BB", 15, 60, "FL220"),
            mk("FL207",  "Đọc - Viết B2.2", 2, 3, "BB", 15, 60, "FL206"),
            mk("FL222",  "Nghe - Nói C1.1", 2, 3, "BB", 15, 60, "FL221"),
            mk("FL208",  "Đọc - Viết C1.1", 2, 3, "BB", 15, 60, "FL207"),
            mk("SG279",  "Ngữ pháp cơ bản", 2, 2, "BB", 0, 60),
            mk("SG280",  "Ngữ pháp trung cấp", 2, 2, "BB", 0, 60, "SG279"),
            mk("SG281E", "Ngữ pháp nâng cao", 2, 2, "BB", 0, 60, "SG280"),
            mk("SG282",  "Ngữ âm thực hành cơ bản", 2, 2, "BB", 0, 60),
            mk("SG283",  "Ngữ âm thực hành nâng cao", 2, 2, "BB", 0, 60, "SG282"),
            mk("FL215",  "Kỹ năng thuyết trình", 2, 2, "BB", 0, 60),
            mk("FL286",  "Đọc - Viết C1.2", 2, 3, "BB", 15, 60, "FL208"),
            mk("SG277E", "Viết báo cáo khoa học", 2, 2, "BB", 0, 60, "FL208"),
            mk("FL211E", "Đọc phát triển kỹ năng phản biện", 2, 2, "BB", 0, 60, "FL208"),
            mk("FL223",  "Nghe - Nói C1.2", 2, 2, "BB", 0, 60, "FL222"),
            mk("FL225",  "Nghe - Nói C1.3", 2, 2, "BB", 0, 60, "FL223")
        ];

        const cn = [
            mk("SP466",  "Nói trước công chúng", 3, 2, "BB", 0, 60, "FL215"),
            mk("XH175",  "Phương pháp nghiên cứu khoa học - Anh văn", 3, 2, "BB", 15, 30),
            mk("XN332",  "Thực tế ngoài trường - Anh văn", 3, 2, "BB", 0, 60, "MIN_65"),
            mk("FL281",  "Thực tập ngoài trường - Anh văn", 3, 4, "BB", 0, 120),
            mk("XH534E", "Dẫn luận ngôn ngữ - Anh văn", 3, 2, "BB", 30, 0),
            mk("XH537E", "Ngôn ngữ học đối chiếu", 3, 2, "BB", 30, 0),
            mk("XH536E", "Ngữ nghĩa học và ngữ dụng học", 3, 3, "BB", 45, 0, "XH383E"),
            mk("FL212",  "Giao tiếp liên văn hóa", 3, 3, "BB", 45, 0, "FL221"),
            mk("XH551",  "Dịch thuật đại cương", 3, 2, "BB", 30, 0),
            mk("FL279",  "Biên dịch căn bản", 3, 3, "BB", 30, 30, "XH551"),
            mk("FL280",  "Biên dịch trung cấp", 3, 3, "BB", 30, 30, "XH551"),
            mk("FL230",  "Đánh giá chất lượng bản dịch", 3, 2, "BB", 15, 30, "XH551"),
            mk("FL231",  "Phiên dịch nối tiếp căn bản", 3, 3, "BB", 30, 30, "XH551"),
            mk("FL232",  "Phiên dịch nối tiếp trung cấp", 3, 3, "BB", 30, 30, "XH551"),
            mk("FL233",  "Phiên dịch nối tiếp nâng cao", 3, 3, "BB", 30, 30, "XH551"),
            mk("FL235",  "Phiên dịch song song căn bản", 3, 3, "BB", 30, 30, "XH551"),
            mk("FL267E", "Biên dịch thư tín thương mại", 3, 3, "BB", 30, 30, "XH551"),
            /* Tự chọn Chuyên ngành (10 TC) */
            mk("XH499",  "Luận văn tốt nghiệp - Anh văn", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_CN_10"),
            mk("XH498",  "Tiểu luận tốt nghiệp - Anh văn", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_CN_10"),
            mk("FL282",  "Phân tích dữ liệu nghiên cứu", 3, 3, "TC", 45, 0, "", "", "TC_CN_10"),
            mk("FL239",  "Phiên dịch song song nâng cao", 3, 3, "TC", 30, 30, "XH551", "", "TC_CN_10"),
            mk("FL244E", "Biên dịch văn học điện ảnh", 3, 3, "TC", 30, 30, "XH551", "", "TC_CN_10"),
            mk("XN321E", "Biên dịch báo chí", 3, 3, "TC", 30, 30, "XH551", "", "TC_CN_10"),
            mk("XN318",  "Biên dịch y khoa", 3, 3, "TC", 30, 30, "XH551", "", "TC_CN_10"),
            mk("XN325",  "Phiên dịch môi trường", 3, 3, "TC", 30, 30, "XH551", "", "TC_CN_10"),
            mk("FL266",  "Phiên dịch du lịch", 3, 3, "TC", 30, 30, "XH551", "", "TC_CN_10")
        ];

        return [...dc, ...csn, ...cn];
    }

    /* =========================================================================
       6. NGÀNH NGÔN NGỮ ANH - CTCLC (7220201C) — 141 TC (104 BB + 37 TC)
       ========================================================================= */
    function buildNgonNguAnhCLC(cohortNum) {
        const dc = [
            ...pickFromCommon(cohortNum, [...QP_CODES, "GDTC", ...PV_CODES], {
                QP012: { lt: 24, th: 21 },
                FL002: { prereq: "FL001", coreq: "" },
                FL003: { prereq: "FL002", coreq: "" },
                FL007: { prereq: "FL003", coreq: "" },
                FL008: { prereq: "FL007", coreq: "" },
                FL009: { prereq: "FL008", coreq: "" }
            }),
            mk("FL200H", "Thi đánh giá năng lực tiếng Anh - NNA (*)", 1, 2, "BB", 20, 20),
            mk("CT003H", "Năng lực số ứng dụng (*)", 1, 1, "BB", 15, 0),
            mk("CT004H", "Thực hành Năng lực số ứng dụng (*)", 1, 2, "BB", 0, 60, "CT003H"),
            ...pickFromCommon(cohortNum, ["ML014", "ML016", "ML018", "ML019", "ML021", "KL001E", "KL010E"]),
            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH011",  "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC")
        ];

        const csn = [
            mk("FL101H", "Ngữ pháp trung cấp", 2, 2, "BB", 0, 60),
            mk("FL102H", "Ngữ pháp nâng cao", 2, 2, "BB", 0, 60, "FL101H"),
            mk("FL103H", "Ngữ âm thực hành 1", 2, 2, "BB", 0, 60),
            mk("FL104H", "Ngữ âm thực hành 2", 2, 2, "BB", 0, 60, "FL103H"),
            mk("FL105H", "Nghe Nói 1 - Kỹ năng giao tiếp căn bản", 2, 3, "BB", 0, 90),
            mk("FL106H", "Nghe Nói 2 - Kỹ năng giao tiếp trung cấp 1", 2, 3, "BB", 0, 90, "FL105H"),
            mk("FL107H", "Nghe Nói 3 - Kỹ năng giao tiếp trung cấp 2", 2, 2, "BB", 0, 60, "FL106H"),
            mk("FL108H", "Nghe Nói 4 - Kỹ năng giao tiếp nâng cao", 2, 2, "BB", 0, 60, "FL107H"),
            mk("FL109H", "Nghe Nói 5 - Kỹ năng nói trước công chúng", 2, 2, "BB", 0, 60, "FL108H"),
            mk("FL110H", "Đọc 1 - Kỹ năng đọc hiểu căn bản", 2, 2, "BB", 0, 60),
            mk("FL111H", "Đọc 2 - Kỹ năng đọc hiểu trung cấp 1", 2, 2, "BB", 0, 60, "FL110H"),
            mk("FL112H", "Đọc 3 - Kỹ năng đọc hiểu trung cấp 2", 2, 2, "BB", 0, 60, "FL111H"),
            mk("FL113H", "Đọc 4 - Kỹ năng đọc hiểu nâng cao", 2, 2, "BB", 0, 60, "FL112H"),
            mk("FL114H", "Đọc 5 - Đọc mở rộng", 2, 2, "BB", 0, 60, "FL113H"),
            mk("FL115H", "Viết 1 - Viết đoạn", 2, 2, "BB", 0, 60),
            mk("FL116H", "Viết 2 - Các thể loại luận 1", 2, 2, "BB", 0, 60, "FL115H"),
            mk("FL117H", "Viết 3 - Các thể loại luận 2", 2, 2, "BB", 0, 60, "FL116H"),
            mk("FL118H", "Viết 4 - Văn bản xã hội", 2, 2, "BB", 0, 60, "FL117H"),
            mk("FL119H", "Viết 5 - Văn bản khoa học", 2, 2, "BB", 0, 60, "FL118H")
        ];

        const cn = [
            mk("FL201HE", "Dẫn luận ngôn ngữ", 3, 2, "BB", 30, 0),
            mk("FL202H",  "Ngữ âm và âm vị học tiếng Anh", 3, 2, "BB", 30, 0, "FL201HE"),
            mk("FL203H",  "Từ pháp học và cú pháp học tiếng Anh", 3, 3, "BB", 45, 0, "FL201HE"),
            mk("FL204HE", "Ngữ nghĩa học và ngữ dụng học tiếng Anh", 3, 3, "BB", 45, 0, "FL201HE"),
            mk("FL205H",  "Dẫn luận văn chương", 3, 3, "BB", 45, 0),
            mk("FL284H",  "Phê bình văn học", 3, 2, "BB", 30, 0),
            mk("FL207H",  "Văn hóa các nước nói tiếng Anh", 3, 3, "BB", 45, 0),
            mk("FL208H",  "Dịch thuật đại cương", 3, 2, "BB", 30, 0),
            mk("FL209H",  "Biên dịch căn bản", 3, 2, "BB", 0, 60),
            mk("FL210H",  "Phiên dịch đuổi căn bản", 3, 2, "BB", 0, 60),
            mk("FL211H",  "Phương pháp nghiên cứu khoa học trong lĩnh vực Ngôn ngữ và Văn hóa", 3, 2, "BB", 15, 30),
            mk("FL212H",  "Thực tế ngoài trường", 3, 2, "BB", 0, 60, "MIN_65"),
            mk("FL281H",  "Thực tập ngoài trường", 3, 4, "BB", 0, 120),
            /* Khối định hướng nghề nghiệp & bổ trợ — phần Bắt buộc (6 TC) */
            mk("FL215H",  "Kỹ năng hợp tác và giải quyết vấn đề", 3, 2, "BB", 15, 30),
            mk("FL216H",  "Kỹ năng nghề nghiệp", 3, 2, "BB", 15, 30),
            mk("FL217HE", "Khoa học lãnh đạo", 3, 2, "BB", 15, 30),
            /* Tự chọn Chuyên ngành (10 TC) */
            mk("FL501H",  "Luận văn tốt nghiệp Ngôn ngữ Anh", 3, 10, "TC", 0, 300, "FL211H", "", "TC_CN_10"),
            mk("FL402H",  "Tiểu luận tốt nghiệp", 3, 4, "TC", 0, 120, "FL211H", "", "TC_CN_10"),
            mk("FL282H",  "Phân tích dữ liệu nghiên cứu", 3, 2, "TC", 30, 0, "FL211H", "", "TC_CN_10"),
            mk("FL403H",  "Văn học Anh - Mỹ", 3, 2, "TC", 30, 0, "", "", "TC_CN_10"),
            mk("FL404H",  "Phân tích diễn ngôn tiếng Anh", 3, 2, "TC", 30, 0, "FL201HE", "", "TC_CN_10"),
            mk("FL405HE", "Giao tiếp liên văn hóa", 3, 2, "TC", 30, 0, "FL108H", "", "TC_CN_10"),
            mk("FL406H",  "Biên dịch nâng cao", 3, 2, "TC", 30, 0, "FL209H", "", "TC_CN_10"),
            mk("FL407H",  "Phiên dịch đuổi nâng cao", 3, 2, "TC", 30, 0, "FL210H", "", "TC_CN_10"),
            mk("FL408H",  "Ngôn ngữ học đối chiếu", 3, 2, "TC", 30, 0, "FL201HE", "", "TC_CN_10"),
            /* Tự chọn Định hướng nghề nghiệp & bổ trợ (14 TC) */
            mk("FL301H",  "Tiếng Anh văn phòng", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("FL302H",  "Tiếng Anh kinh doanh", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("FL303H",  "Tiếng Anh du lịch", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("FL304H",  "Tiếng Anh nhà hàng - khách sạn", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("FL305H",  "Quản trị kinh doanh nhà hàng", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("FL306H",  "Quản trị du lịch và dịch vụ", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("FL307H",  "Marketing căn bản", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("FL308H",  "Khởi nghiệp", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("FL309H",  "Nghi thức ngoại giao", 3, 2, "TC", 30, 0, "", "", "TC_CN_12")
        ];

        return [...dc, ...csn, ...cn];
    }

    const MAJORS_LIST = [
        {
            group: "Chương trình đại trà",
            items: [
                { code: "7140231", name: "Sư phạm Tiếng Anh" },
                { code: "7140233", name: "Sư phạm Tiếng Pháp" },
                { code: "7220201", name: "Ngôn ngữ Anh" },
                { code: "7220201H", name: "Ngôn ngữ Anh - học tại Cơ sở Hậu Giang" },
                { code: "7220201_BD", name: "Ngôn ngữ Anh - Chuyên ngành Phiên dịch - Biên dịch tiếng Anh" },
                { code: "7220203", name: "Ngôn ngữ Pháp" }
            ]
        },
        {
            group: "Chương trình chất lượng cao",
            items: [
                { code: "7220201C", name: "Ngôn ngữ Anh (CTCLC)" }
            ]
        }
    ];

    window.CTDT.registerUnit({
        id: "khoa-ngoai-ngu",
        name: "Khoa Ngoại ngữ",
        cohorts: {
            K51: { majors: MAJORS_LIST },
            K52: { majors: MAJORS_LIST }
        },
        curriculumOfMajor: {
            "7140233":       "sp_tieng_phap",
            "7140231":       "sp_tieng_anh",
            "7220203":       "nn_phap",
            "7220201":       "nn_anh",
            "7220201H":    "nn_anh",
            "7220201_BD":    "nn_anh_bpd",
            "7220201C":      "nn_anh_clc"
        },
        curricula: {
            sp_tieng_phap: { cohorts: ["K51", "K52"], build: buildSuPhamTiengPhap },
            sp_tieng_anh:  { cohorts: ["K51", "K52"], build: buildSuPhamTiengAnh },
            nn_phap:       { cohorts: ["K51", "K52"], build: buildNgonNguPhap },
            nn_anh:        { cohorts: ["K51", "K52"], build: buildNgonNguAnh },
            nn_anh_bpd:    { cohorts: ["K51", "K52"], build: buildNgonNguAnhBienPhienDich },
            nn_anh_clc:    { cohorts: ["K51", "K52"], build: buildNgonNguAnhCLC }
        }
    });
})();