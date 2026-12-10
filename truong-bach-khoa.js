/* =====================================================================
   CHƯƠNG TRÌNH ĐÀO TẠO — TRƯỜNG BÁCH KHOA (K51 & K52)
   Ban hành theo Quyết định số 3268/QĐ-ĐHCT ngày 23/6/2026
   Đại trà (K51 & K52):
     - 7510401       Công nghệ kỹ thuật hóa học
     - 7580101       Kiến trúc
     - 7520103       Kỹ thuật cơ khí - Cơ khí chế tạo máy
     - 7520114       Kỹ thuật Cơ điện tử
     - 7480106_VM    Kỹ thuật máy tính - Thiết kế vi mạch bán dẫn
     - 7520130       Kỹ thuật ô tô
     - 7510402       Kỹ thuật vật liệu
     - 7580201       Kỹ thuật xây dựng
     - 7580205       Kỹ thuật xây dựng công trình giao thông
     - 7580202       Kỹ thuật xây dựng công trình thủy
     - 7520212       Kỹ thuật y sinh
     - 7520201       Kỹ thuật điện
     - 7520207       Kỹ thuật điện tử - Viễn thông
     - 7520216       Kỹ thuật điều khiển và Tự động hóa
     - 7510605       Logistics và Quản lý chuỗi cung ứng
     - 7510605_ST    Logistics và Quản lý chuỗi cung ứng (Cơ sở Sóc Trăng)
     - 7510601       Quản lý công nghiệp
   Đại trà (chỉ từ K52):
     - 7580205_DS    Kỹ thuật xây dựng công trình giao thông - Đường sắt tốc độ cao
     - 7580302       Quản lý xây dựng
   Chất lượng cao (K51 & K52):
     - 7510401C      Công nghệ kỹ thuật hóa học (CTCLC)
     - 7580201C      Kỹ thuật xây dựng (CTCLC)
     - 7520201C      Kỹ thuật điện (CTCLC)
     - 7520216C      Kỹ thuật điều khiển và Tự động hóa (CTCLC)
   Chất lượng cao (chỉ từ K52):
     - 7520103C      Kỹ thuật cơ khí (CTCLC)
   Phải được nạp SAU common.js.
   ===================================================================== */
