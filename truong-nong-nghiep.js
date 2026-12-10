/* =====================================================================
   CHƯƠNG TRÌNH ĐÀO TẠO — TRƯỜNG NÔNG NGHIỆP (K51 & K52)
   Ban hành theo Quyết định số 3268/QĐ-ĐHCT ngày 23/6/2026
   Đại trà:
     - 7620103     Khoa học đất - Quản lý đất và công nghệ phân bón (161 TC)
     - 7620110     Khoa học cây trồng (161 TC)
     - 7620110_CNC Khoa học cây trồng - Nông nghiệp công nghệ cao (161 TC)
     - 7620109     Nông học (161 TC)
     - 7620113     Công nghệ rau hoa quả và cảnh quan (161 TC)
     - 7620112     Bảo vệ thực vật (161 TC)
     - 7620105     Chăn nuôi (161 TC)
     - 7640101     Thú y (173 TC)
     - 7420203     Sinh học ứng dụng (161 TC)
   Chất lượng cao:
     - 7620112C    Bảo vệ thực vật (CTCLC) (168 TC - chỉ K52)
     - 7640101C    Thú y (CTCLC) (173 TC - K51 & K52)
   Phải được nạp SAU common.js.
   ===================================================================== */
(function () {
    if (!window.CTDT) return;
    const { mk, ELECTIVE_CAPS, generalEducation, generalEducationCLC } = window.CTDT;

    /* Khai báo các nhóm tự chọn riêng của Trường Nông nghiệp (tiền tố NN_) */
    Object.assign(ELECTIVE_CAPS, {
        NN_CSN_2:  { max: 2,  label: "Tự chọn Cơ sở ngành (tối đa 2 TC)" },
        NN_CSN_4:  { max: 4,  label: "Tự chọn Cơ sở ngành (tối đa 4 TC)" },
        NN_CSN_6:  { max: 6,  label: "Tự chọn Cơ sở ngành (tối đa 6 TC)" },
        NN_CSN_8:  { max: 8,  label: "Tự chọn Cơ sở ngành (tối đa 8 TC)" },
        NN_CSN_10: { max: 10, label: "Tự chọn Cơ sở ngành (tối đa 10 TC)" },
        NN_CSN_12: { max: 12, label: "Tự chọn Cơ sở ngành (tối đa 12 TC)" },
        NN_CSN_14: { max: 14, label: "Tự chọn Cơ sở ngành (tối đa 14 TC)" },
        NN_CSN_16: { max: 16, label: "Tự chọn Cơ sở ngành (tối đa 16 TC)" },
        NN_CN_2:   { max: 2,  label: "Tự chọn Chuyên ngành (tối đa 2 TC)" },
        NN_CN_4:   { max: 4,  label: "Tự chọn Chuyên ngành (tối đa 4 TC)" },
        NN_CN_6:   { max: 6,  label: "Tự chọn Chuyên ngành (tối đa 6 TC)" },
        NN_CN_8:   { max: 8,  label: "Tự chọn Chuyên ngành (tối đa 8 TC)" },
        NN_CN_10:  { max: 10, label: "Tự chọn Chuyên ngành (tối đa 10 TC)" },
        NN_CN_11:  { max: 11, label: "Tự chọn Chuyên ngành (tối đa 11 TC)" },
        NN_CN_12:  { max: 12, label: "Tự chọn Chuyên ngành (tối đa 12 TC)" },
        NN_CN_14:  { max: 14, label: "Tự chọn Chuyên ngành (tối đa 14 TC)" },
        NN_CN_15:  { max: 15, label: "Tự chọn Chuyên ngành (tối đa 15 TC)" },
        NN_TN_15:  { max: 15, label: "Tự chọn Tốt nghiệp / Thay thế (tối đa 15 TC)" },
        NN_CN_2A:  { max: 2,  label: "Tự chọn Chuyên ngành - Trồng trọt 1 (tối đa 2 TC)" },
        NN_CN_2B:  { max: 2,  label: "Tự chọn Chuyên ngành - Trồng trọt 2 (tối đa 2 TC)" },
        NN_CN_4A:  { max: 4,  label: "Tự chọn Chuyên ngành - Chăn nuôi (tối đa 4 TC)" },
        NN_CN_4B:  { max: 4,  label: "Tự chọn Chuyên ngành - Thủy sản (tối đa 4 TC)" },
        NN_CN_2_TT1: { max: 2, label: "Tự chọn Chuyên ngành - Thực tập 1 (tối đa 2 TC)" },
        NN_CN_2_NN:  { max: 2, label: "Tự chọn Chuyên ngành - Ngoại ngữ chuyên môn (tối đa 2 TC)" },
        NN_CN_5A:    { max: 5, label: "Tự chọn Chuyên ngành - Thực tập 2 (tối đa 5 TC)" },
        NN_CN_5B:    { max: 5, label: "Tự chọn Chuyên ngành - Thực tập 3 (tối đa 5 TC)" },
        NN_CSN_2A:    { max: 2, label: "Tự chọn Cơ sở ngành - Nhóm 1 (tối đa 2 TC)" },
        NN_CSN_2B:    { max: 2, label: "Tự chọn Cơ sở ngành - Nhóm 2 (tối đa 2 TC)" },
        NN_CSN_2C:    { max: 2, label: "Tự chọn Cơ sở ngành - Nhóm 3 (tối đa 2 TC)" },
        NN_CN_2_TT1:  { max: 2, label: "Tự chọn Chuyên ngành - Thực tập 1 (tối đa 2 TC)" },
        NN_CN_5A:     { max: 5, label: "Tự chọn Chuyên ngành - Thực tập 2 (tối đa 5 TC)" },
        NN_CN_5B:     { max: 5, label: "Tự chọn Chuyên ngành - Thực tập 3 (tối đa 5 TC)" },
        NN_CN_2_DUOC: { max: 2, label: "Tự chọn Chuyên ngành - Dược thú y (tối đa 2 TC)" },
        NN_CN_4_MSK:  { max: 4, label: "Tự chọn Chuyên ngành - Một sức khỏe & Thủy sản (tối đa 4 TC)" },
        NN_CN_4_CN:   { max: 4, label: "Tự chọn Chuyên ngành - Chăn nuôi & Quản trị (tối đa 4 TC)" },
    });

    /* ------------------------------------------------------------------
       Tiện ích
       row = [mã, tên, số TC, LT, TH, tiên quyết, song hành]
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

    const NN_PREREQ = {
        XH024: "XH023", XH025: "XH024", XH031: "XH025", XH032: "XH031", XH033: "XH032",
        FL002: "FL001", FL003: "FL002", FL007: "FL003", FL008: "FL007", FL009: "FL008"
    };
    function nn10(n) {
        return generalEducation(n)
            .filter(c => c.capGroup === "NN_10")
            .map(c => ({ ...c, prereq: NN_PREREQ[c.code] || "", coreq: "" }));
    }

    function av17(n) { return generalEducationCLC(n).filter(c => c.block === 0); }

    function nls() {
        return rows(1, null, [
            ["CT003", "Năng lực số ứng dụng (*)", 1, 15, 0],
            ["CT004", "Thực hành Năng lực số ứng dụng (*)", 2, 0, 60, "", "CT003"]
        ]);
    }

    function ml(block) {
        return rows(block, null, [
            ["ML014", "Triết học Mác - Lênin", 3, 45, 0],
            ["ML016", "Kinh tế chính trị Mác - Lênin", 2, 30, 0, "ML014"],
            ["ML018", "Chủ nghĩa xã hội khoa học", 2, 30, 0, "ML016"],
            ["ML019", "Lịch sử Đảng Cộng sản Việt Nam", 2, 30, 0, "ML018"],
            ["ML021", "Tư tưởng Hồ Chí Minh", 2, 30, 0, "ML019"]
        ]);
    }

    const DC = {
        ML007:  ["ML007",  "Logic học đại cương", 2, 30, 0],
        XH028:  ["XH028",  "Xã hội học đại cương", 2, 30, 0],
        XH011:  ["XH011",  "Cơ sở văn hóa Việt Nam", 2, 30, 0],
        XH011E: ["XH011E", "Cơ sở văn hóa Việt Nam", 2, 30, 0],
        XH012:  ["XH012",  "Tiếng Việt thực hành", 2, 30, 0],
        XH014:  ["XH014",  "Văn bản và lưu trữ học đại cương", 2, 30, 0],
        XH014E: ["XH014E", "Văn bản và lưu trữ học đại cương", 2, 30, 0],
        KN001E: ["KN001E", "Kỹ năng mềm", 2, 20, 20],
        NN100:  ["NN100",  "Kỹ năng mềm", 2, 20, 20],
        KN002E: ["KN002E", "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20]
    };
    function tcDc(codes) { return rows(1, "TC_DC", codes.map(c => DC[c])); }

    /* =========================================================================
       1. KHOA HỌC ĐẤT (7620103) — 161 TC (ĐC: 48 | CSN: 44 | CN: 69)
       ========================================================================= */
    function buildKhoaHocDat(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011", "XH012", "XH014", "KN001E", "KN002E"]),
            ...rows(1, null, [
                ["TN025", "Sinh học đại cương A1", 2, 30, 0],
                ["TN027", "TT. Sinh học đại cương A1", 1, 0, 30, "", "TN025"],
                ["TN021", "Hóa vô cơ và hữu cơ đại cương", 2, 30, 0],
                ["TN022", "TT. Hóa vô cơ và hữu cơ đại cương", 1, 0, 30, "", "TN021"],
                ["TN014", "Cơ và nhiệt đại cương", 2, 30, 0],
                ["TN015", "TT. Cơ nhiệt đại cương", 1, 0, 30, "", "TN014"]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["NN123",  "Sinh hóa B", 2, 30, 0],
                ["NN124",  "TT. Sinh hóa", 1, 0, 30, "", "NN123"],
                ["NN129T", "Sinh lý thực vật B", 2, 30, 0],
                ["NN130T", "TT. Sinh lý thực vật", 1, 0, 30, "", "NN129T"],
                ["NN096",  "Nguồn gốc, phân loại và bản đồ đất", 3, 45, 0],
                ["NN097",  "TT. Nguồn gốc, phân loại và bản đồ đất", 1, 0, 30, "", "NN096"],
                ["NS381",  "Vi sinh vật trong nông nghiệp", 2, 20, 20],
                ["NN278",  "Hóa lý đất", 2, 30, 0],
                ["NN232",  "Phì nhiêu đất", 2, 30, 0],
                ["NN098",  "TT. Hóa lý và phì nhiêu đất", 2, 0, 60, "", "NN278, NN232"],
                ["CN340E", "Quản lý sản xuất công nghiệp", 3, 30, 30],
                ["NN200",  "Sinh thái đất", 2, 20, 20],
                ["NN376T", "Dinh dưỡng cây trồng", 2, 20, 20],
                ["NN143",  "Hóa bảo vệ thực vật B", 2, 20, 20],
                ["NN359",  "Bệnh cây trồng", 2, 20, 20],
                ["NS170T", "Thiết kế và thống kê thí nghiệm - KHĐ", 3, 30, 30]
            ]),
            ...rows(2, "NN_CSN_12", [
                ["NN486",  "Hệ sinh thái đất ngập nước", 2, 20, 20],
                ["NN378",  "IPM trong bảo vệ thực vật", 2, 20, 20],
                ["NN374",  "Côn trùng nông nghiệp", 2, 20, 20],
                ["NN377E", "Hệ thống canh tác", 2, 30, 0],
                ["NN371",  "Cây rau", 2, 20, 20],
                ["NN369",  "Cây lúa", 2, 20, 20],
                ["NN370",  "Cây màu", 2, 20, 20],
                ["NN361",  "Cây ăn trái", 2, 20, 20],
                ["NN362",  "Cây công nghiệp dài ngày", 2, 20, 20]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["NN384",   "Ô nhiễm đất đai", 2, 20, 20],
                ["NS299T",  "Suy thoái đất và biện pháp cải thiện", 3, 30, 30],
                ["NS211",   "Phân bón và khuyến cáo bón phân", 2, 20, 20],
                ["NS249",   "Đánh giá chất lượng đất", 2, 20, 20],
                ["NN491",   "Quan hệ đất - nước - cây trồng", 2, 15, 30],
                ["NS448",   "Thực tập thực tế - KHĐ", 3, 0, 90],
                ["NS262",   "Mô hình hóa trong sử dụng đất và phân bón", 2, 15, 30],
                ["NN539",   "Biến đổi khí hậu và sử dụng đất", 2, 20, 20],
                ["NS449E",  "Anh văn chuyên ngành khoa học đất", 3, 45, 0],
                ["NS450",   "Thực tập rèn nghề - KHĐ", 4, 0, 120],
                ["NN111ET", "Phương pháp nghiên cứu khoa học - nông nghiệp", 2, 15, 30],
                ["NS399",   "Ứng dụng vi sinh trong xử lý ô nhiễm hữu cơ", 2, 20, 20],
                ["NS257",   "Khảo nghiệm và kiểm định phân bón", 2, 20, 20],
                ["NS465",   "Công nghệ sản xuất phân bón vô cơ - lý thuyết", 3, 45, 0],
                ["NS466",   "Đồ án Công nghệ sản xuất phân bón vô cơ", 2, 0, 60, "", "NS465"],
                ["NN531",   "Phân hữu cơ vi sinh", 2, 10, 40],
                ["NS403",   "Ứng dụng công nghệ cao trong quản lý đất và bón phân", 2, 20, 20]
            ]),
            ...rows(3, "NN_CN_14", [
                ["NS272E", "Quy định trong sản xuất và kinh doanh phân bón", 2, 30, 0],
                ["NN326E", "Khuyến nông", 2, 20, 20],
                ["NN286E", "Nông nghiệp sạch và bền vững", 2, 20, 20],
                ["KT360",  "Quản trị sản xuất", 3, 45, 0],
                ["NN288",  "Viễn thám đại cương", 2, 20, 20],
                ["KT007E", "Kinh tế nông nghiệp và phát triển nông thôn", 2, 30, 0],
                ["NS405E", "Ứng dụng công nghệ cao trong quản lý nước cho cây trồng", 2, 20, 20],
                ["NN546E", "Đất Việt Nam và đất thế giới", 2, 30, 0],
                ["NS467",  "Đánh giá thích nghi đất cho cây trồng", 2, 30, 0],
                ["CN004",  "Khí tượng thủy văn", 2, 20, 20]
            ]),
            ...rows(3, "NN_TN_15", [
                ["NS519",  "Luận văn tốt nghiệp - KHĐ", 15, 0, 450, "MIN_125"],
                ["NS432",  "Tiểu luận tốt nghiệp - KHĐ", 6, 0, 180, "MIN_125"],
                ["NN507",  "Đánh giá và phân tích số liệu đất, phân và cây", 2, 20, 20],
                ["MT340E", "Quản lý tài nguyên nước", 2, 30, 0],
                ["NN245",  "Hệ thống thông tin địa lý - GIS", 2, 20, 20],
                ["NS227E", "Bảo vệ thực vật trong canh tác hữu cơ", 2, 30, 0],
                ["NS419",  "Thực hành cơ sở", 3, 0, 90],
                ["NS418E", "Xây dựng và đánh giá dự án nông nghiệp", 2, 30, 0],
                ["NS417E", "Quản lý dịch hại", 3, 45, 0],
                ["NS422",  "Quản lý sản xuất nông nghiệp", 3, 30, 30]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

    /* =========================================================================
       2. KHOA HỌC CÂY TRỒNG (7620110) — 161 TC (ĐC: 49 | CSN: 41 | CN: 71)
       ========================================================================= */
    function buildKhoaHocCayTrong(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(),
            ...rows(1, null, [
                ["NS147", "Nhập môn ngành Khoa học cây trồng", 2, 20, 20]
            ]),
            ...ml(1), ...kl(n),
            ...rows(1, null, [
                ["TN009E", "Toán cao cấp C", 2, 30, 0],
                ["TN021",  "Hóa vô cơ và hữu cơ đại cương", 2, 30, 0],
                ["TN022",  "TT. Hóa vô cơ và hữu cơ đại cương", 1, 0, 30, "", "TN021"],
                ["TN025",  "Sinh học đại cương A1", 2, 30, 0],
                ["TN027",  "TT. Sinh học đại cương A1", 1, 0, 30, "", "TN025"]
            ]),
            ...tcDc(["ML007", "XH028", "XH011", "XH012", "XH014", "KN001E", "KN002E"])
        ];
        const csn = [
            ...rows(2, null, [
                ["NN111ET", "Phương pháp nghiên cứu khoa học - Nông nghiệp", 2, 15, 30],
                ["NN184",   "Xác suất thống kê và phép thí nghiệm - KHCT", 3, 30, 30, "TN009E"],
                ["NN123",   "Sinh hóa B", 2, 30, 0],
                ["NN124",   "TT. Sinh hóa", 1, 0, 30, "", "NN123"],
                ["NN126E",  "Di truyền học đại cương", 2, 30, 0],
                ["NN127",   "TT. Di truyền học đại cương", 1, 0, 30, "", "NN126E"],
                ["CS111",   "Vi sinh học đại cương B", 2, 20, 20],
                ["NN129T",  "Sinh lý thực vật B", 2, 30, 0],
                ["NN130",   "TT. Sinh lý thực vật", 1, 0, 30, "", "NN129T"],
                ["SP169",   "Phân loại thực vật B", 2, 20, 20],
                ["CN097",   "Cơ khí nông nghiệp đại cương", 2, 30, 0],
                ["NN131",   "Thổ nhưỡng B", 2, 20, 20],
                ["NN529T",  "Phì nhiêu đất B", 2, 20, 20]
            ]),
            ...rows(2, "NN_CSN_2", [
                ["NN134E", "Anh văn chuyên môn - KHCT", 2, 30, 0],
                ["XH019",  "Pháp văn chuyên môn - KH&CN", 2, 30, 0]
            ]),
            ...rows(2, null, [
                ["NN450",   "Hệ thống tưới tiêu", 2, 20, 20],
                ["NN143",   "Hóa bảo vệ thực vật B", 2, 20, 20],
                ["NN185",   "Dinh dưỡng cây trồng", 3, 30, 30],
                ["NN373ET", "Chọn giống cây trồng", 2, 20, 20],
                ["NN374",   "Côn trùng nông nghiệp", 2, 20, 20],
                ["NN359",   "Bệnh cây trồng", 2, 20, 20]
            ]),
            ...rows(2, "NN_CSN_2A", [
                ["NS456",  "Sinh thái học cây trồng", 2, 20, 20],
                ["CN004",  "Khí tượng thủy văn", 2, 20, 20],
                ["NS297E", "Xây dựng và đánh giá dự án nông nghiệp", 2, 20, 20]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["NN186",   "Cây lúa", 3, 30, 30],
                ["NS457",   "Sản xuất và quản lý cây rau", 3, 45, 0],
                ["NS458",   "Thực hành Sản xuất và quản lý cây rau", 2, 0, 60, "", "NS457"],
                ["NS459",   "Sản xuất và quản lý cây ăn trái", 3, 45, 0],
                ["NS460",   "Thực hành Sản xuất và quản lý cây ăn trái", 2, 0, 60, "", "NS459"],
                ["NN362",   "Cây công nghiệp dài ngày", 2, 20, 20],
                ["NN363E",  "Cây công nghiệp ngắn ngày", 2, 20, 20],
                ["NN370",   "Cây màu", 2, 20, 20],
                ["NN377E",  "Hệ thống canh tác", 2, 30, 0],
                ["NS461",   "Nấm ăn và nấm dược liệu", 2, 20, 20],
                ["NS148",   "Thực tập cơ sở: Quản lý và sản xuất cây trồng", 2, 0, 60],
                ["NS149",   "TT. Cơ sở: Ứng dụng công nghệ cao trong Nông nghiệp", 3, 0, 90],
                ["NN195",   "Thực tập giáo trình - KHCT", 2, 0, 60, "NN186, NS458, NS460, NN362, NN363E, NN370"],
                ["NN358ET", "Bảo quản sau thu hoạch", 2, 20, 20],
                ["NN414",   "Cỏ dại", 2, 20, 20],
                ["NS195",   "Thực hành nghề nghiệp", 4, 0, 120],
                ["NN477",   "Cây dược liệu", 2, 15, 30],
                ["NN326E",  "Khuyến nông", 2, 20, 20],
                ["NN389E",  "Sản xuất cây trồng quy mô trang trại", 2, 30, 0],
                ["NN390E",  "Thực hành nông nghiệp tốt (GAP)", 2, 20, 20],
                ["NS268E",  "Quản lý Cây trồng tổng hợp (ICM)", 2, 20, 20]
            ]),
            ...rows(3, "NN_CN_8", [
                ["TN340E",  "Nuôi cấy mô Thực vật", 2, 20, 20],
                ["NN372",   "Cây thức ăn gia súc", 2, 20, 20],
                ["NN286E",  "Nông nghiệp sạch và bền vững", 2, 20, 20],
                ["NS407ET", "Ánh sáng nhân tạo ứng dụng trong nông nghiệp", 2, 30, 0],
                ["NS416",   "Trồng cây không sử dụng đất", 2, 20, 20],
                ["NS150T",  "Nông nghiệp đô thị", 2, 20, 20],
                ["NS151",   "Vi sinh vật liên kết thực vật", 2, 20, 20],
                ["NS144",   "Kỹ thuật canh tác cây trồng giảm phát thải", 2, 20, 20],
                ["NS152",   "Kỹ thuật canh tác cây trồng trong nông nghiệp hữu cơ", 2, 20, 20],
                ["NS153",   "Ứng dụng công nghệ thông tin và truyền thông trong quản lý và sản xuất nông nghiệp", 2, 20, 20],
                ["NS154",   "Canh tác cây thủy sinh", 2, 20, 20]
            ]),
            ...rows(3, "NN_TN_15", [
                ["NS516",  "Luận văn tốt nghiệp - KHCT", 15, 0, 450, "MIN_120"],
                ["NS429",  "Tiểu luận tốt nghiệp - KHCT", 6, 0, 180, "MIN_120"],
                ["NS266",  "Phương pháp đánh giá tác động môi trường trong canh tác cây trồng", 2, 20, 20],
                ["NS264E", "Nông nghiệp công nghệ cao", 2, 25, 10],
                ["NS265",  "Phương pháp chuyển giao công nghệ trong nông nghiệp", 2, 20, 20],
                ["NN378",  "IPM trong bảo vệ thực vật", 2, 20, 20],
                ["NS383",  "Công nghệ sinh học thực vật", 2, 20, 20],
                ["PD316",  "Quản trị doanh nghiệp nông thôn", 2, 25, 10],
                ["NN518",  "Kỹ thuật trồng hoa và cây cảnh", 3, 30, 30]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

    /* =========================================================================
       3. KHOA HỌC CÂY TRỒNG - NÔNG NGHIỆP CÔNG NGHỆ CAO (7620110_CNC) — 161 TC
          (ĐC: 47 | CSN: 43 | CN: 71)
       ========================================================================= */
    function buildNongNghiepCNC(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011E", "XH012", "XH014", "KN001E", "KN002E"]),
            ...rows(1, null, [
                ["TN025",  "Sinh học đại cương A1", 2, 30, 0],
                ["TN027",  "TT. Sinh học đại cương A1", 1, 0, 30, "", "TN025"],
                ["TN009E", "Toán cao cấp C", 2, 30, 0],
                ["TN021",  "Hóa vô cơ và hữu cơ đại cương", 2, 30, 0],
                ["TN022",  "TT. Hóa vô cơ và hữu cơ đại cương", 1, 0, 30, "", "TN021"]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["NS147",   "Nhập môn ngành Khoa học cây trồng", 2, 20, 20],
                ["NN230",   "Thổ nhưỡng A", 3, 30, 30],
                ["NN542",   "Phì nhiêu đất", 3, 30, 30],
                ["NN376T",  "Dinh dưỡng cây trồng", 2, 20, 20],
                ["NN373E",  "Chọn giống cây trồng", 2, 20, 20],
                ["NS381",   "Vi sinh vật trong nông nghiệp", 2, 20, 20],
                ["NN359",   "Bệnh cây trồng", 2, 20, 20],
                ["NN374",   "Côn trùng nông nghiệp", 2, 20, 20],
                ["NN129",   "Sinh lý thực vật B", 2, 30, 0],
                ["NN130",   "TT. Sinh lý thực vật", 1, 0, 30, "", "NN129"],
                ["NN099T",  "Thống kê và phương pháp thí nghiệm - NNCNC", 2, 30, 0],
                ["NN111ET", "Phương pháp nghiên cứu khoa học - Nông nghiệp", 2, 15, 30],
                ["NS411",   "Ứng dụng công nghệ sinh học trong nông nghiệp", 2, 20, 20],
                ["NS423E",  "Công nghệ thông tin trong nông nghiệp", 2, 20, 20],
                ["NS401",   "Hệ thống canh tác nông nghiệp hiện đại", 2, 20, 20]
            ]),
            ...rows(2, "NN_CSN_12", [
                ["NN370",  "Cây màu", 2, 20, 20],
                ["NN369",  "Cây lúa", 2, 20, 20],
                ["NN361",  "Cây ăn trái", 2, 20, 20],
                ["NS102",  "Cây hoa kiểng", 2, 20, 20],
                ["NN362",  "Cây công nghiệp dài ngày", 2, 20, 20],
                ["NS122T", "Sinh lý cây trồng trong điều kiện bất lợi", 2, 20, 20],
                ["NS268E", "Quản lý cây trồng tổng hợp (ICM)", 2, 20, 20],
                ["NS199",  "Khía cạnh xã hội của công nghệ sinh học trong nông nghiệp", 2, 30, 0],
                ["NN371",  "Cây rau", 2, 20, 20]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["TN340E",  "Nuôi cấy mô thực vật", 2, 20, 20],
                ["NN286E",  "Nông nghiệp sạch và bền vững", 2, 20, 20],
                ["MT342E",  "Đánh giá tác động môi trường", 2, 30, 0],
                ["NS465",   "Công nghệ sản xuất phân bón vô cơ - lý thuyết", 3, 45, 0],
                ["NS200",   "Kỹ thuật IoTs và ứng dụng", 2, 20, 20],
                ["NS402",   "Ứng dụng cơ giới hóa trong nông nghiệp", 2, 20, 20],
                ["NS403",   "Ứng dụng công nghệ cao trong quản lý đất và bón phân", 2, 20, 20],
                ["NS404",   "Cảm biến và điều khiển ứng dụng trong nông nghiệp", 2, 20, 20],
                ["NS405E",  "Ứng dụng công nghệ cao trong quản lý nước cho cây trồng", 2, 20, 20],
                ["NS406",   "Thu thập, điều khiển giám sát và ứng dụng dữ liệu lớn trong nông nghiệp", 2, 20, 20],
                ["NS407ET", "Ánh sáng nhân tạo ứng dụng trong nông nghiệp", 2, 30, 0],
                ["NS408",   "Ứng dụng công nghệ blockchain trong truy xuất nguồn gốc sản phẩm", 2, 20, 20],
                ["NS409",   "Quản lý và kiểm soát chất lượng sản phẩm", 2, 30, 0],
                ["NS410",   "Chọn tạo giống cây trồng bằng kỹ thuật sinh học phân tử", 2, 30, 0],
                ["NS412",   "Quản trị sản xuất nông nghiệp", 2, 30, 0],
                ["NS188E",  "Anh văn chuyên ngành Nông nghiệp công nghệ cao", 3, 45, 0],
                ["NS481",   "Thực tập cơ sở - NNCNC", 4, 0, 120],
                ["NS462",   "Thực tập thực tế - NNCNC", 3, 0, 90],
                ["NS299",   "Suy thoái đất và biện pháp cải thiện", 3, 30, 30],
                ["NS249",   "Đánh giá chất lượng đất", 2, 20, 20]
            ]),
            ...rows(3, "NN_CN_10", [
                ["NS416",  "Trồng cây không sử dụng đất", 2, 20, 20],
                ["NN427",  "Phòng trừ sinh học côn trùng", 2, 20, 20],
                ["NN429",  "Phòng trừ sinh học bệnh cây trồng", 2, 20, 20],
                ["KT007E", "Kinh tế nông nghiệp và phát triển nông thôn", 2, 30, 0],
                ["NN539",  "Biến đổi khí hậu và sử dụng đất", 2, 20, 20],
                ["NN389E", "Sản xuất cây trồng quy mô trang trại", 2, 30, 0],
                ["NN491",  "Quan hệ đất - nước - cây trồng", 2, 15, 30],
                ["KT244",  "Phân tích chuỗi cung ứng hàng nông sản", 2, 22, 16]
            ]),
            ...rows(3, "NN_TN_15", [
                ["NS517",  "Luận văn tốt nghiệp - NNCNC", 15, 0, 450, "MIN_125"],
                ["NS430E", "Tiểu luận tốt nghiệp - NNCNC", 6, 0, 180, "MIN_125"],
                ["NS417E", "Quản lý dịch hại", 3, 45, 0],
                ["KT253",  "Kinh doanh nông nghiệp", 3, 45, 0],
                ["NS418E", "Xây dựng và đánh giá dự án nông nghiệp", 2, 30, 0],
                ["NS211",  "Phân bón và khuyến cáo bón phân", 2, 20, 20],
                ["KT240",  "Marketing nông nghiệp", 3, 30, 30],
                ["NS419",  "Thực hành cơ sở", 3, 0, 90],
                ["NN450",  "Hệ thống tưới tiêu", 2, 20, 20]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

/* =========================================================================
       4. NÔNG HỌC (7620109) — 161 TC (ĐC: 48 | CSN: 40 | CN: 73)
       ========================================================================= */
    function buildNongHoc(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011E", "XH012", "XH014", "KN001E", "KN002E"]),
            ...rows(1, null, [
                ["TN009E", "Toán cao cấp C", 2, 30, 0],
                ["TN019",  "Hóa học đại cương", 3, 45, 0],
                ["TN020",  "TT. Hóa học đại cương", 1, 0, 30, "", "TN019"],
                ["TN042",  "Sinh học đại cương", 2, 30, 0],
                ["TN043",  "TT. Sinh học đại cương", 1, 0, 30, "", "TN042"]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["NN111ET", "Phương pháp nghiên cứu khoa học - Nông nghiệp", 2, 15, 30],
                ["NN126E",  "Di truyền học đại cương", 2, 30, 0],
                ["NN127",   "TT. Di truyền học đại cương", 1, 0, 30, "", "NN126E"],
                ["NN129T",  "Sinh lý thực vật B", 2, 30, 0],
                ["NN130",   "TT. Sinh lý thực vật", 1, 0, 30, "", "NN129T"],
                ["NN123",   "Sinh hóa B", 2, 30, 0],
                ["NN124",   "TT. Sinh hóa", 1, 0, 30, "", "NN123"],
                ["NS381",   "Vi sinh vật trong nông nghiệp", 2, 20, 20],
                ["NN169T",  "Xác suất thống kê và phép thí nghiệm - TT&NH", 3, 30, 30],
                ["NN376",   "Dinh dưỡng cây trồng", 2, 20, 20],
                ["NN529T",  "Phì nhiêu đất B", 2, 20, 20],
                ["TS117",   "Sinh lý động vật thủy sản B", 2, 20, 20],
                ["TS118",   "Dinh dưỡng và thức ăn thủy sản B", 2, 20, 20],
                ["NN136",   "Sinh lý và cơ thể gia súc", 2, 20, 20],
                ["NN353",   "Dinh dưỡng và thức ăn gia súc", 2, 20, 20]
            ]),
            ...rows(2, "NN_CSN_2", [
                ["NS225E", "Anh văn chuyên ngành Nông học", 2, 30, 0, "XH025"],
                ["XH019",  "Pháp văn chuyên môn - KH&CN", 2, 30, 0, "FL003"]
            ]),
            ...rows(2, null, [
                ["PD315",  "Quản trị nông trại", 2, 25, 10],
                ["NN496E", "Quản lý giống vật nuôi", 2, 30, 0],
                ["TS410",  "Quản lý chất lượng môi trường ao nuôi thủy sản", 2, 30, 0]
            ]),
            ...rows(2, "NN_CSN_4", [
                ["NN131",  "Thổ nhưỡng B", 2, 20, 20],
                ["CN004",  "Khí tượng thủy văn", 2, 20, 20],
                ["NN326E", "Khuyến nông", 2, 20, 20],
                ["KT007E", "Kinh tế nông nghiệp và phát triển nông thôn", 2, 30, 0],
                ["MT110E", "Hệ sinh thái nông nghiệp", 2, 30, 0]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["NN373ET", "Chọn giống cây trồng", 2, 20, 20],
                ["NN375E",  "Công nghệ sinh học trong nông nghiệp", 2, 20, 20],
                ["NS172",   "Sản xuất cây lúa", 3, 30, 30],
                ["NN359",   "Bệnh cây trồng", 2, 20, 20],
                ["NN374",   "Côn trùng nông nghiệp", 2, 20, 20],
                ["NN315",   "Di truyền quần thể - số lượng", 2, 20, 20],
                ["NS241",   "Công nghệ hạt giống", 2, 15, 30]
            ]),
            ...rows(3, "NN_CN_2A", [
                ["NN371",  "Cây rau", 2, 20, 20],
                ["NN361",  "Cây ăn trái", 2, 20, 20],
                ["NN362",  "Cây công nghiệp dài ngày", 2, 20, 20],
                ["NN363E", "Cây công nghiệp ngắn ngày", 2, 20, 20],
            ]),
            ...rows(3, "NN_CN_2B", [
                ["NN444",  "Cỏ dại và cách phòng trừ", 2, 20, 20],
                ["NN143",  "Hóa bảo vệ thực vật B", 2, 20, 20],
                ["NN382",  "Nhân giống vô tính", 2, 20, 20],
                ["NN380E", "Kỹ thuật sản xuất rau sạch", 2, 20, 20]
            ]),
            ...rows(3, null, [
                ["NN101",  "Chọn giống gia súc", 2, 20, 20],
                ["NN312E", "Bệnh truyền nhiễm", 2, 20, 20],
                ["NN337",  "Chăn nuôi gia cầm B", 2, 20, 20],
                ["NS468",  "Chăn nuôi gia súc", 3, 45, 0],
                ["NS469",  "TT. Chăn nuôi gia súc", 1, 0, 30],
                ["NS283",  "Thực tập giáo trình - chăn nuôi", 2, 0, 60],
                ["NN320E", "Xây dựng chuồng trại", 2, 20, 20]
            ]),
            ...rows(3, "NN_CN_4A", [
                ["NN311",  "Bệnh ký sinh gia súc", 2, 20, 20],
                ["NN310",  "Chăn nuôi chó, mèo", 2, 20, 20],
                ["NN301E", "Sản khoa và gieo tinh nhân tạo", 2, 20, 20],
                ["NN308",  "Chăn nuôi ong", 2, 20, 20]
            ]),
            ...rows(3, null, [
                ["TS241", "Kỹ thuật sản xuất giống và nuôi cá nước ngọt", 2, 30, 0],
                ["TS330", "Thực tập giáo trình kỹ thuật thủy sản", 4, 0, 120],
                ["TS409", "Kỹ thuật sản xuất giống và nuôi giáp xác", 2, 30, 0],
                ["TS310", "Kỹ thuật nuôi cá cảnh và thủy đặc sản", 2, 30, 0],
                ["TS337", "Dịch bệnh thủy sản", 2, 20, 20]
            ]),
            ...rows(3, "NN_CN_4B", [
                ["TS335", "Kỹ thuật sản xuất giống và nuôi cá biển", 2, 30, 0],
                ["TS315", "Thuốc và hóa chất trong thủy sản", 2, 30, 0],
                ["TS313", "Kỹ thuật nuôi động vật thân mềm", 2, 25, 10]
            ]),
            ...rows(3, null, [
                ["NS439", "Thực tập cơ sở - GCT", 3, 0, 90],
                ["NN548", "Thực tập giáo trình Nông học", 2, 0, 60]
            ]),
            ...rows(3, "NN_TN_15", [
                ["NS521",  "Luận văn tốt nghiệp - NH", 15, 0, 450, "MIN_120"],
                ["NS434",  "Tiểu luận tốt nghiệp - NH", 6, 0, 180, "MIN_120"],
                ["NN368E", "Kiểm định hạt giống", 2, 20, 20],
                ["TS413",  "Vệ sinh an toàn thực phẩm thủy sản", 2, 30, 0],
                ["NS270E", "Quản lý dịch bệnh trên động vật và Một sức khoẻ", 2, 30, 0],
                ["NS163",  "IPM và IPHM trong bảo vệ thực vật 2", 3, 30, 30],
                ["NN377E", "Hệ thống canh tác", 2, 30, 0],
                ["TN340E", "Nuôi cấy mô thực vật", 2, 20, 20]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }
    /* =========================================================================
       5. CÔNG NGHỆ RAU HOA QUẢ VÀ CẢNH QUAN (7620113) — 161 TC
          (ĐC: 49 | CSN: 50 | CN: 62)
       ========================================================================= */
    function buildRauHoaQuaCanhQuan(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011E", "XH012", "XH014E", "KN001E", "KN002E"]),
            ...rows(1, null, [
                ["TN059", "Toán cao cấp B", 3, 45, 0],
                ["TN042", "Sinh học đại cương", 2, 30, 0],
                ["TN043", "TT. Sinh học đại cương", 1, 0, 30, "", "TN042"],
                ["TN019", "Hóa học đại cương", 3, 45, 0],
                ["TN020", "TT. Hóa học đại cương", 1, 0, 30, "", "TN019"]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["NN123",  "Sinh hóa B", 2, 30, 0],
                ["NN124",  "TT. Sinh hóa", 1, 0, 30, "", "NN123"],
                ["NN128T", "Sinh lý thực vật A", 3, 45, 0],
                ["NN130",  "TT. Sinh lý thực vật", 1, 0, 30, "", "NN128T"],
                ["NN126E", "Di truyền học đại cương", 2, 30, 0],
                ["NN127",  "TT. Di truyền học đại cương", 1, 0, 30, "", "NN126E"],
                ["TN340E", "Nuôi cấy mô thực vật", 2, 20, 20],
                ["NS164E", "Nhập môn Công nghệ rau hoa quả và cảnh quan", 2, 30, 0],
                ["NS165",  "Hình họa và Vẽ kỹ thuật - CQ", 2, 20, 20]
            ]),
            ...rows(2, "NN_CSN_14", [
                ["NN529",  "Phì nhiêu đất B", 2, 20, 20],
                ["NN442",  "Sinh học phân tử cây trồng", 2, 30, 0],
                ["NS145E", "Chất điều hòa sinh trưởng thực vật ứng dụng trong nông nghiệp", 2, 20, 20],
                ["NN376",  "Dinh dưỡng cây trồng", 2, 20, 20],
                ["NN143",  "Hóa bảo vệ thực vật B", 2, 20, 20],
                ["NN444",  "Cỏ dại và cách phòng trừ", 2, 20, 20],
                ["CS111",  "Vi sinh học đại cương B", 2, 20, 20],
                ["NS122",  "Sinh lý cây trồng trong điều kiện bất lợi", 2, 20, 20],
                ["NS382",  "Tế bào học ứng dụng", 2, 20, 20],
                ["XH415E", "Du lịch sinh thái", 2, 30, 0],
                ["CN004",  "Khí tượng thủy văn", 2, 20, 20],
                ["NN515E", "Mỹ học ứng dụng", 2, 30, 0]
            ]),
            ...rows(2, null, [
                ["SP169",   "Phân loại thực vật B", 2, 20, 20],
                ["NN131",   "Thổ nhưỡng B", 2, 20, 20],
                ["NN438",   "Côn trùng - HV và CC", 2, 20, 20],
                ["NN439",   "Bệnh cây - HV và CC", 2, 20, 20],
                ["NN518",   "Kỹ thuật trồng hoa và cây cảnh", 3, 30, 30],
                ["NN111ET", "Phương pháp nghiên cứu khoa học - Nông nghiệp", 2, 15, 30],
                ["KT005E",  "Quản trị doanh nghiệp đại cương", 2, 30, 0],
                ["NN169T",  "Xác suất thống kê và phép thí nghiệm - TT&NH", 3, 30, 30, "TN059"]
            ]),
            ...rows(2, "NN_CSN_2", [
                ["NN142", "Anh văn chuyên môn hoa viên và cây cảnh", 2, 30, 0],
                ["XH019", "Pháp văn chuyên môn - KH&CN", 2, 30, 0]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["NN175",  "Trắc địa đại cương", 2, 15, 30],
                ["NS166",  "Đồ họa ứng dụng trong thiết kế cảnh quan 1", 2, 20, 20, "NS165"],
                ["NS167",  "Đồ họa ứng dụng trong thiết kế cảnh quan 2", 2, 20, 20, "NS166"],
                ["NN446",  "Kiến trúc phong cảnh", 2, 30, 0, "NS167"],
                ["NN453",  "Nghệ thuật hoa viên", 2, 20, 20],
                ["NS258",  "Kỹ thuật sản xuất cây ăn trái và rau sạch", 3, 30, 30],
                ["NS384",  "Công nghệ sau thu hoạch rau hoa quả", 2, 20, 20],
                ["NN452",  "Cỏ và cây cảnh đô thị", 2, 20, 20],
                ["NN448",  "Quy hoạch, thiết kế và bảo dưỡng cảnh quan", 2, 20, 20, "NS167"],
                ["NS208",  "Sinh lý học thực vật ứng dụng", 2, 20, 20],
                ["NN464",  "Kỹ thuật nhân giống rau hoa quả và quản lý vườn ươm", 2, 20, 20],
                ["NN565T", "Thực tập cơ sở - RHQ&CQ", 2, 0, 60],
                ["NN566T", "Thực tập giáo trình - RHQ&CQ", 2, 0, 60],
                ["NN522",  "Dinh dưỡng hoa và cây cảnh", 2, 20, 20],
                ["NN567",  "Kỹ thuật cắm hoa và trình bày mâm trái cây", 2, 20, 20]
            ]),
            ...rows(3, "NN_CSN_16", [
                ["NN447",  "Thiết bị và công cụ làm vườn", 2, 20, 20],
                ["NN450",  "Hệ thống tưới tiêu", 2, 20, 20],
                ["NS267",  "Phương pháp thủy canh", 2, 20, 20],
                ["NS298",  "Xử lý ra hoa cây cảnh", 2, 20, 20],
                ["NN473",  "Quản lý dịch hại rau hoa quả", 2, 20, 20],
                ["TS310",  "Kỹ thuật nuôi cá cảnh và thủy đặc sản", 2, 16, 30],
                ["NN193",  "Kỹ thuật Bonsai", 2, 20, 20],
                ["KT360E", "Quản trị sản xuất", 3, 45, 0],
                ["NS369",  "Kỹ thuật trồng hoa lan", 2, 20, 20],
                ["NN460",  "Kỹ thuật trang trí nội thất", 2, 20, 20],
                ["NN521",  "Phong thủy", 2, 20, 20],
                ["NS168",  "Đồ án thiết kế cảnh quan 1", 2, 0, 60, "NS167"],
                ["NS169",  "Đồ án thiết kế cảnh quan 2", 2, 0, 60, "NS167"]
            ]),
            ...rows(3, "NN_TN_15", [
                ["NS520",  "Luận văn tốt nghiệp - RHQ", 15, 0, 450, "MIN_125"],
                ["NS433E", "Tiểu luận tốt nghiệp - RHQ", 6, 0, 180, "MIN_125"],
                ["NS158",  "IPM và IPHM trong bảo vệ thực vật 1", 2, 20, 20],
                ["NN390E", "Thực hành nông nghiệp tốt (GAP)", 2, 20, 20],
                ["NN245",  "Hệ thống thông tin địa lý - GIS", 2, 20, 20],
                ["NS461",  "Nấm ăn và Nấm dược liệu", 2, 20, 20],
                ["NN514",  "Sản xuất cây trồng sạch", 2, 20, 20],
                ["NN389E", "Sản xuất cây trồng quy mô trang trại", 2, 30, 0],
                ["KT240",  "Marketing nông nghiệp", 3, 30, 30],
                ["NS418E", "Xây dựng và đánh giá dự án nông nghiệp", 2, 30, 0],
                ["KT244",  "Phân tích chuỗi cung ứng hàng nông sản", 2, 22, 16],
                ["MT308E", "Quản lý và đánh giá tác động môi trường", 2, 30, 0]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

    /* =========================================================================
       6. BẢO VỆ THỰC VẬT (7620112) — 161 TC (ĐC: 48 | CSN: 40 | CN: 73)
       ========================================================================= */
    function buildBaoVeThucVat(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["KN001E", "ML007", "XH011E", "XH028", "XH014", "XH012", "KN002E"]),
            ...rows(1, null, [
                ["TN025", "Sinh học đại cương A1", 2, 30, 0],
                ["TN027", "TT. Sinh học đại cương A1", 1, 0, 30, "", "TN025"],
                ["TN021", "Hóa vô cơ và hữu cơ đại cương", 2, 30, 0],
                ["TN022", "TT. Hóa vô cơ và hữu cơ đại cương", 1, 0, 30, "", "TN021"],
                ["TN059", "Toán cao cấp B", 3, 45, 0]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["NS156",   "Nhập môn Bảo vệ thực vật", 2, 10, 40],
                ["NN123",   "Sinh hóa B", 2, 30, 0],
                ["NN124",   "TT. Sinh hóa", 1, 0, 30, "", "NN123"],
                ["NS381",   "Vi sinh vật trong nông nghiệp", 2, 20, 20],
                ["NN126E",  "Di truyền học đại cương", 2, 30, 0],
                ["NN127",   "TT. Di truyền học đại cương", 1, 0, 30, "", "NN126E"],
                ["NN129",   "Sinh lý thực vật B", 2, 30, 0],
                ["NN130",   "TT. Sinh lý thực vật", 1, 0, 30, "", "NN129"],
                ["NS157E",  "Sinh thái học trong Bảo vệ thực vật", 2, 30, 0],
                ["NN111ET", "Phương pháp nghiên cứu khoa học - Nông nghiệp", 2, 15, 30],
                ["NN184T",  "Xác suất thống kê và phép thí nghiệm - KHCT", 3, 30, 30],
                ["NS098",   "Côn trùng đại cương", 2, 30, 0],
                ["NN409",   "Bệnh cây đại cương", 2, 30, 0],
                ["NS099",   "TT. Côn trùng và bệnh cây đại cương", 2, 0, 60, "", "NS098, NN409"],
                ["NN376T",  "Dinh dưỡng cây trồng", 2, 20, 20]
            ]),
            ...rows(2, "NN_CSN_2", [
                ["NN131", "Thổ nhưỡng B", 2, 20, 20],
                ["NN529", "Phì nhiêu đất B", 2, 20, 20]
            ]),
            ...rows(2, "NN_CSN_10", [
                ["NN369",  "Cây lúa", 2, 20, 20],
                ["NN361",  "Cây ăn trái", 2, 20, 20],
                ["NN370",  "Cây màu", 2, 20, 20],
                ["NN371",  "Cây rau", 2, 20, 20],
                ["NN362",  "Cây công nghiệp dài ngày", 2, 20, 20],
                ["NN363E", "Cây công nghiệp ngắn ngày", 2, 20, 20],
                ["NS102",  "Cây hoa kiểng", 2, 20, 20]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["NS301",  "Côn trùng hại cây trồng 1", 3, 30, 30, "NS098"],
                ["NS293",  "Bệnh hại cây trồng 1", 3, 30, 30, "NN409"],
                ["NS463T", "Cỏ dại", 3, 30, 30],
                ["NN138T", "Hóa bảo vệ thực vật A", 3, 30, 30],
                ["NN416",  "Động vật hại trong nông nghiệp", 2, 20, 20],
                ["NN427T", "Phòng trừ sinh học côn trùng", 2, 20, 20, "NS301"],
                ["NN429T", "Phòng trừ sinh học bệnh cây trồng", 2, 20, 20, "NS293"],
                ["NS158T", "IPM và IPHM trong bảo vệ thực vật 1", 2, 20, 20, "NS301, NS293"],
                ["NN420",  "Thực tập giáo trình - BVTV", 2, 0, 60],
                ["NS159",  "Thực tập cơ sở - BVTV 1", 2, 0, 60],
                ["NS464",  "Thực tập cơ sở - BVTV 2", 2, 0, 60],
                ["NN513T", "Công nghệ sinh học trong Bảo vệ thực vật", 2, 20, 20],
                ["NS238",  "Côn trùng gây hại sau thu hoạch", 2, 20, 20, "NS301"],
                ["NS307T", "Tuyến trùng nông nghiệp", 2, 20, 20],
                ["NS308",  "Phương pháp giám định côn trùng hại cây trồng", 2, 20, 20, "NS098"],
                ["NS309",  "Phương pháp giám định bệnh hại cây trồng", 2, 20, 20, "NN409"],
                ["NS310T", "Virút hại thực vật", 2, 20, 20],
                ["NN434",  "Bệnh sau thu hoạch", 2, 20, 20, "NS293"],
                ["NS227E", "Bảo vệ thực vật trong canh tác hữu cơ", 2, 30, 0],
                ["NS264E", "Nông nghiệp công nghệ cao", 2, 25, 10],
                ["NN390E", "Thực hành nông nghiệp tốt (GAP)", 2, 20, 20]
            ]),
            ...rows(3, "NN_CN_2", [
                ["NS311E", "Anh văn chuyên môn - BVTV", 2, 30, 0, "XH025"],
                ["XH019",  "Pháp văn chuyên môn - KH&CN", 2, 30, 0, "FL003"]
            ]),
            ...rows(3, "NN_CN_10", [
                ["NS246",   "Công nghệ sinh thái trong bảo vệ thực vật", 2, 20, 20],
                ["NS228E",  "Bảo vệ thực vật trong nông nghiệp công nghệ cao", 2, 30, 0],
                ["NS161ET", "Kiểm dịch thực vật", 2, 20, 20],
                ["NS162T",  "Bệnh hại cây trồng có nguồn gốc từ đất", 2, 20, 20],
                ["NN483E",  "Bệnh và côn trùng hại cây rừng", 2, 20, 20],
                ["NN428E",  "Vi sinh vật và chuyển hóa vật chất trong đất", 2, 20, 20],
                ["TN340E",  "Nuôi cấy mô thực vật", 2, 20, 20],
                ["NN432",   "Chọn giống cây trồng trong bảo vệ thực vật", 2, 20, 20],
                ["NN326E",  "Khuyến nông", 2, 20, 20],
                ["PD315",   "Quản trị nông trại", 2, 25, 10],
                ["KT007E",  "Kinh tế nông nghiệp và phát triển nông thôn", 2, 30, 0],
                ["CN004",   "Khí tượng thủy văn", 2, 20, 20],
                ["KT396",   "Marketing nông nghiệp", 2, 30, 0],
                ["NS313E",  "Kỹ năng giao tiếp trong nông nghiệp", 2, 20, 20],
                ["NN425",   "Ứng dụng GIS và Viễn thám trong BVTV", 2, 15, 30],
                ["NS200",   "Kỹ thuật IoTs và ứng dụng", 2, 20, 20],
                ["NS404",   "Cảm biến và điều khiển ứng dụng trong nông nghiệp", 2, 20, 20],
                ["NS406",   "Thu thập, điều khiển giám sát và ứng dụng dữ liệu lớn trong nông nghiệp", 2, 20, 20],
                ["NS408",   "Ứng dụng công nghệ blockchain trong truy xuất nguồn gốc sản phẩm", 2, 20, 20]
            ]),
            ...rows(3, "NN_TN_15", [
                ["NS512",  "Luận văn tốt nghiệp - BVTV", 15, 0, 450, "MIN_125"],
                ["NS425",  "Tiểu luận tốt nghiệp - BVTV", 6, 0, 180, "MIN_125"],
                ["NS314",  "Côn trùng hại cây trồng 2", 3, 30, 30, "NS301"],
                ["NN286E", "Nông nghiệp sạch và bền vững", 2, 20, 20],
                ["NS315",  "Bệnh hại cây trồng 2", 4, 30, 60, "NS293"],
                ["NS316",  "Cỏ dại 2", 3, 30, 30, "NS463T"],
                ["NS163",  "IPM và IPHM trong bảo vệ thực vật 2", 3, 30, 30]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

    /* =========================================================================
       7. CHĂN NUÔI (7620105) — 161 TC (ĐC: 48 | CSN: 47 | CN: 66)
       ========================================================================= */
    function buildChanNuoi(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...rows(1, null, [
                ["TN059",  "Toán cao cấp B", 3, 45, 0],
                ["TN021",  "Hóa vô cơ và hữu cơ đại cương", 2, 30, 0],
                ["TN022",  "TT. Hóa vô cơ và hữu cơ đại cương", 1, 0, 30, "", "TN021"],
                ["TN028E", "Sinh học đại cương A2", 2, 30, 0],
                ["TN030",  "TT. Sinh học đại cương A2", 1, 0, 30, "", "TN028E"]
            ]),
            ...tcDc(["ML007", "XH028", "XH011", "XH012", "XH014", "NN100", "KN002E"])
        ];
        const csn = [
            ...rows(2, null, [
                ["NS173",   "Hóa sinh ứng dụng trong chăn nuôi", 2, 30, 0],
                ["NS174",   "TT. Hóa sinh ứng dụng trong chăn nuôi", 1, 0, 30, "", "NS173"],
                ["NN497",   "Công nghệ giống vật nuôi", 2, 20, 20, "NN103E"],
                ["NN102",   "Cơ thể học gia súc", 2, 20, 20],
                ["NN105",   "Sinh lý gia súc", 3, 30, 30, "NN102"],
                ["NN103E",  "Di truyền học động vật", 2, 20, 20],
                ["NN547",   "Dinh dưỡng gia súc", 3, 30, 30],
                ["NS175",   "Công nghệ thức ăn vật nuôi", 3, 45, 0],
                ["NS177",   "TT. Công nghệ thức ăn vật nuôi", 1, 0, 30, "", "NS175"],
                ["NS178E",  "Vi sinh vật ứng dụng trong chăn nuôi", 2, 20, 20],
                ["NN173",   "Dược lý thú y", 3, 30, 30],
                ["NS179",   "Thống kê và xử lý số liệu", 3, 45, 0, "TN059"],
                ["NS184",   "TT. Thống kê và xử lý số liệu", 2, 0, 60, "", "NS179"],
                ["NS349",   "Nội khoa gia súc", 3, 30, 30],
                ["NS329",   "Ngoại khoa gia súc", 3, 30, 30],
                ["NN549ET", "Phương pháp nghiên cứu khoa học nông nghiệp - CNTY", 2, 20, 20],
                ["NS185E",  "Chuồng trại và thiết bị chăn nuôi", 3, 45, 0],
                ["NS187",   "TT. Chuồng trại và thiết bị chăn nuôi", 1, 0, 30, "", "NS185E"]
            ]),
            ...rows(2, "NN_CSN_2", [
                ["NS343T", "Anh văn chuyên môn - CNTY", 2, 30, 0],
                ["XH019",  "Pháp văn chuyên môn - KH&CN", 2, 30, 0, "FL003"]
            ]),
            ...rows(2, "NN_CSN_4", [
                ["NN112E", "Miễn dịch học", 2, 20, 20],
                ["NS263E", "Mô học động vật", 2, 20, 20],
                ["NN303E", "Dịch tễ học", 2, 20, 20],
                ["NN324",  "Vệ sinh thú y", 2, 20, 20],
                ["NN326E", "Khuyến nông", 2, 20, 20],
                ["NS454E", "Hệ thống chăn nuôi và sinh thái vật nuôi", 2, 30, 0],
                ["NS455",  "TT. Hệ thống chăn nuôi và sinh thái vật nuôi", 1, 0, 30, "", "NS454E"],
                ["KT104",  "Marketing căn bản", 3, 45, 0]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["NN305",   "Chăn nuôi gia cầm A", 3, 30, 30],
                ["NN306",   "Chăn nuôi gia súc nhai lại A", 3, 30, 30],
                ["NN307",   "Chăn nuôi heo A", 3, 30, 30],
                ["NS260E",  "Luật chăn nuôi - thú y", 2, 30, 0],
                ["NN309ET", "Quản lý sản xuất chăn nuôi", 2, 20, 20],
                ["NN310T",  "Chăn nuôi chó, mèo", 2, 20, 20],
                ["NS181",   "Thực tập thực tế 1", 4, 0, 120],
                ["NS182",   "Thực tập thực tế 2", 5, 0, 150],
                ["NS183",   "Thực tập thực tế 3", 6, 0, 180],
                ["NN498E",  "Công nghệ sinh sản vật nuôi", 2, 20, 20],
                ["NN318ET", "Vệ sinh môi trường chăn nuôi", 2, 20, 20],
                ["NS361",   "Bệnh truyền nhiễm", 3, 30, 30],
                ["NN308",   "Chăn nuôi ong", 2, 20, 20],
                ["NS196",   "Niên luận - CNTY", 2, 0, 60, "NN549ET"],
                ["NN492T",  "Thực hành chăn nuôi tốt (GAHP)", 2, 20, 20]
            ]),
            ...rows(3, "NN_CN_8", [
                ["NN496E",  "Quản lý giống vật nuôi", 2, 30, 0],
                ["NS362",   "Bệnh ký sinh gia súc", 3, 30, 30],
                ["NN304E",  "Bệnh dinh dưỡng", 2, 20, 20, "NN547"],
                ["NN321",   "Bệnh chó, mèo", 2, 20, 20],
                ["NS353E",  "Chẩn đoán cận lâm sàng", 2, 20, 20],
                ["NN316",   "Chăn nuôi động vật hoang dã", 2, 20, 20],
                ["NN317",   "Nuôi động vật thí nghiệm", 2, 20, 20],
                ["NN319T",  "Chăn nuôi thỏ", 2, 20, 20],
                ["NN336",   "Chăn nuôi dê", 2, 20, 20],
                ["NS146",   "Chăn nuôi Yến", 2, 20, 20],
                ["NN495ET", "Công nghệ sinh học vật nuôi", 2, 20, 20],
                ["NN499ET", "Quyền lợi và tập tính học động vật", 2, 30, 0]
            ]),
            ...rows(3, "NN_TN_15", [
                ["NS513",  "Luận văn tốt nghiệp - CN", 15, 0, 450, "MIN_125", "NS196"],
                ["NS426",  "Tiểu luận tốt nghiệp - CN", 6, 0, 180, "MIN_125"],
                ["NS346E", "Kỹ thuật chăn nuôi", 4, 30, 60],
                ["NS347E", "Công nghệ sinh học CNTY", 3, 30, 30],
                ["NN322E", "Kiểm nghiệm sản phẩm động vật", 2, 20, 20],
                ["NS348E", "Bệnh vật nuôi nhiệt đới", 3, 30, 30],
                ["NS270E", "Quản lý dịch bệnh trên động vật và Một sức khỏe", 2, 30, 0]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }
/* =========================================================================
       8. THÚ Y (7640101) — 173 TC (ĐC: 51 | CSN: 47 | CN: 75)
       ========================================================================= */
    function buildThuY(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011E", "XH012", "KN002E", "XH014", "NN100"]),
            ...rows(1, null, [
                ["TN025",  "Sinh học đại cương A1", 2, 30, 0],
                ["TN027",  "TT. Sinh học đại cương A1", 1, 0, 30],
                ["NN109",  "Vi sinh đại cương - CNTY", 2, 20, 20],
                ["NN103E", "Di truyền học động vật", 2, 20, 20],
                ["NS276",  "Sinh học động vật", 2, 20, 20],
                ["NS121",  "Hoá sinh động vật", 3, 30, 30]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["NS141E", "Nhập môn ngành Thú y", 2, 30, 0],
                ["NS096",  "Chọn giống động vật", 2, 20, 20],
                ["NS117",  "Chẩn đoán lâm sàng", 2, 20, 20],
                ["NS353E", "Chẩn đoán cận lâm sàng", 2, 20, 20],
                ["NS197E", "Phương pháp nghiên cứu khoa học nông nghiệp - TY", 2, 30, 0],
                ["NS097",  "Cơ thể học động vật", 2, 20, 20],
                ["NN104",  "Dinh dưỡng gia súc", 2, 20, 20, "", "NN107"],
                ["NN107",  "Thức ăn gia súc", 2, 20, 20],
                ["NS320",  "Mô học động vật", 3, 30, 30],
                ["NS470",  "Sinh lý động vật", 3, 30, 30],
                ["NN173",  "Dược lý thú y", 3, 30, 30],
                ["NS295",  "Vi sinh thú y", 3, 30, 30],
                ["NS119",  "Miễn dịch học", 3, 30, 30],
                ["NN174",  "Sinh lý bệnh Thú y", 2, 20, 20],
                ["NS471",  "Giải phẫu bệnh lý", 2, 20, 20],
                ["NN341T", "Độc chất học thú y", 2, 20, 20],
                ["NN324",  "Vệ sinh thú y", 2, 20, 20]
            ]),
            ...rows(2, "NN_CSN_8", [
                ["NS179",  "Thống kê và xử lý số liệu", 3, 45, 0],
                ["NS184",  "TT. Thống kê và xử lý số liệu", 2, 0, 60],
                ["NS277E", "Sinh học phân tử", 2, 30, 0],
                ["NS296E", "Vi sinh trong Chăn nuôi - Thú y", 2, 20, 20],
                ["NN499E", "Quyền lợi và tập tính học động vật", 2, 30, 0],
                ["TS252",  "Thủy sản đại cương", 2, 20, 20],
                ["NS279E", "Thiết bị và dụng cụ Thú y", 2, 30, 0],
                ["NS256E", "Hóa dược Thú y", 2, 30, 0],
                ["NN533E", "Dược liệu", 2, 20, 20]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["NS472",  "Nội khoa động vật", 3, 30, 30],
                ["NS473",  "Sản khoa động vật", 3, 30, 30],
                ["NS474",  "Ngoại khoa động vật", 3, 30, 30],
                ["NN303",  "Dịch tễ học thú y", 2, 20, 20],
                ["NS452",  "Bệnh truyền nhiễm gia súc", 2, 20, 20],
                ["NS453",  "Bệnh truyền nhiễm gia cầm", 2, 20, 20]
            ]),
            ...rows(3, "NN_CN_2_TT1", [
                ["NN348",  "Thực hành Thú y cơ sở", 2, 0, 60],
                ["NS284E", "Thực tập ngoài trường 1", 2, 0, 60]
            ]),
            ...rows(3, "NN_CN_5A", [
                ["NS350",  "Thực hành trang trại", 5, 0, 150, "NN348"],
                ["NS285E", "Thực tập ngoài trường 2", 5, 0, 150, "NS284E"]
            ]),
            ...rows(3, "NN_CN_5B", [
                ["NS351",  "Thực hành Bệnh xá", 5, 0, 150, "NS350"],
                ["NS286E", "Thực tập ngoài trường 3", 5, 0, 150, "NS285E"]
            ]),
            ...rows(3, null, [
                ["NS476", "Bệnh ký sinh động vật", 3, 30, 30],
                ["NN339", "Chăn nuôi heo B", 2, 20, 20],
                ["NN337", "Chăn nuôi gia cầm B", 2, 20, 20],
                ["NN346", "Thụ tinh nhân tạo", 2, 20, 20],
                ["NS271", "Quản lý dịch bệnh trên đàn gia súc và Một sức khỏe", 2, 30, 0],
                ["NS477", "Bệnh thú cưng", 3, 30, 30]
            ]),
            ...rows(3, "NN_CN_2_NN", [
                ["NN120E", "Anh văn chuyên môn - Thú y", 2, 30, 0],
                ["XH019",  "Pháp văn chuyên môn - KH&CN", 2, 30, 0, "FL003"]
            ]),
            ...rows(3, null, [
                ["NS120",  "Kiểm nghiệm sản phẩm động vật", 3, 30, 30],
                ["NS478T", "Bệnh dinh dưỡng động vật", 2, 20, 20],
                ["NS260E", "Luật Chăn nuôi - Thú y", 2, 30, 0]
            ]),
            ...rows(3, "NN_CN_10", [
                ["NN532",  "Kiểm nghiệm dược Thú y", 2, 20, 20],
                ["NN317",  "Nuôi động vật thí nghiệm", 2, 20, 20],
                ["NN318E", "Vệ sinh môi trường Chăn nuôi", 2, 20, 20],
                ["NN309E", "Quản lý sản xuất chăn nuôi", 2, 20, 20],
                ["NN338",  "Chăn nuôi gia súc nhai lại B", 2, 20, 20],
                ["NN308",  "Chăn nuôi ong", 2, 20, 20],
                ["NN336",  "Chăn nuôi dê", 2, 20, 20],
                ["NS230T", "Bệnh truyền lây giữa động vật và người", 2, 20, 20],
                ["NN310",  "Chăn nuôi chó, mèo", 2, 20, 20],
                ["NN319",  "Chăn nuôi thỏ", 2, 20, 20],
                ["NS245E", "Công nghệ sinh sản động vật", 2, 20, 20],
                ["TS233",  "Bệnh học thủy sản", 2, 20, 20],
                ["NN536",  "Công nghệ sinh học thú y", 2, 20, 20]
            ]),
            ...rows(3, "NN_TN_15", [
                ["NN572",  "Luận văn tốt nghiệp - Thú y", 15, 0, 450, "MIN_155"],
                ["NN570E", "Tiểu luận tốt nghiệp - Thú y", 6, 0, 180, "MIN_155"],
                ["NS280E", "Thú y chuyên ngành 1", 4, 45, 30, "MIN_155"],
                ["NS281E", "Thú y chuyên ngành 2", 5, 45, 60, "MIN_155"]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }
    /* =========================================================================
       9. SINH HỌC ỨNG DỤNG (7420203) — 161 TC (ĐC: 52 | CSN: 39 | CN: 70)
       ========================================================================= */
    function buildSinhHocUngDung(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011E", "XH012", "XH014", "KN001E", "KN002E"]),
            ...rows(1, null, [
                ["TN059", "Toán cao cấp B", 3, 45, 0],
                ["TN042", "Sinh học đại cương", 2, 30, 0],
                ["TN043", "TT. Sinh học đại cương", 1, 0, 30, "", "TN042"],
                ["TN019", "Hóa học đại cương", 3, 45, 0],
                ["TN020", "TT. Hóa học đại cương", 1, 0, 30, "", "TN019"],
                ["TN021", "Hóa vô cơ và hữu cơ đại cương", 2, 30, 0],
                ["TN022", "TT. Hóa vô cơ và hữu cơ đại cương", 1, 0, 30, "", "TN021"]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["NN126E",  "Di truyền học đại cương", 2, 30, 0],
                ["NN127",   "TT. Di truyền học đại cương", 1, 0, 30, "", "NN126E"],
                ["NN122",   "Sinh hóa A", 3, 45, 0],
                ["NN124",   "TT. Sinh hóa", 1, 0, 30, "", "NN122"],
                ["NN128T",  "Sinh lý thực vật A", 3, 45, 0],
                ["NN130",   "TT. Sinh lý thực vật", 1, 0, 30, "", "NN128T"],
                ["NS300",   "Sinh học phân tử đại cương", 2, 30, 0],
                ["NS278",   "TT. Sinh học phân tử đại cương", 1, 0, 30, "", "NS300"],
                ["CS112",   "Vi sinh học đại cương", 3, 45, 0],
                ["CS113",   "TT. Vi sinh học đại cương", 1, 0, 30, "", "CS112"],
                ["NN111ET", "Phương pháp nghiên cứu khoa học - Nông nghiệp", 2, 15, 30],
                ["NN184T",  "Xác suất thống kê và phép thí nghiệm - KHCT", 3, 30, 30],
                ["NS145E",  "Chất điều hòa sinh trưởng thực vật ứng dụng trong nông nghiệp", 2, 20, 20],
                ["KT005E",  "Quản trị doanh nghiệp đại cương", 2, 30, 0],
                ["NN131",   "Thổ nhưỡng B", 2, 20, 20],
                ["NS205",   "Sinh học ứng dụng đại cương", 2, 20, 20]
            ]),
            ...rows(2, "NN_CSN_2", [
                ["NS210", "Anh văn chuyên môn - SHUD", 2, 30, 0],
                ["XH019", "Pháp văn chuyên môn - KH&CN", 2, 30, 0]
            ]),
            ...rows(2, "NN_CSN_6", [
                ["NN373E", "Chọn giống cây trồng", 2, 20, 20],
                ["CS311E", "Protein và Enzim học", 2, 30, 0],
                ["CS312",  "TT. Protein và Enzim học", 1, 0, 30, "", "CS311E"],
                ["NN376",  "Dinh dưỡng cây trồng", 2, 20, 20],
                ["CS313E", "Tin sinh học", 2, 15, 30]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["NN495E", "Công nghệ sinh học vật nuôi", 2, 20, 20],
                ["NN105",  "Sinh lý gia súc", 3, 30, 30],
                ["NN110",  "Dược lý thú y", 2, 20, 20],
                ["NS374E", "Ứng dụng các hoạt chất thiên nhiên", 2, 30, 0],
                ["NS375",  "TT. Ứng dụng các hoạt chất thiên nhiên", 1, 0, 30, "", "NS374E"],
                ["NS376T", "Kỹ thuật sinh học", 2, 20, 20],
                ["TN340E", "Nuôi cấy mô thực vật", 2, 20, 20],
                ["NS400",  "Thực tập cơ sở - SHUD", 3, 0, 90],
                ["NS379",  "Thực tập giáo trình SHUD", 2, 0, 60],
                ["NS380",  "Phân tích sinh hóa hiện đại", 2, 20, 20],
                ["CS104E", "Vi sinh học công nghiệp", 2, 30, 0],
                ["CS105",  "TT. Vi sinh học công nghiệp", 1, 0, 30],
                ["NS384",  "Công nghệ sau thu hoạch rau hoa quả", 2, 20, 20],
                ["NS382",  "Tế bào học ứng dụng", 2, 20, 20],
                ["CS320E", "Công nghệ di truyền", 2, 30, 0],
                ["CS211",  "TT. Công nghệ di truyền", 1, 0, 30, "", "CS320E"],
                ["NS206",  "Sinh hóa học ứng dụng", 2, 20, 20],
                ["NS207",  "TT. Sinh hóa học ứng dụng", 1, 0, 30, "", "NS206"],
                ["NS208",  "Sinh lý học thực vật ứng dụng", 2, 20, 20],
                ["NS335E", "Thực phẩm chức năng", 2, 30, 0],
                ["NN390E", "Thực hành nông nghiệp tốt (GAP)", 2, 20, 20],
                ["NS267",  "Phương pháp thủy canh", 2, 20, 20],
                ["NS171",  "Kiểm nghiệm hàng hóa và nông sản", 2, 20, 20]
            ]),
            ...rows(3, "NN_CN_11", [
                ["KT240",  "Marketing nông nghiệp", 3, 30, 30],
                ["NN353",  "Dinh dưỡng và thức ăn gia súc", 2, 20, 20],
                ["NS383",  "Công nghệ sinh học thực vật", 2, 20, 20],
                ["NN388",  "Sinh lý Stress thực vật", 2, 20, 20],
                ["NS408",  "Ứng dụng công nghệ blockchain trong truy xuất nguồn gốc sản phẩm", 2, 20, 20],
                ["NS461",  "Nấm ăn và Nấm dược liệu", 2, 20, 20],
                ["NS264E", "Nông nghiệp công nghệ cao", 2, 25, 10],
                ["NS258",  "Kỹ thuật sản xuất cây ăn trái và rau sạch", 3, 30, 30],
                ["NN143",  "Hóa Bảo vệ thực vật B", 2, 20, 20]
            ]),
            ...rows(3, "NN_TN_15", [
                ["NS518",  "Luận văn tốt nghiệp - SHUD", 15, 0, 450, "MIN_125"],
                ["NS431E", "Tiểu luận tốt nghiệp - SHUD", 6, 0, 180, "MIN_125"],
                ["NN375E", "Công nghệ sinh học trong nông nghiệp", 2, 20, 20, "", "NS431E"],
                ["NN428E", "Vi sinh vật và chuyển hóa vật chất trong đất", 2, 20, 20, "", "NS431E"],
                ["NN518",  "Kỹ thuật trồng hoa và cây cảnh", 3, 30, 30, "", "NS431E"],
                ["NN401",  "Xử lý ra hoa", 2, 20, 20, "", "NS431E"],
                ["CS337",  "Công nghệ sản xuất phân sinh học và phân hữu cơ", 2, 15, 30, "", "NS431E"],
                ["NN513",  "Công nghệ sinh học trong bảo vệ thực vật", 2, 20, 20, "", "NS431E"],
                ["NN522",  "Dinh dưỡng hoa và cây cảnh", 2, 20, 20, "", "NS431E"],
                ["NS409",  "Quản lý và kiểm soát chất lượng sản phẩm", 2, 30, 0, "", "NS431E"],
                ["NS242",  "Công nghệ sản xuất phân bón cơ bản", 2, 20, 20, "", "NS431E"],
                ["TN384E", "Thử nghiệm sinh học", 2, 30, 0, "", "NS431E"]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

    /* =========================================================================
       10. BẢO VỆ THỰC VẬT — CHẤT LƯỢNG CAO (7620112C) — 168 TC (Chỉ từ K52)
           17 (Tiếng Anh tăng cường) + 38 (ĐC) + 40 (CSN) + 73 (CN)
       ========================================================================= */
    function buildBaoVeThucVatCLC(n) {
        const dc = [
            ...av17(n), ...qp(n), ...gdtc(n),
            ...rows(1, null, [
                ["CT003H", "Năng lực số ứng dụng (*)", 1, 15, 0],
                ["CT004H", "Thực hành năng lực số ứng dụng (*)", 2, 0, 60, "", "CT003H"]
            ]),
            ...ml(1), ...kl(n),
            ...rows(1, "TC_DC", [
                ["ML007",  "Logic học đại cương", 2, 30, 0],
                ["XH028",  "Xã hội học đại cương", 2, 30, 0],
                ["XH011E", "Cơ sở văn hóa Việt Nam", 2, 30, 0],
                ["XH012",  "Tiếng Việt thực hành", 2, 30, 0],
                ["KN002",  "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20],
                ["XH014",  "Văn bản và lưu trữ học đại cương", 2, 30, 0],
                ["KN001",  "Kỹ năng mềm", 2, 20, 20]
            ]),
            ...rows(1, null, [
                ["TN067H", "Sinh học đại cương", 3, 30, 30],
                ["TN068H", "Hóa hữu cơ và vô cơ", 3, 30, 30],
                ["TN059",  "Toán cao cấp B", 3, 45, 0]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["NS156H",  "Nhập môn Bảo vệ thực vật", 2, 10, 40],
                ["NS089H",  "Sinh hóa", 3, 30, 30],
                ["NS381H",  "Vi sinh vật trong nông nghiệp", 2, 20, 20],
                ["NS090H",  "Di truyền học đại cương", 3, 30, 30],
                ["NS091H",  "Sinh lý thực vật", 3, 30, 30],
                ["NS157H",  "Sinh thái học trong bảo vệ thực vật", 2, 30, 0],
                ["NN111HT", "Phương pháp nghiên cứu khoa học - Nông nghiệp", 2, 15, 30],
                ["NS092H",  "Thống kê ứng dụng trong Bảo vệ thực vật", 3, 30, 30],
                ["NS105H",  "Bệnh cây đại cương", 3, 30, 30],
                ["NN178H",  "Côn trùng đại cương", 3, 30, 30],
                ["NN376HT", "Dinh dưỡng cây trồng", 2, 20, 20]
            ]),
            ...rows(2, "NN_CSN_12", [
                ["NS093H", "Thổ nhưỡng", 2, 20, 20],
                ["NN232H", "Phì nhiêu đất", 2, 20, 20],
                ["NN369H", "Cây lúa", 2, 20, 20],
                ["NN361H", "Cây ăn trái", 2, 20, 20],
                ["NN370H", "Cây màu", 2, 20, 20],
                ["NN371H", "Cây rau", 2, 20, 20],
                ["NN362H", "Cây công nghiệp dài ngày", 2, 20, 20],
                ["NN363H", "Cây công nghiệp ngắn ngày", 2, 20, 20],
                ["NS102H", "Cây hoa kiểng", 2, 20, 20]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["NS094H",  "Côn trùng hại cây trồng 1", 3, 30, 30, "NN178H"],
                ["NS293H",  "Bệnh hại cây trồng 1", 3, 30, 30, "NS105H"],
                ["NS482H",  "Khoa học cỏ dại", 3, 30, 30],
                ["NS483H",  "Hóa bảo vệ thực vật", 2, 20, 20],
                ["NS484H",  "Độc chất học trong nông nghiệp", 2, 20, 20],
                ["NN416H",  "Động vật hại trong nông nghiệp", 2, 20, 20],
                ["NN427HT", "Phòng trừ sinh học côn trùng", 2, 20, 20, "NS094H"],
                ["NN429HT", "Phòng trừ sinh học bệnh cây trồng", 2, 20, 20, "NS293H"],
                ["NS158HT", "IPM và IPHM trong bảo vệ thực vật 1", 2, 20, 20, "NS094H, NS293H"],
                ["NN420",   "Thực tập giáo trình - BVTV", 2, 0, 60],
                ["NS159",   "Thực tập cơ sở - BVTV 1", 2, 0, 60],
                ["NS464",   "Thực tập cơ sở - BVTV 2", 2, 0, 60],
                ["NS485H",  "Công nghệ sinh học trong Bảo vệ thực vật", 3, 30, 30],
                ["NS238H",  "Côn trùng gây hại sau thu hoạch", 2, 20, 20, "NS094H"],
                ["NS307HT", "Tuyến trùng nông nghiệp", 2, 20, 20],
                ["NS486H",  "Phương pháp giám định côn trùng hại cây trồng", 2, 20, 20, "NN178H"],
                ["NS487H",  "Phương pháp giám định bệnh hại cây trồng", 2, 20, 20, "NS105H"],
                ["NS310HT", "Virus hại thực vật", 2, 20, 20],
                ["NN434H",  "Bệnh sau thu hoạch", 2, 20, 20, "NS293H"],
                ["NS227H",  "Bảo vệ thực vật trong canh tác hữu cơ", 2, 30, 0],
                ["NS264H",  "Nông nghiệp công nghệ cao", 2, 25, 10],
                ["NS488H",  "Tính kháng thuốc bảo vệ thực vật", 2, 20, 20]
            ]),
            ...rows(3, "NN_CN_10", [
                ["NN390H",  "Thực hành nông nghiệp tốt (GAP)", 2, 20, 20],
                ["NS246H",  "Công nghệ sinh thái trong bảo vệ thực vật", 2, 20, 20],
                ["NS161HT", "Kiểm dịch thực vật", 2, 20, 20],
                ["NS162HT", "Bệnh hại cây trồng có nguồn gốc từ đất", 2, 20, 20],
                ["NN428H",  "Vi sinh vật và chuyển hóa vật chất trong đất", 2, 20, 20],
                ["NS489H",  "Tác động của biến đổi khí hậu lên sinh vật gây hại", 2, 20, 20],
                ["NS490H",  "Các giải pháp tiên tiến trong bảo vệ thực vật", 2, 30, 0],
                ["NN432H",  "Chọn giống cây trồng trong bảo vệ thực vật", 2, 20, 20],
                ["CN004H",  "Khí tượng thủy văn", 2, 20, 20],
                ["KT396H",  "Marketing nông nghiệp", 2, 20, 20],
                ["NS313E",  "Kỹ năng giao tiếp trong nông nghiệp", 2, 20, 20],
                ["NN425H",  "Ứng dụng GIS và viễn thám trong BVTV", 2, 20, 20],
                ["NS408H",  "Ứng dụng công nghệ blockchain trong truy xuất nguồn gốc sản phẩm", 2, 15, 30]
            ]),
            ...rows(3, "NN_TN_15", [
                ["NS512H", "Luận văn tốt nghiệp - BVTV", 15, 0, 450, "MIN_125"],
                ["NS425H", "Tiểu luận tốt nghiệp - BVTV", 6, 0, 180, "MIN_125"],
                ["NS491H", "Côn trùng hại cây trồng 2", 3, 30, 30],
                ["NN286H", "Nông nghiệp sạch và bền vững", 2, 20, 20],
                ["NS492H", "Bệnh hại cây trồng 2", 4, 30, 60],
                ["NS493H", "Cỏ dại chuyên ngành", 3, 30, 30, "NS482H"],
                ["NS163H", "IPM và IPHM trong bảo vệ thực vật 2", 3, 30, 30]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }
/* =========================================================================
       11. THÚ Y — CHẤT LƯỢNG CAO (7640101C) — 173 TC
           17 (Tiếng Anh tăng cường) + 41 (ĐC) + 45 (CSN) + 70 (CN)
       ========================================================================= */
    function buildThuYCLC(n) {
        const dc = [
            ...av17(n), ...qp(n), ...gdtc(n),
            ...rows(1, null, [
                ["CT003H", "Năng lực số ứng dụng (*)", 1, 15, 0],
                ["CT004H", "Thực hành năng lực số ứng dụng (*)", 2, 0, 60, "", "CT003H"]
            ]),
            ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011E", "XH012", "KN002E", "XH014", "NN100"]),
            ...rows(1, null, [
                ["TN025",  "Sinh học đại cương A1", 2, 30, 0],
                ["TN027",  "TT. Sinh học đại cương A1", 1, 0, 30],
                ["NN109H", "Vi sinh đại cương - CNTY", 2, 20, 20],
                ["NN103H", "Di truyền và Chọn giống động vật", 2, 20, 20],
                ["NS276H", "Sinh học động vật", 2, 20, 20],
                ["NS121H", "Hoá sinh động vật", 3, 30, 30]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["NS141",  "Nhập môn Ngành Thú y", 2, 30, 0],
                ["NS117H", "Chẩn đoán lâm sàng", 2, 20, 20],
                ["NS353H", "Chẩn đoán cận lâm sàng", 2, 20, 20],
                ["NS173H", "Cơ thể học động vật", 3, 30, 30],
                ["NS174H", "Dinh dưỡng và Thức ăn vật nuôi", 3, 30, 30],
                ["NS320H", "Mô học động vật", 3, 30, 30],
                ["NS175H", "Sinh lý động vật", 3, 30, 30],
                ["NN173H", "Dược lý thú y", 3, 30, 30],
                ["NS295H", "Vi sinh Thú y", 3, 30, 30],
                ["NS176",  "Miễn dịch và Công nghệ vaccine", 3, 30, 30],
                ["NN174H", "Sinh lý bệnh Thú y", 2, 20, 20],
                ["NN141H", "Giải phẫu bệnh lý", 2, 20, 20],
                ["NN324H", "Vệ sinh Thú y", 2, 20, 20],
                ["NN114H", "Tin học ứng dụng trong Thú y", 2, 20, 20],
                ["NS459H", "Phúc lợi và Tập tính học động vật", 2, 30, 0],
                ["NS197H", "Phương pháp Nghiên cứu Khoa học - TY", 2, 30, 0]
            ]),
            ...rows(2, "NN_CSN_2A", [
                ["NN172H", "Xác suất thống kê và Phép thí nghiệm - CNTY", 2, 20, 20],
                ["NS279H", "Thiết bị và Dụng cụ Thú y", 2, 20, 20]
            ]),
            ...rows(2, "NN_CSN_2B", [
                ["TS252H", "Thủy sản đại cương", 2, 20, 20],
                ["NS177H", "Bệnh học phân tử", 2, 20, 20]
            ]),
            ...rows(2, "NN_CSN_2C", [
                ["NN341HT", "Độc chất học Thú y", 2, 20, 20],
                ["NN533H",  "Dược liệu", 2, 20, 20]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["NS178H", "Nội khoa động vật", 3, 30, 30],
                ["NS179H", "Sản khoa động vật", 3, 30, 30],
                ["NS180",  "Ngoại khoa động vật", 3, 30, 30],
                ["NN303",  "Dịch tễ học Thú y", 2, 20, 20],
                ["NS452H", "Bệnh truyền nhiễm gia súc", 2, 20, 20],
                ["NS453H", "Bệnh truyền nhiễm gia cầm", 2, 20, 20]
            ]),
            ...rows(3, "NN_CN_2_TT1", [
                ["NS184H", "Thực hành Thú y 1", 2, 0, 60],
                ["NS284H", "Thực tập ngoài trường 1", 2, 0, 60]
            ]),
            ...rows(3, "NN_CN_5A", [
                ["NS185H", "Thực hành Thú y 2", 5, 0, 150, "NS184H"],
                ["NS285H", "Thực tập ngoài trường 2", 5, 0, 150, "NS284H"]
            ]),
            ...rows(3, "NN_CN_5B", [
                ["NS186",  "Thực hành Thú y 3", 5, 0, 150, "NS185H"],
                ["NS286H", "Thực tập ngoài trường 3", 5, 0, 150, "NS285H"]
            ]),
            ...rows(3, null, [
                ["NS187HT", "Bệnh ký sinh động vật", 3, 30, 30],
                ["NN339H",  "Chăn nuôi heo", 2, 20, 20],
                ["NN337H",  "Chăn nuôi gia cầm", 2, 20, 20],
                ["NS245H",  "Công nghệ sinh sản động vật", 2, 20, 20],
                ["NS454H",  "Bệnh thú cưng", 3, 30, 30],
                ["NS120H",  "Kiểm nghiệm sản phẩm động vật", 2, 20, 20],
                ["NN304H",  "Bệnh dinh dưỡng động vật", 2, 20, 20],
                ["NN323",   "Luật Thú y", 2, 30, 0]
            ]),
            ...rows(3, "NN_CN_2_DUOC", [
                ["NN532H", "Kiểm nghiệm dược Thú y", 2, 20, 20],
                ["NS455H", "Dược lâm sàng", 2, 20, 20]
            ]),
            ...rows(3, "NN_CN_4_MSK", [
                ["NS456H",  "Một sức khỏe", 2, 30, 0],
                ["NS230HT", "Bệnh truyền lây giữa động vật và người", 2, 20, 20],
                ["NS460H",  "Bệnh học Thủy sản", 2, 20, 20]
            ]),
            ...rows(3, "NN_CN_4_CN", [
                ["NN317H", "Nuôi động vật thí nghiệm", 2, 20, 20],
                ["NN338H", "Chăn nuôi gia súc nhai lai", 2, 20, 20],
                ["NS457H", "Chăn nuôi thú cưng", 2, 30, 0],
                ["NS458H", "Quản trị Nghề Thú y", 2, 0, 60]
            ]),
            ...rows(3, "NN_TN_15", [
                ["NN572H", "Luận văn tốt nghiệp - Thú y", 15, 0, 450, "MIN_155"],
                ["NN570H", "Tiểu luận tốt nghiệp - Thú y", 6, 0, 180, "MIN_155"],
                ["NS280H", "Thú y Chuyên ngành 1", 4, 45, 30, "MIN_155"],
                ["NS281H", "Thú y Chuyên ngành 2", 5, 45, 60, "MIN_155"]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }
    /* =========================================================================
       ĐĂNG KÝ ĐƠN VỊ — TRƯỜNG NÔNG NGHIỆP (K51 & K52)
       ========================================================================= */
    const MAJORS_K51 = [
        {
            group: "Chương trình đại trà",
            items: [
                { code: "7620103",     name: "Khoa học đất - Quản lý đất và công nghệ phân bón" },
                { code: "7620110",     name: "Khoa học cây trồng" },
                { code: "7620110_CNC", name: "Khoa học cây trồng - Nông nghiệp công nghệ cao" },
                { code: "7620109",     name: "Nông học" },
                { code: "7620113",     name: "Công nghệ rau hoa quả và cảnh quan" },
                { code: "7620112",     name: "Bảo vệ thực vật" },
                { code: "7620105",     name: "Chăn nuôi" },
                { code: "7640101",     name: "Thú y" },
                { code: "7420203",     name: "Sinh học ứng dụng" }
            ]
        },
        {
            group: "Chương trình chất lượng cao",
            items: [
                { code: "7640101C",    name: "Thú y (CTCLC)" }
            ]
        }
    ];

    const MAJORS_K52 = [
        MAJORS_K51[0],
        {
            group: "Chương trình chất lượng cao",
            items: [
                { code: "7620112C",    name: "Bảo vệ thực vật (CTCLC)" },
                { code: "7640101C",    name: "Thú y (CTCLC)" }
            ]
        }
    ];

    const BOTH = ["K51", "K52"];

    window.CTDT.registerUnit({
        id: "truong-nong-nghiep",
        name: "Trường Nông nghiệp",
        cohorts: {
            K51: { majors: MAJORS_K51 },
            K52: { majors: MAJORS_K52 }
        },
        curriculumOfMajor: {
            "7620103":     "khd",
            "7620110":     "khct",
            "7620110_CNC": "nncnc",
            "7620109":     "nh",
            "7620113":     "rhqcq",
            "7620112":     "bvtv",
            "7620105":     "cn",
            "7640101":     "ty",
            "7420203":     "shud",
            "7620112C":    "bvtv_clc",
            "7640101C":    "ty_clc"
        },
        curricula: {
            khd:      { cohorts: BOTH,    build: buildKhoaHocDat },
            khct:     { cohorts: BOTH,    build: buildKhoaHocCayTrong },
            nncnc:    { cohorts: BOTH,    build: buildNongNghiepCNC },
            nh:       { cohorts: BOTH,    build: buildNongHoc },
            rhqcq:    { cohorts: BOTH,    build: buildRauHoaQuaCanhQuan },
            bvtv:     { cohorts: BOTH,    build: buildBaoVeThucVat },
            cn:       { cohorts: BOTH,    build: buildChanNuoi },
            ty:       { cohorts: BOTH,    build: buildThuY },
            shud:     { cohorts: BOTH,    build: buildSinhHocUngDung },
            bvtv_clc: { cohorts: ["K52"], build: buildBaoVeThucVatCLC },
            ty_clc:   { cohorts: BOTH,    build: buildThuYCLC }
        }
    });
})();