/* =============================================================================
   ĐƠN VỊ ĐÀO TẠO: TRƯỜNG KINH TẾ
   Đã có chương trình: Kinh tế (7310101), Tài chính - Ngân hàng (7340201),
   Tài chính - Ngân hàng CTCLC (7340201C), Kế toán (7340301, dùng chung 7340301S)
   cho Khóa 51 và Khóa 52.
   ============================================================================= */
(function () {
    const { mk, generalEducation, generalEducationCLC } = CTDT;

    /* ---------- 1. Ngành đào tạo hiển thị ở màn chọn ---------- */
    const MAJORS_K52 = [
        {
            group: "Chương trình đại trà",
            items: [
                { code: "7310101",  name: "Kinh tế" },
                { code: "7340101",  name: "Quản trị kinh doanh" },
                { code: "7340101H", name: "Quản trị kinh doanh - học tại Cơ sở Hậu Giang" },
                { code: "7340115",  name: "Marketing" },
                { code: "7340120",  name: "Kinh doanh quốc tế" },
                { code: "7340121",  name: "Kinh doanh thương mại" },
                { code: "7340122",  name: "Thương mại điện tử" },
                { code: "7340201",  name: "Tài chính - Ngân hàng" },
                { code: "7340205",  name: "Công nghệ tài chính" },
                { code: "7340301",  name: "Kế toán" },
                { code: "7340301S", name: "Kế toán - học tại Khu Sóc Trăng" },
                { code: "7340302",  name: "Kiểm toán" },
                { code: "7620114", name: "Kinh doanh nông nghiệp" },
                { code: "7620115",  name: "Kinh tế nông nghiệp" },
                { code: "7620115H", name: "Kinh tế nông nghiệp - học tại Cơ sở Hậu Giang" },
                { code: "7810103",  name: "Quản trị dịch vụ du lịch và lữ hành" },
                { code: "7850102",  name: "Kinh tế tài nguyên thiên nhiên" }
            ]
        },
        {
            group: "Chương trình chất lượng cao (CLC)",
            items: [
                { code: "7340101C", name: "Quản trị kinh doanh (CTCLC)" },
                { code: "7340120C", name: "Kinh doanh quốc tế (CTCLC)" },
                { code: "7340201C", name: "Tài chính - Ngân hàng (CTCLC)" },
                { code: "7810103C", name: "Quản trị dịch vụ du lịch và lữ hành (CTCLC)" }
            ]
        }
    ];

    const MAJORS_K51 = MAJORS_K52.map(g => ({
        ...g,
        items: g.items.filter(m => m.code !== "7340205" && m.code !== "7620114")
    }));

    /* ---------- 2. Chương trình ngành Kinh tế (7310101): 141 TC ---------- */
    const KINH_TE_BLOCK_2_3 = [
        {"code": "KT101", "name": "Kinh tế vi mô 1", "block": 2, "blockName": "Nhóm Cơ sở ngành", "credits": 3, "type": "BB", "lt": 45, "th": 0, "prereq": "", "coreq": ""},
        {"code": "KT102", "name": "Kinh tế vĩ mô 1", "block": 2, "blockName": "Nhóm Cơ sở ngành", "credits": 3, "type": "BB", "lt": 45, "th": 0, "prereq": "KT101", "coreq": ""},
        {"code": "KT108", "name": "Nguyên lý thống kê kinh tế", "block": 2, "blockName": "Nhóm Cơ sở ngành", "credits": 3, "type": "BB", "lt": 45, "th": 0, "prereq": "TN010", "coreq": ""},
        {"code": "KT106", "name": "Nguyên lý kế toán", "block": 2, "blockName": "Nhóm Cơ sở ngành", "credits": 3, "type": "BB", "lt": 45, "th": 0, "prereq": "", "coreq": ""},
        {"code": "KT109", "name": "Phương pháp nghiên cứu kinh tế", "block": 2, "blockName": "Nhóm Cơ sở ngành", "credits": 2, "type": "BB", "lt": 30, "th": 0, "prereq": "KT108", "coreq": ""},
        {"code": "KL369", "name": "Luật kinh tế", "block": 2, "blockName": "Nhóm Cơ sở ngành", "credits": 2, "type": "BB", "lt": 30, "th": 0, "prereq": "", "coreq": ""},
        {"code": "KT107", "name": "Toán kinh tế 2", "block": 2, "blockName": "Nhóm Cơ sở ngành", "credits": 2, "type": "BB", "lt": 30, "th": 0, "prereq": "KT105", "coreq": ""},
        {"code": "KT113", "name": "Kinh tế lượng", "block": 2, "blockName": "Nhóm Cơ sở ngành", "credits": 3, "type": "BB", "lt": 45, "th": 0, "prereq": "KT108", "coreq": ""},
        {"code": "KT118E", "name": "Kinh tế học hành vi", "block": 2, "blockName": "Nhóm Cơ sở ngành", "credits": 3, "type": "BB", "lt": 45, "th": 0, "prereq": "", "coreq": ""},
        {"code": "KT115", "name": "Kinh tế phát triển", "block": 2, "blockName": "Nhóm Cơ sở ngành", "credits": 3, "type": "BB", "lt": 45, "th": 0, "prereq": "KT102", "coreq": ""},
        {"code": "KT119", "name": "Phương pháp tư duy và kỹ năng giải quyết vấn đề", "block": 2, "blockName": "Nhóm Cơ sở ngành", "credits": 2, "type": "BB", "lt": 30, "th": 0, "prereq": "", "coreq": ""},
        {"code": "KT111", "name": "Tài chính - Tiền tệ", "block": 2, "blockName": "Nhóm Cơ sở ngành", "credits": 3, "type": "TC", "capGroup": "TC_CSN", "lt": 45, "th": 0, "prereq": "", "coreq": ""},
        {"code": "KT330", "name": "Thuế", "block": 2, "blockName": "Nhóm Cơ sở ngành", "credits": 3, "type": "TC", "capGroup": "TC_CSN", "lt": 45, "th": 0, "prereq": "", "coreq": ""},
        {"code": "KT341", "name": "Kế toán tài chính 1", "block": 2, "blockName": "Nhóm Cơ sở ngành", "credits": 3, "type": "TC", "capGroup": "TC_CSN", "lt": 45, "th": 0, "prereq": "KT106", "coreq": ""},
        {"code": "KT103", "name": "Quản trị học", "block": 2, "blockName": "Nhóm Cơ sở ngành", "credits": 3, "type": "TC", "capGroup": "TC_CSN", "lt": 45, "th": 0, "prereq": "", "coreq": ""},
        {"code": "KT301", "name": "Kinh tế vi mô 2", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 3, "type": "BB", "lt": 45, "th": 0, "prereq": "KT101", "coreq": ""},
        {"code": "KT302", "name": "Kinh tế vĩ mô 2", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 3, "type": "BB", "lt": 45, "th": 0, "prereq": "KT102", "coreq": ""},
        {"code": "KT104", "name": "Marketing căn bản", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 3, "type": "BB", "lt": 45, "th": 0, "prereq": "", "coreq": ""},
        {"code": "KT319", "name": "Kinh tế tài nguyên", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 3, "type": "BB", "lt": 45, "th": 0, "prereq": "KT101", "coreq": ""},
        {"code": "KT114", "name": "Kinh tế công cộng", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 3, "type": "BB", "lt": 45, "th": 0, "prereq": "KT101", "coreq": ""},
        {"code": "KT303", "name": "Kinh tế quốc tế", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 3, "type": "BB", "lt": 45, "th": 0, "prereq": "KT102", "coreq": ""},
        {"code": "KT201", "name": "Quản trị dự án", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 2, "type": "BB", "lt": 30, "th": 0, "prereq": "", "coreq": ""},
        {"code": "KT306E", "name": "Kinh tế lao động", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 3, "type": "BB", "lt": 45, "th": 0, "prereq": "", "coreq": ""},
        {"code": "KT304", "name": "Kinh tế sản xuất", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 3, "type": "BB", "lt": 45, "th": 0, "prereq": "KT101", "coreq": ""},
        {"code": "KT209", "name": "Anh văn chuyên môn kinh tế", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 3, "type": "BB", "lt": 45, "th": 0, "prereq": "", "coreq": ""},
        {"code": "KT310E", "name": "Phân tích chính sách kinh tế", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 3, "type": "BB", "lt": 45, "th": 0, "prereq": "KT102", "coreq": ""},
        {"code": "KT270E", "name": "Lịch sử các học thuyết kinh tế", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 2, "type": "BB", "lt": 30, "th": 0, "prereq": "", "coreq": ""},
        {"code": "KT134", "name": "Kiến tập ngành Kinh tế", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 2, "type": "BB", "lt": 0, "th": 60, "prereq": "", "coreq": ""},
        {"code": "KT318", "name": "Kinh tế nông nghiệp", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 3, "type": "TC", "capGroup": "TC_CN", "lt": 45, "th": 0, "prereq": "KT101", "coreq": ""},
        {"code": "KT307E", "name": "Kinh tế đối ngoại", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 3, "type": "TC", "capGroup": "TC_CN", "lt": 45, "th": 0, "prereq": "KT101", "coreq": ""},
        {"code": "KT204", "name": "Quản trị nguồn nhân lực", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 3, "type": "TC", "capGroup": "TC_CN", "lt": 45, "th": 0, "prereq": "", "coreq": ""},
        {"code": "KT321", "name": "Nghiên cứu marketing", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 3, "type": "TC", "capGroup": "TC_CN", "lt": 45, "th": 0, "prereq": "", "coreq": ""},
        {"code": "KT476E", "name": "Toán tài chính", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 3, "type": "TC", "capGroup": "TC_CN", "lt": 45, "th": 0, "prereq": "", "coreq": ""},
        {"code": "KT308", "name": "Quản trị tài chính", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 3, "type": "TC", "capGroup": "TC_CN", "lt": 45, "th": 0, "prereq": "", "coreq": ""},
        {"code": "KT205", "name": "Quy hoạch tuyến tính", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 3, "type": "TC", "capGroup": "TC_CN", "lt": 45, "th": 0, "prereq": "KT105", "coreq": ""},
        {"code": "KT329E", "name": "Thị trường chứng khoán", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 3, "type": "TC", "capGroup": "TC_CN", "lt": 45, "th": 0, "prereq": "", "coreq": ""},
        {"code": "KT438", "name": "Chuyên đề kinh tế học", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 2, "type": "TC", "capGroup": "TC_CN", "lt": 0, "th": 60, "prereq": "KT109", "coreq": ""},
        {"code": "KT331", "name": "Luận văn tốt nghiệp - Kinh tế", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 10, "type": "TC", "capGroup": "TC_TN", "lt": 0, "th": 300, "prereq": "MIN_105", "coreq": ""},
        {"code": "KT290", "name": "Tiểu luận tốt nghiệp - Kinh tế", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 4, "type": "TC", "capGroup": "TC_TN", "lt": 0, "th": 120, "prereq": "MIN_105", "coreq": ""},
        {"code": "KT420E", "name": "Dự báo kinh tế", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 3, "type": "TC", "capGroup": "TC_TN", "lt": 45, "th": 0, "prereq": "", "coreq": ""},
        {"code": "KT346", "name": "Quản trị chiến lược", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 3, "type": "TC", "capGroup": "TC_TN", "lt": 45, "th": 0, "prereq": "", "coreq": ""},
        {"code": "KT284E", "name": "Kinh tế học quản lý", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 2, "type": "TC", "capGroup": "TC_TN", "lt": 30, "th": 0, "prereq": "", "coreq": ""},
        {"code": "KT309E", "name": "Tài chính quốc tế", "block": 3, "blockName": "Nhóm Chuyên ngành", "credits": 3, "type": "TC", "capGroup": "TC_TN", "lt": 45, "th": 0, "prereq": "", "coreq": ""}
    ];

    function buildKinhTe(cohortNum) {
        return [...generalEducation(cohortNum), ...KINH_TE_BLOCK_2_3.map(c => ({ ...c }))];
    }

    /* ---------- 3. Chương trình ngành Tài chính - Ngân hàng (7340201): 141 TC ---------- */
    function buildTaiChinhNganHang(cohortNum) {
        const dc = generalEducation(cohortNum);

        const cs = [
            mk("KT101",  "Kinh tế vi mô 1", 2, 3, "BB", 45, 0),
            mk("KT102",  "Kinh tế vĩ mô 1", 2, 3, "BB", 45, 0, "KT101"),
            mk("KT108",  "Nguyên lý thống kê kinh tế", 2, 3, "BB", 45, 0, "TN010"),
            mk("KT257",  "Phương pháp nghiên cứu trong tài chính", 2, 2, "BB", 30, 0),
            mk("KT104",  "Marketing căn bản", 2, 3, "BB", 45, 0),
            mk("KT111",  "Tài chính - Tiền tệ", 2, 3, "BB", 45, 0),
            mk("KT103",  "Quản trị học", 2, 3, "BB", 45, 0),
            mk("KT106",  "Nguyên lý kế toán", 2, 3, "BB", 45, 0),
            mk("KT113",  "Kinh tế lượng", 2, 3, "BB", 45, 0),
            mk("KL369",  "Luật kinh tế", 2, 2, "BB", 30, 0),
            mk("KT476E", "Toán tài chính", 2, 2, "BB", 30, 0),
            mk("KT275",  "Anh Văn chuyên ngành Tài chính - Kế toán", 2, 3, "BB", 45, 0),

            mk("KT428",  "Kỹ thuật đàm phán", 2, 2, "TC", 10, 25, "", "", "TC_CSN_4"),
            mk("KT119",  "Phương pháp tư duy và kỹ năng giải quyết vấn đề", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            mk("KT206E", "Đạo đức trong kinh doanh và văn hóa doanh nghiệp", 2, 2, "TC", 4, 30, "", "", "TC_CSN_4"),
            mk("XH007",  "Tâm lý học đại cương", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            mk("KT429E", "Hành vi khách hàng", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4")
        ];

        const cn = [
            mk("KT308",  "Quản trị tài chính", 3, 3, "BB", 45, 0),
            mk("KT329E", "Thị trường chứng khoán", 3, 3, "BB", 45, 0),
            mk("KT187E", "Nguyên lý bảo hiểm", 3, 2, "BB", 30, 0),
            mk("KT140",  "Nghiệp vụ bảo hiểm", 3, 3, "BB", 45, 0, "KT187E"),
            mk("KT249",  "Kinh tế học ngân hàng", 3, 3, "BB", 45, 0, "KT101"),
            mk("KT459",  "Nghiệp vụ ngân hàng cá nhân", 3, 3, "BB", 45, 0),
            mk("KT354",  "Quản trị ngân hàng", 3, 3, "BB", 45, 0, "KT459, KT460"),
            mk("KT359",  "Quản trị rủi ro tài chính", 3, 3, "BB", 45, 0, "KT329E"),
            mk("KT330",  "Thuế", 3, 3, "BB", 45, 0),
            mk("KT485",  "Đầu tư tài chính", 3, 3, "BB", 45, 0, "KT308"),
            mk("KT461",  "Nghiệp vụ thanh toán", 3, 3, "BB", 45, 0),
            mk("KT460",  "Nghiệp vụ ngân hàng doanh nghiệp", 3, 3, "BB", 45, 0),
            mk("KT341",  "Kế toán tài chính 1", 3, 3, "BB", 45, 0, "KT106"),
            mk("KT146",  "Kiến tập ngân hàng", 3, 1, "BB", 0, 30),
            mk("KT145",  "Kiến tập tài chính", 3, 1, "BB", 0, 30),
            mk("KT188",  "Kiến tập bảo hiểm", 3, 1, "BB", 0, 30),

            mk("KT374",  "Kế toán ngân hàng", 3, 3, "TC", 45, 0, "KT106", "", "TC_CN_6"),
            mk("KT470",  "Tài chính công", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),
            mk("KT269",  "Định giá tài sản", 3, 3, "TC", 45, 0, "KT308", "", "TC_CN_6"),
            mk("KT346",  "Quản trị chiến lược", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),
            mk("KT393",  "Phân tích hoạt động kinh doanh", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),
            mk("KT254",  "Khởi sự doanh nghiệp", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),
            mk("KT458E", "Marketing ngân hàng", 3, 3, "TC", 45, 0, "KT104", "", "TC_CN_6"),

            mk("KT409",  "Luận văn tốt nghiệp - TCNH", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("KT296E", "Tiểu luận tốt nghiệp - TCNH", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),
            mk("KT420E", "Dự báo kinh tế", 3, 3, "TC", 45, 0, "KT102", "", "TC_TN"),
            mk("KT266E", "Sáp nhập và mua lại doanh nghiệp", 3, 2, "TC", 10, 30, "", "", "TC_TN"),
            mk("KT404",  "Hệ thống kiểm soát nội bộ", 3, 2, "TC", 30, 0, "KT106", "", "TC_TN"),
            mk("KT118E", "Kinh tế học hành vi", 3, 3, "TC", 45, 0, "", "", "TC_TN"),
            mk("KT309E", "Tài chính quốc tế", 3, 3, "TC", 45, 0, "", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* ---------- 4. Chương trình ngành Tài chính - Ngân hàng CTCLC (7340201C): 163 TC ----------
       QĐ số 3268/QĐ-ĐHCT: 163 TC (TATC 17 + Đại cương 31 + Cơ sở ngành 46 + Chuyên ngành 53 + Bổ trợ 6 + Tốt nghiệp 10).
       Khối 1 = 48 TC (BB 43, TC 5); Khối 2 = 46 TC (BB 40, TC 6); Khối 3 = 69 TC (BB 53, TC 16). */
    function buildTaiChinhNganHangCLC(cohortNum) {
        const dc = generalEducationCLC(cohortNum);

        const cs = [
            mk("KT101H",  "Toán kinh tế", 2, 3, "BB", 45, 0),
            mk("KT190",   "Anh văn chuyên ngành Tài chính - Ngân hàng", 2, 3, "BB", 45, 0),
            mk("KT103H",  "Kinh tế vi mô", 2, 3, "BB", 45, 0),
            mk("KT104H",  "Kinh tế vĩ mô", 2, 3, "BB", 45, 0),
            mk("KL369",   "Luật kinh tế", 2, 2, "BB", 30, 0),
            mk("KT106H",  "Quản trị học", 2, 3, "BB", 45, 0),
            mk("KT107H",  "Marketing căn bản", 2, 3, "BB", 45, 0),
            mk("KT108H",  "Nguyên lý kế toán", 2, 3, "BB", 45, 0),
            mk("KT110H",  "Thống kê trong kinh doanh", 2, 3, "BB", 45, 0),
            mk("KT127HE", "Nguyên lý Tiền tệ và Hệ thống tài chính", 2, 3, "BB", 45, 0),
            mk("KT128H",  "Kinh tế lượng", 2, 3, "BB", 45, 0, "KT110H"),
            mk("KT129H",  "Phương pháp nghiên cứu trong TC-NH", 2, 2, "BB", 30, 0),
            mk("KT204HE", "Thị trường chứng khoán", 2, 3, "BB", 45, 0),
            mk("KT117H",  "Kinh tế học Ngân hàng", 2, 3, "BB", 45, 0),

            mk("KT115H",  "Quản trị nguồn nhân lực", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT330H",  "Khởi sự doanh nghiệp", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT118",   "Kinh tế học hành vi", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT119HE", "Tài chính cá nhân", 2, 3, "TC", 45, 0, "", "", "TC_CSN")
        ];

        const cn = [
            mk("KT187E",  "Nguyên lý bảo hiểm", 3, 2, "BB", 30, 0),
            mk("KT140",   "Nghiệp vụ bảo hiểm", 3, 3, "BB", 45, 0, "KT187E"),
            mk("KT141E",  "Pháp luật ngân hàng thương mại", 3, 3, "BB", 45, 0),
            mk("KT459",   "Nghiệp vụ ngân hàng cá nhân", 3, 3, "BB", 45, 0),
            mk("KT460",   "Nghiệp vụ ngân hàng doanh nghiệp", 3, 3, "BB", 45, 0),
            mk("KT461",   "Nghiệp vụ thanh toán", 3, 3, "BB", 45, 0),
            mk("KT116H",  "Quản trị tài chính 1", 3, 3, "BB", 45, 0),
            mk("KT200H",  "Quản trị ngân hàng thương mại", 3, 3, "BB", 45, 0),
            mk("KT201H",  "Chứng khoán phái sinh", 3, 3, "BB", 45, 0),
            mk("KT330",   "Thuế", 3, 3, "BB", 45, 0),
            mk("KT331H",  "Phân tích hoạt động kinh doanh", 3, 3, "BB", 45, 0),
            mk("KT202H",  "Quản trị tài chính 2", 3, 3, "BB", 45, 0),
            mk("KT205HE", "Tài chính quốc tế", 3, 3, "BB", 45, 0),
            mk("KT206H",  "Tài chính công", 3, 3, "BB", 45, 0),
            mk("KT207H",  "Đầu tư tài chính", 3, 3, "BB", 45, 0),
            mk("KT145",   "Kiến tập tài chính", 3, 1, "BB", 0, 30),
            mk("KT146",   "Kiến tập ngân hàng", 3, 1, "BB", 0, 30),
            mk("KT188",   "Kiến tập Bảo hiểm", 3, 1, "BB", 0, 30),
            /* Khối lượng kiến thức bổ trợ (6 TC bắt buộc) */
            mk("KT022",   "Kỹ năng giao tiếp", 3, 2, "BB", 30, 0),
            mk("KT119",   "Phương pháp tư duy và kỹ năng giải quyết vấn đề", 3, 2, "BB", 30, 0),
            mk("KT476E",  "Toán tài chính", 3, 2, "BB", 30, 0),

            /* Tự chọn chuyên ngành (chọn 6 TC) */
            mk("KT206E",  "Đạo đức trong kinh doanh và văn hóa doanh nghiệp", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("KT203HE", "Marketing ngân hàng", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),
            mk("KT374",   "Kế toán ngân hàng", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),
            mk("KT323H",  "Kế toán quản trị", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),
            mk("KT341",   "Kế toán tài chính 1", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),
            mk("KT318H",  "Quản trị tài chính trong công ty đa quốc gia", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),
            mk("KT269",   "Định giá tài sản", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),
            mk("KT209H",  "Quản trị ngân hàng điện tử", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),

            /* Luận văn / Khóa luận tốt nghiệp (chọn 10 TC) */
            mk("KT502H",  "Luận văn tốt nghiệp", 3, 10, "TC", 0, 300, "MIN_150", "", "TC_TN"),
            mk("KT410HE", "Tiểu luận tốt nghiệp", 3, 4, "TC", 0, 120, "MIN_150", "", "TC_TN"),
            mk("KT404",   "Hệ thống kiểm soát nội bộ", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KT411HE", "Quản trị dòng vốn ngắn hạn", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KT412HE", "Sáp nhập và mua lại doanh nghiệp", 3, 2, "TC", 30, 0, "", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* ---------- 5. Chương trình ngành Kế toán (7340301): 141 TC ---------- */
    function buildKeToan(cohortNum) {
        const dc = generalEducation(cohortNum);
        dc.push(mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC"));

        const cs = [
            mk("KT101", "Kinh tế vi mô 1", 2, 3, "BB", 45, 0),
            mk("KT102", "Kinh tế vĩ mô 1", 2, 3, "BB", 45, 0, "KT101"),
            mk("KT108", "Nguyên lý thống kê kinh tế", 2, 3, "BB", 45, 0, "TN010"),
            mk("KT126", "Phương pháp nghiên cứu trong Kế toán - Kiểm toán", 2, 2, "BB", 30, 0, "KT108", "KT341"),
            mk("KT106", "Nguyên lý kế toán", 2, 3, "BB", 45, 0),
            mk("KT119", "Phương pháp tư duy và kỹ năng giải quyết vấn đề", 2, 2, "BB", 30, 0),
            mk("KL369", "Luật kinh tế", 2, 2, "BB", 30, 0),
            mk("KT339", "Kế toán quản trị 1", 2, 3, "BB", 45, 0, "KT106"),
            mk("KT341", "Kế toán tài chính 1", 2, 3, "BB", 45, 0, "KT106"),
            mk("KT376", "Kiểm toán 1", 2, 3, "BB", 45, 0, "KT106"),
            mk("KT370", "Hệ thống thông tin kế toán 1", 2, 3, "BB", 30, 30, "KT106"),
            mk("KT169", "Chuẩn mực kế toán Việt Nam", 2, 3, "BB", 45, 0, "KT106"),
            mk("KT111", "Tài chính - Tiền tệ", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT330", "Thuế", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT104", "Marketing căn bản", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT103", "Quản trị học", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT113", "Kinh tế lượng", 2, 3, "TC", 45, 0, "KT108", "", "TC_CSN")
        ];

        const cn = [
            mk("KT340E", "Kế toán quản trị 2", 3, 2, "BB", 30, 0, "KT106"),
            mk("KT342", "Kế toán tài chính 2", 3, 3, "BB", 45, 0, "KT106"),
            mk("KT128", "Kế toán tài chính 3", 3, 3, "BB", 45, 0, "KT106"),
            mk("KT373", "Kế toán hành chính sự nghiệp", 3, 3, "BB", 45, 0, "KT106"),
            mk("KT374", "Kế toán ngân hàng", 3, 3, "BB", 45, 0, "KT106"),
            mk("KT477", "Tổ chức thực hiện công tác kế toán", 3, 3, "BB", 30, 30, "KT341"),
            mk("KT260", "Ứng dụng phần mềm trong kế toán", 3, 3, "BB", 0, 90, "KT106"),
            mk("KT275", "Anh văn chuyên ngành Tài chính - Kế toán", 3, 3, "BB", 45, 0),
            mk("KT222", "Phân tích báo cáo tài chính", 3, 2, "BB", 30, 0, "KT106"),
            mk("KT308", "Quản trị tài chính", 3, 3, "BB", 45, 0),
            mk("KT170", "Kiến tập ngành Kế toán 1", 3, 2, "BB", 0, 60, "KT341, KT370"),
            mk("KT171", "Kiến tập ngành Kế toán 2", 3, 2, "BB", 0, 60, "KT170"),

            mk("KT375E", "Kế toán và khai báo thuế", 3, 2, "TC", 20, 20, "KT106", "", "TC_CN"),
            mk("KT343", "Kế toán quốc tế", 3, 3, "TC", 45, 0, "KT106", "", "TC_CN"),
            mk("KT198E", "Chuẩn mực kế toán quốc tế", 3, 3, "TC", 45, 0, "KT106", "", "TC_CN"),
            mk("KT454", "Kế toán hợp nhất kinh doanh", 3, 2, "TC", 30, 0, "KT341", "", "TC_CN"),
            mk("KT377", "Kiểm toán 2", 3, 3, "TC", 45, 0, "KT376", "", "TC_CN"),
            mk("KT393", "Phân tích hoạt động kinh doanh", 3, 3, "TC", 45, 0, "", "", "TC_CN"),
            mk("KT329E", "Thị trường chứng khoán", 3, 3, "TC", 45, 0, "", "", "TC_CN"),
            mk("KT460", "Nghiệp vụ ngân hàng doanh nghiệp", 3, 3, "TC", 45, 0, "KT111", "", "TC_CN"),
            mk("KT371E", "Hệ thống thông tin kế toán 2", 3, 2, "TC", 30, 0, "KT106", "", "TC_CN"),
            mk("KT315", "Kế toán ngân sách", 3, 3, "TC", 45, 0, "KT106", "", "TC_CN"),
            mk("KT266E", "Sáp nhập và mua lại doanh nghiệp", 3, 2, "TC", 30, 0, "", "", "TC_CN"),
            mk("KT172E", "Đạo đức nghề nghiệp Kế toán - Kiểm toán", 3, 2, "TC", 30, 0, "KT106", "", "TC_CN"),
            mk("KT173", "Kế toán điều tra và kiểm tra gian lận", 3, 3, "TC", 45, 0, "KT106", "", "TC_CN"),
            mk("KT174", "Trí tuệ nhân tạo và dữ liệu lớn trong Kế toán - Kiểm toán", 3, 3, "TC", 45, 0, "KT106", "", "TC_CN"),
            mk("KT175E", "Thống kê doanh nghiệp", 3, 2, "TC", 30, 0, "KT106", "", "TC_CN"),
            mk("KT242E", "Kế toán môi trường", 3, 2, "TC", 30, 0, "", "", "TC_CN"),
            mk("KT150", "Chuyển đổi số trong kinh tế và kinh doanh", 3, 3, "TC", 45, 0, "", "", "TC_CN"),

            mk("KT451", "Luận văn tốt nghiệp kế toán", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("KT298E", "Tiểu luận tốt nghiệp kế toán", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),
            mk("KT176E", "Chuẩn mực kế toán công", 3, 3, "TC", 45, 0, "", "", "TC_TN"),
            mk("KT251", "Kiểm toán Nhà nước", 3, 3, "TC", 45, 0, "KT376", "", "TC_TN"),
            mk("KT372E", "Kế toán chi phí", 3, 2, "TC", 30, 0, "KT106", "", "TC_TN"),
            mk("KT404", "Hệ thống kiểm soát nội bộ", 3, 2, "TC", 30, 0, "KT106", "", "TC_TN"),
            mk("KT464E", "Phân tích báo cáo tài chính khu vực công", 3, 2, "TC", 30, 0, "KT373", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }
/* ---------- Chương trình ngành Quản trị kinh doanh (7340101): 141 TC ----------
       Dùng chung cho Quản trị kinh doanh - học tại Cơ sở Hậu Giang (7340101H).
       Đại cương: 47 TC (BB 32, TC 15); Cơ sở ngành: 38 TC (BB 31, TC 7); Chuyên ngành: 56 TC (BB 36, TC 20). */
    function buildQuanTriKinhDoanh(cohortNum) {
        const dc = generalEducation(cohortNum);

        const cs = [
            mk("KT101",  "Kinh tế vi mô 1", 2, 3, "BB", 45, 0),
            mk("KT102",  "Kinh tế vĩ mô 1", 2, 3, "BB", 45, 0, "KT101"),
            mk("KT108",  "Nguyên lý thống kê kinh tế", 2, 3, "BB", 45, 0, "TN010"),
            mk("KT479",  "Phương pháp nghiên cứu trong kinh doanh", 2, 3, "BB", 30, 30, "KT108"),
            mk("KL369",  "Luật kinh tế", 2, 2, "BB", 30, 0),
            mk("KT103",  "Quản trị học", 2, 3, "BB", 45, 0),
            mk("KT104",  "Marketing căn bản", 2, 3, "BB", 45, 0),
            mk("KT106",  "Nguyên lý kế toán", 2, 3, "BB", 45, 0),
            mk("KT111",  "Tài chính - Tiền tệ", 2, 3, "BB", 45, 0),
            mk("KT119",  "Phương pháp tư duy và kỹ năng giải quyết vấn đề", 2, 2, "BB", 30, 0),
            mk("KT339",  "Kế toán quản trị 1", 2, 3, "BB", 45, 0, "KT106"),

            mk("KT113",  "Kinh tế lượng", 2, 3, "TC", 45, 0, "KT108", "", "TC_CSN_7"),
            mk("KT480E", "Phân tích định tính trong kinh doanh", 2, 2, "TC", 30, 0, "", "", "TC_CSN_7"),
            mk("KT303",  "Kinh tế quốc tế", 2, 3, "TC", 45, 0, "KT102", "", "TC_CSN_7"),
            mk("KT341",  "Kế toán tài chính 1", 2, 3, "TC", 45, 0, "KT106", "", "TC_CSN_7"),
            mk("KT431E", "Hành vi tổ chức", 2, 2, "TC", 30, 0, "KT103", "", "TC_CSN_7"),
            mk("KT123E", "Quản trị sự thay đổi", 2, 2, "TC", 30, 0, "", "", "TC_CSN_7"),
            mk("KT205",  "Quy hoạch tuyến tính", 2, 3, "TC", 45, 0, "KT105", "", "TC_CSN_7")
        ];

        const cn = [
            mk("KT206E", "Đạo đức trong kinh doanh và văn hóa doanh nghiệp", 3, 2, "BB", 30, 0),
            mk("KT425",  "Anh văn thương mại 1", 3, 3, "BB", 45, 0),
            mk("KT308",  "Quản trị tài chính", 3, 3, "BB", 45, 0),
            mk("KT360",  "Quản trị sản xuất", 3, 3, "BB", 45, 0),
            mk("KT201",  "Quản trị dự án", 3, 2, "BB", 30, 0),
            mk("KT345",  "Quản trị chất lượng sản phẩm", 3, 2, "BB", 30, 0),
            mk("KT324",  "Quản trị Marketing", 3, 3, "BB", 45, 0),
            mk("KT288",  "Seminar Quản trị kinh doanh", 3, 2, "BB", 0, 60, "MIN_80"),
            mk("KT122",  "Kiến tập ngành Quản trị kinh doanh", 3, 2, "BB", 0, 60, "MIN_80"),
            mk("KT204",  "Quản trị nguồn nhân lực", 3, 3, "BB", 45, 0),
            mk("KT346",  "Quản trị chiến lược", 3, 3, "BB", 45, 0),
            mk("KT210E", "Tâm lý quản lý", 3, 2, "BB", 30, 0),
            mk("KT207",  "Mô phỏng tình huống trong kinh doanh", 3, 3, "BB", 45, 0, "MIN_105"),
            mk("KT347",  "Quản trị doanh nghiệp", 3, 3, "BB", 45, 0, "MIN_105"),

            mk("KT191",  "Logistics và quản lý chuỗi cung ứng", 3, 3, "TC", 45, 0, "", "", "TC_CN_10"),
            mk("KT337",  "Thương mại điện tử", 3, 2, "TC", 30, 0, "", "", "TC_CN_10"),
            mk("KT358E", "Quản trị quan hệ khách hàng", 3, 2, "TC", 30, 0, "", "", "TC_CN_10"),
            mk("KT316",  "Kinh doanh quốc tế", 3, 3, "TC", 45, 0, "", "", "TC_CN_10"),
            mk("KT329E", "Thị trường chứng khoán", 3, 3, "TC", 45, 0, "", "", "TC_CN_10"),
            mk("KT330",  "Thuế", 3, 3, "TC", 45, 0, "", "", "TC_CN_10"),
            mk("KT361",  "Quản trị thương hiệu", 3, 3, "TC", 45, 0, "", "", "TC_CN_10"),
            mk("KT393",  "Phân tích hoạt động kinh doanh", 3, 3, "TC", 45, 0, "", "", "TC_CN_10"),
            mk("KT254",  "Khởi sự doanh nghiệp", 3, 3, "TC", 45, 0, "", "", "TC_CN_10"),
            mk("KT208E", "Quản trị hệ thống thông tin doanh nghiệp", 3, 2, "TC", 30, 0, "", "", "TC_CN_10"),

            mk("KT399",  "Luận văn tốt nghiệp - QTKD", 3, 10, "TC", 0, 300, "MIN_120", "", "TC_TN"),
            mk("KT291E", "Tiểu luận tốt nghiệp - QTKD", 3, 4, "TC", 0, 120, "MIN_120", "", "TC_TN"),
            mk("KT420E", "Dự báo kinh tế", 3, 3, "TC", 45, 0, "MIN_120", "", "TC_TN"),
            mk("KT286E", "Quản trị rủi ro trong kinh doanh", 3, 3, "TC", 45, 0, "MIN_120", "", "TC_TN"),
            mk("KT287E", "Quản trị liên văn hóa", 3, 2, "TC", 30, 0, "MIN_120", "", "TC_TN"),
            mk("KT486",  "Lập kế hoạch kinh doanh", 3, 2, "TC", 30, 0, "MIN_120", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* ---------- Chương trình ngành Quản trị kinh doanh CTCLC (7340101C): 163 TC ----------
       Khối 1: 51 TC (TATC 17 + Đại cương CLC 34 [thêm KT101H]); Khối 2: 43 TC (BB 37, TC 6); Khối 3: 69 TC (BB 50, TC 19). */
    function buildQuanTriKinhDoanhCLC(cohortNum) {
        const dc = generalEducationCLC(cohortNum);
        dc.push(mk("KT101H", "Toán kinh tế", 1, 3, "BB", 45, 0));

        const cs = [
            mk("KT103H",  "Kinh tế vi mô", 2, 3, "BB", 45, 0),
            mk("KT104H",  "Kinh tế vĩ mô", 2, 3, "BB", 45, 0),
            mk("KT110H",  "Thống kê trong kinh doanh", 2, 3, "BB", 45, 0, "KT052H"),
            mk("KT142",   "Luật thương mại", 2, 3, "BB", 45, 0),
            mk("KT143",   "Luật cạnh tranh", 2, 2, "BB", 30, 0),
            mk("KT106H",  "Quản trị học", 2, 3, "BB", 45, 0),
            mk("KT107H",  "Marketing căn bản", 2, 3, "BB", 45, 0),
            mk("KT108H",  "Nguyên lý kế toán", 2, 3, "BB", 45, 0),
            mk("KT127HE", "Nguyên lý tiền tệ và Hệ thống tài chính", 2, 3, "BB", 45, 0),
            mk("KT116H",  "Quản trị tài chính 1", 2, 3, "BB", 45, 0),
            mk("KT119",   "Phương pháp tư duy và kỹ năng giải quyết vấn đề", 2, 2, "BB", 30, 0),
            mk("KT479",   "Phương pháp nghiên cứu trong kinh doanh", 2, 3, "BB", 30, 30),
            mk("KT323H",  "Kế toán quản trị", 2, 3, "BB", 45, 0, "KT108H"),

            mk("KT113",   "Kinh tế lượng", 2, 3, "TC", 45, 0, "KT110H", "", "TC_CSN"),
            mk("KT205",   "Quy hoạch tuyến tính", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT111H",  "Kinh tế quốc tế", 2, 3, "TC", 45, 0, "KT104H", "", "TC_CSN"),
            mk("KT341",   "Kế toán tài chính 1", 2, 3, "TC", 45, 0, "", "", "TC_CSN")
        ];

        const cn = [
            mk("KT115H", "Quản trị nguồn nhân lực", 3, 3, "BB", 45, 0),
            mk("KT206",  "Đạo đức trong kinh doanh và văn hóa doanh nghiệp", 3, 2, "BB", 30, 0),
            mk("KT213H", "Quản trị sản xuất và tác nghiệp", 3, 3, "BB", 45, 0),
            mk("KT345",  "Quản trị chất lượng sản phẩm", 3, 2, "BB", 30, 0),
            mk("KT494",  "Kiến tập ngành Quản trị kinh doanh 1", 3, 2, "BB", 0, 60, "KT115H, KT213H"),
            mk("KT325H", "Nghiên cứu Marketing", 3, 3, "BB", 45, 0),
            mk("KT201",  "Quản trị dự án", 3, 2, "BB", 30, 0),
            mk("KT332H", "Hành vi tổ chức", 3, 3, "BB", 45, 0),
            mk("KT330H", "Khởi sự doanh nghiệp", 3, 3, "BB", 45, 0),
            mk("KT191",  "Logistics và quản lý chuỗi cung ứng", 3, 3, "BB", 45, 0),
            mk("KT346",  "Quản trị chiến lược", 3, 3, "BB", 45, 0, "KT103H"),
            mk("KT212H", "Quản trị thương hiệu", 3, 3, "BB", 45, 0, "KT104H"),
            mk("KT487",  "Kiến tập ngành Quản trị kinh doanh 2", 3, 2, "BB", 0, 60, "KT191, KT212H"),
            mk("KT207",  "Mô phỏng tình huống trong kinh doanh", 3, 3, "BB", 45, 0, "MIN_105"),
            mk("KT493",  "Nghệ thuật lãnh đạo", 3, 2, "BB", 30, 0),
            mk("KT443",  "Chuyên đề Quản trị kinh doanh", 3, 2, "BB", 0, 60, "KT479"),
            mk("KT347",  "Quản trị doanh nghiệp", 3, 3, "BB", 45, 0, "MIN_105"),
            /* Khối kiến thức bổ trợ (6 TC bắt buộc) */
            mk("KT492",  "Giao tiếp trong kinh doanh", 3, 2, "BB", 30, 0),
            mk("KT428",  "Kỹ thuật đàm phán", 3, 2, "BB", 10, 25),
            mk("KT490",  "Kỹ năng lập kế hoạch", 3, 2, "BB", 30, 0),

            /* Tự chọn chuyên ngành (chọn 9 TC) */
            mk("KT480",  "Phân tích định tính trong kinh doanh", 3, 2, "TC", 30, 0, "", "", "TC_CN_9"),
            mk("KT337",  "Thương mại điện tử", 3, 2, "TC", 30, 0, "", "", "TC_CN_9"),
            mk("KT358",  "Quản trị quan hệ khách hàng", 3, 2, "TC", 30, 0, "", "", "TC_CN_9"),
            mk("KT202H", "Quản trị tài chính 2", 3, 3, "TC", 45, 0, "", "", "TC_CN_9"),
            mk("KT123E", "Quản trị sự thay đổi", 3, 2, "TC", 30, 0, "", "", "TC_CN_9"),
            mk("KT316",  "Kinh doanh quốc tế", 3, 3, "TC", 45, 0, "", "", "TC_CN_9"),

            /* Luận văn / Khóa luận tốt nghiệp (chọn 10 TC) */
            mk("KT401H", "Luận văn tốt nghiệp - QTKD", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("KT291",  "Tiểu luận tốt nghiệp - QTKD", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),
            mk("KT491",  "Dự báo trong kinh doanh", 3, 3, "TC", 45, 0, "MIN_105", "", "TC_TN"),
            mk("KT286",  "Quản trị rủi ro trong kinh doanh", 3, 3, "TC", 45, 0, "MIN_105", "", "TC_TN"),
            mk("KT316H", "Quản trị đa văn hóa", 3, 3, "TC", 45, 0, "MIN_105", "", "TC_TN"),
            mk("KT208",  "Quản trị hệ thống thông tin doanh nghiệp", 3, 2, "TC", 30, 0, "MIN_105", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* ---------- Chương trình ngành Thương mại điện tử (7340122): 141 TC ----------
       Đại cương: 47 TC (BB 32, TC 15); Cơ sở ngành: 37 TC (BB 31, TC 6); Chuyên ngành: 57 TC (BB 35, TC 22). */
    function buildThuongMaiDienTu(cohortNum) {
        const dc = generalEducation(cohortNum);

        const cs = [
            mk("KT101",  "Kinh tế vi mô 1", 2, 3, "BB", 45, 0),
            mk("KT102",  "Kinh tế vĩ mô 1", 2, 3, "BB", 45, 0, "KT101"),
            mk("KT479",  "Phương pháp nghiên cứu trong kinh doanh", 2, 3, "BB", 30, 30, "TN010"),
            mk("CT065",  "Nền tảng công nghệ thông tin - TMDT", 2, 3, "BB", 30, 30),
            mk("KL396",  "Pháp luật về Thương mại điện tử", 2, 2, "BB", 30, 0),
            mk("KT103",  "Quản trị học", 2, 3, "BB", 45, 0),
            mk("KT104",  "Marketing căn bản", 2, 3, "BB", 45, 0),
            mk("CT066",  "Cơ sở dữ liệu - TMDT", 2, 3, "BB", 30, 30),
            mk("CT067",  "Mạng máy tính - TMDT", 2, 3, "BB", 30, 30),
            mk("CT068",  "Hệ thống thông tin quản lý - TMDT", 2, 3, "BB", 30, 30),
            mk("KT337",  "Thương mại điện tử", 2, 2, "BB", 30, 0),

            mk("KT480E", "Phân tích định tính trong kinh doanh", 2, 2, "TC", 30, 0, "", "", "TC_CSN"),
            mk("KT111",  "Tài chính - Tiền tệ", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT303",  "Kinh tế quốc tế", 2, 3, "TC", 45, 0, "KT102", "", "TC_CSN"),
            mk("KT119",  "Phương pháp tư duy và kỹ năng giải quyết vấn đề", 2, 2, "TC", 30, 0, "", "", "TC_CSN"),
            mk("KT210",  "Tâm lý quản lý", 2, 2, "TC", 30, 0, "", "", "TC_CSN"),
            mk("KT123E", "Quản trị sự thay đổi", 2, 2, "TC", 30, 0, "", "", "TC_CSN")
        ];

        const cn = [
            mk("KT155",  "Hành vi người tiêu dùng trực tuyến", 3, 2, "BB", 30, 0),
            mk("CT064",  "Bảo mật, an toàn hệ thống thông tin trong thương mại điện tử", 3, 3, "BB", 30, 30),
            mk("CT070",  "Phân tích và thiết kế hệ thống thương mại điện tử", 3, 3, "BB", 30, 30),
            mk("KT156",  "Phân tích dữ liệu", 3, 3, "BB", 30, 30),
            mk("KT157",  "Hệ thống thanh toán điện tử", 3, 2, "BB", 30, 0),
            mk("CT071",  "Phát triển ứng dụng di động - TMDT", 3, 3, "BB", 30, 30),
            mk("KT200E", "Digital Marketing", 3, 2, "BB", 30, 0),
            mk("KT158",  "Kiến tập Thương mại điện tử", 3, 2, "BB", 0, 60),
            mk("KT191",  "Logistics và quản lý chuỗi cung ứng", 3, 3, "BB", 45, 0),
            mk("KT159",  "Quản trị quan hệ khách hàng điện tử", 3, 2, "BB", 30, 0),
            mk("KT160",  "Kinh doanh trực tuyến", 3, 2, "BB", 30, 0),
            mk("KT161",  "Anh văn chuyên ngành thương mại điện tử", 3, 3, "BB", 45, 0),
            mk("KT201",  "Quản trị dự án", 3, 2, "BB", 30, 0),
            mk("CT072",  "Triển khai hệ thống thương mại điện tử", 3, 3, "BB", 30, 30),

            mk("CT099",  "Blockchain và ứng dụng", 3, 3, "TC", 30, 30, "", "", "TC_CN_12"),
            mk("KT349",  "Quản trị bán hàng", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("KT335",  "Marketing quốc tế", 3, 3, "TC", 45, 0, "", "", "TC_CN_12"),
            mk("KT254",  "Khởi sự doanh nghiệp", 3, 3, "TC", 45, 0, "", "", "TC_CN_12"),
            mk("CT069",  "Nghiệp vụ thông minh - TMDT", 3, 3, "TC", 30, 30, "", "", "TC_CN_12"),
            mk("KT278",  "Quảng cáo chuyên nghiệp", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("KT321",  "Nghiên cứu Marketing", 3, 3, "TC", 45, 0, "", "", "TC_CN_12"),
            mk("KT217",  "Marketing thương mại", 3, 3, "TC", 45, 0, "", "", "TC_CN_12"),
            mk("KT346",  "Quản trị chiến lược", 3, 3, "TC", 45, 0, "", "", "TC_CN_12"),
            mk("KT361",  "Quản trị thương hiệu", 3, 3, "TC", 45, 0, "", "", "TC_CN_12"),
            mk("KT308",  "Quản trị tài chính", 3, 3, "TC", 45, 0, "", "", "TC_CN_12"),
            mk("KT345",  "Quản trị chất lượng sản phẩm", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("CT073",  "Chính phủ điện tử - TMDT", 3, 3, "TC", 30, 30, "", "", "TC_CN_12"),

            mk("KT498",  "Luận văn tốt nghiệp - TMDT", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("KT499",  "Tiểu luận tốt nghiệp - TMDT", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),
            mk("KT420E", "Dự báo kinh tế", 3, 3, "TC", 45, 0, "MIN_105", "", "TC_TN"),
            mk("CT074",  "Hệ thống gợi ý sản phẩm - TMDT", 3, 3, "TC", 30, 30, "MIN_105", "", "TC_TN"),
            mk("KT486",  "Lập kế hoạch kinh doanh", 3, 2, "TC", 30, 0, "MIN_105", "", "TC_TN"),
            mk("KT286E", "Quản trị rủi ro trong kinh doanh", 3, 3, "TC", 45, 0, "MIN_105", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* ---------- Chương trình ngành Kinh doanh thương mại (7340121): 141 TC ----------
       Đại cương: 47 TC (BB 32, TC 15); Cơ sở ngành: 36 TC (BB 29, TC 7); Chuyên ngành: 58 TC (BB 38, TC 20). */
    function buildKinhDoanhThuongMai(cohortNum) {
        const dc = generalEducation(cohortNum);
        const lawCode = cohortNum >= 52 ? "KL010E" : "KL001E";

        const cs = [
            mk("KT101",  "Kinh tế vi mô 1", 2, 3, "BB", 45, 0),
            mk("KT102",  "Kinh tế vĩ mô 1", 2, 3, "BB", 45, 0, "KT101"),
            mk("KT108",  "Nguyên lý thống kê kinh tế", 2, 3, "BB", 45, 0, "TN010"),
            mk("KT479",  "Phương pháp nghiên cứu trong kinh doanh", 2, 3, "BB", 30, 30, "KT108"),
            mk("KT142E", "Luật Thương mại", 2, 3, "BB", 45, 0, lawCode),
            mk("KT103",  "Quản trị học", 2, 3, "BB", 45, 0),
            mk("KT104",  "Marketing căn bản", 2, 3, "BB", 45, 0),
            mk("KT106",  "Nguyên lý kế toán", 2, 3, "BB", 45, 0),
            mk("KT111",  "Tài chính - Tiền tệ", 2, 3, "BB", 45, 0),
            mk("KT119",  "Phương pháp tư duy và kỹ năng giải quyết vấn đề", 2, 2, "BB", 30, 0),

            mk("KT113",  "Kinh tế lượng", 2, 3, "TC", 45, 0, "KT108", "", "TC_CSN_7"),
            mk("KT480E", "Phân tích định tính trong kinh doanh", 2, 2, "TC", 30, 0, "", "", "TC_CSN_7"),
            mk("KT303",  "Kinh tế quốc tế", 2, 3, "TC", 45, 0, "KT102", "", "TC_CSN_7"),
            mk("KT339",  "Kế toán quản trị 1", 2, 3, "TC", 45, 0, "KT106", "", "TC_CSN_7"),
            mk("KT431E", "Hành vi tổ chức", 2, 2, "TC", 30, 0, "KT103", "", "TC_CSN_7"),
            mk("KT123E", "Quản trị sự thay đổi", 2, 2, "TC", 30, 0, "", "", "TC_CSN_7"),
            mk("KT205",  "Quy hoạch tuyến tính", 2, 3, "TC", 45, 0, "KT105", "", "TC_CSN_7")
        ];

        const cn = [
            mk("KT206E", "Đạo đức trong kinh doanh và văn hóa doanh nghiệp", 3, 2, "BB", 30, 0),
            mk("KT308",  "Quản trị tài chính", 3, 3, "BB", 45, 0),
            mk("KT425",  "Anh văn thương mại 1", 3, 3, "BB", 45, 0),
            mk("KT217",  "Marketing thương mại", 3, 3, "BB", 45, 0),
            mk("KT349",  "Quản trị bán hàng", 3, 2, "BB", 30, 0),
            mk("KT428",  "Kỹ thuật đàm phán", 3, 2, "BB", 25, 10),
            mk("KT337",  "Thương mại điện tử", 3, 2, "BB", 30, 0),
            mk("KT229",  "Kiến tập ngành Kinh doanh thương mại", 3, 2, "BB", 0, 60, "MIN_80"),
            mk("KT285",  "Seminar Kinh doanh thương mại", 3, 2, "BB", 0, 60, "MIN_80"),
            mk("KT429E", "Hành vi khách hàng", 3, 2, "BB", 30, 0),
            mk("KT358E", "Quản trị quan hệ khách hàng", 3, 2, "BB", 30, 0),
            mk("KT362",  "Quản trị thương mại", 3, 3, "BB", 45, 0),
            mk("KT482",  "Quản trị mua hàng và lưu kho", 3, 2, "BB", 30, 0),
            mk("KT204",  "Quản trị nguồn nhân lực", 3, 3, "BB", 45, 0),
            mk("KT230",  "Quản trị chuỗi cung ứng", 3, 2, "BB", 30, 0),
            mk("KT207",  "Mô phỏng tình huống trong kinh doanh", 3, 3, "BB", 45, 0, "MIN_105"),

            mk("KT329E", "Thị trường chứng khoán", 3, 3, "TC", 45, 0, "", "", "TC_CN_10"),
            mk("KT330",  "Thuế", 3, 3, "TC", 45, 0, "", "", "TC_CN_10"),
            mk("KT316",  "Kinh doanh quốc tế", 3, 3, "TC", 45, 0, "", "", "TC_CN_10"),
            mk("KT345",  "Quản trị chất lượng sản phẩm", 3, 2, "TC", 30, 0, "", "", "TC_CN_10"),
            mk("KT346",  "Quản trị chiến lược", 3, 3, "TC", 45, 0, "", "", "TC_CN_10"),
            mk("KT200E", "Digital Marketing", 3, 2, "TC", 30, 0, "", "", "TC_CN_10"),
            mk("KT220",  "Quan hệ công chúng", 3, 2, "TC", 30, 0, "", "", "TC_CN_10"),
            mk("KT336",  "Nghiệp vụ ngoại thương", 3, 3, "TC", 45, 0, "", "", "TC_CN_10"),
            mk("KT254",  "Khởi sự doanh nghiệp", 3, 3, "TC", 45, 0, "", "", "TC_CN_10"),
            mk("KT222",  "Phân tích báo cáo tài chính", 3, 2, "TC", 30, 0, "", "", "TC_CN_10"),

            mk("KT400",  "Luận văn tốt nghiệp - KDTM", 3, 10, "TC", 0, 300, "MIN_120", "", "TC_TN"),
            mk("KT295E", "Tiểu luận tốt nghiệp - KDTM", 3, 4, "TC", 0, 120, "MIN_120", "", "TC_TN"),
            mk("KT420E", "Dự báo kinh tế", 3, 3, "TC", 45, 0, "MIN_120", "", "TC_TN"),
            mk("KT361",  "Quản trị thương hiệu", 3, 3, "TC", 45, 0, "MIN_120", "", "TC_TN"),
            mk("KT287E", "Quản trị liên văn hóa", 3, 2, "TC", 30, 0, "MIN_120", "", "TC_TN"),
            mk("KT486",  "Lập kế hoạch kinh doanh", 3, 2, "TC", 30, 0, "MIN_120", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* ---------- Chương trình ngành Kinh doanh quốc tế (7340120): 141 TC ----------
       Đại cương: 47 TC (BB 32, TC 15); Cơ sở ngành: 40 TC (BB 34, TC 6); Chuyên ngành: 54 TC (BB 38, TC 16). */
    function buildKinhDoanhQuocTe(cohortNum) {
        const dc = generalEducation(cohortNum);
        dc.push(mk("KT210", "Tâm lý quản lý", 1, 2, "TC", 30, 0, "", "", "TC_DC"));

        const cs = [
            mk("KT101",  "Kinh tế vi mô 1", 2, 3, "BB", 45, 0),
            mk("KT102",  "Kinh tế vĩ mô 1", 2, 3, "BB", 45, 0, "KT101"),
            mk("KT471",  "Thống kê trong kinh tế và kinh doanh", 2, 3, "BB", 45, 0, "TN010"),
            mk("KT144",  "Phương pháp nghiên cứu và viết báo cáo khoa học", 2, 3, "BB", 30, 30, "KT471"),
            mk("KL369",  "Luật kinh tế", 2, 2, "BB", 30, 0),
            mk("KT103",  "Quản trị học", 2, 3, "BB", 45, 0),
            mk("KT106",  "Nguyên lý kế toán", 2, 3, "BB", 45, 0),
            mk("KT104",  "Marketing căn bản", 2, 3, "BB", 45, 0),
            mk("KT113",  "Kinh tế lượng", 2, 3, "BB", 45, 0, "KT471"),
            mk("KT138",  "Anh văn thương mại", 2, 3, "BB", 45, 0),
            mk("KT119",  "Phương pháp tư duy và kỹ năng giải quyết vấn đề", 2, 2, "BB", 30, 0),
            mk("KT303",  "Kinh tế quốc tế", 2, 3, "BB", 45, 0, "KT102"),

            mk("KT330",  "Thuế", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT111",  "Tài chính - tiền tệ", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT197",  "Ứng dụng toán trong kinh doanh", 2, 2, "TC", 30, 0, "", "", "TC_CSN"),
            mk("KT123E", "Quản trị sự thay đổi", 2, 2, "TC", 30, 0, "", "", "TC_CSN"),
            mk("KT431E", "Hành vi tổ chức", 2, 2, "TC", 30, 0, "KT103", "", "TC_CSN"),
            mk("KT151",  "Ứng dụng AI và IoT trong kinh tế và kinh doanh", 2, 3, "TC", 15, 60, "", "", "TC_CSN")
        ];

        const cn = [
            mk("KT316",  "Kinh doanh quốc tế", 3, 3, "BB", 45, 0),
            mk("KT307E", "Kinh tế đối ngoại", 3, 3, "BB", 45, 0),
            mk("KT338",  "Đầu tư quốc tế", 3, 3, "BB", 45, 0),
            mk("KT280",  "Kinh doanh quốc tế 2", 3, 3, "BB", 45, 0),
            mk("KT224E", "Vận tải và bảo hiểm ngoại thương", 3, 3, "BB", 45, 0),
            mk("KT484",  "Thực tập Nghiệp vụ ngoại thương và Logistics", 3, 2, "BB", 0, 60),
            mk("KT148",  "Đàm phán trong kinh doanh", 3, 3, "BB", 45, 0),
            mk("KT336",  "Nghiệp vụ ngoại thương", 3, 3, "BB", 45, 0),
            mk("KT337",  "Thương mại điện tử", 3, 2, "BB", 30, 0),
            mk("KT226",  "Quản trị tài chính các công ty đa quốc gia", 3, 3, "BB", 45, 0),
            mk("KT328",  "Thanh toán quốc tế", 3, 3, "BB", 45, 0),
            mk("KT472",  "Thực tập kinh doanh xuất nhập khẩu", 3, 2, "BB", 0, 60),
            mk("KT191",  "Logistics và quản lý chuỗi cung ứng", 3, 3, "BB", 45, 0),
            mk("KT192",  "Chuyên đề Kinh doanh quốc tế", 3, 1, "BB", 0, 30, "KT144"),
            mk("KT193",  "Seminar Kinh doanh quốc tế", 3, 1, "BB", 0, 30, "KT144"),

            mk("KT329E", "Thị trường chứng khoán", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),
            mk("KT314E", "Hệ thống thông tin kinh tế", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("KT480E", "Phân tích định tính trong kinh doanh", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("KT358E", "Quản trị quan hệ khách hàng", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("KL392E", "Pháp luật về hoạt động xuất nhập khẩu", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("KT420E", "Dự báo kinh tế", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),
            mk("KT149",  "Phân tích dữ liệu trong kinh tế và kinh doanh", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),
            mk("KT201",  "Quản trị dự án", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("KT335",  "Marketing quốc tế", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),
            mk("KT321",  "Nghiên cứu marketing", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),
            mk("KT150",  "Chuyển đổi số trong kinh tế và kinh doanh", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),
            mk("KT458E", "Marketing ngân hàng", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),
            mk("KT308",  "Quản trị tài chính", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),
            mk("KT200E", "Digital Marketing", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("KT346",  "Quản trị chiến lược", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),
            mk("KT254",  "Khởi sự doanh nghiệp", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),

            mk("KT367",  "Luận văn tốt nghiệp - KDQT", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("KT294E", "Tiểu luận tốt nghiệp - Kinh doanh quốc tế", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),
            mk("KT286",  "Quản trị rủi ro trong kinh doanh", 3, 3, "TC", 45, 0, "", "", "TC_TN"),
            mk("KT349",  "Quản trị bán hàng", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KT222",  "Phân tích báo cáo tài chính", 3, 2, "TC", 30, 0, "KT106", "", "TC_TN"),
            mk("KT266E", "Sáp nhập và mua lại doanh nghiệp", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KT361",  "Quản trị thương hiệu", 3, 3, "TC", 45, 0, "", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }

/* ---------- Chương trình ngành Kinh tế nông nghiệp (7620115): 141 TC ----------
       Dùng chung cho Kinh tế nông nghiệp - học tại Cơ sở Hậu Giang (7620115H).
       Đại cương: 47 TC (BB 32, TC 15); Cơ sở ngành: 42 TC (BB 36, TC 6); Chuyên ngành: 52 TC (BB 24, TC 28). */
    function buildKinhTeNongNghiep(cohortNum) {
        const dc = generalEducation(cohortNum);

        const cs = [
            mk("KT101",  "Kinh tế vi mô 1", 2, 3, "BB", 45, 0),
            mk("KT102",  "Kinh tế vĩ mô 1", 2, 3, "BB", 45, 0, "KT101"),
            mk("KT471",  "Thống kê trong kinh tế và kinh doanh", 2, 3, "BB", 40, 10, "TN010"),
            mk("KL369",  "Luật kinh tế", 2, 2, "BB", 30, 0),
            mk("KT106",  "Nguyên lý kế toán", 2, 3, "BB", 45, 0),
            mk("KT104",  "Marketing căn bản", 2, 3, "BB", 45, 0),
            mk("KT463",  "Những vấn đề kinh tế nông nghiệp hiện hành", 2, 2, "BB", 25, 10, "KT102"),
            mk("KT318",  "Kinh tế nông nghiệp", 2, 3, "BB", 45, 0, "KT101"),
            mk("KT456",  "Kinh tế sử dụng đất", 2, 2, "BB", 30, 0, "KT101"),
            mk("KT467",  "Quản lý nông trại", 2, 2, "BB", 30, 0, "KT101"),
            mk("KT113",  "Kinh tế lượng", 2, 3, "BB", 35, 20, "KT471"),
            mk("KT304",  "Kinh tế sản xuất", 2, 3, "BB", 45, 0, "KT101"),
            mk("KT109",  "Phương pháp nghiên cứu kinh tế", 2, 2, "BB", 25, 10, "KT471"),
            mk("KT119",  "Phương pháp tư duy và kỹ năng giải quyết vấn đề", 2, 2, "BB", 30, 0),

            mk("KT103",  "Quản trị học", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT330",  "Thuế", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT303",  "Kinh tế quốc tế", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT194",  "Nông nghiệp kỹ thuật số", 2, 3, "TC", 45, 0, "", "", "TC_CSN")
        ];

        const cn = [
            mk("KT209",  "Anh văn chuyên môn kinh tế", 3, 3, "TC", 45, 0, "", "", "TC_CN_3"),
            mk("KT195",  "Pháp văn chuyên môn kinh tế", 3, 3, "TC", 45, 0, "", "", "TC_CN_3"),
            mk("KT465",  "Phân tích giá trong nông nghiệp", 3, 2, "BB", 25, 10, "KT101"),
            mk("KT243",  "Quản trị rủi ro trong thị trường nông sản", 3, 2, "BB", 30, 0, "KT101"),
            mk("KT475",  "Thương mại nông nghiệp quốc tế", 3, 3, "BB", 45, 0, "KT253"),
            mk("KT201",  "Quản trị dự án", 3, 2, "BB", 30, 0),
            mk("KT253",  "Kinh doanh nông nghiệp", 3, 3, "BB", 45, 0, "KT101"),
            mk("KT240",  "Marketing nông nghiệp", 3, 3, "BB", 35, 20),
            mk("KT258",  "Kiến tập ngành Kinh tế nông nghiệp", 3, 2, "BB", 0, 60),
            mk("KT196",  "Seminar kinh tế nông nghiệp", 3, 2, "BB", 0, 60, "KT109"),
            mk("KT411",  "Phân tích chính sách nông nghiệp", 3, 3, "BB", 45, 0, "KT304"),
            mk("KT244",  "Phân tích chuỗi cung ứng hàng nông sản", 3, 2, "BB", 20, 20),

            mk("KT413E", "Kinh tế vùng", 3, 3, "TC", 45, 0, "KT102", "", "TC_CN_15"),
            mk("KT118E", "Kinh tế học hành vi", 3, 3, "TC", 45, 0, "KT102", "", "TC_CN_15"),
            mk("KT305",  "Kinh tế môi trường", 3, 3, "TC", 45, 0, "KT101", "", "TC_CN_15"),
            mk("KT418",  "Phân tích lợi ích chi phí", 3, 2, "TC", 30, 0, "", "", "TC_CN_15"),
            mk("KT206E", "Đạo đức trong kinh doanh và văn hóa doanh nghiệp", 3, 2, "TC", 30, 0, "", "", "TC_CN_15"),
            mk("KT337",  "Thương mại điện tử", 3, 2, "TC", 30, 0, "", "", "TC_CN_15"),
            mk("KT123E", "Quản trị sự thay đổi", 3, 2, "TC", 30, 0, "", "", "TC_CN_15"),
            mk("KT393",  "Phân tích hoạt động kinh doanh", 3, 3, "TC", 45, 0, "", "", "TC_CN_15"),
            mk("KT358E", "Quản trị quan hệ khách hàng", 3, 2, "TC", 30, 0, "", "", "TC_CN_15"),
            mk("KT372E", "Kế toán chi phí", 3, 2, "TC", 30, 0, "KT106", "", "TC_CN_15"),
            mk("KT168E", "Thực hành Kinh tế nông nghiệp ứng dụng", 3, 2, "TC", 0, 60, "KT109", "", "TC_CN_15"),
            mk("KT254",  "Khởi sự doanh nghiệp", 3, 3, "TC", 45, 0, "", "", "TC_CN_15"),
            mk("KT189",  "Kinh tế tuần hoàn", 3, 2, "TC", 30, 0, "", "", "TC_CN_15"),

            mk("KT415",  "Luận văn tốt nghiệp - KTNN", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("KT300E", "Tiểu luận tốt nghiệp - KTNN", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),
            mk("KT420E", "Dự báo kinh tế", 3, 3, "TC", 45, 0, "KT113", "", "TC_TN"),
            mk("KT268E", "Kinh tế nông hộ", 3, 3, "TC", 45, 0, "MIN_105, KT318", "", "TC_TN"),
            mk("KT455E", "Kinh tế lương thực", 3, 2, "TC", 30, 0, "MIN_105, KT101", "", "TC_TN"),
            mk("KT478E", "Quản trị tài chính trong doanh nghiệp nông nghiệp", 3, 2, "TC", 30, 0, "MIN_105, KT467", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* ---------- Chương trình ngành Marketing (7340115): 141 TC ----------
       Đại cương: 47 TC (BB 32, TC 15); Cơ sở ngành: 37 TC (BB 30, TC 7); Chuyên ngành: 57 TC (BB 39, TC 18). */
    function buildMarketing(cohortNum) {
        const dc = generalEducation(cohortNum);

        const cs = [
            mk("KT101",  "Kinh tế vi mô 1", 2, 3, "BB", 45, 0),
            mk("KT102",  "Kinh tế vĩ mô 1", 2, 3, "BB", 45, 0, "KT101"),
            mk("KT108",  "Nguyên lý thống kê kinh tế", 2, 3, "BB", 45, 0, "TN010"),
            mk("KT479",  "Phương pháp nghiên cứu trong kinh doanh", 2, 3, "BB", 30, 30, "KT108"),
            mk("KL369",  "Luật kinh tế", 2, 2, "BB", 30, 0),
            mk("KT103",  "Quản trị học", 2, 3, "BB", 45, 0),
            mk("KT104",  "Marketing căn bản", 2, 3, "BB", 45, 0),
            mk("KT106",  "Nguyên lý kế toán", 2, 3, "BB", 45, 0),
            mk("KT111",  "Tài chính - Tiền tệ", 2, 3, "BB", 45, 0),
            mk("KT119",  "Phương pháp tư duy và kỹ năng giải quyết vấn đề", 2, 2, "BB", 30, 0),
            mk("KT197",  "Ứng dụng toán trong kinh doanh", 2, 2, "BB", 30, 0),

            mk("KT337",  "Thương mại điện tử", 2, 2, "TC", 30, 0, "", "", "TC_CSN_7"),
            mk("KT303",  "Kinh tế quốc tế", 2, 3, "TC", 45, 0, "KT102", "", "TC_CSN_7"),
            mk("KT118E", "Kinh tế học hành vi", 2, 3, "TC", 45, 0, "", "", "TC_CSN_7"),
            mk("KT206E", "Đạo đức trong kinh doanh và văn hóa doanh nghiệp", 2, 2, "TC", 30, 0, "", "", "TC_CSN_7"),
            mk("KT431E", "Hành vi tổ chức", 2, 2, "TC", 30, 0, "", "", "TC_CSN_7"),
            mk("KT123E", "Quản trị sự thay đổi", 2, 2, "TC", 30, 0, "", "", "TC_CSN_7")
        ];

        const cn = [
            mk("KT429E", "Hành vi khách hàng", 3, 2, "BB", 30, 0),
            mk("KT321",  "Nghiên cứu marketing", 3, 3, "BB", 45, 0),
            mk("KT324",  "Quản trị marketing", 3, 3, "BB", 45, 0),
            mk("KT335",  "Marketing quốc tế", 3, 3, "BB", 45, 0),
            mk("KT361",  "Quản trị thương hiệu", 3, 3, "BB", 45, 0),
            mk("KT200E", "Digital marketing", 3, 2, "BB", 30, 0),
            mk("KT259",  "Kiến tập marketing", 3, 2, "BB", 0, 60, "MIN_80"),
            mk("KT217",  "Marketing thương mại", 3, 3, "BB", 45, 0),
            mk("KT218",  "Chiêu thị và truyền thông marketing", 3, 2, "BB", 30, 0),
            mk("KT349",  "Quản trị bán hàng", 3, 2, "BB", 30, 0),
            mk("KT162",  "Trò chơi hóa trong marketing", 3, 3, "BB", 45, 0),
            mk("KT163",  "Phát triển sản phẩm mới", 3, 3, "BB", 45, 0),
            mk("KT425",  "Anh văn thương mại 1", 3, 3, "BB", 45, 0),
            mk("KT164",  "Marketing nội dung", 3, 2, "BB", 30, 0),
            mk("KT165",  "Marketing dịch vụ", 3, 3, "BB", 45, 0),

            mk("KT441E", "Chuyên đề Marketing", 3, 2, "TC", 0, 60, "KT479", "", "TC_CN_8"),
            mk("KT166",  "Marketing mạng xã hội", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("KT167",  "Phân tích dữ liệu marketing điện tử", 3, 3, "TC", 45, 0, "", "", "TC_CN_8"),
            mk("KT458E", "Marketing ngân hàng", 3, 3, "TC", 45, 0, "KT104", "", "TC_CN_8"),
            mk("KT159",  "Quản trị quan hệ khách hàng điện tử", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("KT160",  "Kinh doanh trực tuyến", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("KT191",  "Logistics và quản lý chuỗi cung ứng", 3, 3, "TC", 45, 0, "KT104", "", "TC_CN_8"),
            mk("KT220",  "Quan hệ công chúng", 3, 2, "TC", 30, 0, "KT104", "", "TC_CN_8"),
            mk("KT254",  "Khởi sự doanh nghiệp", 3, 3, "TC", 45, 0, "", "", "TC_CN_8"),

            mk("KT401",  "Luận văn tốt nghiệp - Marketing", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("KT293",  "Tiểu luận tốt nghiệp - Marketing", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),
            mk("KT420E", "Dự báo kinh tế", 3, 3, "TC", 45, 0, "", "", "TC_TN"),
            mk("KT286E", "Quản trị rủi ro trong kinh doanh", 3, 3, "TC", 45, 0, "", "", "TC_TN"),
            mk("KT278",  "Quảng cáo chuyên nghiệp", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KT279",  "Marketing trực tiếp", 3, 2, "TC", 30, 0, "", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* ---------- Chương trình ngành Kiểm toán (7340302): 141 TC ----------
       Đại cương: 47 TC (BB 32, TC 15, dùng KN001E thay XH028); Cơ sở ngành: 39 TC (BB 33, TC 6); Chuyên ngành: 55 TC (BB 29, TC 26). */
    function buildKiemToan(cohortNum) {
        const dc = generalEducation(cohortNum).map(c =>
            c.code === "XH028"
                ? mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC")
                : c
        );

        const cs = [
            mk("KT101", "Kinh tế vi mô 1", 2, 3, "BB", 45, 0),
            mk("KT102", "Kinh tế vĩ mô 1", 2, 3, "BB", 45, 0, "KT101"),
            mk("KT108", "Nguyên lý thống kê kinh tế", 2, 3, "BB", 45, 0, "TN010"),
            mk("KT126", "Phương pháp nghiên cứu trong Kế toán - Kiểm toán", 2, 2, "BB", 30, 0, "KT108", "KT376"),
            mk("KT106", "Nguyên lý kế toán", 2, 3, "BB", 45, 0),
            mk("KT119", "Phương pháp tư duy và kỹ năng giải quyết vấn đề", 2, 2, "BB", 30, 0),
            mk("KL369", "Luật Kinh tế", 2, 2, "BB", 30, 0),
            mk("KT376", "Kiểm toán 1", 2, 3, "BB", 45, 0, "KT106"),
            mk("KT339", "Kế toán quản trị 1", 2, 3, "BB", 45, 0, "KT106"),
            mk("KT341", "Kế toán tài chính 1", 2, 3, "BB", 45, 0, "KT106"),
            mk("KT370", "Hệ thống thông tin kế toán 1", 2, 3, "BB", 30, 30, "KT106"),
            mk("KT169", "Chuẩn mực kế toán Việt Nam", 2, 3, "BB", 45, 0, "KT106"),

            mk("KT330", "Thuế", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT111", "Tài chính - Tiền tệ", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT103", "Quản trị học", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT104", "Marketing căn bản", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT113", "Kinh tế lượng", 2, 3, "TC", 45, 0, "KT108", "", "TC_CSN")
        ];

        const cn = [
            mk("KT404",  "Hệ thống kiểm soát nội bộ", 3, 2, "BB", 30, 0, "KT106"),
            mk("KT377",  "Kiểm toán 2", 3, 3, "BB", 45, 0, "KT376"),
            mk("KT250",  "Kiểm toán hoạt động", 3, 3, "BB", 45, 0, "KT106"),
            mk("KT251",  "Kiểm toán Nhà nước", 3, 3, "BB", 45, 0, "KT376"),
            mk("KT384",  "Tổ chức thực hiện công tác kiểm toán", 3, 3, "BB", 45, 0, "KT377"),
            mk("KT342",  "Kế toán tài chính 2", 3, 3, "BB", 45, 0, "KT106"),
            mk("KT198E", "Chuẩn mực kế toán quốc tế", 3, 3, "BB", 45, 0, "KT106"),
            mk("KT222",  "Phân tích báo cáo tài chính", 3, 2, "BB", 30, 0, "KT106"),
            mk("KT275",  "Anh văn chuyên ngành Tài chính - Kế toán", 3, 3, "BB", 45, 0),
            mk("KT177",  "Kiến tập ngành Kiểm toán 1", 3, 2, "BB", 0, 60, "KT376"),
            mk("KT178",  "Kiến tập ngành Kiểm toán 2", 3, 2, "BB", 0, 60, "KT377"),

            mk("KT374",  "Kế toán ngân hàng", 3, 3, "TC", 45, 0, "KT106", "", "TC_CN_16"),
            mk("KT260",  "Ứng dụng phần mềm trong kế toán", 3, 3, "TC", 0, 90, "KT106", "", "TC_CN_16"),
            mk("KT373",  "Kế toán hành chính sự nghiệp", 3, 3, "TC", 45, 0, "KT106", "", "TC_CN_16"),
            mk("KT371E", "Hệ thống thông tin kế toán 2", 3, 2, "TC", 30, 0, "KT106", "", "TC_CN_16"),
            mk("KT375E", "Kế toán và khai báo thuế", 3, 2, "TC", 20, 20, "KT106", "", "TC_CN_16"),
            mk("KT340E", "Kế toán quản trị 2", 3, 2, "TC", 30, 0, "KT106", "", "TC_CN_16"),
            mk("KT477",  "Tổ chức thực hiện công tác kế toán", 3, 3, "TC", 30, 30, "KT341", "", "TC_CN_16"),
            mk("KT343",  "Kế toán quốc tế", 3, 3, "TC", 45, 0, "KT106", "", "TC_CN_16"),
            mk("KT454",  "Kế toán hợp nhất kinh doanh", 3, 2, "TC", 30, 0, "KT341", "", "TC_CN_16"),
            mk("KT308",  "Quản trị tài chính", 3, 3, "TC", 45, 0, "", "", "TC_CN_16"),
            mk("KT470",  "Tài chính công", 3, 3, "TC", 45, 0, "", "", "TC_CN_16"),
            mk("KT485",  "Đầu tư tài chính", 3, 3, "TC", 45, 0, "KT308", "", "TC_CN_16"),
            mk("KT428",  "Kỹ thuật đàm phán", 3, 2, "TC", 25, 10, "", "", "TC_CN_16"),
            mk("KT266E", "Sáp nhập và mua lại doanh nghiệp", 3, 2, "TC", 30, 0, "", "", "TC_CN_16"),
            mk("KT150",  "Chuyển đổi số trong kinh tế và kinh doanh", 3, 3, "TC", 45, 0, "", "", "TC_CN_16"),
            mk("KT172E", "Đạo đức nghề nghiệp Kế toán - Kiểm toán", 3, 2, "TC", 30, 0, "KT106", "", "TC_CN_16"),
            mk("KT173",  "Kế toán điều tra và kiểm tra gian lận", 3, 3, "TC", 45, 0, "KT106", "", "TC_CN_16"),
            mk("KT174",  "Trí tuệ nhân tạo và dữ liệu lớn trong Kế toán - Kiểm toán", 3, 3, "TC", 45, 0, "KT106", "", "TC_CN_16"),
            mk("KT175E", "Thống kê doanh nghiệp", 3, 2, "TC", 30, 0, "KT106", "", "TC_CN_16"),

            mk("KT452",  "Luận văn tốt nghiệp - Kiểm toán", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("KT299E", "Tiểu luận tốt nghiệp - Kiểm toán", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),
            mk("KT269",  "Định giá tài sản", 3, 3, "TC", 45, 0, "KT308", "", "TC_TN"),
            mk("KT176E", "Chuẩn mực kế toán công", 3, 3, "TC", 45, 0, "", "", "TC_TN"),
            mk("KT199E", "Chuẩn mực kiểm toán", 3, 2, "TC", 30, 0, "KT377", "", "TC_TN"),
            mk("KT464E", "Phân tích báo cáo tài chính khu vực công", 3, 2, "TC", 30, 0, "KT373", "", "TC_TN"),
            mk("KT238E", "Pháp luật kiểm toán", 3, 2, "TC", 30, 0, "KT376", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }

/* ---------- Chương trình ngành Kinh tế tài nguyên thiên nhiên (7850102): 141 TC ----------
       Đại cương: 47 TC (BB 32, TC 15); Cơ sở ngành: 40 TC (BB 34, TC 6); Chuyên ngành: 54 TC (BB 31, TC 23). */
    function buildKinhTeTaiNguyenThienNhien(cohortNum) {
        const dc = generalEducation(cohortNum);

        const cs = [
            mk("KT101",  "Kinh tế vi mô 1", 2, 3, "BB", 45, 0),
            mk("KT102",  "Kinh tế vĩ mô 1", 2, 3, "BB", 45, 0),
            mk("KT107",  "Toán kinh tế 2", 2, 2, "BB", 30, 0, "KT105"),
            mk("KT471",  "Thống kê trong kinh tế và kinh doanh", 2, 3, "BB", 45, 0, "TN010"),
            mk("KT113",  "Kinh tế lượng", 2, 3, "BB", 45, 0, "KT471"),
            mk("KT109",  "Phương pháp nghiên cứu kinh tế", 2, 2, "BB", 30, 0, "KT471"),
            mk("KL369",  "Luật kinh tế", 2, 2, "BB", 30, 0),
            mk("KT106",  "Nguyên lý kế toán", 2, 3, "BB", 45, 0),
            mk("KT114",  "Kinh tế công cộng", 2, 3, "BB", 45, 0),
            mk("KT118E", "Kinh tế học hành vi", 2, 3, "BB", 45, 0, "KT101"),
            mk("MT101E", "Sinh thái học cơ bản", 2, 2, "BB", 30, 0),
            mk("KT318",  "Kinh tế nông nghiệp", 2, 3, "BB", 45, 0, "KT101"),
            mk("KT119",  "Phương pháp tư duy và kỹ năng giải quyết vấn đề", 2, 2, "BB", 30, 0),

            mk("KT103",  "Quản trị học", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT104",  "Marketing căn bản", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT111",  "Tài chính - Tiền tệ", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT330",  "Thuế", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT308",  "Quản trị tài chính", 2, 3, "TC", 45, 0, "", "", "TC_CSN")
        ];

        const cn = [
            mk("KT305",  "Kinh tế môi trường", 3, 3, "BB", 45, 0, "KT101"),
            mk("KT319",  "Kinh tế tài nguyên", 3, 3, "BB", 45, 0, "KT101"),
            mk("KT418",  "Phân tích lợi ích chi phí", 3, 2, "BB", 30, 0, "KT305"),
            mk("KT246",  "Định giá tài nguyên môi trường", 3, 3, "BB", 45, 0, "KT305"),
            mk("KT245E", "Kinh tế biến đổi khí hậu", 3, 3, "BB", 45, 0, "KT305"),
            mk("KT365",  "Phân tích và đánh giá tác động môi trường", 3, 2, "BB", 30, 0),
            mk("KT419E", "Thương mại và môi trường", 3, 2, "BB", 30, 0, "KT101, KT305"),
            mk("KT403",  "Kinh tế ô nhiễm và sức khỏe", 3, 2, "BB", 30, 0, "KT305"),
            mk("KT247",  "Kinh tế năng lượng tái tạo", 3, 2, "BB", 30, 0),
            mk("KT242",  "Kế toán môi trường", 3, 2, "BB", 30, 0, "KT106"),
            mk("KT133",  "Kiến tập ngành Kinh tế tài nguyên môi trường", 3, 2, "BB", 0, 60, "KT305"),
            mk("KT209",  "Anh văn chuyên môn kinh tế", 3, 3, "BB", 45, 0),
            mk("KT440E", "Chuyên đề kinh tế tài nguyên môi trường", 3, 2, "BB", 0, 60, "KT109"),

            mk("KT201",  "Quản trị dự án", 3, 2, "TC", 30, 0, "", "", "TC_CN_13"),
            mk("KT115",  "Kinh tế phát triển", 3, 3, "TC", 45, 0, "KT102", "", "TC_CN_13"),
            mk("KT304",  "Kinh tế sản xuất", 3, 3, "TC", 45, 0, "KT101", "", "TC_CN_13"),
            mk("KT413E", "Kinh tế vùng", 3, 3, "TC", 45, 0, "KT102", "", "TC_CN_13"),
            mk("KT420E", "Dự báo kinh tế", 3, 3, "TC", 45, 0, "KT113", "", "TC_CN_13"),
            mk("CN122",  "Bản đồ học và GIS", 3, 2, "TC", 15, 30, "", "", "TC_CN_13"),
            mk("KT249",  "Kinh tế học ngân hàng", 3, 3, "TC", 45, 0, "KT101", "", "TC_CN_13"),
            mk("KT393",  "Phân tích hoạt động kinh doanh", 3, 3, "TC", 45, 0, "", "", "TC_CN_13"),
            mk("KT321",  "Nghiên cứu marketing", 3, 3, "TC", 45, 0, "", "", "TC_CN_13"),
            mk("KT341",  "Kế toán tài chính 1", 3, 3, "TC", 45, 0, "KT106", "", "TC_CN_13"),
            mk("KT123E", "Quản trị sự thay đổi", 3, 2, "TC", 30, 0, "", "", "TC_CN_13"),
            mk("KT254",  "Khởi sự doanh nghiệp", 3, 3, "TC", 45, 0, "", "", "TC_CN_13"),

            mk("KT421",  "Luận văn tốt nghiệp - KTTNMT", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("KT289E", "Tiểu luận tốt nghiệp - KTTN và MT", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),
            mk("KT457",  "Kinh tế tài nguyên nước và chính sách", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KT268E", "Kinh tế nông hộ", 3, 3, "TC", 45, 0, "", "", "TC_TN"),
            mk("KT380E", "Kinh tế du lịch và môi trường", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KT273",  "Kinh tế sinh thái và phát triển bền vững", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KT274",  "Chính sách quản lý tài nguyên môi trường", 3, 2, "TC", 30, 0, "", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* ---------- Chương trình ngành Quản trị dịch vụ du lịch và lữ hành (7810103): 141 TC ----------
       Đại cương: 47 TC (BB 32, TC 15); Cơ sở ngành: 38 TC (BB 33, TC 5); Chuyên ngành: 56 TC (BB 40, TC 16). */
    function buildQuanTriDuLich(cohortNum) {
        const dc = generalEducation(cohortNum);

        const cs = [
            mk("KT101",  "Kinh tế vi mô 1", 2, 3, "BB", 45, 0),
            mk("KT102",  "Kinh tế vĩ mô 1", 2, 3, "BB", 45, 0, "KT101"),
            mk("KT103",  "Quản trị học", 2, 3, "BB", 45, 0),
            mk("KL369",  "Luật kinh tế", 2, 2, "BB", 30, 0),
            mk("KT108",  "Nguyên lý thống kê kinh tế", 2, 3, "BB", 45, 0, "TN010"),
            mk("KT106",  "Nguyên lý kế toán", 2, 3, "BB", 45, 0),
            mk("KT104",  "Marketing căn bản", 2, 3, "BB", 45, 0),
            mk("KT428",  "Kỹ thuật đàm phán", 2, 2, "BB", 25, 10),
            mk("KT393",  "Phân tích hoạt động kinh doanh", 2, 3, "BB", 45, 0),
            mk("KT381",  "Kinh tế du lịch", 2, 3, "BB", 35, 20),
            mk("KT479",  "Phương pháp nghiên cứu trong kinh doanh", 2, 3, "BB", 30, 30, "KT108"),
            mk("KT139",  "Thống kê du lịch", 2, 2, "BB", 15, 30),

            mk("KT254",  "Khởi sự doanh nghiệp", 2, 3, "TC", 45, 0, "", "", "TC_CSN_5"),
            mk("KT330",  "Thuế", 2, 3, "TC", 45, 0, "", "", "TC_CSN_5"),
            mk("KT204",  "Quản trị nguồn nhân lực", 2, 3, "TC", 45, 0, "", "", "TC_CSN_5"),
            mk("KT208E", "Quản trị hệ thống thông tin doanh nghiệp", 2, 2, "TC", 30, 0, "", "", "TC_CSN_5"),
            mk("KT431E", "Hành vi tổ chức", 2, 2, "TC", 30, 0, "KT103", "", "TC_CSN_5"),
            mk("KT123E", "Quản trị sự thay đổi", 2, 2, "TC", 30, 0, "", "", "TC_CSN_5")
        ];

        const cn = [
            mk("KT211",  "Quản trị kinh doanh lữ hành", 3, 3, "BB", 30, 30),
            mk("KT212",  "Quản trị kinh doanh lưu trú", 3, 3, "BB", 30, 30),
            mk("KT213",  "Quản trị kinh doanh nhà hàng", 3, 3, "BB", 30, 30),
            mk("KT397",  "Marketing Du lịch", 3, 3, "BB", 30, 30, "KT104"),
            mk("KT481",  "Phương pháp phân tích trong nghiên cứu du lịch", 3, 3, "BB", 20, 50, "KT479"),
            mk("KT352",  "Quản trị du lịch và dịch vụ", 3, 3, "BB", 30, 30),
            mk("KT137",  "Anh Văn chuyên ngành du lịch", 3, 3, "BB", 45, 0),
            mk("KT495",  "Hành vi khách du lịch", 3, 3, "BB", 30, 30),
            mk("KT147",  "Thực tập hướng dẫn du lịch", 3, 2, "BB", 0, 60, "KT211"),
            mk("KT215",  "Marketing địa phương", 3, 2, "BB", 15, 30),
            mk("KT483",  "Tổ chức sự kiện và lễ hội", 3, 3, "BB", 30, 30),
            mk("KT497",  "Quản lý điểm đến du lịch", 3, 3, "BB", 15, 60),
            mk("KT469",  "Seminar Quản trị dịch vụ du lịch và lữ hành", 3, 2, "BB", 10, 40, "KT381, KT352"),
            mk("KT473",  "Thực tập lĩnh vực khách sạn và nhà hàng", 3, 2, "BB", 0, 60, "KT212, KT213"),
            mk("KT474",  "Thực tập lĩnh vực lữ hành", 3, 2, "BB", 0, 60, "KT211"),

            mk("KT119",  "Phương pháp tư duy và kỹ năng giải quyết vấn đề", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("KT206E", "Đạo đức trong kinh doanh và văn hóa doanh nghiệp", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("KT200E", "Digital Marketing", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("KT358E", "Quản trị quan hệ khách hàng", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("XN110",  "Kỹ thuật nhiếp ảnh và quay video", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("KT287E", "Quản trị liên văn hoá", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),

            mk("KT402",  "Luận văn tốt nghiệp - QTDVDLLH", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("KT292E", "Tiểu luận tốt nghiệp - QTDVDLLH", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),
            mk("KT420E", "Dự báo kinh tế", 3, 3, "TC", 45, 0, "", "", "TC_TN"),
            mk("KT308",  "Quản trị tài chính", 3, 3, "TC", 45, 0, "", "", "TC_TN"),
            mk("KT380E", "Kinh tế du lịch và môi trường", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KT230",  "Quản trị chuỗi cung ứng", 3, 2, "TC", 30, 0, "", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* ---------- Chương trình ngành Quản trị dịch vụ du lịch và lữ hành CTCLC (7810103C): 163 TC ----------
       Khối 0: TATC 17 TC; Khối 1: 34 TC (BB 29, TC 5); Khối 2: 41 TC (BB 33, TC 8); Khối 3: 71 TC (BB 52, TC 19). */
    function buildQuanTriDuLichCLC(cohortNum) {
        const dc = generalEducationCLC(cohortNum)
            .filter(c => c.code !== "XH028")
            .concat([
                mk("KT101H", "Toán Kinh tế", 1, 3, "BB", 45, 0)
            ]);

        const cs = [
            mk("KT103H", "Kinh tế vi mô", 2, 3, "BB", 45, 0),
            mk("KT104H", "Kinh tế vĩ mô", 2, 3, "BB", 45, 0),
            mk("KT106H", "Quản trị học", 2, 3, "BB", 45, 0),
            mk("KL369",  "Luật kinh tế", 2, 2, "BB", 30, 0),
            mk("KT108H", "Nguyên lý kế toán", 2, 3, "BB", 45, 0),
            mk("KT107H", "Marketing căn bản", 2, 3, "BB", 45, 0),
            mk("KT428",  "Kỹ thuật đàm phán", 2, 2, "BB", 25, 10),
            mk("KT331H", "Phân tích hoạt động kinh doanh", 2, 3, "BB", 45, 0),
            mk("KT381",  "Kinh tế du lịch", 2, 3, "BB", 35, 20),
            mk("KT479",  "Phương pháp nghiên cứu trong kinh doanh", 2, 3, "BB", 30, 30, "KT103H, KT107H"),
            mk("KT139",  "Thống kê du lịch", 2, 2, "BB", 15, 30),
            mk("KT330H", "Khởi sự doanh nghiệp", 2, 3, "BB", 45, 0),

            mk("KT206",  "Đạo đức trong kinh doanh và văn hóa doanh nghiệp", 2, 2, "TC", 30, 0, "", "", "TC_CSN_8"),
            mk("KT304H", "Hệ thống thông tin kinh tế toàn cầu", 2, 2, "TC", 30, 0, "", "", "TC_CSN_8"),
            mk("KT431E", "Hành vi tổ chức", 2, 2, "TC", 30, 0, "", "", "TC_CSN_8"),
            mk("KT287E", "Quản trị liên văn hóa", 2, 2, "TC", 30, 0, "", "", "TC_CSN_8"),
            mk("KT346",  "Quản trị chiến lược", 2, 3, "TC", 45, 0, "", "", "TC_CSN_8"),
            mk("KT330",  "Thuế", 2, 3, "TC", 45, 0, "", "", "TC_CSN_8"),
            mk("KT110H", "Thống kê trong kinh doanh", 2, 3, "TC", 45, 0, "", "", "TC_CSN_8")
        ];

        const cn = [
            mk("KT397",  "Marketing du lịch", 3, 3, "BB", 30, 30, "KT107H"),
            mk("KT200",  "Digital Marketing", 3, 2, "BB", 30, 0, "KT107H"),
            mk("KT380E", "Kinh tế du lịch và môi trường", 3, 2, "BB", 30, 0),
            mk("KT481",  "Phương pháp phân tích trong nghiên cứu du lịch", 3, 3, "BB", 20, 50, "KT479"),
            mk("KT469",  "Seminar Quản trị dịch vụ du lịch và lữ hành", 3, 2, "BB", 10, 40, "KT381, KT352"),
            mk("KT352",  "Quản trị du lịch và dịch vụ", 3, 3, "BB", 30, 30),
            mk("KT211",  "Quản trị kinh doanh lữ hành", 3, 3, "BB", 30, 30),
            mk("KT212",  "Quản trị kinh doanh lưu trú", 3, 3, "BB", 30, 30),
            mk("KT213",  "Quản trị kinh doanh nhà hàng", 3, 3, "BB", 30, 30),
            mk("KT483",  "Tổ chức sự kiện và lễ hội", 3, 3, "BB", 30, 30),
            mk("KT473",  "Thực tập lĩnh vực khách sạn và nhà hàng", 3, 2, "BB", 0, 60, "KT212, KT213"),
            mk("KT474",  "Thực tập lĩnh vực lữ hành", 3, 2, "BB", 0, 60, "KT211"),
            mk("KT215",  "Marketing địa phương", 3, 2, "BB", 15, 30),
            mk("KT137",  "Anh Văn chuyên ngành du lịch", 3, 3, "BB", 45, 0),
            mk("KT495",  "Hành vi khách du lịch", 3, 3, "BB", 30, 30),
            mk("KT147",  "Thực tập hướng dẫn du lịch", 3, 2, "BB", 0, 60, "KT211"),
            mk("KT497",  "Quản lý điểm đến du lịch", 3, 3, "BB", 15, 60),
            /* Khối kiến thức bổ trợ (8 TC bắt buộc) */
            mk("KT022",  "Kỹ năng giao tiếp", 3, 2, "BB", 30, 0),
            mk("KT119",  "Phương pháp tư duy và kỹ năng giải quyết vấn đề", 3, 2, "BB", 30, 0),
            mk("KT123E", "Quản trị sự thay đổi", 3, 2, "BB", 30, 0),
            mk("KT124",  "Thực hành xây dựng nhóm", 3, 2, "BB", 10, 40),

            /* Tự chọn chuyên ngành (chọn 9 TC) */
            mk("KT313H", "Pháp luật về các hiệp định thương mại", 3, 2, "TC", 30, 0, "", "", "TC_CN_9"),
            mk("FL301H", "Tiếng Anh văn phòng", 3, 2, "TC", 30, 0, "", "", "TC_CN_9"),
            mk("FL302H", "Tiếng Anh kinh doanh", 3, 2, "TC", 30, 0, "", "", "TC_CN_9"),
            mk("KT208E", "Quản trị hệ thống thông tin doanh nghiệp", 3, 2, "TC", 30, 0, "", "", "TC_CN_9"),
            mk("KT361",  "Quản trị thương hiệu", 3, 3, "TC", 45, 0, "", "", "TC_CN_9"),
            mk("KT115H", "Quản trị nguồn nhân lực", 3, 3, "TC", 45, 0, "", "", "TC_CN_9"),

            /* Luận văn / Khóa luận tốt nghiệp (chọn 10 TC) */
            mk("KT402H", "Luận văn tốt nghiệp - QTDVDLLH", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("KT292H", "Tiểu luận tốt nghiệp - QTDVDLLH", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),
            mk("KT420E", "Dự báo kinh tế", 3, 3, "TC", 45, 0, "", "", "TC_TN"),
            mk("KT308",  "Quản trị tài chính", 3, 3, "TC", 45, 0, "", "", "TC_TN"),
            mk("KT358",  "Quản trị quan hệ khách hàng", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KT230",  "Quản trị chuỗi cung ứng", 3, 2, "TC", 30, 0, "", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* ---------- Chương trình ngành Kinh doanh quốc tế CTCLC (7340120C): 163 TC ----------
       Khối 0: TATC 17 TC; Khối 1: 31 TC (BB 26, TC 5); Khối 2: 35 TC (BB 29, TC 6); Khối 3: 80 TC (BB 65, TC 15). */
    function buildKinhDoanhQuocTeCLC(cohortNum) {
        const dc = generalEducationCLC(cohortNum);

        const cs = [
            mk("KT101H",  "Toán kinh tế", 2, 3, "BB", 45, 0),
            mk("KT102H",  "Anh văn chuyên ngành kinh doanh quốc tế", 2, 3, "BB", 45, 0),
            mk("KT103H",  "Kinh tế vi mô", 2, 3, "BB", 45, 0),
            mk("KT104H",  "Kinh tế vĩ mô", 2, 3, "BB", 45, 0),
            mk("KL369",   "Luật kinh tế", 2, 2, "BB", 30, 0),
            mk("KT103",   "Quản trị học", 2, 3, "BB", 45, 0),
            mk("KT107H",  "Marketing căn bản", 2, 3, "BB", 45, 0),
            mk("KT108H",  "Nguyên lý kế toán", 2, 3, "BB", 45, 0),
            mk("KT110H",  "Thống kê trong kinh doanh", 2, 3, "BB", 45, 0),
            mk("KT111HE", "Kinh tế quốc tế", 2, 3, "BB", 45, 0, "KT103H, KT104H"),

            mk("KT111",   "Tài chính - Tiền tệ", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT330",   "Thuế", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT205",   "Quy hoạch tuyến tính", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT115H",  "Quản trị nguồn nhân lực", 2, 3, "TC", 45, 0, "", "", "TC_CSN"),
            mk("KT151H",  "Ứng dụng AI và IoT trong kinh tế và kinh doanh", 2, 3, "TC", 15, 60, "", "", "TC_CSN")
        ];

        const cn = [
            mk("KT301H",  "Đầu tư trực tiếp nước ngoài, thương mại và địa lý", 3, 3, "BB", 45, 0, "KT111HE"),
            mk("KT135",   "Thương mại điện tử", 3, 3, "BB", 45, 0),
            mk("KT306H",  "Pháp luật về hợp đồng thương mại quốc tế", 3, 2, "BB", 30, 0),
            mk("KT300HE", "Kinh tế đối ngoại", 3, 2, "BB", 30, 0),
            mk("KT309H",  "Chiến lược kinh doanh quốc tế", 3, 3, "BB", 30, 30),
            mk("KT191H",  "Logistics và quản lý chuỗi cung ứng", 3, 3, "BB", 45, 0),
            mk("KT314H",  "Thanh toán quốc tế", 3, 3, "BB", 45, 0),
            mk("KT316H",  "Quản trị đa văn hóa", 3, 3, "BB", 45, 0),
            mk("KT318H",  "Quản trị tài chính trong công ty đa quốc gia", 3, 3, "BB", 45, 0),
            mk("KT336H",  "Nghiệp vụ ngoại thương", 3, 3, "BB", 45, 0),
            mk("KT479H",  "Phương pháp nghiên cứu trong kinh doanh", 3, 3, "BB", 30, 30, "KT110H"),
            mk("KT149H",  "Phân tích dữ liệu trong kinh tế và kinh doanh", 3, 3, "BB", 45, 0),
            mk("KT150H",  "Chuyển đổi số trong kinh tế và kinh doanh", 3, 3, "BB", 45, 0),
            mk("KT109H",  "Đạo đức trong kinh doanh", 3, 3, "BB", 45, 0),
            mk("KT193H",  "Seminar Kinh doanh quốc tế", 3, 1, "BB", 0, 30),
            mk("KT195H",  "Thực tập nghiệp vụ thanh toán quốc tế", 3, 1, "BB", 0, 30, "KT314H"),
            mk("KT196H",  "Thực tập nghiệp vụ ngoại thương", 3, 1, "BB", 0, 30),
            mk("KT197H",  "Thực tập logistics", 3, 2, "BB", 0, 60),
            mk("KT198H",  "Thực tập chiến lược kinh doanh quốc tế", 3, 2, "BB", 0, 60),
            mk("KT147H",  "Kinh tế lượng", 3, 2, "BB", 30, 0, "KT110H"),
            mk("KT501H",  "Luận văn tốt nghiệp kinh doanh quốc tế", 3, 10, "BB", 0, 300, "MIN_105"),
            /* Khối kiến thức bổ trợ (6 TC bắt buộc) */
            mk("KT120H",  "Kỹ năng làm việc nhóm và giải quyết vấn đề", 3, 2, "BB", 30, 0),
            mk("KT121H",  "Kỹ năng đàm phán và ứng tuyển", 3, 2, "BB", 30, 0),
            mk("KT122H",  "Kỹ năng lãnh đạo", 3, 2, "BB", 30, 0),

            /* Tự chọn chuyên ngành (chọn 15 TC) */
            mk("KT322H",  "Thẩm định dự án", 3, 2, "TC", 30, 0, "", "", "TC_CN_15"),
            mk("KT323H",  "Kế toán quản trị", 3, 3, "TC", 45, 0, "", "", "TC_CN_15"),
            mk("KT360",   "Quản trị sản xuất", 3, 3, "TC", 45, 0, "", "", "TC_CN_15"),
            mk("KT325H",  "Nghiên cứu Marketing", 3, 3, "TC", 45, 0, "", "", "TC_CN_15"),
            mk("KT258H",  "Quản trị đổi mới, cải tiến các công ty đa quốc gia", 3, 3, "TC", 45, 0, "", "", "TC_CN_15"),
            mk("KT194H",  "Kinh doanh và chuỗi giá trị toàn cầu", 3, 3, "TC", 45, 0, "", "", "TC_CN_15"),
            mk("KT329H",  "Marketing quốc tế", 3, 3, "TC", 45, 0, "", "", "TC_CN_15"),
            mk("KT330H",  "Khởi sự doanh nghiệp", 3, 3, "TC", 45, 0, "", "", "TC_CN_15"),
            mk("KT332H",  "Hành vi tổ chức", 3, 3, "TC", 45, 0, "", "", "TC_CN_15"),
            mk("KT207",   "Mô phỏng tình huống trong kinh doanh", 3, 3, "TC", 45, 0, "", "", "TC_CN_15")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* ---------- Chương trình ngành Công nghệ tài chính (7340205): 141 TC ----------
       Đại cương: 47 TC (BB 32, TC 15); Cơ sở ngành: 41 TC (BB 37, TC 4); Chuyên ngành: 53 TC (BB 37, TC 16). */
    function buildCongNgheTaiChinh(cohortNum) {
        const dc = generalEducation(cohortNum).map(c => {
            if (c.code === "CT003") return { ...c, name: "Năng lực số ứng dụng" };
            if (c.code === "CT004") return { ...c, name: "Thực hành Năng lực số ứng dụng" };
            return c;
        });
        const lawCode = cohortNum >= 52 ? "KL010E" : "KL001E";

        const cs = [
            mk("KT101",  "Kinh tế vi mô 1", 2, 3, "BB", 45, 0),
            mk("KT102",  "Kinh tế vĩ mô 1", 2, 3, "BB", 45, 0, "KT101"),
            mk("CT031",  "Lập trình căn bản với Python", 2, 3, "BB", 30, 30),
            mk("KT108",  "Nguyên lý thống kê kinh tế", 2, 3, "BB", 45, 0),
            mk("KT257",  "Phương pháp nghiên cứu trong tài chính", 2, 2, "BB", 30, 0),
            mk("KT111",  "Tài chính - Tiền tệ", 2, 3, "BB", 45, 0),
            mk("KT106",  "Nguyên lý kế toán", 2, 3, "BB", 45, 0),
            mk("CT033",  "Cơ sở dữ liệu cho tài chính", 2, 3, "BB", 30, 30, "CT003, CT004"),
            mk("TN080",  "Toán tài chính", 2, 3, "BB", 45, 0),
            mk("KT190",  "Anh văn chuyên ngành Tài chính - Ngân hàng", 2, 3, "BB", 45, 0),
            mk("KT180",  "Tài chính số", 2, 3, "BB", 45, 0, "KT111"),
            mk("KL099",  "Pháp luật trong lĩnh vực công nghệ tài chính", 2, 2, "BB", 30, 0, lawCode),
            mk("CT032",  "Khai phá dữ liệu và hệ thống kho dữ liệu tài chính", 2, 3, "BB", 30, 30),

            mk("KT119",  "Phương pháp tư duy và kỹ năng giải quyết vấn đề", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            mk("KT179",  "Quản trị, trách nhiệm và đạo đức trong tài chính", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            mk("CT034",  "An toàn thông tin trong tài chính", 2, 2, "TC", 20, 20, "", "", "TC_CSN_4"),
            mk("KT181",  "Kinh tế số", 2, 2, "TC", 30, 0, "KT101", "", "TC_CSN_4"),
            mk("KT429E", "Hành vi khách hàng", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            mk("KT337",  "Thương mại điện tử", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4")
        ];

        const cn = [
            mk("KT182",  "Hệ thống thanh toán số", 3, 3, "BB", 45, 0),
            mk("KT308",  "Quản trị tài chính", 3, 3, "BB", 45, 0),
            mk("KT156",  "Phân tích dữ liệu", 3, 3, "BB", 30, 30),
            mk("KT330",  "Thuế", 3, 3, "BB", 45, 0),
            mk("CT035",  "Phân tích và thiết kế hệ thống thông tin tài chính", 3, 3, "BB", 30, 30),
            mk("KT183",  "Tài chính khởi nghiệp", 3, 2, "BB", 30, 0, "KT308"),
            mk("CT036",  "Ứng dụng Blockchain cho tài chính", 3, 3, "BB", 30, 30),
            mk("CT037",  "Trí tuệ nhân tạo ứng dụng trong tài chính", 3, 3, "BB", 30, 30),
            mk("CT038",  "Phát triển ứng dụng tài chính số", 3, 3, "BB", 30, 30),
            mk("KT184",  "Quản lý dự án công nghệ tài chính", 3, 3, "BB", 45, 0),
            mk("KT309E", "Tài chính quốc tế", 3, 3, "BB", 45, 0),
            mk("CT039",  "Niên luận ngành công nghệ tài chính", 3, 2, "BB", 0, 60),
            mk("KT185",  "Đầu tư và xây dựng danh mục", 3, 3, "BB", 30, 30, "CT031"),

            mk("KT359",  "Quản trị rủi ro tài chính", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),
            mk("KT269",  "Định giá tài sản", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),
            mk("KT186",  "Tài chính cá nhân", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),
            mk("CT040",  "Xử lý ngôn ngữ tự nhiên và khai thác văn bản tài chính", 3, 3, "TC", 30, 30, "CT037", "", "TC_CN_6"),
            mk("CT041",  "Phân tích dữ liệu nâng cao", 3, 3, "TC", 30, 30, "", "", "TC_CN_6"),
            mk("KT341",  "Kế toán tài chính 1", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),
            mk("KT459",  "Nghiệp vụ ngân hàng cá nhân", 3, 3, "TC", 45, 0, "KT111", "", "TC_CN_6"),
            mk("KT460",  "Nghiệp vụ ngân hàng doanh nghiệp", 3, 3, "TC", 45, 0, "KT111", "", "TC_CN_6"),
            mk("KT354",  "Quản trị ngân hàng", 3, 3, "TC", 45, 0, "", "", "TC_CN_6"),

            mk("KT500",  "Luận văn tốt nghiệp - CNTC", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("KT501E", "Tiểu luận tốt nghiệp - CNTC", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),
            mk("KT420E", "Dự báo kinh tế", 3, 3, "TC", 45, 0, "KT102", "", "TC_TN"),
            mk("CT042",  "Hệ thống gợi ý và cá nhân hóa dịch vụ tài chính", 3, 3, "TC", 30, 30, "", "", "TC_TN"),
            mk("KT393",  "Phân tích hoạt động kinh doanh", 3, 3, "TC", 45, 0, "KT106", "", "TC_TN"),
            mk("KT266E", "Sáp nhập và mua lại doanh nghiệp", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KT468",  "Quản trị vốn luân chuyển", 3, 2, "TC", 30, 0, "KT308", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }


    function buildKinhDoanhNongNghiep(cohortNum) {
        const dc = generalEducation(cohortNum);

        const cs = [
            mk("KT101",  "Kinh tế vi mô 1", 2, 3, "BB", 45, 0),
            mk("KT102",  "Kinh tế vĩ mô 1", 2, 3, "BB", 45, 0, "KT101"),
            mk("KT471",  "Thống kê trong kinh tế và kinh doanh", 2, 3, "BB", 45, 0, "TN010"),
            mk("HG151",  "Phương pháp nghiên cứu khoa học - KDNN", 2, 3, "BB", 30, 30, "KT471"),
            mk("KL215",  "Luật thương mại", 2, 3, "BB", 45, 0),
            mk("HG105",  "Sản xuất và kinh doanh trong trồng trọt", 2, 2, "BB", 20, 20),
            mk("HG106",  "Sản xuất và kinh doanh trong chăn nuôi", 2, 2, "BB", 20, 20),
            mk("HG107",  "Sản xuất và kinh doanh trong thủy sản", 2, 2, "BB", 20, 20),
            mk("KT103",  "Quản trị học", 2, 3, "BB", 45, 0),
            mk("KT104", "Marketing căn bản", 2, 3, "BB", 30, 30),
                mk("KT106", "Nguyên lý kế toán", 2, 3, "BB", 45, 0),
            mk("HG152",  "Thực tập cơ sở ngành Kinh doanh nông nghiệp", 2, 2, "BB", 10, 40, "MIN_70"),

            mk("KT318",  "Kinh tế nông nghiệp", 2, 3, "TC", 45, 0, "KT101", "", "TC_CSN_3"),
            mk("PD327",  "Kinh tế phát triển nông thôn", 2, 3, "TC", 35, 20, "KT102", "", "TC_CSN_3"),

            mk("KT113",  "Kinh tế lượng", 2, 3, "BB", 45, 0, "KT471"),
            mk("HG255",  "Công nghệ bảo quản và chế biến nông-lâm-thủy sản", 2, 3, "BB", 30, 30)
        ];

        const cn = [
            mk("KT411",  "Phân tích chính sách nông nghiệp", 3, 3, "BB", 45, 0),
            mk("HG251",  "Tổ chức sản xuất và kinh doanh nông nghiệp", 3, 3, "BB", 30, 30),
            mk("HG252",  "Thương mại nông nghiệp", 3, 3, "BB", 30, 30),
            mk("HG253E", "Anh văn chuyên ngành Kinh doanh nông nghiệp", 3, 2, "BB", 30, 0),
            mk("HG108",  "Tiêu chuẩn thị trường nông sản", 3, 3, "BB", 45, 0),
            mk("KT393",  "Phân tích hoạt động kinh doanh", 3, 3, "BB", 45, 0, "KT106"),
            mk("HG254",  "Xây dựng và quản lý dự án kinh doanh", 3, 2, "BB", 25, 10),
            mk("KT243",  "Quản trị rủi ro trong thị trường nông sản", 3, 2, "BB", 30, 0),
            mk("HG201E", "Khởi sự doanh nghiệp nông nghiệp", 3, 2, "BB", 20, 20),
            mk("HG256E", "Quản trị và điều hành các tổ chức kinh tế hợp tác", 3, 2, "BB", 25, 10),
            mk("KT428",  "Kỹ thuật đàm phán", 3, 2, "BB", 25, 10),
            mk("HG257",  "Thực tập chuyên ngành - KDNN", 3, 2, "BB", 0, 60, "MIN_90"),

            mk("KT206E", "Đạo đức trong kinh doanh và văn hóa doanh nghiệp", 3, 2, "TC", 30, 0, "", "", "TC_CN_14"),
            mk("KT337",  "Thương mại điện tử", 3, 2, "TC", 30, 0, "", "", "TC_CN_14"),
            mk("PD321",  "Phân tích chuỗi cung ứng và chuỗi giá trị sản phẩm", 3, 3, "TC", 30, 30, "KT101", "", "TC_CN_14"),
            mk("HG109",  "Nghiệp vụ xuất nhập khẩu nông sản", 3, 3, "TC", 30, 30, "", "", "TC_CN_14"),
            mk("KT207",  "Mô phỏng tình huống trong kinh doanh", 3, 3, "TC", 45, 0, "KT103, KT104, KT106", "", "TC_CN_14"),
            mk("KT361",  "Quản trị thương hiệu", 3, 3, "TC", 45, 0, "", "", "TC_CN_14"),
            mk("KT308",  "Quản trị tài chính", 3, 3, "TC", 45, 0, "", "", "TC_CN_14"),
            mk("KT362",  "Quản trị thương mại", 3, 3, "TC", 45, 0, "KT104", "", "TC_CN_14"),
            mk("NS264E", "Nông nghiệp công nghệ cao", 3, 2, "TC", 25, 10, "", "", "TC_CN_14"),

            mk("HG351",  "Luận văn tốt nghiệp - KDNN", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("HG352",  "Tiểu luận tốt nghiệp - KDNN", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),
            mk("KT420E", "Dự báo kinh tế", 3, 3, "TC", 45, 0, "KT471", "", "TC_TN"),
            mk("KT358E", "Quản trị quan hệ khách hàng", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("NS409",  "Quản lý và kiểm soát chất lượng sản phẩm", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("HG354E", "Chuyên đề tổng hợp Kinh doanh nông nghiệp", 3, 2, "TC", 0, 60, "MIN_105", "", "TC_TN"),
            mk("HG153",  "Thực tập tốt nghiệp", 3, 3, "TC", 0, 90, "", "", "TC_TN"),
            mk("KT360E", "Quản trị sản xuất", 3, 3, "TC", 45, 0, "", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }
    /* ---------- 6. Đăng ký đơn vị ---------- */
    CTDT.registerUnit({
        name: "Trường Kinh tế",

        cohorts: {
            K51: { majors: MAJORS_K51 },
            K52: { majors: MAJORS_K52 }
        },

        curricula: {
            "7310101":  { cohorts: ["K51", "K52"], build: buildKinhTe },
            "7340201":  { cohorts: ["K51", "K52"], build: buildTaiChinhNganHang },
            "7340201C": { cohorts: ["K51", "K52"], build: buildTaiChinhNganHangCLC },
            "7340301":  { cohorts: ["K51", "K52"], build: buildKeToan },
            "7340101":  { cohorts: ["K51", "K52"], build: buildQuanTriKinhDoanh },
            "7340101C": { cohorts: ["K51", "K52"], build: buildQuanTriKinhDoanhCLC },
            "7340120":  { cohorts: ["K51", "K52"], build: buildKinhDoanhQuocTe },
            "7340121":  { cohorts: ["K51", "K52"], build: buildKinhDoanhThuongMai },
            "7340122":  { cohorts: ["K51", "K52"], build: buildThuongMaiDienTu },
            "7340115":  { cohorts: ["K51", "K52"], build: buildMarketing },
            "7340302":  { cohorts: ["K51", "K52"], build: buildKiemToan },
            "7620114":  { cohorts: ["K52"], build: buildKinhDoanhNongNghiep },
            "7620115":  { cohorts: ["K51", "K52"], build: buildKinhTeNongNghiep },
            "7340120C": { cohorts: ["K51", "K52"], build: buildKinhDoanhQuocTeCLC },
            "7810103":  { cohorts: ["K51", "K52"], build: buildQuanTriDuLich },
            "7810103C": { cohorts: ["K51", "K52"], build: buildQuanTriDuLichCLC },
            "7850102":  { cohorts: ["K51", "K52"], build: buildKinhTeTaiNguyenThienNhien },
            "7340205":  { cohorts: ["K51", "K52"], build: buildCongNgheTaiChinh },
        },

        curriculumOfMajor: {
            "7310101":  "7310101",  // Kinh tế
            "7340201":  "7340201",  // Tài chính - Ngân hàng
            "7340201C": "7340201C", // Tài chính - Ngân hàng (CTCLC)
            "7340301":  "7340301",  // Kế toán
            "7340301S": "7340301",   // Kế toán - học tại Khu Sóc Trăng
            "7340101":  "7340101",  // Quản trị kinh doanh
            "7340101H": "7340101",  // Quản trị kinh doanh - học tại Cơ sở Hậu Giang
            "7340101C": "7340101C", // Quản trị kinh doanh (CTCLC)
            "7340120":  "7340120",  // Kinh doanh quốc tế
            "7340121":  "7340121",  // Kinh doanh thương mại
            "7340122":  "7340122",  // Thương mại điện tử
            "7340115":  "7340115",  // Marketing
            "7340302":  "7340302",  // Kiểm toán
            "7620114": "7620114", // Kinh doanh nông nghiệp
            "7620115":  "7620115",  // Kinh tế nông nghiệp
            "7620115H": "7620115",  // Kinh tế nông nghiệp - học tại Cơ sở Hậu Giang
            "7340120C": "7340120C", // Kinh doanh quốc tế (CTCLC)
            "7810103":  "7810103",  // Quản trị dịch vụ du lịch và lữ hành
            "7810103C": "7810103C", // Quản trị dịch vụ du lịch và lữ hành (CTCLC)
            "7850102":  "7850102",  // Kinh tế tài nguyên thiên nhiên
            "7340205":  "7340205",  // Công nghệ tài chính
        }
    });
})();