(function () {
    if (!window.CTDT) return;
    const { mk, ELECTIVE_CAPS, generalEducation, generalEducationCLC } = window.CTDT;

    /* Khai báo các nhóm tự chọn riêng của Trường Bách khoa (tiền tố BK_) */
    Object.assign(ELECTIVE_CAPS, {
        BK_DC_2:   { max: 2,  label: "Tự chọn Giáo dục đại cương (tối đa 2 TC)" },
        BK_CSN_2:  { max: 2,  label: "Tự chọn Cơ sở ngành (tối đa 2 TC)" },
        BK_CSN_4:  { max: 4,  label: "Tự chọn Cơ sở ngành (tối đa 4 TC)" },
        BK_CSN_6:  { max: 6,  label: "Tự chọn Cơ sở ngành (tối đa 6 TC)" },
        BK_CSN_8:  { max: 8,  label: "Tự chọn Cơ sở ngành (tối đa 8 TC)" },
        BK_CSN_10: { max: 10, label: "Tự chọn Cơ sở ngành (tối đa 10 TC)" },
        BK_CN_2:   { max: 2,  label: "Tự chọn Chuyên ngành (tối đa 2 TC)" },
        BK_CN_4:   { max: 4,  label: "Tự chọn Chuyên ngành (tối đa 4 TC)" },
        BK_CN_6:   { max: 6,  label: "Tự chọn Chuyên ngành (tối đa 6 TC)" },
        BK_CN_8:   { max: 8,  label: "Tự chọn Chuyên ngành (tối đa 8 TC)" },
        BK_CN_10:  { max: 10, label: "Tự chọn Chuyên ngành (tối đa 10 TC)" },
        BK_CN_12:  { max: 12, label: "Tự chọn Chuyên ngành (tối đa 12 TC)" },
        BK_TN_15:  { max: 15, label: "Tự chọn Tốt nghiệp / Thay thế (tối đa 15 TC)" },
        BK_CN_21:  { max: 21, label: "Tự chọn Chuyên ngành (tối đa 21 TC)" },
        BK_CN_24:  { max: 24, label: "Tự chọn Chuyên ngành (tối đa 24 TC)" },
        BK_CSN_2A: { max: 2, label: "Tự chọn Cơ sở ngành - Ngoại ngữ chuyên ngành (tối đa 2 TC)" },
        BK_CSN_2B: { max: 2, label: "Tự chọn Cơ sở ngành - Lý luận & Di sản (tối đa 2 TC)" },
        BK_CN_2A:  { max: 2, label: "Tự chọn Chuyên ngành - Kiến trúc & Môi trường (tối đa 2 TC)" },
        BK_CN_2A:  { max: 2,  label: "Tự chọn Chuyên ngành - Ngoại ngữ chuyên môn (tối đa 2 TC)" },
        BK_CN_4A:  { max: 4,  label: "Tự chọn Chuyên ngành - Nhóm 1 (tối đa 4 TC)" },
        BK_CN_7:   { max: 7,  label: "Tự chọn Chuyên ngành - Nhóm 1 (tối đa 7 TC)" },
        BK_DC_4:   { max: 4,  label: "Nhóm tự chọn đại cương (tối đa 4 TC)" },
        BK_CN_5:   { max: 5,  label: "Tự chọn Chuyên ngành (tối đa 5 TC)" },
        BK_CN_6:   { max: 6,  label: "Tự chọn Chuyên ngành (tối đa 6 TC)" },
        BK_CN_3:   { max: 3,  label: "Tự chọn Chuyên ngành - Nhóm 1 (tối đa 3 TC)" },
        BK_CN_2B:  { max: 2,  label: "Tự chọn Chuyên ngành - Nhóm 2 (tối đa 2 TC)" },
        BK_CN_2C:  { max: 2,  label: "Tự chọn Chuyên ngành - Nhóm 3 (tối đa 2 TC)" },
        BK_CN_2D:  { max: 2,  label: "Tự chọn Chuyên ngành - Nhóm 5 (tối đa 2 TC)" },
        BK_CSN_8:  { max: 8,  label: "Tự chọn Cơ sở ngành (tối đa 8 TC)" },
        BK_CN_8:   { max: 8,  label: "Tự chọn Chuyên ngành (tối đa 8 TC)" },
        BK_CN_9:   { max: 9,  label: "Tự chọn Chuyên ngành (tối đa 9 TC)" },
        BK_TN_10:  { max: 10, label: "Luận văn / Tiểu luận / Chuyên đề tốt nghiệp (tối đa 10 TC)" },
        BK_CN_6B: { max: 6, label: "Tự chọn Chuyên ngành - Nhóm 2 (tối đa 6 TC)" },
        BK_CSN_4B: { max: 4, label: "Tự chọn Cơ sở ngành - Nhóm 2 (tối đa 4 TC)" },
        BK_CN_6B:  { max: 6, label: "Tự chọn Chuyên ngành - Nhóm 2 (tối đa 6 TC)" },
        BK_CN_7:   { max: 7,  label: "Tự chọn Chuyên ngành (tối đa 7 TC)" },
        BK_CSN_6:  { max: 6,  label: "Tự chọn Cơ sở ngành (tối đa 6 TC)" },
        BK_CN_13:  { max: 13, label: "Tự chọn Chuyên ngành (tối đa 13 TC)" },
        BK_TN_15:  { max: 15, label: "Tự chọn Tốt nghiệp & Chuyên đề (tối đa 15 TC)" },
        BK_TN_20:  { max: 20, label: "Tự chọn Chuyên ngành & Tốt nghiệp (tối đa 20 TC)" },
        BK_TN_30:  { max: 30, label: "Tự chọn Chuyên ngành & Tốt nghiệp (tối đa 30 TC)" },
        BK_CN_3:   { max: 3,  label: "Tự chọn Chuyên ngành - Nhóm 1 (tối đa 3 TC)" },
        BK_CN_2A:  { max: 2,  label: "Tự chọn Chuyên ngành - Nhóm 2 (tối đa 2 TC)" },
        BK_CN_2B:  { max: 2,  label: "Tự chọn Chuyên ngành - Nhóm 3 (tối đa 2 TC)" },
        BK_CN_8B:  { max: 8,  label: "Tự chọn Chuyên ngành - Nhóm 4 (tối đa 8 TC)" },
    });

    /* ------------------------------------------------------------------
       Tiện ích dùng chung cho các ngành Trường Bách khoa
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
        KN001:  ["KN001",  "Kỹ năng mềm", 2, 20, 20],
        KN001E: ["KN001E", "Kỹ năng mềm", 2, 20, 20],
        KN002:  ["KN002",  "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20],
        KN002E: ["KN002E", "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20]
    };
    function tcDc(codes) { return rows(1, "TC_DC", codes.map(c => DC[c])); }

    /* =========================================================================
       KHU VỰC DÁN CÁC HÀM build... CỦA TỪNG NGÀNH (KHI CÓ FILE PDF)
       ========================================================================= */

    // [Dán các hàm build... của từng ngành vào đây]
/* =========================================================================
       1. CÔNG NGHỆ KỸ THUẬT HÓA HỌC (7510401) — 161 TC (ĐC: 51 | CSN: 39 | CN: 71)
       ========================================================================= */
    function buildCongNgheKyThuatHoaHoc(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011", "XH012", "XH014", "KN001E", "KN002E"]),
            ...rows(1, null, [
                ["TN019", "Hóa học đại cương", 3, 45, 0],
                ["TN020", "TT. Hóa học đại cương", 1, 0, 30, "TN019"],
                ["TN099", "Vi - Tích phân", 4, 60, 0],
                ["TN013", "Đại số tuyến tính", 2, 30, 0],
                ["TN014", "Cơ và nhiệt đại cương", 2, 30, 0]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["KC064",  "An toàn phòng thí nghiệm hóa học", 2, 20, 20],
                ["KC057",  "Cơ sở hóa học vô cơ", 3, 45, 0],
                ["KC058",  "TT. Cơ sở hóa học vô cơ", 2, 0, 60, "KC057"],
                ["TN121",  "Hóa học hữu cơ - CNHH", 3, 45, 0],
                ["TN122",  "TT. Hóa học hữu cơ - CNHH", 2, 0, 60, "TN121"],
                ["KC140",  "Nhiệt động hóa học", 3, 30, 30],
                ["KC141",  "Động học và điện hóa học", 3, 30, 30],
                ["KC142",  "TT. Hóa lý kỹ thuật", 2, 0, 60, "KC140, KC141"],
                ["KC059",  "Cơ sở Hóa học phân tích", 2, 30, 0],
                ["KC060",  "TT. Cơ sở Hóa học phân tích", 2, 0, 60, "KC059"],
                ["KC143T", "Truyền vận", 3, 30, 30],
                ["KC144",  "Kỹ thuật xúc tác", 3, 30, 30],
                ["CN132E", "Hình họa và vẽ kỹ thuật - CK", 3, 45, 0]
            ]),
            ...rows(2, "BK_CSN_2", [
                ["XH019", "Pháp văn chuyên môn - KH&CN", 2, 30, 0],
                ["CN166", "Anh văn chuyên môn công nghệ hóa học", 2, 30, 0, "XH025"]
            ]),
            ...rows(2, "BK_CSN_4", [
                ["CT138",  "Toán kỹ thuật", 2, 30, 0],
                ["KC329E", "Xây dựng dự án kỹ thuật phục vụ cộng đồng (EPICS)", 2, 15, 30],
                ["CS302E", "Nhập môn công nghệ sinh học", 2, 30, 0],
                ["CN100",  "Nhập môn kỹ thuật", 2, 15, 30],
                ["KC120",  "Khoa học và kỹ thuật vật liệu đại cương", 3, 45, 0],
                ["CN563E", "Thiết kế và phân tích thí nghiệm", 3, 30, 30],
                ["CN500",  "Cơ học ứng dụng", 3, 30, 30],
                ["CN128",  "Kỹ thuật điện", 2, 20, 20],
                ["CN230",  "Kỹ thuật môi trường", 2, 30, 0]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["CN232",  "Thiết bị cơ lưu chất và cơ vật liệu rời", 3, 35, 20, "KC143T"],
                ["KC361",  "Quá trình và Thiết bị Truyền Nhiệt", 3, 35, 20, "KC140"],
                ["CN561",  "Truyền khối - CNHH", 3, 35, 20, "KC140"],
                ["CN233",  "TT. Quá trình và Thiết bị - CNHH", 2, 0, 60, "CN232, CN561"],
                ["CN491",  "Đồ án Quá trình và Thiết bị - CNHH", 2, 0, 60, "CN232, CN561"],
                ["CN240",  "Thực tập ngành nghề - CNHH", 2, 0, 60],
                ["KC325",  "Cơ sở thiết kế máy và thiết bị hóa chất", 2, 20, 20],
                ["CN231",  "Kỹ thuật phản ứng", 3, 35, 20],
                ["CN564T", "Các phương pháp phân tích hiện đại - CNHH", 3, 45, 0],
                ["CN565",  "TT. Các phương pháp phân tích hiện đại - CNHH", 1, 0, 30, "CN564T"],
                ["CN490",  "Đồ án chuyên ngành - CNHH", 2, 0, 60],
                ["CN197",  "Đồ án thiết kế và chế tạo sản phẩm - CNHH", 2, 0, 60]
            ]),
            ...rows(3, "BK_CN_4", [
                ["CN229",  "Cơ sở thiết kế nhà máy hóa chất", 2, 30, 0],
                ["CN255",  "Dụng cụ đo", 2, 15, 30],
                ["CN488E", "Tin học ứng dụng - CNHH", 2, 10, 40, "CT003"],
                ["CN198T", "Điều khiển quá trình - CNHH", 2, 30, 0]
            ]),
            ...rows(3, "BK_CN_24", [
                ["CN199T", "Hóa học và hóa lý polymer", 3, 30, 30],
                ["KC148",  "Vật liệu composite - CNHH", 3, 30, 30],
                ["KC149",  "Kỹ thuật sản xuất chất dẻo", 3, 30, 30],
                ["KC150",  "Kỹ thuật chế biến cao su", 3, 45, 0],
                ["KC151",  "Kỹ thuật gia công polymer", 3, 30, 30],
                ["KC152",  "Công nghệ hóa hương liệu", 3, 30, 30],
                ["KC153",  "Công nghệ hóa mỹ phẩm", 3, 30, 30],
                ["KC154",  "Công nghệ các chất hoạt động bề mặt", 3, 30, 30],
                ["KC155",  "Tổng hợp hữu cơ hóa dầu", 3, 45, 0],
                ["KC156E", "Kỹ thuật sản xuất dược chất", 3, 30, 30],
                ["KC157E", "Kỹ thuật sản xuất bột cellulose và giấy", 3, 45, 0],
                ["KC158E", "Nhiên liệu sinh học", 3, 30, 30],
                ["KC159",  "Hóa học chất rắn", 3, 30, 30],
                ["KC160E", "Công nghệ sản xuất các hợp chất vô cơ", 3, 30, 30],
                ["KC161E", "Kỹ thuật sản xuất vật liệu silicat", 3, 45, 0],
                ["KC162",  "Kỹ thuật sản xuất chất kết dính", 3, 45, 0],
                ["KC163",  "Kỹ thuật sản xuất thủy tinh", 3, 45, 0],
                ["KC164",  "Công nghệ điện hóa", 3, 30, 30],
                ["KC165",  "Ăn mòn kim loại", 3, 30, 30],
                ["KC289T", "Khoa học và công nghệ vật liệu nano", 3, 45, 0],
                ["KC556",  "Công nghệ sản xuất vật liệu bán dẫn", 3, 45, 0],
                ["KC555",  "Công nghệ chế tạo vi mạch", 3, 45, 0],
                ["KC560",  "Công nghệ vật liệu quang điện tử và bán dẫn", 3, 45, 0],
                ["KC557",  "Công nghệ sản xuất vật liệu nano trong thiết bị điện tử", 3, 45, 0],
                ["CN595",  "Kỹ thuật vi cấu trúc và vi chế tạo", 3, 45, 0],
                ["CN594",  "Kỹ thuật vật liệu năng lượng", 3, 45, 0]
            ]),
            ...rows(3, "BK_TN_15", [
                ["KC518",  "Luận văn tốt nghiệp - CNHH", 15, 0, 450, "MIN_125"],
                ["KC398",  "Tiểu luận tốt nghiệp - CNHH", 6, 0, 180, "MIN_125"],
                ["CN408T", "Quản lý sản xuất công nghiệp", 2, 20, 20],
                ["CN414",  "Quản lý kỹ thuật bảo trì công nghiệp", 2, 20, 20],
                ["CN394E", "Tự động hóa sản xuất công nghiệp", 2, 30, 0],
                ["CN201",  "Quản lý dự án công nghiệp", 2, 20, 20],
                ["CN419",  "Công nghệ sản xuất sạch", 2, 30, 0],
                ["TN300E", "Hóa học ứng dụng", 2, 30, 0, "TN019"],
                ["TN328",  "Kiểm nghiệm dược và thực phẩm", 2, 30, 0, "KC059"],
                ["CN247",  "Hóa học chất kích thích và bảo vệ thực vật", 2, 30, 0, "TN121"],
                ["KC363",  "Năng lượng tái tạo và quản lý", 2, 20, 20],
                ["KC136T", "Kiểm soát và quản lý chất lượng", 3, 30, 30]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

    /* =========================================================================
       2. CÔNG NGHỆ KỸ THUẬT HÓA HỌC — CTCLC (7510401C) — 168 TC
          17 (Tiếng Anh tăng cường) + 41 (ĐC) + 48 (CSN) + 62 (CN)
       ========================================================================= */
    function buildCongNgheKyThuatHoaHocCLC(n) {
        const dc = [
            ...av17(n), ...qp(n), ...gdtc(n),
            ...rows(1, null, [
                ["CT003H", "Năng lực số ứng dụng (*)", 1, 15, 0],
                ["CT004H", "Thực hành Năng lực số ứng dụng (*)", 2, 0, 60, "", "CT003H"]
            ]),
            ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011", "XH012", "XH014", "KN001E", "KN002E"]),
            ...rows(1, null, [
                ["KC108H", "Hóa học đại cương", 3, 45, 0],
                ["KC109H", "TT. Hóa học đại cương", 1, 0, 30],
                ["TN099",  "Vi - Tích phân", 4, 60, 0],
                ["TN013",  "Đại số tuyến tính", 2, 30, 0],
                ["TN014",  "Cơ và nhiệt đại cương", 2, 30, 0]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["KC064H",  "An toàn phòng thí nghiệm hóa học", 2, 20, 20],
                ["KC102H",  "Hóa học vô cơ", 3, 45, 0],
                ["KC103H",  "TT. Hóa vô cơ", 2, 0, 60],
                ["KC104H",  "Hóa hữu cơ", 3, 45, 0],
                ["KC105H",  "TT. Hóa hữu cơ", 2, 0, 60],
                ["KC190H",  "Hóa lý: Nhiệt động hóa học", 3, 30, 30],
                ["KC200H",  "Hóa lý: Động học và điện hóa học", 3, 30, 30],
                ["KC098H",  "TT. Hóa lý", 2, 0, 60],
                ["KC189H",  "Hóa phân tích", 3, 30, 30],
                ["KC110H",  "TT. Hóa phân tích", 2, 0, 60],
                ["KC370HT", "Truyền vận", 3, 30, 30],
                ["CN132",   "Hình họa và vẽ kỹ thuật - CK", 3, 30, 30]
            ]),
            ...rows(2, "BK_CSN_4", [
                ["CN500",  "Cơ học ứng dụng", 3, 30, 30],
                ["CN128",  "Kỹ thuật điện", 2, 20, 20],
                ["CS302E", "Nhập môn công nghệ sinh học", 2, 30, 0],
                ["KC238H", "Khoa học và kỹ thuật vật liệu đại cương", 2, 30, 0],
                ["KC100H", "Toán kỹ thuật", 2, 30, 0],
                ["CN100",  "Nhập môn kỹ thuật", 2, 15, 30],
                ["KC113H", "Thiết kế và phân tích thí nghiệm", 3, 30, 30]
            ]),
            ...rows(2, null, [
                ["KC114H", "Tham quan định hướng ngành nghề", 2, 0, 60],
                ["KC115H", "Thiết bị cơ lưu chất và vật liệu rời", 3, 35, 20, "KC370HT"],
                ["KC116H", "Nhiệt động lực học và truyền nhiệt", 3, 30, 30, "KC190H"],
                ["KC239H", "Quá trình và thiết bị truyền khối - KTHH", 3, 35, 20, "KC190H"],
                ["KC118H", "TT. Quá trình và thiết bị", 2, 0, 60, "KC116H, KC239H"]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["KC119H",  "Đồ án Quá trình và thiết bị", 2, 0, 60, "KC118H"],
                ["KC325H",  "Cơ sở thiết kế máy và thiết bị hóa chất", 3, 30, 30],
                ["KC122H",  "Kỹ thuật phản ứng", 3, 35, 20],
                ["KC123HT", "Các phương pháp phân tích hiện đại", 3, 45, 0],
                ["KC244H",  "TT. Các phương pháp phân tích hiện đại", 1, 0, 30, "KC123HT"],
                ["KC125H",  "Seminar chuyên ngành", 2, 0, 60],
                ["KC126H",  "Đồ án thiết kế và chế tạo sản phẩm", 2, 0, 60],
                ["KC132HT", "Hóa học và Hóa lý polymer", 3, 30, 30],
                ["CN333H",  "Hóa học chất rắn", 3, 30, 30]
            ]),
            ...rows(3, "BK_CN_4", [
                ["KC127H",  "Cơ sở thiết kế nhà máy hóa chất", 2, 30, 0],
                ["KC128H",  "Dụng cụ đo", 2, 15, 30],
                ["KC129H",  "Tin học trong công nghệ hóa học", 2, 10, 40, "CT003H"],
                ["KC131HT", "Điều khiển quá trình", 2, 30, 0]
            ]),
            ...rows(3, "BK_CN_21", [
                ["KC192H",  "Kỹ thuật xúc tác", 3, 30, 30, "KC200H"],
                ["KC193H",  "Vật liệu composite - CNHH", 3, 40, 10, "KC132HT"],
                ["KC194H",  "Kỹ thuật sản xuất chất dẻo", 3, 35, 20, "KC132HT"],
                ["KC195H",  "Công nghệ hóa hương liệu", 3, 40, 10],
                ["KC196H",  "Công nghệ hóa mỹ phẩm", 3, 40, 10],
                ["KC197H",  "Công nghệ các chất hoạt động bề mặt", 3, 35, 20],
                ["KC198H",  "Tổng hợp hữu cơ hóa dầu", 3, 40, 10, "KC104H"],
                ["KC240H",  "Kỹ thuật sản xuất bột cellulose - giấy", 3, 40, 10],
                ["KC265HT", "Kỹ thuật sản xuất vật liệu silicate", 3, 35, 20],
                ["KC268H",  "Vật liệu gốm sứ kỹ thuật", 3, 40, 10],
                ["KC270H",  "Kỹ thuật sản xuất chất kết dính", 3, 30, 30],
                ["KC147HE", "Kỹ thuật sản xuất thủy tinh", 3, 40, 10],
                ["KC271H",  "Công nghệ điện hóa", 3, 40, 10],
                ["KC272H",  "Ăn mòn kim loại", 3, 30, 30],
                ["KC273H",  "Kỹ thuật xử lý nước thải", 3, 35, 20],
                ["KC274H",  "Nhiên liệu sinh học", 3, 35, 20],
                ["KC289HT", "Khoa học và công nghệ vật liệu nano", 3, 45, 0],
                ["KC556H",  "Công nghệ sản xuất vật liệu bán dẫn", 3, 45, 0],
                ["KC555H",  "Công nghệ chế tạo vi mạch", 3, 45, 0],
                ["KC560H",  "Công nghệ vật liệu quang điện tử và bán dẫn", 3, 45, 0],
                ["KC557H",  "Công nghệ sản xuất vật liệu nano trong thiết bị điện tử", 3, 45, 0],
                ["CN594H",  "Kỹ thuật vật liệu năng lượng", 3, 45, 0],
                ["CN595H",  "Kỹ thuật vi cấu trúc và vi chế tạo", 3, 45, 0]
            ]),
            ...rows(3, "BK_TN_15", [
                ["KC518H", "Luận văn tốt nghiệp - CNHH", 15, 0, 450, "MIN_125"],
                ["KC398H", "Tiểu luận tốt nghiệp - CNHH", 6, 0, 180, "MIN_125"],
                ["CN408T", "Quản lý sản xuất công nghiệp", 2, 20, 20],
                ["CN414",  "Quản lý kỹ thuật bảo trì công nghiệp", 2, 20, 20],
                ["CN394E", "Tự động hóa sản xuất công nghiệp", 2, 15, 30],
                ["CN201",  "Quản lý dự án công nghiệp", 2, 20, 20],
                ["CN419",  "Công nghệ sản xuất sạch", 2, 30, 0],
                ["TN300",  "Hóa học ứng dụng", 2, 30, 0],
                ["TN328",  "Kiểm nghiệm dược và thực phẩm", 2, 30, 0],
                ["KC136T", "Kiểm soát và quản lý chất lượng", 3, 30, 30]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

/* =========================================================================
       3. KIẾN TRÚC (7580101) — 170 TC (ĐC: 43 | CSN: 59 | CN: 68)
       ========================================================================= */
    function buildKienTruc(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011", "XH012", "XH014", "KN001E", "KN002E"]),
            ...rows(1, null, [
                ["TN006", "Toán cao cấp A", 4, 60, 0]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["KC074", "Hội họa: Tĩnh vật và trang trí", 2, 0, 60],
                ["KC075", "Ký họa kiến trúc", 2, 0, 60, "KC074"],
                ["KC076", "Hình học họa hình", 3, 30, 30]
            ]),
            ...rows(2, "BK_CSN_2A", [
                ["KC077E", "Anh văn chuyên ngành kiến trúc", 2, 30, 0],
                ["XH019",  "Pháp văn chuyên môn - KH&CN", 2, 30, 0]
            ]),
            ...rows(2, null, [
                ["KC078",  "Kiến trúc nhập môn", 2, 15, 30],
                ["KC079",  "Cấu tạo kiến trúc cơ sở", 3, 30, 30, "KC076"],
                ["KC080",  "Cấu tạo nhà nhịp lớn", 2, 15, 30, "KC079"],
                ["KC081",  "Đồ án diễn họa kiến trúc", 2, 0, 60, "", "KC076"],
                ["KC082",  "Đồ án vẽ ghi", 2, 0, 60, "", "KC076"],
                ["KC083",  "Đồ án sáng tác nhỏ", 2, 0, 60, "KC082"],
                ["KC084",  "Đồ án thiết kế nhanh cơ sở", 2, 0, 60],
                ["KC085E", "Tin học chuyên ngành kiến trúc cơ bản", 2, 0, 60],
                ["KC086E", "Tin học chuyên ngành kiến trúc nâng cao", 3, 0, 90],
                ["KC087",  "Nguyên lý thiết kế công trình nhà ở", 2, 30, 0, "KC078"],
                ["KC088",  "Nguyên lý thiết kế công trình công cộng", 3, 45, 0, "KC078"],
                ["KC089",  "Nguyên lý thiết kế kiến trúc công trình công nghiệp", 2, 30, 0, "KC078"],
                ["KC090E", "Lý thuyết quy hoạch đô thị", 2, 30, 0],
                ["KC091",  "Lịch sử kiến trúc phương Tây và đương đại nước ngoài", 3, 45, 0],
                ["KC092",  "Lịch sử kiến trúc phương Đông và Việt Nam", 2, 30, 0],
                ["KC093",  "Bố cục tạo hình", 2, 0, 60, "KC078"],
                ["KC094",  "Cơ học công trình", 2, 30, 0],
                ["KC095",  "Kết cấu công trình kiến trúc", 2, 30, 0, "KC094"]
            ]),
            ...rows(2, "BK_CSN_4", [
                ["KC096",  "Trắc địa bản đồ", 2, 30, 0],
                ["CN104",  "Vật liệu xây dựng", 2, 30, 0],
                ["KC041E", "Phương pháp nghiên cứu trong xây dựng - kiến trúc", 2, 30, 0],
                ["KC461",  "Cơ học đất và nền móng", 2, 30, 0]
            ]),
            ...rows(2, "BK_CSN_2B", [
                ["KC097E", "Mỹ học đại cương", 2, 30, 0],
                ["KC098E", "Bảo tồn và trùng tu di sản kiến trúc", 2, 30, 0],
                ["KC099E", "Lịch sử đô thị", 2, 30, 0]
            ]),
            ...rows(2, null, [
                ["KC042E", "Nguyên lý thiết kế nội - ngoại thất", 2, 30, 0],
                ["KC043",  "Không gian khán phòng, khán đài", 2, 30, 0]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["KC100",   "Nhiệt và khí hậu kiến trúc", 3, 30, 30],
                ["KC437",   "Quang học và âm học kiến trúc", 3, 30, 30],
                ["KC438",   "Đồ án nhà ở riêng lẻ", 2, 0, 60, "KC087"],
                ["KC439",   "Đồ án công trình hành chính", 2, 0, 60, "KC088"],
                ["KC440",   "Đồ án công trình giáo dục", 2, 0, 60, "KC088"],
                ["KC441",   "Đồ án công trình văn hóa", 2, 0, 60, "KC088"],
                ["KC442",   "Đồ án công trình thương mại", 2, 0, 60, "KC088"],
                ["KC443",   "Đồ án chung cư", 2, 0, 60, "KC087"],
                ["KC444",   "Đồ án công trình y tế", 2, 0, 60, "KC088"],
                ["KC445",   "Đồ án công trình công nghiệp", 2, 0, 60, "KC089"],
                ["KC569",   "Đồ án kiến trúc nội - ngoại thất", 2, 0, 60, "KC042E, KC088"],
                ["KC447",   "Đồ án quy hoạch đơn vị ở", 2, 0, 60, "KC090E"],
                ["KC565",   "Đồ án công trình khán phòng", 2, 0, 60, "KC437, KC043, KC088"],
                ["KC566",   "Đồ án công trình thể thao", 2, 0, 60, "KC080, KC043, KC088"],
                ["KC567",   "Đồ án tổng hợp", 2, 0, 60],
                ["KC451",   "Đồ án thiết kế nhanh nâng cao", 2, 0, 60, "KC088, KC090E"],
                ["CN351E",  "Tổ chức thi công", 2, 30, 0, "KC094"],
                ["KC585ET", "Mô hình thông tin xây dựng (BIM)", 3, 0, 90]
            ]),
            ...rows(3, "BK_CN_4", [
                ["KC453", "Chuyên đề công trình y tế - nghỉ dưỡng", 2, 0, 60, "KC088"],
                ["KC454", "Chuyên đề công trình văn hóa - giáo dục", 2, 0, 60, "KC088"],
                ["KC455", "Chuyên đề công trình thương mại - dịch vụ", 2, 0, 60, "KC088"],
                ["KC542", "Chuyên đề công trình cao tầng", 2, 0, 60]
            ]),
            ...rows(3, "BK_CN_2A", [
                ["KC456",  "Kiến trúc, môi trường và con người", 2, 30, 0],
                ["KC457",  "Kiến trúc cảnh quan", 2, 30, 0, "KC090E"],
                ["KC248E", "Công trình xanh", 2, 25, 10]
            ]),
            ...rows(3, "BK_CN_6", [
                ["KC458",  "Hạ tầng kỹ thuật đô thị", 2, 15, 30],
                ["CN374",  "Quy hoạch giao thông", 2, 25, 10],
                ["KC459E", "Nhà cao tầng", 2, 30, 0, "KC088"],
                ["MT534",  "Chuyên đề 1: Đô thị thông minh", 2, 0, 60],
                ["KC460E", "Tư vấn đầu tư xây dựng", 2, 30, 0],
                ["KC581",  "Hệ thống kỹ thuật và trang thiết bị công trình", 2, 30, 0, "KC088"],
                ["CN337E", "Luật xây dựng", 2, 30, 0],
                ["KC575",  "Dự toán xây dựng", 2, 0, 60],
                ["CN514T", "Quản lý dự án xây dựng", 3, 45, 0],
                ["CN039T", "Vật liệu xây dựng tiên tiến", 2, 30, 0, "CN104"],
                ["KC589T", "Kiểm định chất lượng công trình xây dựng", 3, 45, 0]
            ]),
            ...rows(3, null, [
                ["KC462", "Thực tập ngành nghề Kiến trúc", 2, 0, 60, "", "KC567"],
                ["KC528", "Luận văn tốt nghiệp Kiến trúc", 15, 0, 450, "MIN_135"]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

/* =========================================================================
       4. KỸ THUẬT CƠ KHÍ - CƠ KHÍ CHẾ TẠO MÁY (7520103) — 161 TC (ĐC: 52 | CSN: 36 | CN: 73)
       ========================================================================= */
    function buildKyThuatCoKhiCTM(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011E", "XH012", "XH014", "KN001E", "KN002E"]),
            ...rows(1, null, [
                ["TN099",  "Vi - Tích phân", 4, 60, 0],
                ["TN012",  "Đại số tuyến tính và hình học", 4, 60, 0],
                ["TN010",  "Xác suất thống kê", 3, 45, 0],
                ["CN008E", "Kỹ thuật Cơ khí đại cương", 2, 30, 0]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["CN132E", "Hình họa và vẽ kỹ thuật - CK", 3, 45, 0],
                ["KC114",  "Đồ họa kỹ thuật trên máy tính", 2, 0, 60, "CN132E"],
                ["CN138",  "Dung sai và kỹ thuật đo", 2, 20, 20, "CN132E"],
                ["CN136",  "Cơ lý thuyết - CK", 3, 45, 0],
                ["CN137",  "Sức bền vật liệu - CK", 3, 45, 0, "CN136"],
                ["CN142",  "Cơ học máy", 3, 45, 0, "CN136"],
                ["CN189",  "Cơ học lưu chất - CK", 2, 30, 0],
                ["CN139",  "Nhiệt động lực học và truyền nhiệt", 3, 35, 20],
                ["CN145",  "Cơ sở thiết kế máy", 3, 30, 30, "CN137", "CN138"],
                ["CN155E", "Khoa học về an toàn và bảo hộ lao động", 2, 30, 0],
                ["KC475",  "Kỹ thuật điện - điện tử", 2, 20, 20],
                ["CN147E", "Vật liệu cơ khí và nhiệt luyện", 2, 30, 0],
                ["KC343",  "Lập trình ứng dụng - CK", 2, 0, 60, "CT003"],
                ["CN195",  "Đồ án Cơ sở thiết kế máy", 2, 0, 60, "CN145"],
                ["CN398",  "Thực tập ngành nghề cơ khí chế tạo máy", 2, 0, 60]
            ])
        ];
        const cn = [
            ...rows(3, "BK_CN_2A", [
                ["CN156", "Anh văn chuyên môn cơ khí", 2, 30, 0, "CN145"],
                ["XH019", "Pháp văn chuyên môn - KH&CN", 2, 30, 0, "FL003"]
            ]),
            ...rows(3, null, [
                ["KC554",   "Công nghệ chế tạo máy", 3, 45, 0],
                ["CN393E",  "Các phương pháp gia công đặc biệt", 2, 25, 10],
                ["CN482",   "Máy công cụ", 2, 30, 0],
                ["CN049",   "Thực tập Nguội, hàn, rèn, đúc", 2, 0, 60],
                ["CN050",   "Thực tập Gia công cắt gọt", 2, 0, 60],
                ["CN392",   "CAD/CAM/CNC", 3, 15, 60],
                ["CN043",   "Thực tập Gia công CNC", 3, 0, 90],
                ["CN529",   "Đồ án Công nghệ chế tạo máy", 2, 0, 60],
                ["KC342",   "Lập trình PLC", 3, 30, 30],
                ["KC381",   "Vi điều khiển ứng dụng", 2, 0, 60],
                ["KC337T",  "Kỹ thuật điều khiển tự động", 3, 30, 30],
                ["CN149",   "Truyền động thủy lực và khí nén", 2, 20, 20],
                ["KC383",   "Đồ án Điều khiển tự động", 2, 0, 60],
                ["KC364T",  "Robot công nghiệp", 3, 35, 20],
                ["KC262",   "Kỹ thuật bảo trì công nghiệp", 2, 30, 0],
                ["KC061",   "Thực tập doanh nghiệp - CK", 2, 0, 60],
                ["CN552ET", "Phương pháp nghiên cứu và viết báo cáo khoa học", 2, 30, 0]
            ]),
            ...rows(3, "BK_CN_12", [
                ["CN390",   "Công nghệ và thiết bị tạo phôi", 2, 30, 0],
                ["CN391",   "Công nghệ chế tạo khuôn mẫu", 2, 30, 0],
                ["CN061",   "Đồ án thiết kế chế tạo khuôn mẫu", 2, 0, 60],
                ["CN413E",  "Tạo mẫu nhanh", 2, 30, 0],
                ["CN394E",  "Tự động hoá sản xuất công nghiệp", 2, 30, 0],
                ["KC559T",  "Công nghệ thị giác máy và ứng dụng", 2, 30, 0],
                ["KC550T",  "Cơ học biến dạng", 3, 45, 0],
                ["KC184ET", "Công nghệ vật liệu mới", 3, 45, 0],
                ["KC183ET", "Mô hình hóa và mô phỏng hệ thống", 3, 45, 0],
                ["CN542T", "Kinh tế kỹ thuật", 3, 30, 30],
                ["KC181T", "Động lực học nâng cao", 3, 45, 0],
                ["KC558T", "Công nghệ sau thu hoạch", 3, 45, 0],
            ]),
            ...rows(3, "BK_CN_4A", [
                ["CN439",  "Kỹ thuật điều hòa nhiệt độ và thông gió", 2, 20, 20],
                ["CN445",  "Kỹ thuật lò hơi", 2, 20, 20],
                ["CN591T", "Nông nghiệp chính xác", 2, 30, 0]
            ]),
            ...rows(3, "BK_TN_15", [
                ["KC515",  "Luận văn tốt nghiệp - CKCTM", 15, 0, 450, "MIN_125"],
                ["KC395",  "Tiểu luận tốt nghiệp - CKCTM", 6, 0, 180, "MIN_125"],
                ["CN152",  "Phương pháp thí nghiệm và xử lý số liệu", 2, 30, 0],
                ["CN484E", "Thiết kế trang bị công nghệ", 2, 15, 30],
                ["CN399E", "Trang bị điện trong máy công nghiệp", 2, 30, 0],
                ["CN442",  "Điện công nghiệp", 2, 20, 20],
                ["CN556",  "Kỹ thuật sấy và bảo quản nông sản thực phẩm", 3, 45, 0]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

/* =========================================================================
       5. KỸ THUẬT CƠ KHÍ — CTCLC (7520103C) — 168 TC (Chỉ từ K52)
          17 (Tiếng Anh tăng cường) + 44 (ĐC) + 36 (CSN) + 71 (CN)
       ========================================================================= */
    function buildKyThuatCoKhiCLC(n) {
        const dc = [
            ...av17(n), ...qp(n), ...gdtc(n), ...nls(), ...ml(1), ...kl(n),
            ...rows(1, "BK_DC_4", [
                ["ML007",  "Logic học đại cương", 2, 30, 0],
                ["XH028",  "Xã hội học đại cương", 2, 30, 0],
                ["XH011E", "Cơ sở văn hóa Việt Nam", 2, 30, 0],
                ["XH012",  "Tiếng Việt thực hành", 2, 30, 0],
                ["XH014",  "Văn bản và lưu trữ học đại cương", 2, 30, 0],
                ["KN001",  "Kỹ năng mềm", 2, 20, 20],
                ["KN002",  "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20],
                ["TN014",  "Cơ nhiệt đại cương", 2, 30, 0]
            ]),
            ...rows(1, null, [
                ["TN099",  "Vi - Tích phân", 4, 60, 0],
                ["TN012",  "Đại số tuyến tính và hình học", 4, 60, 0],
                ["TN010",  "Xác suất thống kê", 3, 45, 0],
                ["CN008E", "Kỹ thuật Cơ khí đại cương", 2, 30, 0]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["CN132H", "Hình họa và vẽ kỹ thuật - CK", 3, 45, 0],
                ["KC114",  "Đồ họa kỹ thuật trên máy tính", 2, 0, 60, "CN132H"],
                ["CN138H", "Dung sai và kỹ thuật đo", 2, 20, 20, "CN132H"],
                ["CN136H", "Cơ lý thuyết - CK", 3, 45, 0],
                ["CN137H", "Sức bền vật liệu - CK", 3, 45, 0, "CN136H"],
                ["CN142H", "Cơ học máy", 3, 45, 0, "CN136H"],
                ["CN189H", "Cơ học lưu chất - CK", 2, 30, 0],
                ["CN139H", "Nhiệt động lực học và truyền nhiệt", 3, 35, 20],
                ["CN145H", "Cơ sở thiết kế máy", 3, 30, 30, "CN137H", "CN138H"],
                ["CN155H", "Khoa học về an toàn và bảo hộ lao động", 2, 30, 0],
                ["KC475H", "Kỹ thuật điện - điện tử", 2, 20, 20],
                ["CN147H", "Vật liệu cơ khí và nhiệt luyện", 2, 30, 0],
                ["KC343H", "Lập trình ứng dụng - CK", 2, 0, 60],
                ["CN195",  "Đồ án Cơ sở thiết kế máy", 2, 0, 60, "CN145H"],
                ["CN398",  "Thực tập ngành nghề cơ khí chế tạo máy", 2, 0, 60]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["KC554",   "Công nghệ chế tạo máy", 3, 45, 0],
                ["CN393H",  "Các phương pháp gia công đặc biệt", 2, 25, 10],
                ["CN482H",  "Máy công cụ", 2, 30, 0],
                ["CN049",   "Thực tập Nguội, hàn, rèn, đúc", 2, 0, 60],
                ["CN050",   "Thực tập Gia công cắt gọt", 2, 0, 60],
                ["CN392H",  "CAD/CAM/CNC", 3, 15, 60],
                ["CN043",   "Thực tập Gia công CNC", 3, 0, 90],
                ["CN529",   "Đồ án Công nghệ chế tạo máy", 2, 0, 60],
                ["KC342H",  "Lập trình PLC", 3, 30, 30],
                ["KC381H",  "Vi điều khiển ứng dụng", 2, 0, 60],
                ["KC337HT", "Kỹ thuật điều khiển tự động", 3, 30, 30],
                ["CN149H",  "Truyền động thủy lực và khí nén", 2, 20, 20],
                ["KC383",   "Đồ án Điều khiển tự động", 2, 0, 60],
                ["KC364HT", "Robot công nghiệp", 3, 35, 20],
                ["KC262H",  "Kỹ thuật bảo trì công nghiệp", 2, 30, 0],
                ["KC061",   "Thực tập doanh nghiệp - CK", 2, 0, 60],
                ["CN552ET", "Phương pháp nghiên cứu và viết báo cáo khoa học", 2, 30, 0]
            ]),
            ...rows(3, "BK_CN_12", [
                ["CN390H",  "Công nghệ và thiết bị tạo phôi", 2, 30, 0],
                ["CN391H",  "Công nghệ chế tạo khuôn mẫu", 2, 30, 0],
                ["CN061",   "Đồ án thiết kế chế tạo khuôn mẫu", 2, 0, 60],
                ["CN413H",  "Tạo mẫu nhanh", 2, 30, 0],
                ["CN394H",  "Tự động hoá sản xuất công nghiệp", 2, 30, 0],
                ["KC559H",  "Công nghệ thị giác máy và ứng dụng", 2, 30, 0],
                ["KC550HT", "Cơ học biến dạng", 3, 45, 0],
                ["KC184ET", "Công nghệ vật liệu mới", 3, 45, 0],
                ["KC183ET", "Mô hình hóa và mô phỏng hệ thống", 3, 45, 0]
            ]),
            ...rows(3, "BK_CN_4A", [
                ["CN542HT", "Kinh tế kỹ thuật", 3, 30, 30],
                ["KC181HT", "Động lực học nâng cao", 3, 45, 0],
                ["KC558HT", "Công nghệ sau thu hoạch", 3, 45, 0],
                ["CN439H",  "Kỹ thuật điều hòa nhiệt độ và thông gió", 2, 20, 20],
                ["CN445H",  "Kỹ thuật lò hơi", 2, 20, 20],
                ["CN591HT", "Nông nghiệp chính xác", 2, 30, 0]
            ]),
            ...rows(3, "BK_TN_15", [
                ["KC515H", "Luận văn tốt nghiệp - CKCTM", 15, 0, 450, "MIN_125"],
                ["KC395H", "Tiểu luận tốt nghiệp - CKCTM", 6, 0, 180, "MIN_125"],
                ["CN152H", "Phương pháp thí nghiệm và xử lý số liệu", 2, 30, 0],
                ["CN484H", "Thiết kế trang bị công nghệ", 2, 15, 30],
                ["CN399H", "Trang bị điện trong máy công nghiệp", 2, 30, 0],
                ["CN442H", "Điện công nghiệp", 2, 20, 20],
                ["CN556H", "Kỹ thuật sấy và bảo quản nông sản thực phẩm", 3, 45, 0]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

 /* =========================================================================
       6. KỸ THUẬT CƠ ĐIỆN TỬ (7520114) — 161 TC (ĐC: 54 | CSN: 43 | CN: 64)
       ========================================================================= */
    function buildKyThuatCoDienTu(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...rows(1, "BK_DC_2", [
                ["ML007",  "Logic học đại cương", 2, 30, 0],
                ["XH028",  "Xã hội học đại cương", 2, 30, 0],
                ["XH011",  "Cơ sở văn hóa Việt Nam", 2, 30, 0],
                ["XH012",  "Tiếng Việt thực hành", 2, 30, 0],
                ["XH014",  "Văn bản và lưu trữ học đại cương", 2, 30, 0],
                ["KN001E", "Kỹ năng mềm", 2, 20, 20]
            ]),
            ...rows(1, null, [
                ["CN201",  "Quản lý dự án công nghiệp", 2, 20, 20],
                ["KN002E", "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20],
                ["TN099",  "Vi - Tích phân", 4, 60, 0],
                ["TN012",  "Đại số tuyến tính và hình học", 4, 60, 0],
                ["TN048",  "Vật lý đại cương", 3, 45, 0]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["CN100",  "Nhập môn kỹ thuật", 2, 15, 30],
                ["KC491",  "Toán cơ sở cho hệ thống điều khiển", 2, 30, 0],
                ["CN136",  "Cơ lý thuyết - CK", 3, 45, 0],
                ["CN137",  "Sức bền vật liệu - CK", 3, 45, 0, "CN136"],
                ["CN132E", "Hình họa và vẽ kỹ thuật - CK", 3, 45, 0],
                ["CN138",  "Dung sai và kỹ thuật đo", 2, 20, 20, "CN132E"],
                ["CN145",  "Cơ sở thiết kế máy", 3, 30, 30, "CN137", "CN138"],
                ["KC054",  "Điều khiển hệ thống khí nén", 2, 20, 20],
                ["CN090",  "Mạch điện tử", 3, 45, 0],
                ["KC050",  "Mạch xung số", 2, 30, 0, "CN090"],
                ["CN056",  "TT. Mạch điện tử và xung số", 2, 0, 60, "CN090, KC050"],
                ["KC049E", "Lập trình kỹ thuật cơ bản", 3, 30, 30],
                ["CN147E", "Vật liệu cơ khí và nhiệt luyện", 2, 30, 0],
                ["CN050",  "Thực tập Gia công cắt gọt", 2, 0, 60],
                ["CN563E", "Thiết kế và phân tích thí nghiệm", 3, 30, 30],
                ["CN408",  "Quản lý sản xuất công nghiệp", 2, 20, 20],
                ["CN060T", "Phương pháp nghiên cứu khoa học - Công nghệ", 2, 20, 20]
            ]),
            ...rows(2, "BK_CSN_2A", [
                ["CN159E", "Anh văn chuyên môn - Cơ điện tử", 2, 30, 0, "XH025"],
                ["XH019",  "Pháp văn chuyên môn - KH&CN", 2, 30, 0, "FL003"]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["KC562E",  "Điện tử công suất cơ bản", 3, 30, 30, "KC050"],
                ["KC040T",  "Chuyên đề mô hình hóa và nhận dạng hệ thống", 3, 30, 30],
                ["CT377",   "Lý thuyết điều khiển tự động", 3, 40, 10, "KC491"],
                ["CT378",   "Cảm biến và chuyển năng", 2, 20, 20],
                ["CN582E",  "Cơ cấu chấp hành cơ điện tử", 3, 30, 30],
                ["CN579",   "Điều khiển logic có thể lập trình (PLC)", 3, 30, 30, "KC050"],
                ["KC365T",  "SCADA: Phân tích và thiết kế", 3, 30, 30],
                ["KC573",   "Đo lường và điều khiển bằng máy tính", 2, 30, 0, "CN040T"],
                ["KC574",   "TT. Đo lường và điều khiển bằng máy tính", 1, 0, 30, "KC573"],
                ["KC331",   "Đồ án điện tử căn bản", 2, 0, 60],
                ["CN038T",  "Động lực học và điều khiển robot", 3, 30, 30],
                ["CN040T",  "Vi điều khiển và hệ thống nhúng", 3, 30, 30],
                ["CN416E",  "Thiết kế hệ thống cơ điện tử", 2, 30, 0, "CN132E"],
                ["CN516",   "Đồ án thiết kế hệ thống cơ điện tử", 2, 0, 60, "CN416E"],
                ["CN392",   "CAD, CAM, CNC", 3, 15, 60],
                ["KC387",   "Thực tập thực tế - KTCĐT", 2, 0, 60],
                ["KC329E",  "Xây dựng dự án kỹ thuật phục vụ cộng đồng (EPICS)", 2, 15, 30]
            ]),
            ...rows(3, "BK_CN_7", [
                ["CT398",   "Điều khiển mờ", 2, 20, 20, "CT377"],
                ["CT400",   "Chuyên đề kỹ thuật điều khiển", 2, 0, 60, "CT377"],
                ["CT384T",  "Mạng nơ-ron và học sâu", 3, 30, 30, "CT377"],
                ["KC586T",  "Thị giác máy tính ứng dụng", 3, 30, 30],
                ["CN298ET", "Mạng công nghiệp và truyền thông", 2, 30, 0, "CN579"],
                ["CN044",   "TT. Mạng công nghiệp và truyền thông", 1, 0, 30, "CN298ET"],
                ["KC552T",  "Công nghệ 4.0", 3, 30, 30],
                ["CT409E",  "Lập trình nhúng", 3, 30, 30]
            ]),
            ...rows(3, "BK_TN_15", [
                ["KC519",   "Luận văn tốt nghiệp - CĐT", 15, 0, 450, "MIN_125"],
                ["KC399",   "Tiểu luận tốt nghiệp - CĐT", 6, 0, 180, "MIN_125"],
                ["CN590ET", "Trí tuệ nhân tạo và ứng dụng", 2, 30, 0],
                ["KC599T",  "Kỹ thuật định vị toàn cầu", 2, 15, 30],
                ["KC393",   "Nghiên cứu và phát triển sản phẩm", 3, 30, 30],
                ["CN210",   "Kiểm soát chất lượng", 2, 20, 20],
                ["CN414",   "Quản lý kỹ thuật bảo trì công nghiệp", 2, 20, 20],
                ["CN542",   "Kinh tế kỹ thuật", 3, 30, 30],
                ["CT376E",  "Điện tử công nghiệp", 3, 30, 30],
                ["KC378E",  "Ứng dụng năng lượng gió và mặt trời", 3, 30, 30],
                ["KC564T",  "Điện tử công suất ứng dụng cho năng lượng tái tạo", 2, 30, 0],
                ["KC345E",  "Lý thuyết điều khiển hiện đại", 2, 30, 0, "CT377"],
                ["CN596T",  "Điều khiển thông minh", 3, 30, 30]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

/* =========================================================================
       7. KỸ THUẬT MÁY TÍNH - THIẾT KẾ VI MẠCH BÁN DẪN (7480106) — 161 TC
          ĐC: 54 | CSN: 48 | CN: 59
       ========================================================================= */
    function buildKyThuatMayTinhThietKeViMach(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011", "XH012", "XH014", "KN001E", "KN002E"]),
            ...rows(1, null, [
                ["TN099", "Vi - Tích phân", 4, 60, 0],
                ["TN013", "Đại số tuyến tính", 2, 30, 0],
                ["TN010", "Xác suất thống kê", 3, 45, 0],
                ["TN048", "Vật lý đại cương", 3, 45, 0],
                ["CN096", "Hóa vật liệu điện tử", 3, 30, 30]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["CT138",  "Toán kỹ thuật", 2, 30, 0, "TN099"],
                ["CN087",  "Linh kiện điện tử - bán dẫn", 3, 30, 30, "CN088"],
                ["KC372",  "TT. Linh kiện điện tử", 1, 0, 30, "CN087"],
                ["CT361",  "Trường điện từ", 2, 30, 0, "TN099"],
                ["CN088",  "Vật lý bán dẫn", 3, 30, 30, "", "TN048"],
                ["CN089E", "Giải tích mạch", 3, 45, 0, "CN087"],
                ["CN090",  "Mạch điện tử", 3, 45, 0, "CN089E"],
                ["CN091",  "TT. Mạch điện tử", 1, 0, 30, "CN090"],
                ["CN092E", "Kỹ thuật số", 3, 45, 0, "CN087"],
                ["CN093",  "TT. Kỹ thuật số", 1, 0, 30, "CN092E"],
                ["CT140E", "Lý thuyết tín hiệu và hệ thống", 2, 20, 20, "CT138"],
                ["CT131E", "Lập trình căn bản - Điện tử", 3, 30, 30],
                ["CN094",  "Vi xử lý", 3, 45, 0, "CN092E, CT131E"],
                ["CN095",  "TT. Vi xử lý", 1, 0, 30, "CN094"],
                ["KC133E", "Cấu trúc máy tính", 3, 30, 30, "CN092E"],
                ["CT144E", "Xử lý tín hiệu số", 3, 45, 0, "CT140E"],
                ["CT145",  "TT. Xử lý tín hiệu số", 1, 0, 30, "CT144E"],
                ["CN100",  "Nhập môn kỹ thuật", 2, 15, 30],
                ["KC119E", "Mạch xung", 3, 30, 30, "CN090, CN092E"],
                ["KC535",  "Cấu trúc dữ liệu - Điện tử", 3, 30, 30, "CT131E"],
                ["CT441",  "Đồ án Kỹ thuật điện tử", 2, 0, 60, "CN094"]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["CN201",  "Quản lý dự án công nghiệp", 2, 20, 20],
                ["KC102E", "Thiết kế hệ thống số", 2, 15, 30, "CN092E"],
                ["KC474",  "Tham quan thực tế", 1, 0, 30, "MIN_80, KC464E"],
                ["KC263E", "Lập trình hướng đối tượng", 3, 30, 30, "CT131E"],
                ["KC226",  "Phân tích và thiết kế thuật toán", 3, 30, 30, "KC535"],
                ["CT112",  "Mạng máy tính", 3, 30, 30, "KC133E"],
                ["KC463E", "Kỹ thuật hệ thống viễn thông", 3, 30, 30, "TN010, CT140E"],
                ["KC221",  "Kỹ thuật siêu cao tần", 3, 30, 30, "CT361"],
                ["KC464E", "Thiết kế vi mạch số", 3, 30, 30, "CN092E"],
                ["KC465",  "Thiết kế vi mạch tương tự", 3, 30, 30, "CN090"],
                ["KC466",  "Thiết kế hệ thống trên SoC", 2, 15, 30, "CN094"],
                ["KC467",  "Thiết kế hệ thống nhúng trên FPGA", 3, 30, 30, "KC102E"],
                ["KC468",  "Máy học và ứng dụng", 3, 30, 30, "KC263E"],
                ["KC469",  "Kiểm tra thiết kế số", 2, 15, 30, "KC102E"],
                ["CT423",  "Kỹ thuật truyền số liệu", 2, 30, 0, "CT112"],
                ["KC470",  "Đồ án kỹ thuật vi mạch", 2, 0, 60, "KC464E"],
                ["KC471E", "Chuyên đề vi mạch bán dẫn", 2, 0, 60, "KC470"],
                ["KC472",  "Thực tập ngành nghề", 2, 0, 60, "MIN_120"]
            ]),
            ...rows(3, "BK_TN_15", [
                ["KC525", "Luận văn tốt nghiệp - KTMT", 15, 0, 450, "MIN_125, KC470"],
                ["KC406", "Tiểu luận tốt nghiệp - KTMT", 6, 0, 180, "MIN_125, KC470"],
                ["CT207", "Phát triển phần mềm mã nguồn mở", 3, 30, 30, "KC263E"],
                ["KC473", "Thiết kế và phát triển ứng dụng IoT", 3, 30, 30, "CN094"],
                ["KC185", "Xây dựng dự án kỹ thuật phục vụ cộng đồng (EPICS)", 3, 15, 60],
                ["KC232", "Kỹ thuật xử lý ảnh", 3, 30, 30, "CT144E"],
                ["CT335", "Thiết kế và cài đặt mạng", 3, 30, 30, "CT112"],
                ["KC233", "Công nghệ chế tạo và sản xuất bán dẫn", 3, 45, 0, "CN088"],
                ["KC359", "Phát triển ứng dụng trên thiết bị di động", 2, 15, 30, "KC263E"]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

    /* =========================================================================
       8. KỸ THUẬT VẬT LIỆU (7520309) — 161 TC (ĐC: 52 | CSN: 51 | CN: 58)
       ========================================================================= */
    function buildKyThuatVatLieu(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nls(), ...nn10(n), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011", "XH012", "XH014", "KN001E", "KN002E"]),
            ...rows(1, null, [
                ["TN019", "Hóa học đại cương", 3, 45, 0],
                ["TN020", "TT. Hóa học đại cương", 1, 0, 30, "", "TN019"],
                ["TN099", "Vi - Tích phân", 4, 60, 0],
                ["TN013", "Đại số tuyến tính", 2, 30, 0],
                ["TN048", "Vật lý đại cương", 3, 45, 0]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["KC199",  "Hóa vô cơ và hữu cơ đại cương", 3, 45, 0],
                ["KC388",  "TT. Hóa vô cơ và hữu cơ đại cương", 2, 0, 60, "KC199"],
                ["KC120",  "Khoa học và kỹ thuật vật liệu đại cương", 3, 45, 0],
                ["KC121",  "TT. Khoa học và kỹ thuật vật liệu đại cương", 1, 0, 30, "KC120"],
                ["KC122",  "Phương pháp lựa chọn và sử dụng vật liệu", 3, 45, 0],
                ["KC123E", "Vật lý chất rắn", 2, 30, 0],
                ["KC064",  "An toàn phòng thí nghiệm hóa học", 2, 20, 20],
                ["KC140",  "Nhiệt động hóa học", 3, 30, 30],
                ["KC141",  "Động học và điện hóa học", 3, 30, 30, "TN019"],
                ["KC142",  "TT. Hóa lý kỹ thuật", 2, 0, 60, "KC140, KC141"],
                ["CN132E", "Hình họa và vẽ kỹ thuật - CK", 3, 45, 0],
                ["KC124",  "Quá trình và thiết bị trong công nghệ vật liệu", 3, 45, 0],
                ["KC166",  "Tính chất cơ của vật liệu", 3, 30, 30, "KC120"],
                ["KC167",  "Giản đồ pha", 3, 30, 30]
            ]),
            ...rows(2, "BK_CSN_4", [
                ["CN500",  "Cơ học ứng dụng", 3, 30, 30],
                ["CN563E", "Thiết kế và phân tích thí nghiệm", 3, 30, 30],
                ["KC127E", "Tin học trong kỹ thuật vật liệu", 2, 30, 0, "CT003"],
                ["CN198T", "Điều khiển quá trình - CNHH", 2, 30, 0],
                ["CT138",  "Toán kỹ thuật", 2, 30, 0],
                ["CN128",  "Kỹ thuật điện", 2, 20, 20],
                ["CN100",  "Nhập môn kỹ thuật", 2, 15, 30]
            ]),
            ...rows(2, "BK_CSN_2A", [
                ["XH019", "Pháp văn chuyên môn - KH&CN", 2, 30, 0],
                ["KC129", "Anh văn chuyên môn - KTVL", 2, 30, 0, "XH025"]
            ]),
            ...rows(2, null, [
                ["KC159",  "Hóa học chất rắn", 3, 30, 30, "KC120"],
                ["CN199T", "Hóa học và Hóa lý polymer", 3, 30, 30],
                ["KC289T", "Khoa học và công nghệ vật liệu nano", 3, 45, 0]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["KC290", "Đồ án chuyên ngành - KTVL", 2, 0, 60],
                ["KC291", "Đồ án thiết kế - KTVL", 2, 0, 60, "KC122"],
                ["KC292", "Đồ án gia công - KTVL", 2, 0, 60, "KC122"],
                ["KC295", "Thực tập ngành nghề - KTVL", 2, 0, 60],
                ["KC296", "Các phương pháp phân tích vật liệu", 3, 45, 0],
                ["KC297", "TT. Các phương pháp phân tích vật liệu", 2, 0, 60, "KC296"],
                ["CN104", "Vật liệu xây dựng", 2, 30, 0],
                ["CN105", "TT. Vật liệu xây dựng", 1, 0, 30, "", "CN104"],
                ["KC116", "Vật liệu điện", 3, 30, 30],
                ["KC147", "Vật liệu kim loại", 3, 45, 0]
            ]),
            ...rows(3, "BK_CN_21", [
                ["KC174T",  "Công nghệ vật liệu hữu cơ-kim loại", 3, 30, 30],
                ["KC148",   "Vật liệu composite - CNHH", 3, 30, 30],
                ["KC149",   "Kỹ thuật sản xuất chất dẻo", 3, 30, 30, "CN199T"],
                ["KC175",   "Polymer sinh học và phân hủy sinh học", 3, 45, 0, "CN199T"],
                ["KC157E",  "Kỹ thuật sản xuất bột cellulose và giấy", 3, 45, 0],
                ["KC150",   "Kỹ thuật chế biến cao su", 3, 45, 0, "CN199T"],
                ["KC144",   "Kỹ thuật xúc tác", 3, 30, 30],
                ["KC173",   "Vật liệu y sinh", 3, 30, 30],
                ["KC176T",  "Kỹ thuật chân không và màng mỏng", 3, 45, 0, "KC120"],
                ["KC177",   "Vật liệu huỳnh quang", 3, 45, 0, "KC120"],
                ["KC178E",  "Vật liệu chịu lửa", 3, 45, 0, "KC120"],
                ["KC165",   "Ăn mòn kim loại", 3, 30, 30],
                ["KC161ET", "Kỹ thuật sản xuất vật liệu Silicat", 3, 45, 0],
                ["KC189",   "Vật liệu ceramic kỹ thuật", 3, 30, 30, "KC120"],
                ["KC162",   "Kỹ thuật sản xuất chất kết dính", 3, 45, 0],
                ["KC163",   "Kỹ thuật sản xuất thủy tinh", 3, 45, 0],
                ["KC190ET", "Nhiên liệu sinh khối và vật liệu sinh khối", 3, 30, 30],
                ["KC164",   "Công nghệ điện hóa", 3, 30, 30],
                ["KC151",   "Kỹ thuật gia công polymer", 3, 30, 30, "CN199T"],
                ["KC153",   "Công nghệ hóa mỹ phẩm", 3, 30, 30],
                ["KC556",   "Công nghệ sản xuất vật liệu bán dẫn", 3, 45, 0],
                ["KC555",   "Công nghệ chế tạo vi mạch", 3, 45, 0],
                ["KC560",   "Công nghệ vật liệu quang điện tử và bán dẫn", 3, 45, 0],
                ["KC557",   "Công nghệ sản xuất vật liệu nano trong thiết bị điện tử", 3, 45, 0],
                ["CN595",   "Kỹ thuật vi cấu trúc và vi chế tạo", 3, 45, 0],
                ["CN594",   "Kỹ thuật vật liệu năng lượng", 3, 45, 0]
            ]),
            ...rows(3, "BK_TN_15", [
                ["KC527",  "Luận văn tốt nghiệp - KTVL", 15, 0, 450, "MIN_125"],
                ["KC408",  "Tiểu luận tốt nghiệp - KTVL", 6, 0, 180, "MIN_125"],
                ["CN408T", "Quản lý sản xuất công nghiệp", 2, 20, 20],
                ["CN414",  "Quản lý kỹ thuật bảo trì công nghiệp", 2, 20, 20],
                ["CN394E", "Tự động hóa sản xuất công nghiệp", 2, 30, 0],
                ["CN201",  "Quản lý dự án công nghiệp", 2, 20, 20],
                ["KC329E", "Xây dựng dự án kỹ thuật phục vụ cộng đồng (EPICS)", 2, 15, 30],
                ["CN419",  "Công nghệ sản xuất sạch", 2, 30, 0],
                ["TN300E", "Hóa học ứng dụng", 2, 30, 0, "TN019"],
                ["KC363",  "Năng lượng tái tạo và quản lý", 2, 20, 20],
                ["KC136T", "Kiểm soát và quản lý chất lượng", 3, 30, 30]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

    /* =========================================================================
       9. KỸ THUẬT Ô TÔ (7520130) — 161 TC (ĐC: 50 | CSN: 38 | CN: 73)
       ========================================================================= */
    function buildKyThuatOTo(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011E", "XH012", "XH014", "KN001E", "KN002E"]),
            ...rows(1, null, [
                ["TN099", "Vi - Tích phân", 4, 60, 0],
                ["TN012", "Đại số tuyến tính và hình học", 4, 60, 0],
                ["TN010", "Xác suất thống kê", 3, 45, 0]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["KC071E", "Nhập môn kỹ thuật ô tô", 2, 30, 0],
                ["CN132E", "Hình họa và vẽ kỹ thuật - CK", 3, 45, 0],
                ["CN136",  "Cơ lý thuyết - CK", 3, 45, 0],
                ["CN137",  "Sức bền vật liệu - CK", 3, 45, 0, "CN136"],
                ["CN138",  "Dung sai và kỹ thuật đo", 2, 20, 20, "CN132E"],
                ["CN189",  "Cơ học lưu chất - CK", 2, 30, 0],
                ["CN139",  "Nhiệt động lực học và truyền nhiệt", 3, 35, 20],
                ["CN142",  "Cơ học máy", 3, 45, 0, "CN136"],
                ["CN145",  "Cơ sở thiết kế máy", 3, 30, 30, "CN137", "CN138"],
                ["KC475",  "Kỹ thuật điện - điện tử", 2, 20, 20],
                ["KC114",  "Đồ họa kỹ thuật trên máy tính", 2, 0, 60, "CN132E"],
                ["KC343",  "Lập trình ứng dụng - CK", 2, 0, 60],
                ["KC486",  "Thực tập ngành nghề - ô tô", 2, 0, 60],
                ["CN155E", "Khoa học về an toàn và bảo hộ lao động", 2, 30, 0],
                ["CN049",  "Thực tập Nguội, hàn, rèn, đúc", 2, 0, 60],
                ["CN050",  "Thực tập Gia công cắt gọt", 2, 0, 60]
            ])
        ];
        const cn = [
            ...rows(3, "BK_CN_2A", [
                ["KC477", "Anh văn chuyên ngành kỹ thuật ô tô", 2, 30, 0],
                ["XH019", "Pháp văn chuyên môn - KH&CN", 2, 30, 0]
            ]),
            ...rows(3, null, [
                ["KC554",  "Công nghệ chế tạo máy", 3, 45, 0],
                ["CN566E", "Lý thuyết ô tô", 3, 45, 0, "CN136"],
                ["KC476",  "Cảm biến và thiết bị đo ô tô", 2, 30, 0],
                ["KC478E", "Động cơ đốt trong", 2, 30, 0],
                ["KC479",  "Thực tập động cơ đốt trong", 2, 0, 60, "", "KC478E"],
                ["KC391E", "Cấu tạo ô tô", 3, 45, 0],
                ["KC187",  "Thực tập cấu tạo ô tô", 2, 0, 60, "", "KC391E"],
                ["KC480E", "Kỹ thuật sửa chữa động cơ", 2, 30, 0, "KC478E"],
                ["KC597",  "Thực tập sửa chữa động cơ 1", 3, 0, 90, "", "KC480E"],
                ["KC598",  "Thực tập sửa chữa động cơ 2", 2, 0, 60, "CN463", "KC480E"],
                ["CN571",  "Thiết kế ô tô", 3, 45, 0, "CN145"],
                ["CN541",  "Đồ án ô tô", 2, 0, 60, "CN571"],
                ["CN574",  "Thực tập sửa chữa ô tô", 3, 0, 90, "KC187"],
                ["CN568",  "Lý thuyết tính toán và thiết kế động cơ đốt trong", 3, 45, 0, "KC478E"],
                ["KC582",  "Hệ thống điện và điện tử trên ô tô", 2, 30, 0, "KC475"],
                ["KC482",  "Điều khiển tự động trên ô tô", 2, 30, 0],
                ["KC410",  "Thực tập Hệ thống điện, điện tử và điều khiển tự động trên ô tô", 2, 0, 60, "", "KC582"],
                ["CN463",  "Khảo nghiệm và kiểm định ô tô", 2, 30, 0, "KC391E"],
                ["KC484",  "Quản lý dịch vụ ô tô", 2, 30, 0],
                ["KC485",  "Máy điện và truyền động điện ô tô", 2, 30, 0, "KC475"],
                ["KC487",  "Thực tập doanh nghiệp - ô tô", 2, 0, 60]
            ]),
            ...rows(3, "BK_CN_7", [
                ["CN592E",  "Ô tô điện và ô tô tự lái", 3, 45, 0],
                ["KC183ET", "Mô hình hóa và mô phỏng hệ thống", 3, 45, 0],
                ["KC381",   "Vi điều khiển ứng dụng", 2, 0, 60],
                ["CN552ET", "Phương pháp nghiên cứu và viết báo cáo khoa học", 2, 30, 0],
                ["KC488E",  "Công nghệ pin và chuyển đổi năng lượng", 2, 30, 0],
                ["CN473",   "Kỹ thuật nâng chuyển", 2, 30, 0],
                ["KC262",   "Kỹ thuật bảo trì công nghiệp", 2, 30, 0],
                ["CN394E",  "Tự động hóa sản xuất công nghiệp", 2, 30, 0],
                ["CN413E",  "Tạo mẫu nhanh", 2, 30, 0],
                ["CN391",   "Công nghệ chế tạo khuôn mẫu", 2, 30, 0],
                ["CN061",   "Đồ án thiết kế chế tạo khuôn mẫu", 2, 0, 60, "", "CN391"]
            ]),
            ...rows(3, "BK_TN_15", [
                ["KC516",  "Luận văn tốt nghiệp - CKOT", 15, 0, 450, "MIN_125"],
                ["KC490",  "Tiểu luận tốt nghiệp - ô tô", 6, 0, 180, "MIN_125"],
                ["KC493",  "Kỹ thuật khai thác và bảo dưỡng ô tô", 2, 30, 0],
                ["KC494",  "Công nghệ sản xuất và lắp ráp ô tô", 2, 30, 0],
                ["CN149",  "Truyền động thủy lực và khí nén", 2, 20, 20],
                ["CN147E", "Vật liệu cơ khí và nhiệt luyện", 2, 30, 0],
                ["KC495",  "Động lực học ô tô", 3, 45, 0, "CN136"],
                ["CN542T", "Kinh tế kỹ thuật", 3, 30, 30]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

/* =========================================================================
       10. KỸ THUẬT XÂY DỰNG CÔNG TRÌNH GIAO THÔNG - ĐƯỜNG SẮT TỐC ĐỘ CAO (7580205)
           161 TC (ĐC: 48 [BB: 33, TC: 15] | CSN: 43 | CN: 70)
       ========================================================================= */
    function buildKtxdCtgtDuongSatTocDoCao(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011", "XH012", "XH014", "KN001E"]),
            ...rows(1, null, [
                ["KN002E", "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20],
                ["TN006",  "Toán cao cấp A", 4, 60, 0],
                ["TN010",  "Xác suất thống kê", 3, 45, 0]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["CN101E", "Cơ lý thuyết", 2, 30, 0],
                ["CN106",  "Sức bền vật liệu - XD", 3, 30, 30, "CN101E"],
                ["KC047",  "Hình họa và vẽ kỹ thuật - CTGT", 2, 30, 0],
                ["CN154",  "Cơ học kết cấu", 3, 30, 30, "CN106"],
                ["CN102",  "Địa chất công trình", 2, 20, 20],
                ["CN058",  "TT. Địa chất công trình - CTGT", 1, 0, 30],
                ["KC046",  "Vật liệu xây dựng - CTGT", 2, 20, 20],
                ["KC169",  "TT. Vật liệu xây dựng - CTGT", 2, 0, 60],
                ["KC106",  "Cơ học đất", 3, 30, 30],
                ["KC180",  "Thực tập Cơ học đất", 2, 0, 60, "", "KC106"],
                ["CN110",  "Trắc địa", 2, 20, 20],
                ["CN111",  "TT. Trắc địa", 1, 0, 30],
                ["CN108E", "Cơ học lưu chất", 2, 20, 20],
                ["CN301",  "Thủy văn công trình", 2, 20, 20],
                ["KC385",  "Kết cấu bê tông cốt thép", 2, 20, 20, "CN106"],
                ["KC390",  "Kết cấu thép cầu", 2, 20, 20, "CN154"]
            ]),
            ...rows(2, "BK_CSN_2A", [
                ["KC362", "Quản lý giao thông", 2, 20, 20],
                ["CN119", "Nguyên lý quy hoạch", 2, 20, 20],
                ["KC068", "Nhập môn kỹ thuật điện", 2, 30, 0]
            ]),
            ...rows(2, null, [
                ["KC369", "Tổng luận công trình giao thông", 2, 20, 20],
                ["KC069", "Thực hành vẽ kỹ thuật - CTGT", 2, 0, 60]
            ]),
            ...rows(2, "BK_CSN_4", [
                ["KC056",  "Anh văn chuyên môn - CTGT", 2, 30, 0],
                ["KC070",  "Điều tra và khảo sát CTGT", 2, 30, 15],
                ["CN117E", "Phương pháp tính - Kỹ thuật", 2, 20, 20, "TN006"],
                ["CN059T", "Phương pháp phần tử hữu hạn", 2, 20, 20, "CN154"],
                ["CN060T", "Phương pháp nghiên cứu khoa học - công nghệ", 2, 20, 20],
                ["CN124",  "Thủy lực công trình", 2, 30, 0, "CN108E"]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["BK215T", "Động lực học công trình", 3, 30, 30],
                ["BK216",  "Thiết kế tuyến đường sắt tốc độ cao", 2, 30, 0],
                ["BK217",  "Thiết kế cầu đường sắt tốc độ cao", 3, 45, 0, "KC385, KC390"],
                ["BK218",  "Đồ án Thiết kế cầu đường sắt tốc độ cao", 2, 0, 60, "BK217"],
                ["KC244",  "Mố trụ cầu", 2, 25, 10, "KC385"],
                ["KC273",  "Đồ án Mố trụ cầu", 2, 0, 60, "", "KC244"],
                ["BK219",  "Thiết kế nền móng đường sắt tốc độ cao", 3, 45, 0, "KC106"],
                ["BK220",  "Đồ án thiết kế nền móng đường sắt tốc độ cao", 2, 0, 60, "BK219"],
                ["BK221",  "Thi công đường sắt tốc độ cao", 2, 30, 0],
                ["BK222",  "Đồ án Thi công đường sắt tốc độ cao", 2, 0, 60, "BK221"],
                ["CN374",  "Quy hoạch giao thông", 2, 25, 10],
                ["CN373",  "Đường hầm", 2, 30, 0, "KC385"],
                ["BK223",  "Thi công cầu đường sắt tốc độ cao", 2, 30, 0],
                ["BK224",  "Đồ án Thi công cầu đường sắt tốc độ cao", 2, 0, 60],
                ["KC246",  "Công trình trên đất yếu", 3, 30, 30, "KC106"],
                ["KC593",  "Quản lý dự án xây dựng – CTGT", 3, 45, 0]
            ]),
            ...rows(3, "BK_CN_2A", [
                ["KC073T", "Mô hình và phân tích giao thông (CIM)", 2, 20, 20],
                ["BK312",  "Tin học ứng dụng ĐSTĐC", 2, 0, 60]
            ]),
            ...rows(3, "BK_CN_2B", [
                ["KC269", "Kinh tế xây dựng", 2, 20, 20],
                ["KC179", "Thí nghiệm công trình", 2, 0, 60, "KC385, KC390"],
                ["BK313", "An toàn công trình giao thông", 2, 30, 0]
            ]),
            ...rows(3, "BK_CN_2C", [
                ["KC277E", "Khai thác và kiểm định công trình cầu", 2, 25, 10],
                ["KC278E", "Khai thác và kiểm định công trình đường", 2, 30, 0]
            ]),
            ...rows(3, "BK_CN_2D", [
                ["CN589", "Tổ chức thi công - CTGT", 2, 25, 10],
                ["BK314", "Vận hành và quản lý đường sắt", 2, 30, 0]
            ]),
            ...rows(3, "BK_CN_5", [
                ["BK315", "Hệ thống điện & thông tin tín hiệu đường sắt", 3, 45, 0],
                ["BK316", "Đường sắt không khe nối", 3, 45, 0],
                ["BK317", "Kỹ thuật đường ray", 2, 30, 0, "KC385"],
                ["BK318", "Vật liệu mới trong công trình giao thông", 2, 30, 0]
            ]),
            ...rows(3, null, [
                ["BK407", "Thực tập ngành nghề - ĐSTĐC", 5, 0, 150]
            ]),
            ...rows(3, "BK_TN_15", [
                ["BK408", "Luận văn tốt nghiệp - ĐSTĐC", 15, 0, 450, "MIN_125"],
                ["BK409", "Tiểu luận tốt nghiệp - ĐSTĐC", 6, 0, 180, "MIN_125"],
                ["BK410", "Chuyên đề nâng cao: Đường sắt tốc độ cao", 3, 0, 90],
                ["BK411", "Chuyên đề nâng cao: Vận hành và quản lý đường sắt", 3, 0, 90],
                ["BK412", "Chuyên đề Dự toán công trình giao thông", 3, 0, 90, "KC269"],
                ["BK413", "Chuyên đề nâng cao: Đường hầm", 3, 0, 90],
                ["BK414", "Chuyên đề Giao thông thông minh cho đường sắt", 3, 0, 90],
                ["BK415", "Chuyên đề Kỹ thuật gia cố nền đường sắt", 3, 0, 90]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

/* =========================================================================
       11. KỸ THUẬT XÂY DỰNG CÔNG TRÌNH GIAO THÔNG (7580205) — 161 TC
           ĐC: 48 (BB: 33, TC: 15) | CSN: 43 | CN: 70
       ========================================================================= */
    function buildKyThuatXayDungCongTrinhGiaoThong(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011", "XH012", "XH014", "KN001E"]),
            ...rows(1, null, [
                ["KN002E", "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20],
                ["TN006",  "Toán cao cấp A", 4, 60, 0],
                ["TN010",  "Xác suất thống kê", 3, 45, 0]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["CN101E", "Cơ lý thuyết", 2, 30, 0],
                ["CN106",  "Sức bền vật liệu - XD", 3, 30, 30],
                ["CN110",  "Trắc địa", 2, 20, 20],
                ["KC046",  "Vật liệu xây dựng - CTGT", 2, 20, 20],
                ["KC047",  "Hình họa và vẽ kỹ thuật - CTGT", 2, 30, 0],
                ["CN154",  "Cơ học kết cấu", 3, 30, 30, "CN106"],
                ["KC106",  "Cơ học đất", 3, 30, 30],
                ["CN102",  "Địa chất công trình", 2, 20, 20],
                ["CN058",  "TT. Địa chất công trình - CTGT", 1, 0, 30, "", "CN102"],
                ["KC169",  "TT. Vật liệu xây dựng - CTGT", 2, 0, 60],
                ["KC180",  "TT. Cơ học đất", 2, 0, 60, "", "KC106"],
                ["CN111",  "TT. Trắc địa", 1, 0, 30, "", "CN110"],
                ["CN108E", "Cơ học lưu chất", 2, 20, 20],
                ["CN301",  "Thủy văn công trình", 2, 20, 20],
                ["KC385",  "Kết cấu bê tông cốt thép", 2, 20, 20, "", "CN106"],
                ["KC390",  "Kết cấu thép cầu", 2, 20, 20, "", "CN154"],
                ["KC362",  "Quản lý giao thông", 2, 20, 20],
                ["KC369",  "Tổng luận công trình giao thông", 2, 20, 20],
                ["CN119",  "Nguyên lý quy hoạch", 2, 20, 20]
            ]),
            ...rows(2, "BK_CSN_4", [
                ["KC056",  "Anh văn chuyên môn - CTGT", 2, 30, 0],
                ["CN100",  "Nhập môn kỹ thuật", 2, 15, 30],
                ["KC069",  "Thực hành vẽ kỹ thuật - CTGT", 2, 0, 60],
                ["KC070",  "Điều tra và khảo sát công trình giao thông", 2, 15, 30],
                ["CN117E", "Phương pháp tính - Kỹ thuật", 2, 20, 20, "TN006"],
                ["CN059T", "Phương pháp phần tử hữu hạn", 2, 30, 0, "CN154"],
                ["CN060T", "Phương pháp nghiên cứu khoa học - công nghệ", 2, 20, 20],
                ["CN124",  "Thủy lực công trình", 2, 20, 20, "CN108E"],
                ["KC072",  "An toàn giao thông", 3, 30, 30]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["KC286",  "Thiết kế đường ô tô", 2, 30, 0, "KC106"],
                ["KC234",  "Đường đô thị", 3, 35, 20, "", "KC286"],
                ["KC288",  "Thiết kế cầu bê tông", 2, 20, 20, "KC385"],
                ["KC244",  "Mố trụ cầu", 2, 25, 10, "KC288, KC385"],
                ["KC273",  "Đồ án Mố trụ cầu", 2, 0, 60, "", "KC244"],
                ["KC592",  "Nền móng công trình - CTGT", 2, 25, 10, "", "KC244"],
                ["CN366",  "Thi công cầu", 2, 30, 0, "", "KC288"],
                ["CN532",  "Thi công đường", 2, 30, 0],
                ["KC593",  "Quản lý dự án xây dựng - CTGT", 3, 45, 0],
                ["KC287",  "Thiết kế cầu thép", 2, 25, 10, "KC390"],
                ["KC274",  "Đồ án Thiết kế đường ô tô", 2, 0, 60, "", "KC286"],
                ["KC570",  "Đồ án nền móng công trình - CTGT", 2, 0, 60, "", "KC592"],
                ["CN371",  "Thí nghiệm đường ô tô", 1, 0, 30, "", "CN532"],
                ["KC268",  "Đồ án Thiết kế cầu bê tông", 2, 0, 60, "", "KC288"],
                ["KC271",  "Đồ án Thiết kế cầu thép", 2, 0, 60, "", "KC390"],
                ["CN537",  "Đồ án Thi công cầu", 2, 0, 60, "", "KC288"],
                ["CN538",  "Đồ án Thi công đường", 2, 0, 60, "", "CN532"],
                ["KC246",  "Công trình trên đất yếu", 3, 30, 30, "KC106"],
                ["CN374",  "Quy hoạch giao thông", 2, 25, 10],
                ["KC039",  "Thực tập ngành nghề - CTGT", 5, 0, 150],
                ["CN589",  "Tổ chức thi công - CTGT", 2, 25, 10, "", "CN532"],
                ["KC366",  "Thiết kế nền đường", 2, 25, 10, "KC106"],
            ]),
            ...rows(3, "BK_CN_2A", [
                ["KC269",  "Kinh tế xây dựng", 2, 20, 20],
                ["KC533",  "Báo cáo chuyên đề công trình giao thông", 2, 0, 60],
                ["CN373",  "Đường hầm", 2, 30, 0, "KC385"],
                ["KC179",  "Thí nghiệm công trình", 2, 0, 60, "KC385, KC390"]
            ]),
            ...rows(3, "BK_CN_4A", [
                ["KC073T", "Mô hình và phân tích giao thông (CIM)", 2, 20, 20],
                ["KC111E", "Tin học ứng dụng cầu", 2, 0, 60, "", "KC288"],
                ["KC110E", "Tin học ứng dụng đường", 2, 0, 60, "", "KC286"],
                ["KC277E", "Khai thác và kiểm định công trình cầu", 2, 25, 10, "", "CN366"],
                ["KC278E", "Khai thác và kiểm định công trình đường", 2, 30, 0, "", "CN532"]
            ]),
            ...rows(3, "BK_TN_15", [
                ["KC521",  "Luận văn tốt nghiệp - CTGT", 15, 0, 450, "MIN_125"],
                ["KC402",  "Tiểu luận tốt nghiệp - CTGT", 6, 0, 180, "MIN_125"],
                ["KC314E", "Chuyên đề Giao thông thông minh", 2, 0, 60],
                ["KC312E", "Chuyên đề Cầu giao thông", 2, 0, 60],
                ["KC322E", "Chuyên đề Vật liệu đường", 2, 0, 60],
                ["KC275E", "Chuyên đề nâng cao: Thiết kế đường ô tô", 2, 15, 60],
                ["KC316E", "Chuyên đề Kỹ thuật gia cố nền đường", 2, 0, 60],
                ["KC321E", "Chuyên đề quy hoạch giao thông", 2, 0, 60],
                ["KC547",  "Chuyên đề quản lý dự án công trình giao thông", 2, 0, 60],
                ["KC549",  "Chuyên đề Thi công - CTGT", 2, 0, 60]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

/* =========================================================================
       12. KỸ THUẬT XÂY DỰNG (7580201) — 161 TC (ĐC: 43 | CSN: 40 | CN: 78)
       ========================================================================= */
    function buildKyThuatXayDung(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011", "XH012", "XH014", "KN001E", "KN002E"]),
            ...rows(1, null, [
                ["TN006", "Toán cao cấp A", 4, 60, 0]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["KC055",  "Nhập môn ngành xây dựng", 2, 30, 0],
                ["CN101E", "Cơ lý thuyết", 2, 30, 0],
                ["CN106",  "Sức bền vật liệu - XD", 3, 30, 30, "CN101E"],
                ["CN110",  "Trắc địa", 2, 20, 20],
                ["CN111",  "TT. Trắc địa", 1, 0, 30, "", "CN110"],
                ["CN104",  "Vật liệu xây dựng", 2, 30, 0],
                ["CN105",  "TT. Vật liệu xây dựng", 1, 0, 30, "", "CN104"],
                ["CN131",  "Hình họa và vẽ kỹ thuật - XD", 3, 30, 30],
                ["CN154",  "Cơ học kết cấu", 3, 30, 30, "CN106"],
                ["CN102",  "Địa chất công trình", 2, 20, 20],
                ["KC106",  "Cơ học đất", 3, 30, 30],
                ["KC180",  "TT. Cơ học đất", 2, 0, 60, "", "KC106"],
                ["CN108E", "Cơ học lưu chất", 2, 20, 20],
                ["KC198E", "Thống kê ứng dụng", 2, 20, 20],
                ["KC053E", "Phương pháp nghiên cứu khoa học trong xây dựng - kiến trúc", 2, 30, 0],
                ["CN331E", "Tin học ứng dụng - Kỹ thuật 1", 2, 0, 60],
                ["CN332E", "Tin học ứng dụng - Kỹ thuật 2", 2, 0, 60, "CN106"]
            ]),
            ...rows(2, "BK_CSN_4", [
                ["CN046E", "Tin học ứng dụng - Kỹ thuật 3", 2, 0, 60],
                ["CN117E", "Phương pháp tính - Kỹ thuật", 2, 20, 20, "TN006"],
                ["CN119",  "Nguyên lý quy hoạch", 2, 20, 20],
                ["CN126E", "Anh văn chuyên môn xây dựng", 2, 30, 0],
                ["XH019",  "Pháp văn chuyên môn - KH&CN", 2, 30, 0, "FL003"]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["KC170",   "Kết cấu bê tông cốt thép - Phần cấu kiện cơ bản", 2, 20, 20, "CN154"],
                ["KC584",   "Kết cấu bê tông cốt thép - Phần công trình dân dụng", 3, 35, 20, "KC170"],
                ["CN521",   "Đồ án kết cấu bê-tông", 2, 0, 60, "", "KC584"],
                ["CN305",   "Kết cấu thép", 2, 20, 20, "CN106"],
                ["CN328",   "Kết cấu thép nhà công nghiệp", 2, 20, 20, "CN305"],
                ["CN522",   "Đồ án kết cấu thép", 2, 0, 60, "", "CN328"],
                ["KC591",   "Nguyên lý và cấu tạo kiến trúc", 3, 45, 0],
                ["CN194",   "Đồ án kiến trúc", 2, 0, 60, "", "KC591"],
                ["KC240",   "Nền móng công trình", 3, 30, 30, "KC106"],
                ["CN510",   "Đồ án nền móng công trình", 2, 0, 60, "", "KC240"],
                ["CN311",   "Máy xây dựng và kỹ thuật thi công", 3, 30, 30],
                ["KC243E",  "Tổ chức thi công và an toàn lao động", 3, 30, 30, "", "CN311"],
                ["CN523",   "Đồ án thi công", 2, 0, 60, "", "KC243E"],
                ["CN514T",  "Quản lý dự án xây dựng", 3, 45, 0],
                ["KC585ET", "Mô hình thông tin xây dựng (BIM)", 3, 0, 90, "KC170, CN305"],
                ["KC179",   "Thí nghiệm công trình", 2, 0, 60],
                ["CN524",   "Thực tập ngành nghề - XDDD", 2, 0, 60],
                ["KC577T",  "Giải pháp ổn định nền đất yếu", 3, 45, 0, "KC106"],
                ["CN337E",  "Luật xây dựng", 2, 30, 0],
                ["KC575",   "Dự toán xây dựng", 2, 0, 60]
            ]),
            ...rows(3, "BK_CN_3", [
                ["KC380",  "Ứng dụng vật liệu địa kỹ thuật", 3, 30, 30, "KC106"],
                ["CN597T", "Ứng dụng mô hình tích hợp trong địa cơ học", 3, 30, 30, "KC106"]
            ]),
            ...rows(3, "BK_CN_2B", [
                ["KC247", "Kỹ thuật thi công công trình đặc biệt", 2, 20, 20, "CN311"],
                ["KC172", "Kết cấu bê tông cốt thép - Phần cấu kiện đặc biệt", 2, 20, 20, "KC170"],
                ["KC269", "Kinh tế xây dựng", 2, 20, 20]
            ]),
            ...rows(3, "BK_CN_2C", [
                ["CN059T", "Phương pháp phần tử hữu hạn", 2, 30, 0, "CN154"],
                ["KC130",  "Bê tông dự ứng lực", 2, 20, 20, "KC170"]
            ]),
            ...rows(3, "BK_CN_6", [
                ["KC248E", "Công trình xanh", 2, 25, 10],
                ["KC250E", "Đánh giá tác động môi trường - XD", 2, 30, 0],
                ["CN307E", "Cấp thoát nước", 2, 20, 20, "CN108E"],
                ["KC286",  "Thiết kế đường ô tô", 2, 30, 0],
                ["KC589T", "Kiểm định chất lượng công trình xây dựng", 3, 45, 0],
                ["KC553T", "Công nghệ bê tông đặc biệt", 3, 45, 0],
                ["KC531T", "Ăn mòn và chống ăn mòn BTCT", 3, 45, 0]
            ]),
            ...rows(3, "BK_CN_2D", [
                ["CN124",  "Thủy lực công trình", 2, 20, 20, "CN108E"],
                ["KC090E", "Lý thuyết quy hoạch đô thị", 2, 30, 0],
                ["CN374",  "Quy hoạch giao thông", 2, 25, 10],
                ["KC249",  "Công trình bảo vệ bờ", 2, 20, 20, "KC170"]
            ]),
            ...rows(3, "BK_TN_15", [
                ["KC520", "Luận văn tốt nghiệp - KTXD", 15, 0, 450, "MIN_125"],
                ["KC400", "Tiểu luận tốt nghiệp - KTXD", 6, 0, 180, "MIN_125"],
                ["KC433", "Chuyên đề XD1 - Nền móng", 3, 0, 90, "KC240"],
                ["KC434", "Chuyên đề XD2 - Kết cấu bê tông cốt thép", 3, 0, 90, "KC584"],
                ["KC259", "Chuyên đề XD3 - Kết cấu thép", 2, 0, 60, "CN328"],
                ["KC320", "Chuyên đề Quản lý dự án", 2, 0, 60, "CN514T"],
                ["KC324", "Chuyên đề vật liệu xây dựng", 2, 0, 60, "CN104"],
                ["KC260", "Chuyên đề XD4 - Thi công", 2, 0, 60, "KC243E"],
                ["KC261", "Chuyên đề XD5 - Quy hoạch, kiến trúc", 2, 0, 60, "KC591"]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }
/* =========================================================================
       13. KỸ THUẬT XÂY DỰNG — CTCLC (7580201C) — 168 TC (Chỉ từ K52)
           17 (Tiếng Anh tăng cường) + 33 (ĐC) + 43 (CSN) + 75 (CN)
       ========================================================================= */
    function buildKyThuatXayDungCLC(n) {
        const dc = [
            ...av17(n), ...qp(n), ...gdtc(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011", "XH012", "XH014", "KN001E", "KN002E"]),
            ...rows(1, null, [
                ["TN006", "Toán cao cấp A", 4, 60, 0]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["KC055H", "Nhập môn ngành xây dựng", 2, 30, 0],
                ["KC168H", "Cơ lý thuyết - XD", 3, 45, 0],
                ["KC169H", "Sức bền vật liệu - XD", 4, 60, 0, "KC168H"],
                ["KC170H", "Hình họa và Vẽ kỹ thuật - XD", 3, 30, 30],
                ["KC171H", "Cơ học kết cấu", 4, 60, 0, "KC169H"],
                ["KC172H", "Địa chất công trình", 3, 45, 0],
                ["KC173H", "Trắc địa", 3, 35, 20],
                ["CN047H", "Thực tập trắc địa", 1, 0, 30, "", "KC173H"],
                ["KC174H", "Vật liệu xây dựng", 3, 35, 20],
                ["CN048H", "Thực tập vật liệu xây dựng", 1, 0, 30, "", "KC174H"],
                ["KC551H", "Cơ học đất", 3, 45, 0],
                ["CN051H", "Thực tập cơ học đất - XD", 1, 0, 30, "", "KC551H"],
                ["KC176H", "Cơ học lưu chất", 2, 30, 0],
                ["CN053H", "Thống kê ứng dụng kỹ thuật", 2, 20, 20]
            ]),
            ...rows(2, "BK_CSN_4", [
                ["CN331E", "Tin học ứng dụng - Kỹ thuật 1", 2, 0, 60],
                ["CN332E", "Tin học ứng dụng - Kỹ thuật 2", 2, 0, 60, "KC169H"],
                ["KC053H", "Phương pháp nghiên cứu khoa học trong xây dựng - kiến trúc", 2, 30, 0]
            ]),
            ...rows(2, "BK_CSN_4B", [
                ["KC179H", "Phương pháp tính - Kỹ thuật", 2, 20, 20, "TN006"],
                ["KC199H", "Nguyên lý quy hoạch", 2, 30, 0],
                ["CN046E", "Tin học ứng dụng - Kỹ thuật 3", 2, 0, 60]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["KC474H",  "Kết cấu bê tông cốt thép - Phần cấu kiện cơ bản", 3, 45, 0, "KC171H"],
                ["KC584H",  "Kết cấu bê tông cốt thép - Phần công trình dân dụng", 3, 45, 0, "KC474H"],
                ["KC568H",  "Đồ án kết cấu bê tông cốt thép", 2, 0, 60, "", "KC584H"],
                ["KC184H",  "Kết cấu thép", 2, 30, 0, "KC169H"],
                ["KC260H",  "Kết cấu thép nhà công nghiệp", 3, 45, 0, "KC184H"],
                ["KC185H",  "Đồ án kết cấu thép", 2, 0, 60, "", "KC260H"],
                ["KC186H",  "Máy xây dựng và Kỹ thuật thi công", 3, 30, 30],
                ["KC187H",  "Tổ chức thi công và An toàn lao động", 3, 30, 30, "", "KC186H"],
                ["KC188H",  "Đồ án thi công", 2, 0, 60, "", "KC187H"],
                ["KC245H",  "Nền móng công trình", 3, 35, 20, "KC551H"],
                ["KC246H",  "Đồ án nền móng công trình", 2, 0, 60, "", "KC245H"],
                ["KC591H",  "Nguyên lý và Cấu tạo kiến trúc", 3, 45, 0, "KC170H"],
                ["CN194H",  "Đồ án kiến trúc", 2, 0, 60, "", "KC591H"],
                ["KC247HT", "Quản lý dự án xây dựng", 3, 45, 0],
                ["KC585HT", "Mô hình thông tin xây dựng (BIM)", 3, 0, 90],
                ["KC575H",  "Dự toán xây dựng", 2, 0, 60],
                ["KC263H",  "Luật xây dựng", 2, 30, 0],
                ["KC196",   "Thí nghiệm kết cấu công trình", 1, 0, 30, "KC474H, KC184H"],
                ["KC197",   "Thực tập ngành nghề", 2, 0, 60]
            ]),
            ...rows(3, "BK_CN_6", [
                ["KC249HT", "Công trình trên đất yếu", 3, 45, 0, "KC551H"],
                ["KC250H",  "Ứng dụng vật liệu địa kỹ thuật", 3, 20, 50, "KC551H"],
                ["CN598HT", "Ứng dụng mô hình tích hợp trong địa kỹ thuật", 3, 30, 30],
                ["KC589HT", "Kiểm định chất lượng công trình xây dựng", 3, 45, 0],
                ["KC553HT", "Công nghệ bê tông đặc biệt", 3, 45, 0],
                ["KC531HT", "Ăn mòn và chống ăn mòn BTCT", 3, 45, 0]
            ]),
            ...rows(3, "BK_CN_6B", [
                ["KC253H", "Đánh giá tác động môi trường - XD", 2, 30, 0],
                ["KC180H", "Kinh tế xây dựng", 2, 30, 0],
                ["KC254H", "Seminar/Internship", 2, 0, 60],
                ["KC255H", "Cấp thoát nước", 2, 30, 0, "KC176H"]
            ]),
            ...rows(3, "BK_CN_2A", [
                ["CN059HT", "Phương pháp phần tử hữu hạn", 2, 30, 0, "KC171H"],
                ["KC252H",  "Quy hoạch đô thị", 2, 30, 0],
                ["KC257H",  "Quy hoạch giao thông", 2, 30, 0],
                ["KC256H",  "Thủy lực và Thủy văn", 2, 30, 0, "KC176H"]
            ]),
            ...rows(3, "BK_TN_15", [
                ["KC520H", "Luận văn tốt nghiệp - KTXD", 15, 0, 450, "MIN_125"],
                ["KC400H", "Tiểu luận tốt nghiệp - KTXD", 6, 0, 180, "MIN_125"],
                ["KC588H", "Kết cấu bê tông cốt thép nâng cao", 3, 45, 0, "KC474H"],
                ["KC266H", "Công trình thủy", 3, 45, 0, "KC176H"],
                ["KC264H", "Công trình giao thông", 3, 45, 0, "KC551H"],
                ["KC546H", "Chuyên đề nền móng", 2, 0, 60, "KC551H"],
                ["KC543H", "Chuyên đề kết cấu bê tông cốt thép", 2, 0, 60, "KC474H"],
                ["KC548H", "Chuyên đề quy hoạch, kiến trúc", 2, 0, 60, "KC591H"]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

    /* =========================================================================
       14. KỸ THUẬT XÂY DỰNG CÔNG TRÌNH THỦY (7580202) — 161 TC
           ĐC: 43 | CSN: 41 | CN: 77
       ========================================================================= */
    function buildKyThuatXayDungCongTrinhThuy(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011", "XH012", "XH014", "KN001E", "KN002E"]),
            ...rows(1, null, [
                ["TN006", "Toán cao cấp A", 4, 60, 0]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["CN101E", "Cơ lý thuyết", 2, 30, 0],
                ["CN106",  "Sức bền vật liệu - XD", 3, 30, 30],
                ["CN110",  "Trắc địa", 2, 20, 20],
                ["CN111",  "TT. Trắc địa", 1, 0, 30, "", "CN110"],
                ["CN104",  "Vật liệu xây dựng", 2, 30, 0],
                ["CN105",  "TT. Vật liệu xây dựng", 1, 0, 30, "", "CN104"],
                ["CN131",  "Hình họa và vẽ kỹ thuật - XD", 3, 30, 30],
                ["CN154",  "Cơ học kết cấu", 3, 30, 30, "CN106"],
                ["KC170",  "Kết cấu bê tông cốt thép - Phần cấu kiện cơ bản", 2, 20, 20, "CN106"],
                ["CN102",  "Địa chất công trình", 2, 20, 20],
                ["KC106",  "Cơ học đất", 3, 30, 30],
                ["KC180",  "TT. Cơ học đất", 2, 0, 60, "", "KC106"],
                ["CN108E", "Cơ học lưu chất", 2, 20, 20],
                ["CN109",  "TT. Cơ học lưu chất", 1, 0, 30, "", "CN108E"],
                ["CN301",  "Thủy văn công trình", 2, 20, 20],
                ["CN117E", "Phương pháp tính - Kỹ thuật", 2, 20, 20, "TN006"]
            ]),
            ...rows(2, "BK_CSN_2A", [
                ["CN126E", "Anh văn chuyên môn xây dựng", 2, 30, 0],
                ["XH019",  "Pháp văn chuyên môn - KH&CN", 2, 30, 0, "FL003"]
            ]),
            ...rows(2, "BK_CSN_6", [
                ["CN100",  "Nhập môn kỹ thuật", 2, 15, 30],
                ["KC052",  "Phương pháp nghiên cứu khoa học trong xây dựng", 2, 30, 0],
                ["CN119",  "Nguyên lý quy hoạch", 2, 20, 20],
                ["CN331E", "Tin học ứng dụng - Kỹ thuật 1", 2, 0, 60, "CN131"],
                ["CN332E", "Tin học ứng dụng - Kỹ thuật 2", 2, 0, 60, "CN106"],
                ["KC378E", "Ứng dụng năng lượng gió và mặt trời", 3, 30, 30]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["CN124",  "Thủy lực công trình", 2, 20, 20, "CN108E"],
                ["CN509",  "Đồ án thủy lực công trình", 2, 0, 60, "", "CN124"],
                ["CN309",  "Bê tông chuyên ngành - TC", 2, 30, 0, "KC170"],
                ["CN508",  "Đồ án kết cấu bê tông - TC", 2, 0, 60, "", "CN309"],
                ["CN305",  "Kết cấu thép", 2, 20, 20, "CN106"],
                ["KC240",  "Nền móng công trình", 3, 30, 30, "KC106"],
                ["KC327",  "Đồ án nền móng công trình thủy", 2, 0, 60, "", "KC240"],
                ["KC251",  "Thi công công trình thủy lợi", 3, 30, 30, "CN309"],
                ["KC243E", "Tổ chức thi công và an toàn lao động", 3, 30, 30, "", "KC251"],
                ["CN511",  "Đồ án Thi công công trình thủy lợi", 2, 0, 60, "", "KC251"],
                ["CN315",  "Thủy công", 3, 30, 30, "CN309"],
                ["CN512",  "Đồ án thủy công", 2, 0, 60, "", "CN315"],
                ["KC249",  "Công trình bảo vệ bờ", 2, 20, 20, "KC170"],
                ["CN320",  "Thực tập ngành nghề - TC", 2, 0, 60],
                ["KC062E", "Quản lý tổng hợp tài nguyên nước", 2, 30, 0],
                ["CN306",  "Máy bơm và Trạm bơm", 2, 20, 20, "CN124"],
                ["CN307E", "Cấp thoát nước", 2, 20, 20, "CN108E"],
                ["CN515",  "Đồ án Cấp thoát nước", 2, 0, 60, "", "CN108E"],
                ["CN514T", "Quản lý dự án xây dựng", 3, 45, 0],
                ["KC179",  "Thí nghiệm công trình", 2, 0, 60, "KC170"],
                ["KC576",  "Dự toán xây dựng công trình", 2, 0, 60]
            ]),
            ...rows(3, "BK_CN_6", [
                ["CN513",   "Đồ án máy bơm và trạm bơm", 2, 0, 60, "", "CN124"],
                ["CN326",   "Quy hoạch thủy lợi", 2, 30, 0, "CN119"],
                ["CN325",   "Công trình ven biển", 2, 20, 20, "CN124"],
                ["KC063E",  "Phát triển thủy lợi bền vững", 2, 30, 0],
                ["KC435ET", "Mô hình nước ngầm", 3, 30, 30, "CN102"],
                ["KC585ET", "Mô hình thông tin xây dựng (BIM)", 3, 0, 90],
                ["KC246",   "Công trình trên đất yếu", 3, 30, 30, "KC106"],
                ["CN337E",  "Luật xây dựng", 2, 30, 0, "KC251"],
                ["KC250E",  "Đánh giá tác động môi trường - XD", 2, 30, 0]
            ]),
            ...rows(3, "BK_CN_9", [
                ["KC594T", "Phương pháp số trong kỹ thuật", 3, 30, 30, "CN154"],
                ["KC545T", "Chuyên đề mô hình toán thủy lực", 2, 0, 60, "CN124"],
                ["KC436T", "Kỹ thuật thi công công trình thủy nâng cao", 3, 30, 30, "KC251"],
                ["CN587",  "Thực tập doanh nghiệp - CTT", 5, 0, 150, "KC251"],
                ["KC544T", "Chuyên đề khảo sát thủy lực, thủy văn", 2, 0, 60, "CN109"],
                ["KC532",  "Báo cáo chuyên đề", 3, 0, 90]
            ]),
            ...rows(3, "BK_TN_15", [
                ["KC522", "Luận văn tốt nghiệp - XDCTT", 15, 0, 450, "MIN_125"],
                ["KC403", "Tiểu luận tốt nghiệp - XDCTT", 6, 0, 180, "MIN_125"],
                ["KC537", "Chuyên đề 1 - Thủy lực", 3, 0, 90],
                ["KC538", "Chuyên đề 2 - Nền móng", 3, 0, 90],
                ["KC539", "Chuyên đề 3 - Bê tông", 3, 0, 90],
                ["KC540", "Chuyên đề 4 - Thi công", 3, 0, 90],
                ["KC541", "Chuyên đề 5 - Quản lý", 3, 0, 90]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

    /* =========================================================================
       15. LOGISTICS VÀ QUẢN LÝ CHUỖI CUNG ỨNG (7510605) — 141 TC
           ĐC: 48 (BB: 33, TC: 15) | CSN: 38 | CN: 55
       ========================================================================= */
    function buildLogisticsVaQuanLyChuoiCungUng(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011E", "KN002E", "XH012", "XH014", "KN001E"]),
            ...rows(1, null, [
                ["TN099",  "Vi - tích phân", 4, 60, 0],
                ["TN010",  "Xác suất thống kê", 3, 45, 0],
                ["TN013",  "Đại số tuyến tính", 2, 30, 0]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["CN054",  "Seminar 1 - Logistics", 2, 30, 0],
                ["KT103",  "Quản trị học", 3, 45, 0],
                ["CN542",  "Kinh tế kỹ thuật", 3, 30, 30],
                ["CN208",  "Vận trù học 1 - QLCN", 3, 30, 30],
                ["KC131",  "Toán ứng dụng - QLCN", 3, 30, 30, "TN010"],
                ["CN340E", "Quản lý sản xuất công nghiệp", 3, 30, 30],
                ["KC132E", "Quản lý chuỗi cung ứng", 3, 30, 30, "CN340E"],
                ["KC134E", "Quản lý Logistics", 3, 30, 30],
                ["KC135E", "Kỹ thuật dự báo trong công nghiệp", 3, 30, 30],
                ["KC136",  "Kiểm soát và quản lý chất lượng", 3, 30, 30, "TN010"],
                ["KC137",  "Quản lý dự án công nghiệp", 3, 30, 30],
                ["KC138",  "Tin học ứng dụng - Logistics", 3, 0, 90, "CN208"],
                ["KC139",  "Anh văn chuyên môn - Logistics", 3, 45, 0]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["KC338E", "Vận tải hàng hóa", 3, 30, 30],
                ["KC413",  "Thiết kế và vận hành nhà kho", 3, 30, 30],
                ["KC414E", "Quản lý thu mua", 3, 30, 30],
                ["KC415",  "Quản lý hệ thống phân phối", 3, 30, 30],
                ["KC416",  "Marketing Logistics", 3, 30, 30],
                ["KC417",  "Hệ thống thông tin Logistics", 3, 30, 30],
                ["CN551",  "Kỹ thuật điều độ trong sản xuất và dịch vụ", 3, 30, 30],
                ["KC418E", "Mô hình ra quyết định trong chuỗi cung ứng", 3, 30, 30],
                ["KC419",  "Mô hình hóa và mô phỏng - Logistics", 3, 30, 30],
                ["KC420",  "Đồ án Logistics 1 (Thiết kế hệ thống Logistics)", 2, 0, 60, "KC134E"],
                ["KC421",  "Đồ án Logistics 2 (Phân tích tính khả thi hệ thống Logistics)", 2, 0, 60, "KC420"],
                ["KC422",  "Đồ án mô hình hóa và mô phỏng - Logistics", 2, 0, 60, "KC419"],
                ["KC423",  "Thực tập ngành nghề - Logistics", 2, 0, 60],
                ["KC595",  "Seminar 2 - Logistics", 2, 30, 0]
            ]),
            ...rows(3, "BK_CN_8", [
                ["KC424",  "Khai thác dữ liệu trong chuỗi cung ứng", 3, 30, 30],
                ["KC393",  "Nghiên cứu và phát triển sản phẩm", 3, 30, 30],
                ["KC425",  "Thiết kế vị trí và mặt bằng hệ thống công nghiệp", 3, 30, 30],
                ["KC426",  "Quản lý kỹ thuật và công nghệ", 3, 30, 30],
                ["KC427",  "Lập kế hoạch và Vận hành cảng", 3, 30, 30],
                ["KT336",  "Nghiệp vụ ngoại thương", 3, 45, 0],
                ["KT224E", "Vận tải và bảo hiểm ngoại thương", 3, 45, 0],
                ["KT337",  "Thương mại điện tử", 2, 30, 0],
                ["KT316",  "Kinh doanh quốc tế", 3, 45, 0],
                ["KT286",  "Quản trị rủi ro trong kinh doanh", 3, 45, 0]
            ]),
            ...rows(3, "BK_TN_10", [
                ["KC431",  "Luận văn tốt nghiệp - Logistics", 10, 0, 300, "MIN_105"],
                ["KC432",  "Tiểu luận tốt nghiệp - Logistics", 4, 0, 120, "MIN_105"],
                ["KC428",  "Quy hoạch công nghiệp", 3, 30, 30],
                ["KC429E", "Logistics quốc tế", 3, 30, 30],
                ["KC430E", "Quản lý logistics ngược và tính bền vững", 3, 30, 30],
                ["KC392",  "Sản xuất tinh gọn", 3, 30, 30],
                ["CN212",  "Kỹ thuật hệ thống", 2, 30, 0]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }
    function buildLogisticsSocTrang(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011E", "KN002E", "XH012", "XH014", "KN001E"]),
            ...rows(1, null, [
                ["TN099",  "Vi - tích phân", 4, 60, 0],
                ["TN010",  "Xác suất thống kê", 3, 45, 0],
                ["TN013",  "Đại số tuyến tính", 2, 30, 0]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["CN054",  "Seminar 1 - Logistics", 2, 30, 0],
                ["KT103",  "Quản trị học", 3, 45, 0],
                ["CN542",  "Kinh tế kỹ thuật", 3, 30, 30],
                ["CN208",  "Vận trù học 1 - QLCN", 3, 30, 30],
                ["KC131",  "Toán ứng dụng - QLCN", 3, 30, 30, "TN010"],
                ["CN340E", "Quản lý sản xuất công nghiệp", 3, 30, 30],
                ["KC132E", "Quản lý chuỗi cung ứng", 3, 30, 30, "CN340E"],
                ["KC134E", "Quản lý Logistics", 3, 30, 30],
                ["KC135E", "Kỹ thuật dự báo trong công nghiệp", 3, 30, 30],
                ["KC136",  "Kiểm soát và quản lý chất lượng", 3, 30, 30, "TN010"],
                ["KC137",  "Quản lý dự án công nghiệp", 3, 30, 30],
                ["KC138",  "Tin học ứng dụng - Logistics", 3, 0, 90, "CN208"],
                ["KC139",  "Anh văn chuyên môn - Logistics", 3, 45, 0]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["KC338E", "Vận tải hàng hóa", 3, 30, 30],
                ["KC413",  "Thiết kế và vận hành nhà kho", 3, 30, 30],
                ["KC414E", "Quản lý thu mua", 3, 30, 30],
                ["KC415",  "Quản lý hệ thống phân phối", 3, 30, 30],
                ["KC416",  "Marketing Logistics", 3, 30, 30],
                ["KC417",  "Hệ thống thông tin Logistics", 3, 30, 30],
                ["CN551",  "Kỹ thuật điều độ trong sản xuất và dịch vụ", 3, 30, 30],
                ["KC418E", "Mô hình ra quyết định trong chuỗi cung ứng", 3, 30, 30],
                ["KC419",  "Mô hình hóa và mô phỏng - Logistics", 3, 30, 30],
                ["KC420",  "Đồ án Logistics 1 (Thiết kế hệ thống Logistics)", 2, 0, 60, "KC134E"],
                ["KC421",  "Đồ án Logistics 2 (Phân tích tính khả thi hệ thống Logistics)", 2, 0, 60, "KC420"],
                ["KC422",  "Đồ án mô hình hóa và mô phỏng - Logistics", 2, 0, 60, "KC419"],
                ["KC423",  "Thực tập ngành nghề - Logistics", 2, 0, 60],
                ["KC595",  "Seminar 2 - Logistics", 2, 30, 0]
            ]),
            ...rows(3, "BK_CN_8", [
                ["KC424",  "Khai thác dữ liệu trong chuỗi cung ứng", 3, 30, 30],
                ["KC393",  "Nghiên cứu và phát triển sản phẩm", 3, 30, 30],
                ["KC425",  "Thiết kế vị trí và mặt bằng hệ thống công nghiệp", 3, 30, 30],
                ["KC426",  "Quản lý kỹ thuật và công nghệ", 3, 30, 30],
                ["KC427",  "Lập kế hoạch và Vận hành cảng", 3, 30, 30],
                ["KT336",  "Nghiệp vụ ngoại thương", 3, 45, 0],
                ["KT224E", "Vận tải và bảo hiểm ngoại thương", 3, 45, 0],
                ["KT337",  "Thương mại điện tử", 2, 30, 0],
                ["KT316",  "Kinh doanh quốc tế", 3, 45, 0],
                ["KT286",  "Quản trị rủi ro trong kinh doanh", 3, 45, 0]
            ]),
            ...rows(3, "BK_TN_10", [
                ["KC431",  "Luận văn tốt nghiệp - Logistics", 10, 0, 300, "MIN_105"],
                ["KC432",  "Tiểu luận tốt nghiệp - Logistics", 4, 0, 120, "MIN_105"],
                ["KC428",  "Quy hoạch công nghiệp", 3, 30, 30],
                ["KC429E", "Logistics quốc tế", 3, 30, 30],
                ["KC430E", "Quản lý logistics ngược và tính bền vững", 3, 30, 30],
                ["KC392",  "Sản xuất tinh gọn", 3, 30, 30],
                ["CN212",  "Kỹ thuật hệ thống", 2, 30, 0]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

/* =========================================================================
       16. KỸ THUẬT Y SINH (7520212) — 161 TC (ĐC: 57 | CSN: 46 | CN: 58)
       ========================================================================= */
    function buildKyThuatYSinh(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011", "XH012", "XH014", "KN001E", "KN002E"]),
            ...rows(1, null, [
                ["CN201", "Quản lý dự án công nghiệp", 2, 20, 20],
                ["TN099", "Vi - Tích phân", 4, 60, 0],
                ["TN012", "Đại số tuyến tính và hình học", 4, 60, 0],
                ["TN048", "Vật lý đại cương", 3, 45, 0],
                ["TN019", "Hóa học đại cương", 3, 45, 0],
                ["SG449", "Sinh học phân tử và tế bào", 2, 30, 0]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["CN066E", "Nhập môn kỹ thuật y sinh (y đức)", 2, 15, 30],
                ["CN064",  "Kỹ thuật thiết bị y học", 3, 45, 0],
                ["KC492",  "Lý thuyết tín hiệu", 3, 45, 0],
                ["KC491",  "Toán cơ sở cho hệ thống điều khiển", 2, 30, 0],
                ["CN090",  "Mạch điện tử", 3, 45, 0],
                ["KC050",  "Mạch xung số", 2, 30, 0, "CN090"],
                ["CN056",  "TT. Mạch điện tử và xung số", 2, 0, 60, "CN090, KC050"],
                ["KC049E", "Lập trình kỹ thuật cơ bản", 3, 30, 30],
                ["TN087",  "Sinh học cơ thể người", 2, 30, 0],
                ["TN290E", "Lý sinh học", 2, 30, 0],
                ["CN065",  "Giải phẫu người", 3, 30, 30],
                ["CN067",  "Kỹ thuật vật liệu y sinh", 2, 30, 0],
                ["CN068E", "An toàn trong Kỹ thuật y sinh", 2, 30, 0],
                ["CN069",  "Trí tuệ nhân tạo - Y sinh", 3, 30, 30],
                ["CN070",  "Quang y sinh", 3, 45, 0],
                ["CN071",  "Thống kê trong kỹ thuật y sinh", 2, 30, 0],
                ["CN563E", "Thiết kế và phân tích thí nghiệm", 3, 30, 30],
                ["CN060T", "Phương pháp nghiên cứu khoa học - Công nghệ", 2, 20, 20]
            ]),
            ...rows(2, "BK_CSN_2A", [
                ["CN063E", "Anh văn chuyên ngành kỹ thuật y sinh", 2, 30, 0, "XH025"],
                ["XH019",  "Pháp văn chuyên môn - KH&CN", 2, 30, 0, "FL003"]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["CN076",  "Kỹ thuật xét nghiệm", 2, 15, 30],
                ["CN077",  "Kỹ thuật điện tim", 2, 30, 0],
                ["CN078",  "Kỹ thuật điện não", 2, 30, 0],
                ["CN079",  "Kỹ thuật siêu âm", 2, 30, 0],
                ["CN075",  "Thực tập thiết bị chẩn đoán", 2, 0, 60, "CN074"],
                ["CN080",  "Thực tập thiết bị điều trị", 2, 0, 60],
                ["CN040T", "Vi điều khiển và hệ thống nhúng", 3, 30, 30, "KC049E"],
                ["KC573",  "Đo lường và điều khiển bằng máy tính", 2, 30, 0, "CN040T"],
                ["KC574",  "TT. Đo lường và điều khiển bằng máy tính", 1, 0, 30, "KC573"],
                ["CN072E", "Mô hình hóa và mô phỏng y sinh", 3, 30, 30, "CN090"],
                ["CN081",  "Xử lý tín hiệu y sinh", 3, 45, 0],
                ["CN073E", "Cảm biến y sinh", 3, 30, 30, "CN090"],
                ["KC586T", "Thị giác máy tính ứng dụng", 3, 30, 30, "TN012"],
                ["CN074",  "Kỹ thuật chẩn đoán hình ảnh", 3, 45, 0],
                ["CN082E", "Tổng quan về hệ thống dẫn truyền thuốc", 2, 30, 0],
                ["KC331",  "Đồ án điện tử căn bản", 2, 0, 60],
                ["CN083",  "Đồ án chuyên ngành KTYS", 2, 0, 60],
                ["CN084",  "Thực tập thực tế chuyên ngành y sinh", 2, 0, 60, "MIN_100"],
                ["CN086",  "Chuyên đề kỹ thuật y sinh", 2, 0, 60]
            ]),
            ...rows(3, "BK_TN_15", [
                ["KC530",  "Luận văn tốt nghiệp - KTYS", 15, 0, 450, "MIN_125"],
                ["KC500",  "Tiểu luận tốt nghiệp - KTYS", 6, 0, 180, "MIN_125"],
                ["KC496E", "Quản trị thiết bị y tế", 2, 20, 20],
                ["KC497",  "Hệ thống thông tin y tế", 2, 20, 20],
                ["KC329E", "Xây dựng dự án kỹ thuật phục vụ cộng đồng (EPICS)", 2, 15, 30],
                ["KC498E", "Tin sinh học và quản lý dữ liệu", 2, 30, 0],
                ["KC499E", "Robot trong y học", 3, 30, 30],
                ["KC552T", "Công nghệ 4.0", 3, 30, 30],
                ["CN593",  "Kinh thầu thiết bị y tế", 2, 30, 0]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

    /* =========================================================================
       17. KỸ THUẬT ĐIỆN (7520201) — 161 TC (ĐC: 51 | CSN: 47 | CN: 63)
       ========================================================================= */
    function buildKyThuatDien(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011E", "XH012", "XH014", "KN001E", "KN002E"]),
            ...rows(1, null, [
                ["TN001", "Vi - Tích phân A1", 3, 45, 0],
                ["TN002", "Vi - Tích phân A2", 4, 60, 0, "TN001"],
                ["TN013", "Đại số tuyến tính", 2, 30, 0],
                ["TN010", "Xác suất thống kê", 3, 45, 0]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["CT138",   "Toán kỹ thuật", 2, 30, 0],
                ["KC341",   "Lập trình Matlab", 2, 15, 30],
                ["CN151",   "Kỹ thuật số", 2, 20, 20],
                ["CT361",   "Trường điện từ", 2, 30, 0, "TN002"],
                ["KC346",   "Mạch điện", 4, 60, 0],
                ["CN177",   "An toàn điện", 2, 30, 0],
                ["KC044",   "Đo lường điện", 2, 30, 0, "KC346"],
                ["KC045",   "Thực hành Đo lường điện", 2, 0, 60, "KC044"],
                ["BK200",   "Điện tử công suất cơ bản", 4, 60, 0],
                ["CN052",   "Thực hành Điện tử công suất", 2, 0, 60, "BK200"],
                ["KC228",   "Vẽ kỹ thuật - kỹ thuật điện", 3, 30, 30],
                ["KC051",   "Lý thuyết Điều khiển", 3, 45, 0, "CT138"],
                ["KC356",   "Nhiệt động lực học kỹ thuật", 2, 20, 20],
                ["KC351",   "Máy điện", 4, 60, 0, "KC346"],
                ["KC373",   "Thực hành Máy điện", 2, 0, 60, "KC351"],
                ["KC068",   "Nhập môn kỹ thuật điện", 2, 30, 0],
                ["CN552ET", "Phương pháp nghiên cứu và viết báo cáo khoa học", 2, 30, 0],
                ["CN057",   "Tham quan định hướng ngành nghề - KTĐ", 2, 0, 60],
                ["KC330",   "Giải tích hệ thống điện", 3, 45, 0, "KC346"]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["KC367",  "Thiết kế nhà máy điện và trạm biến áp", 3, 45, 0, "KC330"],
                ["KC204",  "Ngắn mạch và ổn định hệ thống điện", 3, 45, 0, "KC330"],
                ["KC206",  "Bảo vệ rơle và tự động hóa", 2, 30, 0, "KC330"],
                ["KC201",  "Thực hành Hệ thống điện", 2, 0, 60, "KC206"],
                ["CN585",  "Kỹ thuật điện cao áp", 3, 45, 0],
                ["CN586",  "Thực hành Kỹ thuật điện cao áp", 2, 0, 60, "CN585"],
                ["CN518E", "Đồ án hệ thống điện", 2, 0, 60, "KC330"],
                ["KC587",  "TT. Ngành nghề kỹ thuật điện", 5, 0, 150, "MIN_120"],
                ["KC336",  "Kỹ thuật điện công nghiệp", 3, 30, 30],
                ["KC561",  "Cung cấp điện", 3, 45, 0, "KC346"],
                ["CN520E", "Báo cáo chuyên đề kỹ thuật điện", 2, 0, 60, "KC330"],
                ["KC384",  "Thực hành Kỹ năng nghề điện", 3, 0, 90, "KC351"],
                ["KC205",  "Truyền động điện", 3, 30, 30, "BK200, KC351"],
                ["KC208E", "Đồ án điện công nghiệp", 2, 0, 60, "KC351"],
                ["KC342",  "Lập trình PLC", 3, 30, 30, "KC336"]
            ]),
            ...rows(3, "BK_CN_7", [
                ["XH019",  "Pháp văn chuyên môn - KH&CN", 2, 30, 0],
                ["CN158E", "Anh văn chuyên môn - Kỹ thuật điện", 2, 30, 0],
                ["CN279E", "Thiết kế hệ thống điện", 2, 30, 0, "KC330"],
                ["KC363",  "Năng lượng tái tạo và quản lý", 2, 20, 20],
                ["CN284T", "Đánh giá độ tin cậy của hệ thống điện", 2, 30, 0, "KC367"],
                ["CN042",  "Tin học ứng dụng - kỹ thuật điện", 3, 15, 60, "KC330"],
                ["CN584",  "Kỹ thuật điện lạnh", 3, 30, 30, "KC356"],
                ["CN275E", "Nhà máy điện", 2, 30, 0, "KC356"],
                ["KC529E", "Đồ án Điện tử công suất", 2, 0, 60, "BK200"],
                ["CN277E", "Vận hành và điều khiển hệ thống điện", 2, 30, 0, "KC330"]
            ]),
            ...rows(3, "BK_TN_15", [
                ["KC501",   "Luận văn tốt nghiệp - KTĐ", 15, 0, 450, "MIN_120"],
                ["KC401E",  "Tiểu luận tốt nghiệp - KTĐ", 6, 0, 180, "MIN_120"],
                ["KC334",   "Kiểm toán và tiết kiệm năng lượng", 2, 20, 20],
                ["KC067T",  "SCADA trong Kỹ thuật điện", 3, 30, 30],
                ["CN185T",  "Quy hoạch hệ thống điện", 2, 30, 0, "KC367"],
                ["CN588T",  "Quản lý dự án", 2, 30, 0],
                ["KC571E",  "Đồ án thiết kế máy điện", 2, 0, 60, "KC351"],
                ["BK300ET", "Tích hợp năng lượng tái tạo vào lưới điện", 2, 30, 0],
                ["KC580",   "Hệ thống quản lý tòa nhà (BMS)", 3, 30, 30, "KC342"],
                ["KC585",   "Mô hình thông tin xây dựng (BIM)", 3, 0, 90, "KC228"],
                ["KC578T",  "Giải tích hệ thống điện nâng cao", 3, 45, 0, "KC330"],
                ["KC579T",  "Giải tích máy điện nâng cao", 3, 45, 0, "KC205"],
                ["KC563T",  "Điện tử công suất nâng cao", 3, 45, 0, "BK200"],
                ["KC534T",  "Bảo vệ rơle nâng cao", 2, 30, 0, "KC206"],
                ["KC590T",  "Kỹ thuật cao áp nâng cao", 3, 30, 30, "CN585"]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

    /* =========================================================================
       18. KỸ THUẬT ĐIỆN TỬ - VIỄN THÔNG (7520207) — 161 TC (ĐC: 52 | CSN: 43 | CN: 66)
       ========================================================================= */
    function buildKyThuatDienTuVienThong(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011", "XH012", "XH014", "KN001E", "KN002E"]),
            ...rows(1, null, [
                ["TN099", "Vi - Tích phân", 4, 60, 0],
                ["TN013", "Đại số tuyến tính", 2, 30, 0],
                ["TN010", "Xác suất thống kê", 3, 45, 0],
                ["TN048", "Vật lý đại cương", 3, 45, 0],
                ["TN049", "TT. Vật lý đại cương", 1, 0, 30, "TN048"]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["CN100",  "Nhập môn kỹ thuật", 2, 15, 30],
                ["CT138",  "Toán kỹ thuật", 2, 30, 0, "TN099"],
                ["CT132",  "Linh kiện điện tử", 2, 30, 0],
                ["KC372",  "TT. Linh kiện điện tử", 1, 0, 30, "CT132"],
                ["CT148E", "Lý thuyết mạch", 3, 45, 0, "CT132"],
                ["CT134",  "Mạch tương tự", 3, 45, 0, "CT148E"],
                ["CT135",  "TT. Mạch tương tự", 1, 0, 30, "CT134"],
                ["CT136E", "Mạch số", 3, 45, 0, "CT132"],
                ["CT168",  "TT. Mạch số", 1, 0, 30, "CT136E"],
                ["CT140E", "Lý thuyết tín hiệu và hệ thống", 2, 20, 20, "CT138"],
                ["CT131E", "Lập trình căn bản - Điện tử", 3, 30, 30],
                ["KC119E", "Mạch xung", 3, 30, 30, "CT134, CT136E"],
                ["CT141",  "Kỹ thuật vi xử lý", 3, 45, 0, "CT136E, CT131E"],
                ["CT164",  "TT. Kỹ thuật vi xử lý", 1, 0, 30, "CT141"],
                ["CT105E", "Kiến trúc máy tính – Điện tử", 2, 30, 0, "CT136E"],
                ["CT144E", "Xử lý tín hiệu số", 3, 45, 0, "CT140E"],
                ["CT145",  "TT. Xử lý tín hiệu số", 1, 0, 30, "CT144E"],
                ["CT391",  "Cơ sở viễn thông", 3, 45, 0, "CT140E"],
                ["CT361",  "Trường điện từ", 2, 30, 0, "TN099"],
                ["CT441",  "Đồ án kỹ thuật điện tử", 2, 0, 60, "CT141"]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["KC102E", "Thiết kế hệ thống số", 2, 15, 30, "CT136E"],
                ["KC263E", "Lập trình hướng đối tượng", 3, 30, 30, "CT131E"],
                ["CN201",  "Quản lý dự án công nghiệp", 2, 20, 20],
                ["CT146",  "Truyền dữ liệu", 2, 30, 0, "TN010, CT391"],
                ["CT147",  "TT. Truyền dữ liệu", 1, 0, 30, "CT146"],
                ["CT372",  "Mạng viễn thông", 3, 45, 0, "CT391"],
                ["KC221",  "Kỹ thuật siêu cao tần", 3, 30, 30, "CT361"],
                ["KC375",  "TT. Viễn thông 1", 1, 0, 30, "CT386"],
                ["CT386",  "Thông tin số", 3, 35, 20, "CT146"],
                ["KC376",  "TT. Viễn thông 2", 1, 0, 30, "CT363"],
                ["KC222",  "Truyền thông không dây", 3, 30, 30, "CT386"],
                ["KC572",  "Đồ án kỹ thuật viễn thông", 2, 0, 60, "CT441"],
                ["CT394E", "Chuyên đề Viễn thông", 2, 0, 60, "CT386, KC221"],
                ["CT363",  "Kỹ thuật Anten và truyền sóng", 3, 35, 20, "KC221"],
                ["CT419",  "Thông tin sợi quang", 3, 30, 30, "CT386"],
                ["CT112",  "Mạng máy tính", 3, 30, 30, "CT105E"],
                ["KC359",  "Phát triển ứng dụng trên thiết bị di động", 2, 15, 30, "CT141"],
                ["KC583",  "Học sâu và ứng dụng", 3, 30, 30, "KC263E"],
                ["KC474",  "Tham quan thực tế", 1, 0, 30, "MIN_80, KC102E"],
                ["KC472",  "Thực tập ngành nghề", 2, 0, 60, "MIN_120"],
                ["CT371E", "Mạng thông tin di động", 3, 45, 0, "KC222"],
                ["KC464E", "Thiết kế vi mạch số", 3, 30, 30, "KC102E"]
            ]),
            ...rows(3, "BK_TN_15", [
                ["KC523", "Luận văn tốt nghiệp - DTVT", 15, 0, 450, "MIN_125, KC572"],
                ["KC404", "Tiểu luận tốt nghiệp - DTVT", 6, 0, 180, "MIN_125, KC572"],
                ["KC465", "Thiết kế vi mạch tương tự", 3, 30, 30, "CT134"],
                ["KC469", "Kiểm tra thiết kế số", 2, 15, 30, "KC102E"],
                ["KC467", "Thiết kế hệ thống nhúng trên FPGA", 3, 30, 30, "KC102E"],
                ["KC232", "Kỹ thuật xử lý ảnh", 3, 30, 30, "CT144E"],
                ["KC473", "Thiết kế và phát triển ứng dụng IoT", 3, 30, 30, "CT141"],
                ["KC466", "Thiết kế hệ thống trên SoC", 2, 15, 30, "CT141"],
                ["KC185", "Xây dựng dự án kỹ thuật phục vụ cộng đồng (EPICS)", 3, 15, 60],
                ["KC481", "Hệ thống điện và điện tử ô tô", 3, 35, 20, "CT134, CT141"]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

    /* =========================================================================
       19. KỸ THUẬT ĐIỀU KHIỂN VÀ TỰ ĐỘNG HÓA (7520216) — 161 TC
           ĐC: 54 (BB: 39, TC: 15) | CSN: 44 | CN: 63
       ========================================================================= */
    function buildKyThuatDieuKhienVaTuDongHoa(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011", "XH012", "XH014", "KN001E"]),
            ...rows(1, null, [
                ["CN201",  "Quản lý dự án công nghiệp", 2, 20, 20],
                ["KN002E", "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20],
                ["TN099",  "Vi - Tích phân", 4, 60, 0],
                ["TN012",  "Đại số tuyến tính và hình học", 4, 60, 0],
                ["TN048",  "Vật lý đại cương", 3, 45, 0]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["CN100",  "Nhập môn kỹ thuật", 2, 15, 30],
                ["KC491",  "Toán cơ sở cho hệ thống điều khiển", 2, 30, 0],
                ["KC492",  "Lý thuyết tín hiệu", 3, 45, 0, "KC491"],
                ["CN563E", "Thiết kế và phân tích thí nghiệm", 3, 30, 30],
                ["KC379E", "Vẽ kỹ thuật", 2, 30, 0],
                ["CN008E", "Kỹ thuật cơ khí đại cương", 2, 30, 0],
                ["CT148E", "Lý thuyết mạch", 3, 45, 0, "KC491"],
                ["CN090",  "Mạch điện tử", 3, 45, 0, "CT148E"],
                ["KC050",  "Mạch xung số", 2, 30, 0, "CN090"],
                ["CN056",  "TT. Mạch điện tử và xung số", 2, 0, 60, "CN090, KC050"],
                ["KC048",  "Kỹ thuật thiết kế mạch in", 2, 15, 30],
                ["KC102E", "Thiết kế hệ thống số", 2, 15, 30, "KC050"],
                ["KC049E", "Lập trình kỹ thuật cơ bản", 3, 30, 30],
                ["CN040T", "Vi điều khiển và hệ thống nhúng", 3, 30, 30, "KC049E"],
                ["CT378",  "Cảm biến và chuyển năng", 2, 20, 20],
                ["CN442",  "Điện công nghiệp", 2, 20, 20],
                ["CN408",  "Quản lý sản xuất công nghiệp", 2, 20, 20],
                ["CN060T", "Phương pháp nghiên cứu khoa học - Công nghệ", 2, 20, 20]
            ]),
            ...rows(2, "BK_CSN_2A", [
                ["CN159E", "Anh văn chuyên môn - Cơ điện tử", 2, 30, 0, "XH025"],
                ["XH019",  "Pháp văn chuyên môn - KH&CN", 2, 30, 0, "FL003"]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["KC225E",  "Lập trình điều khiển trên thiết bị di động", 2, 20, 20, "KC049E"],
                ["KC040T",  "Chuyên đề mô hình hóa và nhận dạng hệ thống", 3, 30, 30],
                ["CT377",   "Lý thuyết điều khiển tự động", 3, 40, 10, "KC491"],
                ["KC345E",  "Lý thuyết điều khiển hiện đại", 2, 30, 0, "CT377"],
                ["CN041",   "TT. Kỹ thuật điều khiển", 2, 0, 60, "CT377, KC345E"],
                ["CT398",   "Điều khiển mờ", 2, 20, 20, "CT377"],
                ["KC573",   "Đo lường và Điều khiển bằng máy tính", 2, 30, 0, "CN040T"],
                ["KC574",   "TT. Đo lường và Điều khiển bằng máy tính", 1, 0, 30, "KC573"],
                ["KC562E",  "Điện tử công suất cơ bản", 3, 30, 30, "CN056"],
                ["CN579",   "Điều khiển logic có thể lập trình (PLC)", 3, 30, 30, "CN056"],
                ["KC365T",  "SCADA: Phân tích và thiết kế", 3, 30, 30],
                ["CN298ET", "Mạng công nghiệp và truyền thông", 2, 30, 0],
                ["CN044",   "TT. Mạng công nghiệp và truyền thông", 1, 0, 30, "CN298ET"],
                ["CN038T",  "Động lực học và điều khiển robot", 3, 30, 30, "TN012"],
                ["KC054",   "Điều khiển hệ thống khí nén", 2, 20, 20],
                ["KC331",   "Đồ án điện tử căn bản", 2, 0, 60],
                ["CT400",   "Chuyên đề kỹ thuật điều khiển", 2, 0, 60, "CT377"],
                ["CT415",   "Thực tập thực tế", 2, 0, 60, "MIN_100"]
            ]),
            ...rows(3, "BK_CN_8", [
                ["KC329E", "Xây dựng dự án kỹ thuật phục vụ cộng đồng (EPICS)", 2, 15, 30],
                ["CT384T", "Mạng nơ-ron và học sâu", 3, 30, 30, "CT377"],
                ["KC586T", "Thị giác máy tính ứng dụng", 3, 30, 30],
                ["CT376E", "Điện tử công nghiệp", 3, 30, 30, "KC050"],
                ["KC552T", "Công nghệ 4.0", 3, 30, 30],
                ["KC464E", "Thiết kế vi mạch số", 3, 30, 30],
                ["KC466",  "Thiết kế hệ thống trên SoC", 2, 15, 30, "CN040T"]
            ]),
            ...rows(3, "BK_TN_15", [
                ["KC524",   "Luận văn tốt nghiệp - KTDK", 15, 0, 450, "MIN_125"],
                ["KC405",   "Tiểu luận tốt nghiệp - KTDK", 6, 0, 180, "MIN_125"],
                ["KC393",   "Nghiên cứu và phát triển sản phẩm", 3, 30, 30],
                ["CN210",   "Kiểm soát chất lượng", 2, 20, 20],
                ["KC564T",  "Điện tử công suất ứng dụng cho năng lượng tái tạo", 2, 30, 0],
                ["CT409E",  "Lập trình nhúng", 3, 30, 30],
                ["CN582E",  "Cơ cấu chấp hành cơ điện tử", 3, 30, 30],
                ["CN542",   "Kinh tế kỹ thuật", 3, 30, 30],
                ["CN414",   "Quản lý kỹ thuật bảo trì công nghiệp", 2, 20, 20],
                ["CN590ET", "Trí tuệ nhân tạo và ứng dụng", 2, 30, 0],
                ["KC599T",  "Kỹ thuật định vị toàn cầu", 2, 15, 30],
                ["CN596T",  "Điều khiển thông minh", 3, 30, 30],
                ["CN392",   "CAD, CAM, CNC", 3, 15, 60],
                ["KC465",   "Thiết kế vi mạch tương tự", 3, 30, 30, "CN090"],
                ["KC378E",  "Ứng dụng năng lượng gió và mặt trời", 3, 30, 30]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

/* =========================================================================
       20. KỸ THUẬT ĐIỀU KHIỂN VÀ TỰ ĐỘNG HÓA - CTCLC (7520216C) — 163 TC
           ĐC: 61 (BB: 56 gồm 17 TC Tiếng Anh tăng cường, TC: 5) | CSN: 42 | CN: 60
       ========================================================================= */
    function buildKyThuatDieuKhienVaTuDongHoaCLC(n) {
        const dc = [
            ...av17(n), ...qp(n), ...gdtc(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011", "XH012", "XH014", "KN001E"]),
            ...rows(1, null, [
                ["CN201",  "Quản lý dự án công nghiệp", 2, 20, 20],
                ["KN002E", "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20],
                ["TN099",  "Vi - Tích phân", 4, 60, 0],
                ["TN012",  "Đại số tuyến tính và hình học", 4, 60, 0],
                ["TN048",  "Vật lý đại cương", 3, 45, 0]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["CN100",   "Nhập môn kỹ thuật", 2, 15, 30],
                ["KC491H",  "Toán cơ sở cho hệ thống điều khiển", 2, 30, 0],
                ["CN563H",  "Thiết kế và phân tích thí nghiệm", 3, 30, 30],
                ["KC379H",  "Vẽ kỹ thuật", 2, 30, 0],
                ["CN008H",  "Kỹ thuật cơ khí đại cương", 2, 30, 0],
                ["CT148H",  "Lý thuyết mạch", 3, 45, 0, "KC491H"],
                ["CN090H",  "Mạch điện tử", 3, 45, 0, "CT148H"],
                ["KC050H",  "Mạch xung số", 2, 30, 0, "CN090H"],
                ["CN056H",  "TT. Mạch điện tử và xung số", 2, 0, 60, "KC050H"],
                ["KC492H",  "Lý thuyết tín hiệu", 3, 45, 0, "KC491H"],
                ["KC102HE", "Thiết kế hệ thống số", 2, 15, 30, "KC050H"],
                ["KC048H",  "Kỹ thuật thiết kế mạch in", 2, 15, 30],
                ["KC049H",  "Lập trình kỹ thuật cơ bản", 3, 30, 30],
                ["CN040HT", "Vi điều khiển và hệ thống nhúng", 3, 30, 30, "CN056H, KC049H"],
                ["CT378H",  "Cảm biến và chuyển năng", 2, 20, 20, "CN056H"],
                ["CN442H",  "Điện công nghiệp", 2, 20, 20],
                ["CN408H",  "Quản lý sản xuất công nghiệp", 2, 20, 20],
                ["CN060HT", "Phương pháp nghiên cứu khoa học - Công nghệ", 2, 20, 20]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["KC225HE", "Lập trình điều khiển trên thiết bị di động", 2, 20, 20, "KC049H"],
                ["KC040HT", "Chuyên đề mô hình hóa và nhận dạng hệ thống", 3, 30, 30],
                ["CT377H",  "Lý thuyết điều khiển tự động", 3, 40, 10, "KC491H"],
                ["KC345H",  "Lý thuyết điều khiển hiện đại", 2, 30, 0, "CT377H"],
                ["CN041H",  "TT. Kỹ thuật điều khiển", 2, 0, 60, "CT377H, KC345H"],
                ["CT398H",  "Điều khiển mờ", 2, 20, 20, "CT377H"],
                ["KC573H",  "Đo lường và Điều khiển bằng máy tính", 2, 30, 0, "CN040HT"],
                ["KC574H",  "TT. Đo lường và Điều khiển bằng máy tính", 1, 0, 30, "KC573H"],
                ["KC562H",  "Điện tử công suất cơ bản", 3, 30, 30, "CN056H"],
                ["CN579H",  "Điều khiển logic có thể lập trình (PLC)", 3, 30, 30, "CN056H"],
                ["KC365HT", "SCADA: Phân tích và thiết kế", 3, 30, 30],
                ["CN298HT", "Mạng công nghiệp và truyền thông", 2, 30, 0, "CN579H"],
                ["CN044H",  "TT. Mạng công nghiệp và truyền thông", 1, 0, 30, "CN298HT"],
                ["CN038HT", "Động lực học và điều khiển robot", 3, 30, 30, "TN012"],
                ["KC329H",  "Điều khiển hệ thống khí nén", 2, 20, 20],
                ["KC331H",  "Đồ án điện tử căn bản", 2, 0, 60, "CN040HT"],
                ["CT400H",  "Chuyên đề kỹ thuật điều khiển", 2, 0, 60, "CT377H"],
                ["CT415",   "Thực tập thực tế", 2, 0, 60, "MIN_100"]
            ]),
            
            ...rows(3, "BK_CN_5", [
                ["KC329HE", "Xây dựng dự án kỹ thuật phục vụ cộng đồng (EPICS)", 2, 15, 30],
                ["CT384HT", "Mạng nơ-ron và học sâu", 3, 30, 30, "CT377H"],
                ["KC586HT", "Thị giác máy tính ứng dụng", 3, 30, 30],
                ["KC552HT", "Công nghệ 4.0", 3, 30, 30],
                ["KC464H",  "Thiết kế vi mạch số", 3, 30, 30, "KC050H"],
                ["KC466H",  "Thiết kế hệ thống trên SoC", 2, 15, 30, "CN040HT"],
            ]),

            ...rows(3, "BK_TN_15", [
                ["KC524H",  "Luận văn tốt nghiệp - KTDK", 15, 0, 450, "MIN_125"],
                ["KC405H",  "Tiểu luận tốt nghiệp - KTDK", 6, 0, 180, "MIN_125"],
                ["KC393",   "Nghiên cứu và phát triển sản phẩm", 3, 30, 30],
                ["CN210",   "Kiểm soát chất lượng", 2, 20, 20],
                ["KC564T",  "Điện tử công suất ứng dụng cho năng lượng tái tạo", 2, 15, 30],
                ["CT376E",  "Điện tử công nghiệp", 3, 30, 30],
                ["CT409E",  "Lập trình nhúng", 3, 30, 30],
                ["CN582E",  "Cơ cấu chấp hành cơ điện tử", 3, 30, 30],
                ["CN542",   "Kinh tế kỹ thuật", 3, 30, 30],
                ["CN414",   "Quản lý kỹ thuật bảo trì công nghiệp", 2, 20, 20],
                ["CN590ET", "Trí tuệ nhân tạo và ứng dụng", 2, 30, 0],
                ["KC599T",  "Kỹ thuật định vị toàn cầu", 2, 15, 30],
                ["CN596T",  "Điều khiển thông minh", 3, 30, 30],
                ["CN392",   "CAD, CAM, CNC", 3, 15, 60],
                ["KC465",   "Thiết kế vi mạch tương tự", 3, 30, 30, "CN090H"],
                ["KC378E",  "Ứng dụng năng lượng gió và mặt trời", 3, 30, 30]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

/* =========================================================================
       21. QUẢN LÝ XÂY DỰNG (7580302) — 161 TC (ĐC: 43 | CSN: 41 | CN: 77)
       ========================================================================= */
    function buildQuanLyXayDung(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH012", "XH014", "KN001E", "KN002E", "XH011E"]),
            ...rows(1, null, [
                ["TN006",  "Toán cao cấp A", 4, 60, 0]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["BK101",  "Khoa học quản lý", 2, 30, 0],
                ["KC055",  "Nhập môn ngành xây dựng", 2, 30, 0],
                ["BK102E", "Nguyên lý kinh tế", 3, 45, 0],
                ["CN104",  "Vật liệu xây dựng", 2, 30, 0],
                ["KC591",  "Nguyên lý và cấu tạo kiến trúc", 3, 45, 0],
                ["CN131",  "Hình họa và vẽ kỹ thuật - XD", 3, 30, 30],
                ["KC095",  "Kết cấu công trình kiến trúc", 2, 30, 0],
                ["BK103E", "Pháp luật xây dựng", 2, 30, 0],
                ["BK104E", "Nguyên lý quản lý xây dựng", 2, 30, 0],
                ["BK105",  "Kỹ thuật giá trị", 2, 30, 0],
                ["BK106",  "Phân tích định lượng trong quản lý xây dựng", 3, 45, 0],
                ["KC094",  "Cơ học công trình", 2, 20, 20],
                ["KC041E", "Phương pháp nghiên cứu trong xây dựng kiến trúc", 2, 15, 30],
                ["CN046E", "Tin học ứng dụng - Kỹ thuật 3", 2, 0, 60],
                ["BK107",  "Khai thác dữ liệu trong xây dựng", 3, 0, 90]
            ]),
            ...rows(2, "BK_CSN_6", [
                ["KC461",  "Cơ học đất và nền móng", 2, 30, 0],
                ["BK108",  "Tư duy phân tích", 2, 30, 0],
                ["CN126E", "Anh văn chuyên môn xây dựng", 2, 30, 0],
                ["XH019",  "Pháp văn chuyên môn - KH&CN", 2, 30, 0],
                ["KC096",  "Trắc địa bản đồ", 2, 30, 0]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["BK201",  "Lập và thẩm định dự án đầu tư xây dựng", 3, 45, 0],
                ["BK202",  "Đồ án lập dự án đầu tư xây dựng", 1, 0, 30],
                ["BK203",  "Định giá xây dựng công trình", 3, 45, 0],
                ["BK204",  "Đồ án định giá xây dựng công trình", 1, 0, 30],
                ["BK205",  "Hoạch định và lập tiến độ xây dựng", 3, 45, 0],
                ["BK206",  "Đồ án Hoạch định và lập tiến độ xây dựng", 1, 0, 30],
                ["BK207",  "Quản lý nguồn lực trong xây dựng", 3, 45, 0],
                ["BK208",  "Quản lý chi phí trong xây dựng", 3, 45, 0],
                ["BK209",  "Quản lý rủi ro trong xây dựng", 2, 30, 0],
                ["CN311",  "Máy xây dựng và kỹ thuật thi công", 3, 30, 30],
                ["KC243",  "Tổ chức thi công và an toàn lao động", 3, 30, 30],
                ["BK210",  "Đồ án tổ chức thi công", 2, 0, 60],
                ["CN514T", "Quản lý dự án xây dựng", 3, 45, 0],
                ["BK211",  "Đồ án Quản lý dự án xây dựng", 1, 0, 30],
                ["KC585T", "Mô hình thông tin xây dựng (BIM)", 3, 0, 90],
                ["BK212",  "Thực tập tại doanh nghiệp", 5, 0, 150],
                ["BK213",  "Trí tuệ nhân tạo trong xây dựng", 3, 45, 0],
                ["BK214",  "Quản lý đấu thầu và hợp đồng xây dựng", 2, 30, 0],
                ["KC575",  "Dự toán xây dựng", 2, 0, 60]
            ]),
            ...rows(3, "BK_CN_3", [
                ["BK301",  "Quản lý hệ thống MEP", 3, 45, 0],
                ["BK302",  "Tối ưu hóa trong quản lý xây dựng", 3, 15, 60]
            ]),
            ...rows(3, "BK_CN_2A", [
                ["BK303",  "Quản lý thanh toán, quyết toán trong xây dựng", 2, 15, 30],
                ["BK304",  "Kế toán quản trị trong xây dựng", 2, 30, 0]
            ]),
            ...rows(3, "BK_CN_2B", [
                ["BK305",  "Quản lý vận hành trong xây dựng", 2, 30, 0],
                ["BK306",  "Quản lý chất lượng trong xây dựng", 2, 30, 0]
            ]),
            ...rows(3, "BK_CN_8B", [
                ["KC248E", "Công trình xanh", 2, 25, 10],
                ["KC250E", "Đánh giá tác động môi trường - XD", 2, 25, 10],
                ["BK307",  "Khởi nghiệp trong lĩnh vực xây dựng", 2, 30, 0],
                ["BK308E", "Phát triển bền vững trong xây dựng", 2, 30, 0],
                ["BK309",  "Quy hoạch đô thị và nông thôn", 2, 30, 0],
                ["BK310E", "Quản lý đô thị", 2, 30, 0],
                ["BK311",  "Đô thị thông minh", 2, 30, 0]
            ]),
            ...rows(3, "BK_TN_15", [
                ["BK400",  "Luận văn tốt nghiệp - QLXD", 15, 0, 450, "MIN_125"],
                ["BK401",  "Tiểu luận tốt nghiệp - QLXD", 6, 0, 180, "MIN_125"],
                ["BK402",  "Chuyên đề QLXD - Quản lý đấu thầu", 3, 0, 90],
                ["BK403",  "Chuyên đề QLXD - Đô thị thông minh", 3, 0, 90],
                ["BK404",  "Chuyên đề QLXD - Quản lý dự án", 3, 0, 90],
                ["BK405",  "Chuyên đề QLXD - Quản lý thi công và An toàn lao động", 3, 0, 90],
                ["BK406",  "Chuyên đề QLXD - Quản lý vận hành công trình", 3, 0, 90]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

    /* =========================================================================
       22. QUẢN LÝ CÔNG NGHIỆP (7510601) — 161 TC (ĐC: 48 | CSN: 41 | CN: 72)
       ========================================================================= */
    function buildQuanLyCongNghiep(n) {
        const dc = [
            ...qp(n), ...gdtc(n), ...nn10(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH011", "XH012", "XH014", "XH028", "KN001E", "KN002E",]),
            ...rows(1, null, [
                ["TN099", "Vi - Tích phân", 4, 60, 0],
                ["TN010", "Xác suất thống kê", 3, 45, 0],
                ["TN013", "Đại số tuyến tính", 2, 30, 0]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["CN055",   "Seminar 1 - Quản lý công nghiệp", 2, 30, 0],
                ["KT103",   "Quản trị học", 3, 45, 0],
                ["KC131",   "Toán ứng dụng - QLCN", 3, 30, 30, "TN010"],
                ["CN132E",  "Hình họa và vẽ kỹ thuật - CK", 3, 45, 0],
                ["CN128",   "Kỹ thuật điện", 2, 20, 20],
                ["CN542",   "Kinh tế kỹ thuật", 3, 30, 30],
                ["CN543",   "Quản trị nguồn nhân lực", 3, 30, 30],
                ["CN340ET", "Quản lý sản xuất công nghiệp", 3, 30, 30],
                ["KC136T",  "Kiểm soát và quản lý chất lượng", 3, 30, 30, "TN010"],
                ["CN208",   "Vận trù học 1 - QLCN", 3, 30, 30],
                ["CN209",   "Vận trù học 2 - QLCN", 2, 20, 20, "TN010"],
                ["KC145",   "Tin học ứng dụng - QLCN", 3, 0, 90, "CN208"],
                ["KC135E",  "Kỹ thuật dự báo trong công nghiệp", 3, 30, 30],
                ["CN549",   "Quản lý vật tư - tồn kho", 3, 30, 30, "CN340ET"],
                ["CN157",   "Anh văn chuyên môn quản lý công nghiệp", 2, 30, 0]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["KC596",   "Seminar 2 - Quản lý công nghiệp", 2, 30, 0],
                ["KC392",   "Sản xuất tinh gọn", 3, 30, 30],
                ["KC192",   "Tin học ứng dụng nâng cao - QLCN", 3, 0, 90, "KC145"],
                ["CN201",   "Quản lý dự án công nghiệp", 2, 20, 20],
                ["CN206",   "Thiết kế vị trí và mặt bằng HTCN", 2, 20, 20],
                ["CN525",   "Đồ án quản lý dự án công nghiệp", 2, 0, 60, "CN201"],
                ["CN218",   "Mô hình hóa và mô phỏng HTCN", 2, 20, 20, "TN010"],
                ["CN526",   "Đồ án thiết kế vị trí và mặt bằng", 2, 0, 60, "CN206"],
                ["CN548",   "Đo lường và thiết kế công việc", 3, 30, 30],
                ["KC393T",  "Nghiên cứu và phát triển sản phẩm", 3, 30, 30],
                ["CN550E",  "Quản lý chuỗi cung ứng và hậu cần", 3, 30, 30, "CN340ET"],
                ["CN551",   "Kỹ thuật điều độ trong sản xuất và dịch vụ", 3, 30, 30],
                ["CN414",   "Quản lý kỹ thuật bảo trì công nghiệp", 2, 20, 20],
                ["CN527",   "Đồ án quản lý kỹ thuật bảo trì công nghiệp", 2, 0, 60, "CN414"],
                ["CN528",   "Đồ án mô hình hóa và mô phỏng các hệ thống công nghiệp", 2, 0, 60, "CN218"],
                ["KC394ET", "Kỹ thuật ra quyết định", 3, 30, 30, "CN208"],
                ["CN220",   "Thực tập ngành nghề - QLCN", 2, 0, 60],
                ["KC317ET", "Hệ thống thông tin quản lý - QLCN", 3, 30, 30]
            ]),
            ...rows(3, "BK_CN_13", [
                ["CN403",  "Quá trình và thiết bị công nghiệp", 2, 25, 10],
                ["CN008E", "Kỹ thuật cơ khí đại cương", 2, 30, 0],
                ["KC185",  "Xây dựng dự án kỹ thuật phục vụ cộng đồng (EPICS)", 3, 15, 60],
                ["KC426",  "Quản lý kỹ thuật và công nghệ", 3, 30, 30],
                ["KC338E", "Vận tải hàng hóa", 3, 30, 30],
                ["KC414E", "Quản lý thu mua", 3, 30, 30],
                ["KC415",  "Quản lý hệ thống phân phối", 3, 30, 30],
                ["KC416",  "Marketing Logistics", 3, 30, 30],
                ["KC427",  "Lập kế hoạch và Vận hành cảng", 3, 30, 30],
                ["KC424",  "Khai thác dữ liệu trong chuỗi cung ứng", 3, 30, 30]
            ]),
            ...rows(3, "BK_TN_15", [
                ["KC526",  "Luận văn tốt nghiệp - QLCN", 15, 0, 450, "MIN_125"],
                ["KC407",  "Tiểu luận tốt nghiệp - QLCN", 6, 0, 180, "MIN_125"],
                ["CN212",  "Kỹ thuật hệ thống", 2, 30, 0],
                ["KC428",  "Quy hoạch công nghiệp", 3, 30, 30],
                ["CN394E", "Tự động hóa sản xuất công nghiệp", 2, 30, 0],
                ["MT342",  "Đánh giá tác động môi trường", 2, 30, 0],
                ["KT346",  "Quản trị chiến lược", 3, 45, 0],
                ["KC429E", "Logistics quốc tế", 3, 30, 30],
                ["KC430E", "Quản lý logistics ngược và tính bền vững", 3, 30, 30],
                ["KC334",  "Kiểm toán và tiết kiệm năng lượng", 2, 20, 20]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }

/* =========================================================================
       23. KỸ THUẬT ĐIỆN - CTCLC (7520201C) — 168 TC
           ĐC: 58 (BB: 53 gồm 17 TC Tiếng Anh tăng cường, TC: 5) | CSN: 47 | CN: 63
       ========================================================================= */
    function buildKyThuatDienCLC(n) {
        const dc = [
            ...av17(n), ...qp(n), ...gdtc(n), ...nls(), ...ml(1), ...kl(n),
            ...tcDc(["ML007", "XH028", "XH011", "XH012", "XH014", "KN001E", "KN002E"]),
            ...rows(1, null, [
                ["TN001", "Vi - Tích phân A1", 3, 45, 0],
                ["TN002", "Vi - Tích phân A2", 4, 60, 0, "TN001"],
                ["TN013", "Đại số tuyến tính", 2, 30, 0],
                ["TN010", "Xác suất thống kê", 3, 45, 0]
            ])
        ];
        const csn = [
            ...rows(2, null, [
                ["KC156H",  "Toán kỹ thuật", 2, 30, 0],
                ["KC341H",  "Lập trình Matlab", 2, 15, 30],
                ["KC155H",  "Kỹ thuật số", 2, 20, 20],
                ["KC161H",  "Trường điện từ", 2, 30, 0, "TN002"],
                ["KC346H",  "Mạch điện", 4, 60, 0],
                ["KC165H",  "An toàn điện", 2, 30, 0],
                ["KC044H",  "Đo lường điện", 2, 30, 0, "KC346H"],
                ["KC045H",  "Thực hành Đo lường điện", 2, 0, 60, "KC044H"],
                ["KC309H",  "Điện tử công suất", 4, 60, 0],
                ["CN052H",  "Thực hành Điện tử công suất", 2, 0, 60, "KC309H"],
                ["KC162H",  "Vẽ kỹ thuật - kỹ thuật điện", 3, 30, 30],
                ["KC051H",  "Lý thuyết Điều khiển", 3, 45, 0, "KC156H"],
                ["KC356H",  "Nhiệt động lực học kỹ thuật", 2, 20, 20],
                ["KC351H",  "Máy điện", 4, 60, 0, "KC346H"],
                ["KC373H",  "Thực hành Máy điện", 2, 0, 60, "KC351H"],
                ["KC068H",  "Nhập môn kỹ thuật điện", 2, 30, 0],
                ["CN552ET", "Phương pháp nghiên cứu và viết báo cáo khoa học", 2, 30, 0],
                ["KC166H",  "Tham quan định hướng ngành nghề - KTĐ", 2, 0, 60],
                ["KC330H",  "Giải tích hệ thống điện", 3, 45, 0, "KC346H"]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["KC367H",  "Thiết kế nhà máy điện và trạm biến áp", 3, 45, 0, "KC330H"],
                ["KC209H",  "Ngắn mạch và ổn định hệ thống điện", 3, 45, 0, "KC330H"],
                ["KC211H",  "Bảo vệ rơle và tự động hóa", 2, 30, 0, "KC330H"],
                ["KC205H",  "Thực hành Hệ thống điện", 2, 0, 60, "KC211H"],
                ["CN585H",  "Kỹ thuật điện cao áp", 3, 45, 0],
                ["CN586H",  "Thực hành Kỹ thuật điện cao áp", 2, 0, 60, "CN585H"],
                ["KC206HE", "Đồ án hệ thống điện", 2, 0, 60, "KC330H"],
                ["KC587H",  "Thực tập Ngành nghề kỹ thuật điện", 5, 0, 150, "MIN_120"],
                ["KC336H",  "Kỹ thuật điện công nghiệp", 3, 30, 30],
                ["KC561H",  "Cung cấp điện", 3, 45, 0, "KC346H"],
                ["KC219HE", "Báo cáo chuyên đề kỹ thuật điện", 2, 0, 60, "KC330H"],
                ["KC384H",  "Thực hành Kỹ năng nghề điện", 3, 0, 90, "KC351H"],
                ["KC210H",  "Truyền động điện", 3, 30, 30, "KC309H, KC351H"],
                ["KC215HE", "Đồ án điện công nghiệp", 2, 0, 60, "KC351H"],
                ["KC212H",  "PLC - Kỹ thuật điện", 3, 30, 30, "KC336H"]
            ]),
            ...rows(3, "BK_CN_7", [
                ["CN158E",  "Anh văn chuyên môn - Kỹ thuật điện", 2, 30, 0],
                ["KC221HE", "Thiết kế hệ thống điện", 2, 30, 0, "KC330H"],
                ["KC224H",  "Nguồn năng lượng tái tạo và quản lý", 2, 20, 20],
                ["KC232HT", "Đánh giá độ tin cậy của hệ thống điện", 2, 30, 0, "KC367H"],
                ["CN042H",  "Tin học ứng dụng - kỹ thuật điện", 3, 15, 60, "KC330H"],
                ["CN584H",  "Kỹ thuật điện lạnh", 3, 30, 30, "KC356H"],
                ["KC222HE", "Nhà máy điện", 2, 30, 0, "KC356H"],
                ["KC529HE", "Đồ án Điện tử công suất", 2, 0, 60, "KC309H"],
                ["KC223HE", "Vận hành và điều khiển hệ thống điện", 2, 30, 0, "KC330H"]
            ]),
            ...rows(3, "BK_TN_15", [
                ["KC501H",  "Luận văn tốt nghiệp - KTD", 15, 0, 450, "MIN_120"],
                ["KC401HE", "Tiểu luận tốt nghiệp - KTD", 6, 0, 180, "MIN_120"],
                ["KC334H",  "Kiểm toán và tiết kiệm năng lượng", 2, 20, 20],
                ["KC067HT", "SCADA trong Kỹ thuật điện", 3, 30, 30],
                ["KC231HT", "Quy hoạch hệ thống điện", 2, 30, 0, "KC367H"],
                ["CN588HT", "Quản lý dự án", 2, 15, 30],
                ["KC571HE", "Đồ án thiết kế máy điện", 2, 0, 60, "KC351H"],
                ["BK300ET", "Tích hợp năng lượng tái tạo vào lưới điện", 2, 30, 0],
                ["KC580H",  "Hệ thống quản lý tòa nhà (BMS)", 3, 30, 30, "KC212H"],
                ["KC585H",  "Mô hình thông tin xây dựng (BIM)", 3, 0, 90, "KC162H"],
                ["KC578HT", "Giải tích hệ thống điện nâng cao", 3, 45, 0, "KC330H"],
                ["KC579HT", "Giải tích máy điện nâng cao", 3, 45, 0, "KC210H"],
                ["KC563HT", "Điện tử công suất nâng cao", 3, 45, 0, "KC309H"],
                ["KC534HT", "Bảo vệ rơle nâng cao", 2, 30, 0, "KC211H"],
                ["KC590HT", "Kỹ thuật cao áp nâng cao", 3, 30, 30, "CN585H"]
            ])
        ];
        return [...dc, ...csn, ...cn];
    }


    /* =========================================================================
       ĐĂNG KÝ ĐƠN VỊ — TRƯỜNG BÁCH KHOA (K51 & K52)
       ========================================================================= */
    const MAJORS_DAI_TRA_CHUNG = [
        { code: "7510401",    name: "Công nghệ kỹ thuật hóa học" },
        { code: "7580101",    name: "Kiến trúc" },
        { code: "7520103",    name: "Kỹ thuật cơ khí - Cơ khí chế tạo máy" },
        { code: "7520114",    name: "Kỹ thuật Cơ điện tử" },
        { code: "7480106", name: "Kỹ thuật máy tính - Thiết kế vi mạch bán dẫn" },
        { code: "7520130",    name: "Kỹ thuật ô tô" },
        { code: "7510402",    name: "Kỹ thuật vật liệu" },
        { code: "7580201",    name: "Kỹ thuật xây dựng" },
        { code: "7580205",    name: "Kỹ thuật xây dựng công trình giao thông" },
        { code: "7580202",    name: "Kỹ thuật xây dựng công trình thủy" },
        { code: "7520212",    name: "Kỹ thuật y sinh" },
        { code: "7520201",    name: "Kỹ thuật điện" },
        { code: "7520207",    name: "Kỹ thuật điện tử - Viễn thông" },
        { code: "7520216",    name: "Kỹ thuật điều khiển và Tự động hóa" },
        { code: "7510605",    name: "Logistics và Quản lý chuỗi cung ứng" },
        { code: "7510605S", name: "Logistics và Quản lý chuỗi cung ứng - học tại Cơ sở Sóc Trăng" },
        { code: "7510601",    name: "Quản lý công nghiệp" }
    ];

    const MAJORS_K51 = [
        {
            group: "Chương trình đại trà",
            items: MAJORS_DAI_TRA_CHUNG
        },
        {
            group: "Chương trình chất lượng cao",
            items: [
                { code: "7510401C", name: "Công nghệ kỹ thuật hóa học (CTCLC)" },
                { code: "7580201C", name: "Kỹ thuật xây dựng (CTCLC)" },
                { code: "7520201C", name: "Kỹ thuật điện (CTCLC)" },
                { code: "7520216C", name: "Kỹ thuật điều khiển và Tự động hóa (CTCLC)" }
            ]
        }
    ];

    const MAJORS_K52 = [
        {
            group: "Chương trình đại trà",
            items: [
                ...MAJORS_DAI_TRA_CHUNG,
                { code: "7580205_DS", name: "Kỹ thuật xây dựng công trình giao thông - Đường sắt tốc độ cao" },
                { code: "7580302",    name: "Quản lý xây dựng" }
            ]
        },
        {
            group: "Chương trình chất lượng cao",
            items: [
                { code: "7510401C", name: "Công nghệ kỹ thuật hóa học (CTCLC)" },
                { code: "7520103C", name: "Kỹ thuật cơ khí (CTCLC)" },
                { code: "7580201C", name: "Kỹ thuật xây dựng (CTCLC)" },
                { code: "7520201C", name: "Kỹ thuật điện (CTCLC)" },
                { code: "7520216C", name: "Kỹ thuật điều khiển và Tự động hóa (CTCLC)" }
            ]
        }
    ];

    window.CTDT.registerUnit({
        id: "truong-bach-khoa",
        name: "Trường Bách khoa",
        cohorts: {
            K51: { majors: MAJORS_K51 },
            K52: { majors: MAJORS_K52 }
        },
        curriculumOfMajor: {
            "7510401":    "cnkthh",
            "7580101":    "kt",
            "7520103":    "ktck_ctm",
            "7520114":    "ktcdt",
            "7480106": "ktmt_vmbd",
            "7520130":    "ktot",
            "7510402":    "ktvl",
            "7580201":    "ktxd",
            "7580205":    "ktxdctgt",
            "7580205_DS": "ktxdctgt_ds",
            "7580202":    "ktxdctt",
            "7520212":    "ktys",
            "7520201":    "ktd",
            "7520207":    "ktdtvt",
            "7520216":    "ktdk_tdh",
            "7510605":    "logistics",
            "7510605S": "logistics_st",
            "7510601":    "qlcn",
            "7580302":    "qlxd",
            "7510401C":   "cnkthh_clc",
            "7520103C":   "ktck_clc",
            "7580201C":   "ktxd_clc",
            "7520201C":   "ktd_clc",
            "7520216C":   "ktdk_tdh_clc"
        },
        curricula: {
            // [Mỗi khi làm xong 1 ngành, mở khóa dòng tương ứng ở đây]
            cnkthh:       { cohorts: ["K51", "K52"], build: buildCongNgheKyThuatHoaHoc },
            kt:           { cohorts: ["K51", "K52"], build: buildKienTruc },
            ktck_ctm:     { cohorts: ["K51", "K52"], build: buildKyThuatCoKhiCTM },
            ktcdt:        { cohorts: ["K51", "K52"], build: buildKyThuatCoDienTu },
            ktmt_vmbd:    { cohorts: ["K51", "K52"], build: buildKyThuatMayTinhThietKeViMach },
            ktot:         { cohorts: ["K51", "K52"], build: buildKyThuatOTo },
            ktvl:         { cohorts: ["K51", "K52"], build: buildKyThuatVatLieu },
            ktxd:         { cohorts: ["K51", "K52"], build: buildKyThuatXayDung },
            ktxdctgt:     { cohorts: ["K51", "K52"], build: buildKyThuatXayDungCongTrinhGiaoThong },
            ktxdctgt_ds:  { cohorts: ["K52"],        build: buildKtxdCtgtDuongSatTocDoCao },
            ktxdctt:      { cohorts: ["K51", "K52"], build: buildKyThuatXayDungCongTrinhThuy },
            ktys:         { cohorts: ["K51", "K52"], build: buildKyThuatYSinh },
            ktd:          { cohorts: ["K51", "K52"], build: buildKyThuatDien },
            ktdtvt:       { cohorts: ["K51", "K52"], build: buildKyThuatDienTuVienThong },
            ktdk_tdh:     { cohorts: ["K51", "K52"], build: buildKyThuatDieuKhienVaTuDongHoa },
            logistics:    { cohorts: ["K51", "K52"], build: buildLogisticsVaQuanLyChuoiCungUng },
            logistics_st: { cohorts: ["K51", "K52"], build: buildLogisticsSocTrang },
            qlcn:         { cohorts: ["K51", "K52"], build: buildQuanLyCongNghiep },
            qlxd:         { cohorts: ["K52"],        build: buildQuanLyXayDung },
            cnkthh_clc:   { cohorts: ["K51", "K52"], build: buildCongNgheKyThuatHoaHocCLC },
            ktck_clc:     { cohorts: ["K52"],        build: buildKyThuatCoKhiCLC },
            ktxd_clc:     { cohorts: ["K51", "K52"], build: buildKyThuatXayDungCLC },
            ktd_clc:      { cohorts: ["K51", "K52"], build: buildKyThuatDienCLC },
            ktdk_tdh_clc: { cohorts: ["K51", "K52"], build: buildKyThuatDieuKhienVaTuDongHoaCLC }
        }
    });
})();