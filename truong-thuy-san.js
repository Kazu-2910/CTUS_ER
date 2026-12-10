/* =====================================================================
   CHƯƠNG TRÌNH ĐÀO TẠO — TRƯỜNG THỦY SẢN (K51 & K52)
   - K51: Ban hành theo Quyết định số 3922/QĐ-ĐHCT ngày 15/8/2025
   - K52: Ban hành theo Quyết định số 3268/QĐ-ĐHCT ngày 23/6/2026
   ===================================================================== */
(function () {
    const { mk, generalEducation } = CTDT;

    const MAJORS_THUY_SAN = [
        {
            group: "Chương trình đại trà",
            items: [
                { code: "7620301", name: "Nuôi trồng thủy sản" },
                { code: "7620302", name: "Bệnh học thủy sản" },
                { code: "7504105", name: "Công nghệ chế biến thủy sản" },
                { code: "7540106", name: "Đảm bảo chất lượng và an toàn thực phẩm" },
                { code: "7620305", name: "Quản lý thủy sản" }
            ]
        },
        {
            group: "Chương trình tiên tiến",
            items: [
                { code: "7620301T", name: "Nuôi trồng thủy sản (CTTT)" }
            ]
        }
    ];

    /* Helper dùng chung phần QP-AN + GDTC + Ngoại ngữ + Tin học + Chính trị/Pháp luật của Trường Thủy sản (Đại trà) */
    function buildThuySanDCCommon(cohortNum, includeBoiLoi) {
        const gdtcList = generalEducation(cohortNum)
            .filter(c => c.capGroup === "GDTC_3")
            .filter(c => !includeBoiLoi || (!/ 3\b/.test(c.name) && c.code !== "TC013"))
            .map(c => includeBoiLoi ? { ...c, capGroup: "GDTC_2" } : c);

        const lawCourse = cohortNum === 51
            ? mk("KL001E", "Pháp luật đại cương", 1, 2, "BB", 30, 0)
            : mk("KL010E", "Pháp luật đại cương và quyền con người", 1, 2, "BB", 30, 0);

        return [
            mk("QP010E", "Giáo dục quốc phòng và An ninh 1 (*)", 1, 2, "BB", 37, 8, "Bố trí theo nhóm ngành", "", "", true),
            mk("QP011E", "Giáo dục quốc phòng và An ninh 2 (*)", 1, 2, "BB", 22, 8, "Bố trí theo nhóm ngành", "", "", true),
            mk("QP012",  "Giáo dục quốc phòng và An ninh 3 (*)", 1, 2, "BB", 24, 21, "Bố trí theo nhóm ngành", "", "", true),
            mk("QP013",  "Giáo dục quốc phòng và An ninh 4 (*)", 1, 2, "BB", 4, 56, "Bố trí theo nhóm ngành", "", "", true),

            ...gdtcList,
            ...(includeBoiLoi ? [mk("TC013", "Bơi lội (*)", 1, 1, "BB", 0, 30, "", "", "", true)] : []),

            mk("XH023",  "Anh văn căn bản 1 (*)", 1, 4, "TC", 60, 0, "", "", "NN_10", true),
            mk("XH024",  "Anh văn căn bản 2 (*)", 1, 3, "TC", 45, 0, "XH023", "", "NN_10", true),
            mk("XH025",  "Anh văn căn bản 3 (*)", 1, 3, "TC", 45, 0, "XH024", "", "NN_10", true),
            mk("XH031",  "Anh văn tăng cường 1 (*)", 1, 4, "TC", 60, 0, "XH025", "", "NN_10", true),
            mk("XH032",  "Anh văn tăng cường 2 (*)", 1, 3, "TC", 45, 0, "XH031", "", "NN_10", true),
            mk("XH033",  "Anh văn tăng cường 3 (*)", 1, 3, "TC", 45, 0, "XH032", "", "NN_10", true),
            mk("FL001",  "Pháp văn căn bản 1 (*)", 1, 4, "TC", 60, 0, "", "", "NN_10", true),
            mk("FL002",  "Pháp văn căn bản 2 (*)", 1, 3, "TC", 45, 0, "FL001", "", "NN_10", true),
            mk("FL003",  "Pháp văn căn bản 3 (*)", 1, 3, "TC", 45, 0, "FL002", "", "NN_10", true),
            mk("FL007",  "Pháp văn tăng cường 1 (*)", 1, 4, "TC", 60, 0, "FL003", "", "NN_10", true),
            mk("FL008",  "Pháp văn tăng cường 2 (*)", 1, 3, "TC", 45, 0, "FL007", "", "NN_10", true),
            mk("FL009",  "Pháp văn tăng cường 3 (*)", 1, 3, "TC", 45, 0, "FL008", "", "NN_10", true),

            mk("CT003",  "Năng lực số ứng dụng (*)", 1, 1, "BB", 15, 0, "", "", "", true),
            mk("CT004",  "Thực hành Năng lực số ứng dụng (*)", 1, 2, "BB", 0, 60, "", "CT003", "", true),
            mk("ML014",  "Triết học Mác - Lênin", 1, 3, "BB", 45, 0),
            mk("ML016",  "Kinh tế chính trị Mác - Lênin", 1, 2, "BB", 30, 0, "ML014"),
            mk("ML018",  "Chủ nghĩa xã hội khoa học", 1, 2, "BB", 30, 0, "ML016"),
            mk("ML019",  "Lịch sử Đảng Cộng sản Việt Nam", 1, 2, "BB", 30, 0, "ML018"),
            mk("ML021",  "Tư tưởng Hồ Chí Minh", 1, 2, "BB", 30, 0, "ML019"),
            lawCourse
        ];
    }

    /* =====================================================================
       1. Ngành Nuôi trồng thủy sản (7620301) - K51 & K52: 161 TC
          Đại cương: 48 TC (BB 34, TC 14); Cơ sở ngành: 41 TC (BB 39, TC 2); Chuyên ngành: 72 TC (BB 49, TC 23).
       ===================================================================== */
    function buildNuoiTrongThuySan(cohortNum) {
        const dc = [
            ...buildThuySanDCCommon(cohortNum, true),

            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH011",  "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC_2"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC_2"),

            mk("TN128",  "Thống kê sinh học", 1, 2, "BB", 30, 0),
            mk("TN129",  "TT. Thống kê sinh học", 1, 1, "BB", 0, 30, "", "TN128"),
            mk("TN021",  "Hóa vô cơ và hữu cơ đại cương", 1, 2, "BB", 30, 0),
            mk("TN022",  "TT. Hóa vô cơ và hữu cơ đại cương", 1, 1, "BB", 0, 30, "", "TN021"),
            mk("TN042",  "Sinh học đại cương", 1, 2, "BB", 30, 0),
            mk("TN043",  "TT. Sinh học đại cương", 1, 1, "BB", 0, 30, "", "TN042")
        ];

        const cs = [
            mk("TS100",   "Sinh hóa - TS", 2, 3, "BB", 30, 30),
            mk("TS103ET", "Ngư nghiệp đại cương", 2, 2, "BB", 30, 0),
            mk("TS240",   "Kỹ thuật phân tích chất lượng nước", 2, 3, "BB", 30, 30, "TN021, TN022"),
            mk("TS153",   "Hình thái và phân loại tôm, cá", 2, 3, "BB", 30, 30),
            mk("TS196",   "Thực vật thủy sinh", 2, 2, "BB", 20, 20),
            mk("TS197",   "Động vật thủy sinh", 2, 2, "BB", 20, 20),
            mk("TS104",   "Sinh thái thủy sinh vật", 2, 2, "BB", 30, 0),
            mk("TS145",   "Vi sinh thủy sản đại cương A", 2, 3, "BB", 30, 30, "TN042, TN043"),
            mk("TS106",   "Sinh lý động vật thủy sản A", 2, 3, "BB", 30, 30),
            mk("TS107",   "Dinh dưỡng và thức ăn thủy sản A", 2, 3, "BB", 30, 30),
            mk("TS111",   "Phương pháp nghiên cứu sinh học cá", 2, 2, "BB", 20, 20),
            mk("TS147",   "Phương pháp nghiên cứu khoa học - Thủy sản", 2, 2, "BB", 20, 20),
            mk("TS199",   "Mô - Phôi động vật thủy sản", 2, 2, "BB", 20, 20),
            mk("TS156",   "Thực tập giáo trình cơ sở nuôi trồng thủy sản", 2, 5, "BB", 0, 150, "TS240, TS153, TS196, TS197"),
            mk("TS157T",  "Anh văn chuyên môn thủy sản", 2, 2, "BB", 30, 0),

            mk("TS198",   "Miễn dịch học thủy sản đại cương", 2, 2, "TC", 20, 20, "", "", "TC_CSN_2A"),
            mk("TS192E",  "Tập tính động vật thủy sản", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2A"),
            mk("CN004",   "Khí tượng thủy văn", 2, 2, "TC", 20, 20, "", "", "TC_CSN_2A")
        ];

        const cn = [
            mk("TS301",   "Kỹ thuật nuôi cá nước ngọt", 3, 2, "BB", 30, 0),
            mk("TS303",   "Kỹ thuật sản xuất giống cá nước ngọt", 3, 2, "BB", 30, 0, "TS309T"),
            mk("TS335",   "Kỹ thuật sản xuất giống và nuôi cá biển", 3, 2, "BB", 30, 0, "TS309T"),
            mk("TS302",   "Kỹ thuật sản xuất giống và nuôi giáp xác", 3, 3, "BB", 45, 0, "TS309T"),
            mk("TS313",   "Kỹ thuật nuôi động vật thân mềm", 3, 2, "BB", 10, 25),
            mk("TS309T",  "Kỹ thuật nuôi thức ăn tự nhiên", 3, 2, "BB", 20, 20),
            mk("TS308",   "Kinh tế thủy sản", 3, 2, "BB", 30, 0),
            mk("TS320",   "Công trình và thiết bị thủy sản", 3, 2, "BB", 20, 20),
            mk("TS305",   "Quản lý dịch bệnh thủy sản", 3, 3, "BB", 30, 30, "TS145"),
            mk("TS108",   "Di truyền và chọn giống thủy sản", 3, 2, "BB", 20, 20),
            mk("TS410",   "Quản lý chất lượng môi trường ao nuôi thủy sản", 3, 2, "BB", 30, 0),
            mk("TS269",   "Thực tập giáo trình nuôi thủy sản nước ngọt", 3, 6, "BB", 0, 180, "TS301, TS303"),
            mk("TS270",   "Thực tập giáo trình kỹ thuật nuôi hải sản", 3, 6, "BB", 0, 180, "TS335, TS302"),
            mk("TS471",   "Chuyên đề ngoại khóa", 3, 1, "BB", 15, 0),
            mk("TS271",   "Thực tập thực tế - TS", 3, 6, "BB", 0, 180),
            mk("TS413T",  "Vệ sinh an toàn thực phẩm thủy sản", 3, 2, "BB", 30, 0),
            mk("TS412E",  "Vi sinh vật hữu ích", 3, 2, "BB", 30, 0),
            mk("TS315",   "Thuốc và hóa chất trong thủy sản", 3, 2, "BB", 30, 0),

            mk("TS478",   "Kỹ thuật nuôi cá cảnh", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("TS479",   "Kỹ thuật nuôi thủy đặc sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("TS480T",  "Kỹ thuật trồng và sử dụng rong biển", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("TS312",   "Kỹ thuật khai thác thủy sản B", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("TS411E",  "Quy hoạch phát triển thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("TS175",   "Đánh giá tác động môi trường thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("TS432E",  "Marketing thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("TS255",   "Ứng dụng công nghệ sinh học trong thủy sản", 3, 2, "TC", 20, 20, "", "", "TC_CN_8"),
            mk("TS441",   "Ứng dụng công nghệ số trong thủy sản", 3, 2, "TC", 20, 20, "", "", "TC_CN_8"),
            mk("TSQ613",  "Quản lý chất lượng trong chuỗi sản xuất thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("TS253E",  "Truy xuất nguồn gốc sản phẩm thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),

            mk("TS506",   "Luận văn tốt nghiệp - NTTS", 3, 15, "TC", 0, 450, "MIN_120", "", "TC_TN_15"),
            mk("TS437",   "Tiểu luận tốt nghiệp - NTTS", 3, 6, "TC", 0, 180, "", "", "TC_TN_15"),
            mk("TS323E",  "Tổng hợp kiến thức cơ sở - NTTS", 3, 3, "TC", 45, 0, "", "", "TC_TN_15"),
            mk("TS324E",  "Tổng hợp kiến thức kỹ thuật - NTTS", 3, 3, "TC", 45, 0, "", "", "TC_TN_15"),
            mk("TS235E",  "Chuyên đề chẩn đoán bệnh trên cá", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("TS236E",  "Chuyên đề chẩn đoán bệnh trên tôm", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("TS292E",  "Chuyên đề kỹ thuật nuôi thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("TS293E",  "Chuyên đề kỹ thuật sản xuất giống thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("TS250E",  "Chuyên đề xây dựng và quản lý dự án thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_TN_15")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* =====================================================================
       2. Ngành Bệnh học thủy sản (7620302) - K51 & K52: 161 TC
          Đại cương: 48 TC (BB 34, TC 14); Cơ sở ngành: 38 TC (BB 32, TC 6); Chuyên ngành: 75 TC (BB 48, TC 27).
       ===================================================================== */
    function buildBenhHocThuySan(cohortNum) {
        const dc = [
            ...buildThuySanDCCommon(cohortNum, true),

            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH011",  "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC_2"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),

            mk("TN128",  "Thống kê sinh học", 1, 2, "BB", 30, 0),
            mk("TN129",  "TT. Thống kê sinh học", 1, 1, "BB", 0, 30, "", "TN128"),
            mk("TN021",  "Hóa vô cơ và hữu cơ đại cương", 1, 2, "BB", 30, 0),
            mk("TN022",  "TT. Hóa vô cơ và hữu cơ đại cương", 1, 1, "BB", 0, 30, "", "TN021"),
            mk("TN042",  "Sinh học đại cương", 1, 2, "BB", 30, 0),
            mk("TN043",  "TT. Sinh học đại cương", 1, 1, "BB", 0, 30, "", "TN042")
        ];

        const cs = [
            mk("TS100",   "Sinh hóa - TS", 2, 3, "BB", 30, 30),
            mk("TS103ET", "Ngư nghiệp đại cương", 2, 2, "BB", 30, 0),
            mk("TS240",   "Kỹ thuật phân tích chất lượng nước", 2, 3, "BB", 30, 30, "TN021, TN022"),
            mk("TS470",   "Hình thái giải phẫu và phân loại cá tôm", 2, 2, "BB", 20, 20),
            mk("TS119",   "Sinh học phân tử đại cương", 2, 3, "BB", 30, 30),
            mk("TS145",   "Vi sinh thủy sản đại cương A", 2, 3, "BB", 30, 30, "TN042, TN043"),
            mk("TS106",   "Sinh lý động vật thủy sản A", 2, 3, "BB", 30, 30),
            mk("TS198",   "Miễn dịch học thủy sản đại cương", 2, 2, "BB", 20, 20),
            mk("TS107",   "Dinh dưỡng và thức ăn thủy sản A", 2, 3, "BB", 30, 30),
            mk("TS196",   "Thực vật thủy sinh", 2, 2, "BB", 20, 20),
            mk("TS197",   "Động vật thủy sinh", 2, 2, "BB", 20, 20),
            mk("TS147",   "Phương pháp nghiên cứu khoa học - Thủy sản", 2, 2, "BB", 20, 20),
            mk("TS126",   "Anh văn chuyên ngành - BHTS", 2, 2, "BB", 30, 0),

            mk("TS111",   "Phương pháp nghiên cứu sinh học cá", 2, 2, "TC", 20, 20, "", "", "TC_CSN_6"),
            mk("TS104",   "Sinh thái thủy sinh vật", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("TS108",   "Di truyền và chọn giống thủy sản", 2, 2, "TC", 20, 20, "", "", "TC_CSN_6"),
            mk("TS309",   "Kỹ thuật nuôi thức ăn tự nhiên", 2, 2, "TC", 20, 20, "", "", "TC_CSN_6"),
            mk("TS412E",  "Vi sinh vật hữu ích", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6")
        ];

        const cn = [
            mk("TS241",   "Kỹ thuật sản xuất giống và nuôi cá nước ngọt", 3, 2, "BB", 30, 0),
            mk("TS409",   "Kỹ thuật sản xuất giống và nuôi giáp xác", 3, 2, "BB", 30, 0),
            mk("TS330",   "Thực tập giáo trình Kỹ thuật thủy sản", 3, 4, "BB", 0, 120, "TS409"),
            mk("TS410",   "Quản lý chất lượng môi trường ao nuôi thủy sản", 3, 2, "BB", 30, 0),
            mk("TS326",   "Nguyên lý và kỹ thuật chẩn đoán bệnh thủy sản", 3, 3, "BB", 30, 30),
            mk("TS329",   "Bệnh không truyền nhiễm ở động vật thủy sản", 3, 2, "BB", 30, 0),
            mk("TS315",   "Thuốc và hóa chất trong thủy sản", 3, 2, "BB", 30, 0),
            mk("TS281",   "Bệnh nấm và ký sinh trùng ở động vật thủy sản", 3, 2, "BB", 30, 0, "TS145"),
            mk("TS282",   "Bệnh vi khuẩn và virus ở động vật thủy sản", 3, 3, "BB", 45, 0, "TS145"),
            mk("TS283",   "Mô bệnh học động vật thủy sản", 3, 2, "BB", 20, 20),
            mk("TS314T",  "Dịch tễ học và quản lý dịch bệnh tổng hợp", 3, 2, "BB", 30, 0),
            mk("TS267",   "Thực tập giáo trình bệnh học 1", 3, 5, "BB", 0, 150, "TS329, TS281, TS282"),
            mk("TS268",   "Thực tập giáo trình bệnh học 2", 3, 6, "BB", 0, 180, "TS267"),
            mk("TS271",   "Thực tập thực tế - TS", 3, 6, "BB", 0, 180),
            mk("TS471",   "Chuyên đề ngoại khóa", 3, 1, "BB", 15, 0),
            mk("TS285",   "Chuyên đề xét nghiệm giống thủy sản", 3, 2, "BB", 0, 60),
            mk("TS472",   "Dược liệu trong quản lý bệnh thủy sản", 3, 2, "BB", 30, 0),

            mk("TS380",   "Quản trị doanh nghiệp thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("TS291",   "Chuyên đề chẩn đoán bệnh động vật thủy sản", 3, 2, "TC", 0, 60, "", "", "TC_CN_12"),
            mk("TS255",   "Ứng dụng công nghệ sinh học trong thủy sản", 3, 2, "TC", 20, 20, "", "", "TC_CN_12"),
            mk("TS333T",  "Độc chất học thủy vực", 3, 2, "TC", 20, 20, "", "", "TC_CN_12"),
            mk("TS235E",  "Chuyên đề chẩn đoán bệnh trên cá", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("TS236E",  "Chuyên đề chẩn đoán bệnh trên tôm", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("TS313",   "Kỹ thuật nuôi động vật thân mềm", 3, 2, "TC", 10, 25, "", "", "TC_CN_12"),
            mk("TS310",   "Kỹ thuật nuôi cá cảnh và thủy đặc sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("TS320",   "Công trình và thiết bị thủy sản", 3, 2, "TC", 20, 20, "", "", "TC_CN_12"),
            mk("TS413T",  "Vệ sinh an toàn thực phẩm thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("TS253E",  "Truy xuất nguồn gốc sản phẩm thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("TS411ET", "Quy hoạch phát triển thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("TS175",   "Đánh giá tác động môi trường thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("TS432E",  "Marketing thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("TS286E",  "Chuyên đề quản lý dịch bệnh thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),

            mk("TS507",   "Luận văn tốt nghiệp - BHTS", 3, 15, "TC", 0, 450, "MIN_120", "", "TC_TN_15"),
            mk("TS438",   "Tiểu luận tốt nghiệp - BHTS", 3, 6, "TC", 0, 180, "", "", "TC_TN_15"),
            mk("TS341E",  "Tổng hợp kiến thức bệnh - BHTS", 3, 3, "TC", 45, 0, "", "", "TC_TN_15"),
            mk("TS323E",  "Tổng hợp kiến thức cơ sở - NTTS", 3, 3, "TC", 45, 0, "", "", "TC_TN_15"),
            mk("TS324E",  "Tổng hợp kiến thức kỹ thuật - NTTS", 3, 3, "TC", 45, 0, "", "", "TC_TN_15"),
            mk("KN001E",  "Kỹ năng mềm", 3, 2, "TC", 20, 20, "", "", "TC_TN_15"),
            mk("TS327E",  "Bệnh truyền nhiễm 1", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("TS473T",  "Đánh giá và quản lý nguồn lợi thủy sản", 3, 3, "TC", 35, 20, "", "", "TC_TN_15"),
            mk("TS238E",  "Chuyên đề các mô hình quản lý thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_TN_15")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* =====================================================================
       3. Ngành Công nghệ chế biến thủy sản (7504105) - K51 & K52: 161 TC
          Đại cương: 47 TC (BB 32, TC 15); Cơ sở ngành: 48 TC (BB 42, TC 6); Chuyên ngành: 66 TC (BB 45, TC 21).
       ===================================================================== */
    function buildCongNgheCheBienThuySan(cohortNum) {
        const dc = [
            ...buildThuySanDCCommon(cohortNum, false),

            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH011",  "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC_2"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC_2"),

            mk("TN014",  "Cơ và nhiệt đại cương", 1, 2, "BB", 30, 0),
            mk("TN019",  "Hóa học đại cương", 1, 3, "BB", 45, 0),
            mk("TN128",  "Thống kê sinh học", 1, 2, "BB", 30, 0),
            mk("TN129",  "TT. Thống kê sinh học", 1, 1, "BB", 0, 30)
        ];

        const cs = [
            mk("TS159",  "Hóa phân tích ứng dụng - CBTS", 2, 3, "BB", 30, 30, "TN019"),
            mk("TS100",  "Sinh hóa - TS", 2, 3, "BB", 30, 30),
            mk("NN125",  "Nhiệt kỹ thuật", 2, 2, "BB", 20, 20),
            mk("TS209",  "Vi sinh thực phẩm thủy sản 1", 2, 2, "BB", 20, 20),
            mk("TS210",  "Vi sinh thực phẩm thủy sản 2", 2, 3, "BB", 30, 30),
            mk("TS443",  "Các quá trình và thiết bị chế biến thủy sản 1", 2, 2, "BB", 20, 20),
            mk("TS444",  "Các quá trình và thiết bị chế biến thủy sản 2", 2, 2, "BB", 20, 20),
            mk("TS474",  "Kỹ thuật hóa học thực phẩm thủy sản", 2, 2, "BB", 30, 0),
            mk("TS475",  "Nguyên lý phân tích thực phẩm thủy sản", 2, 2, "BB", 30, 0),
            mk("TS476",  "Thực hành phân tích hóa học thực phẩm thủy sản", 2, 2, "BB", 0, 60),
            mk("TS214",  "Công nghệ sau thu hoạch thủy sản", 2, 3, "BB", 45, 0),
            mk("TS164",  "Đánh giá cảm quan sản phẩm thủy sản", 2, 2, "BB", 20, 20),
            mk("TS413T", "Vệ sinh an toàn thực phẩm thủy sản", 2, 2, "BB", 30, 0),
            mk("TS261",  "Kỹ thuật lên men thực phẩm thủy sản", 2, 2, "BB", 30, 0),
            mk("TS259",  "Giá trị dinh dưỡng sản phẩm thủy sản", 2, 2, "BB", 30, 0),
            mk("TS218",  "Nước cấp, nước thải trong chế biến thủy sản", 2, 2, "BB", 30, 0),

            mk("NN157E", "Tin học ứng dụng - CNTP", 2, 2, "TC", 15, 30, "", "", "TC_CSN_6"),
            mk("TS175",  "Đánh giá tác động môi trường thủy sản", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("TS262E", "Phân tích mối nguy và điểm kiểm soát tới hạn - HACCP", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("TS166E", "Nuôi trồng thủy sản", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("NN152",  "Vật lý học thực phẩm", 2, 2, "TC", 20, 20, "", "", "TC_CSN_6"),
            mk("TS312E", "Kỹ thuật khai thác thủy sản B", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),

            mk("TS216",  "Thực tập giáo trình cơ sở chế biến thủy sản", 2, 6, "BB", 0, 180, "TS159, TS210, TS474, TS475, TS476")
        ];

        const cn = [
            mk("TS361",  "Nguyên lý bảo quản và chế biến thủy sản", 3, 2, "BB", 30, 0),
            mk("TS362",  "Công nghệ chế biến đồ hộp thủy sản", 3, 2, "BB", 30, 0),
            mk("TS416",  "Công nghệ chế biến thủy sản lạnh đông", 3, 3, "BB", 45, 0),
            mk("TS364",  "Công nghệ chế biến sản phẩm thủy sản truyền thống", 3, 2, "BB", 30, 0),
            mk("TS371",  "Thiết bị chế biến thủy sản", 3, 2, "BB", 30, 0),
            mk("TS369",  "Chế biến sản phẩm thủy sản giá trị gia tăng", 3, 2, "BB", 30, 0),
            mk("TS297",  "Thực tập giáo trình công nghệ chế biến thủy sản 1", 3, 6, "BB", 0, 180, "TS216"),
            mk("TS246E", "Sinh hoạt học thuật chế biến thủy sản", 3, 2, "BB", 0, 60),
            mk("TS220",  "Thực tập giáo trình công nghệ chế biến thủy sản 2", 3, 6, "BB", 0, 180, "TS297"),
            mk("TS221",  "Bao bì thực phẩm thủy sản", 3, 2, "BB", 30, 0),
            mk("TS367",  "Công nghệ chế biến rong biển", 3, 2, "BB", 30, 0),
            mk("TS260",  "Phương pháp nghiên cứu khoa học truyền thông", 3, 2, "BB", 20, 20),
            mk("TS215",  "Phương pháp thí nghiệm chế biến thủy sản", 3, 2, "BB", 20, 20),
            mk("TS365",  "Phụ gia chế biến thủy sản", 3, 2, "BB", 30, 0),
            mk("TS226",  "Công nghệ chế biến thực phẩm chức năng", 3, 2, "BB", 30, 0),
            mk("TS223",  "Công nghệ enzyme và protein", 3, 2, "BB", 30, 0),
            mk("TS258",  "Quản lý và tận dụng phụ phẩm trong chế biến thủy sản", 3, 2, "BB", 30, 0),
            mk("TS263",  "Dược liệu thủy sản", 3, 2, "BB", 30, 0),

            mk("TS132",  "Anh văn chuyên môn - CBTS", 3, 2, "TC", 30, 0, "", "", "TC_CN_2A"),
            mk("XH019",  "Pháp văn chuyên môn - KH&CN", 3, 2, "TC", 30, 0, "", "", "TC_CN_2A"),

            mk("TS264",  "Công nghệ chế biến dầu, bột cá", 3, 2, "TC", 30, 0, "", "", "TC_CN_4"),
            mk("TS224",  "Phát triển sản phẩm thủy sản mới", 3, 2, "TC", 30, 0, "", "", "TC_CN_4"),
            mk("TS225E", "Marketing thực phẩm thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_4"),
            mk("TS253E", "Truy xuất nguồn gốc sản phẩm thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_4"),
            mk("KT336",  "Nghiệp vụ ngoại thương", 3, 3, "TC", 45, 0, "", "", "TC_CN_4"),
            mk("TS242E", "Logistics trong thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_4"),
            mk("TS440E", "Các tiêu chuẩn chất lượng trong nhà máy chế biến", 3, 2, "TC", 30, 0, "", "", "TC_CN_4"),
            mk("TS370E", "Máy và thiết bị lạnh", 3, 2, "TC", 30, 0, "", "", "TC_CN_4"),
            mk("TS149",  "Công nghệ sinh học trong chế biến thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_4"),

            mk("TS505",  "Luận văn tốt nghiệp - CBTS", 3, 15, "TC", 0, 450, "MIN_120", "", "TC_TN_15"),
            mk("TS436",  "Tiểu luận tốt nghiệp - CBTS", 3, 6, "TC", 0, 180, "MIN_120", "", "TC_TN_15"),
            mk("TS373E", "Tổng hợp kiến thức cơ sở - CBTS", 3, 3, "TC", 45, 0, "TS216", "", "TC_TN_15"),
            mk("TS374E", "Tổng hợp kiến thức chuyên môn - CBTS", 3, 3, "TC", 45, 0, "TS297", "", "TC_TN_15"),
            mk("TS228E", "Vi sinh trong chế biến và bảo quản thực phẩm", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("NS335E", "Thực phẩm chức năng", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("NS269",  "Quản lý chuỗi sản xuất thực phẩm", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("TS245E", "Quản trị chuỗi cung ứng và chuỗi giá trị thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_TN_15")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* =====================================================================
       4. Ngành Đảm bảo chất lượng và an toàn thực phẩm (7540106) - K51 & K52: 161 TC
          Đại cương: 47 TC (BB 32, TC 15); Cơ sở ngành: 48 TC (BB 42, TC 6); Chuyên ngành: 66 TC (BB 43, TC 23).
       ===================================================================== */
    function buildDamBaoChatLuongATTP(cohortNum) {
        const dc = [
            ...buildThuySanDCCommon(cohortNum, false),

            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH011",  "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC_2"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC_2"),

            mk("NN125",  "Nhiệt kỹ thuật", 1, 2, "BB", 20, 20),
            mk("TS082",  "Hóa phân tích ứng dụng – chất lượng thực phẩm", 1, 3, "BB", 30, 30),
            mk("TN128",  "Thống kê sinh học", 1, 2, "BB", 30, 0),
            mk("TN129",  "TT. Thống kê sinh học", 1, 1, "BB", 0, 30)
        ];

        const cs = [
            mk("TS083",  "Sinh hóa đại cương", 2, 3, "BB", 30, 30),
            mk("TS084",  "Vi sinh trong an toàn thực phẩm", 2, 3, "BB", 30, 30),
            mk("NS318",  "Hóa học thực phẩm", 2, 3, "BB", 30, 30),
            mk("NN152",  "Vật lý học thực phẩm", 2, 2, "BB", 20, 20),
            mk("TS262E", "Phân tích mối nguy và điểm kiểm soát tới hạn – HACCP", 2, 2, "BB", 30, 0),
            mk("TS085",  "Quản lý nhà nước về an toàn thực phẩm", 2, 2, "BB", 30, 0),
            mk("TS086",  "Các quá trình và thiết bị cơ bản trong bảo quản và chế biến thực phẩm", 2, 3, "BB", 30, 30),
            mk("TS166E", "Nuôi trồng thủy sản", 2, 2, "BB", 30, 0),
            mk("TS312E", "Kỹ thuật khai thác thủy sản B", 2, 2, "BB", 30, 0),
            mk("NN325",  "Hệ thống chăn nuôi", 2, 2, "BB", 20, 20),
            mk("NN140",  "Trồng trọt đại cương", 2, 2, "BB", 30, 0),
            mk("TS089",  "Công nghệ chế biến sản phẩm nông nghiệp", 2, 3, "BB", 45, 0),
            mk("TS090",  "Công nghệ chế biến sản phẩm thủy sản", 2, 3, "BB", 45, 0),
            mk("TS091",  "Nguyên lý bảo quản sản phẩm nông nghiệp và thủy sản", 2, 2, "BB", 30, 0),
            mk("TS092",  "Công nghệ sau thu hoạch sản phẩm nông nghiệp và thủy sản", 2, 2, "BB", 30, 0),
            mk("TS093",  "Thực tập nhận thức ngành nghề Đảm bảo chất lượng - An toàn thực phẩm - ngoài trường", 2, 4, "BB", 0, 120),
            mk("NN207",  "Dinh dưỡng người", 2, 2, "BB", 30, 0),

            mk("NS326",  "Kỹ thuật lên men thực phẩm", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("NN155",  "Hình họa và vẽ kỹ thuật", 2, 2, "TC", 20, 20, "", "", "TC_CSN_6"),
            mk("TS094",  "Nước cấp, nước thải trong chế biến thực phẩm", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("TS095",  "Thiết bị chế biến sản phẩm nông nghiệp và thủy sản", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("TS096",  "Công nghệ thông tin trong nông nghiệp và thuỷ sản", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("NN390E", "Thực hành nông nghiệp tốt (GAP)", 2, 2, "TC", 20, 20, "", "", "TC_CSN_6")
        ];

        const cn = [
            mk("TS097",  "Phân tích vi sinh thực phẩm", 3, 3, "BB", 30, 30),
            mk("TS098",  "Phân tích hóa học thực phẩm", 3, 3, "BB", 30, 30),
            mk("TS099",  "Đánh giá cảm quan thực phẩm", 3, 2, "BB", 20, 20),
            mk("TS445",  "Phụ gia thực phẩm", 3, 2, "BB", 30, 0),
            mk("TS446",  "An toàn thực phẩm trong chăn nuôi", 3, 2, "BB", 30, 0),
            mk("TS447",  "An toàn thực phẩm trong bảo vệ thực vật", 3, 2, "BB", 30, 0),
            mk("TS448",  "An toàn thực phẩm trong thuỷ sản", 3, 2, "BB", 30, 0),
            mk("TS449",  "Các tiêu chuẩn chất lượng trong sản xuất nông nghiệp và thủy sản", 3, 2, "BB", 30, 0),
            mk("TS440E", "Các tiêu chuẩn chất lượng trong nhà máy chế biến", 3, 2, "BB", 30, 0),
            mk("TS450",  "Quản trị chuỗi cung ứng và truy xuất nguồn gốc sản phẩm nông nghiệp và thủy sản", 3, 2, "BB", 30, 0),
            mk("NS251",  "Độc chất học thực phẩm", 3, 2, "BB", 30, 0),
            mk("TS451",  "Thực tập giáo trình công nghệ chế biến thực phẩm và thủy sản", 3, 4, "BB", 0, 120, "TS093"),
            mk("TS452",  "Thực tập giáo trình Đảm bảo chất lượng - An toàn thực phẩm", 3, 5, "BB", 0, 150, "TS451"),
            mk("TS453",  "Phương pháp thí nghiệm Đảm bảo chất lượng - An toàn thực phẩm", 3, 2, "BB", 20, 20),
            mk("TS260",  "Phương pháp nghiên cứu khoa học truyền thông", 3, 2, "BB", 20, 20),
            mk("TS454E", "Sinh hoạt học thuật Đảm bảo chất lượng - An toàn thực phẩm", 3, 2, "BB", 30, 0),
            mk("TS455",  "Bao bì trong an toàn thực phẩm", 3, 2, "BB", 30, 0),
            mk("TS456",  "Đánh giá rủi ro an toàn thực phẩm", 3, 2, "BB", 30, 0),

            /* Nhóm tự chọn chuyên ngành 1: Ngoại ngữ chuyên môn (2 TC) */
            mk("TS457",  "Anh văn chuyên môn - Đảm bảo chất lượng - An toàn thực phẩm", 3, 2, "TC", 30, 0, "", "", "TC_CN_2A"),
            mk("XH019",  "Pháp văn chuyên môn – KH&CN", 3, 2, "TC", 30, 0, "", "", "TC_CN_2A"),

            /* Nhóm tự chọn chuyên ngành 2 (6 TC) */
            mk("TS458",  "Nghiên cứu phát triển sản phẩm mới", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("TS223",  "Công nghệ enzyme và protein", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("TS418",  "Công nghệ chế biến dầu, bột cá và dược liệu", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("TS459",  "Chuyên đề ISO 17025 - Quản lý và vận hành phòng thí nghiệm", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("TS460E", "Marketing thực phẩm", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("TS226",  "Công nghệ chế biến thực phẩm chức năng", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("TS461",  "Pháp luật an toàn thực phẩm", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("NS339E", "Quản lý và tận dụng phụ phẩm trong sản xuất thực phẩm", 3, 2, "TC", 20, 20, "", "", "TC_CN_6"),
            mk("TS462",  "An toàn lao động trong sản xuất thực phẩm", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),

            /* Nhóm tự chọn tốt nghiệp (15 TC) */
            mk("TS509",  "Luận văn tốt nghiệp - Đảm bảo chất lượng - An toàn thực phẩm", 3, 15, "TC", 0, 450, "MIN_120", "", "TC_TN_15"),
            mk("TS469",  "Tiểu luận tốt nghiệp - Đảm bảo chất lượng - An toàn thực phẩm", 3, 6, "TC", 0, 180, "MIN_120", "", "TC_TN_15"),
            mk("TS463E", "Tổng hợp kiến thức cơ sở - Đảm bảo chất lượng - An toàn thực phẩm", 3, 3, "TC", 45, 0, "TS452", "", "TC_TN_15"),
            mk("TS464E", "Tổng hợp kiến thức chuyên môn - Đảm bảo chất lượng - An toàn thực phẩm", 3, 3, "TC", 45, 0, "TS452", "", "TC_TN_15"),
            mk("TS465E", "An toàn thực phẩm trong sản xuất thực phẩm truyền thống và giá trị gia tăng", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("NS389",  "Quản lý sản xuất trong công nghiệp thực phẩm", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("TS466E", "Quản lý và sử dụng năng lượng hiệu quả", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("TS467",  "Kinh tế tuần hoàn", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("TS468E", "Ứng dụng công nghệ cao trong chế biến thực phẩm", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("NS264E", "Nông nghiệp công nghệ cao", 3, 2, "TC", 25, 10, "", "", "TC_TN_15")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* =====================================================================
       5. Ngành Quản lý thủy sản (7620305) - K51 & K52: 161 TC
          Đại cương: 48 TC (BB 34, TC 14); Cơ sở ngành: 42 TC (BB 36, TC 6); Chuyên ngành: 71 TC (BB 50, TC 21).
       ===================================================================== */
    function buildQuanLyThuySan(cohortNum) {
        const dc = [
            ...buildThuySanDCCommon(cohortNum, true),

            mk("TN128",  "Thống kê sinh học", 1, 2, "BB", 30, 0),
            mk("TN129",  "TT. Thống kê sinh học", 1, 1, "BB", 0, 30, "", "TN128"),
            mk("TN021",  "Hóa vô cơ và hữu cơ đại cương", 1, 2, "BB", 30, 0),
            mk("TN022",  "TT. Hóa vô cơ và hữu cơ đại cương", 1, 1, "BB", 0, 30, "", "TN021"),
            mk("TN042",  "Sinh học đại cương", 1, 2, "BB", 30, 0),
            mk("TN043",  "TT. Sinh học đại cương", 1, 1, "BB", 0, 30, "", "TN042"),

            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH011",  "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC_2"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC_2")
        ];

        const cs = [
            mk("TS104",   "Sinh thái thủy sinh vật", 2, 2, "BB", 30, 0),
            mk("TS410",   "Quản lý chất lượng môi trường ao nuôi thủy sản", 2, 2, "BB", 30, 0),
            mk("TS118",   "Dinh dưỡng và thức ăn thủy sản B", 2, 2, "BB", 20, 20),
            mk("TS426",   "Chế biến thủy sản", 2, 2, "BB", 30, 0),
            mk("TS337",   "Dịch bệnh thủy sản", 2, 2, "BB", 20, 20),
            mk("TS153",   "Hình thái và phân loại tôm, cá", 2, 3, "BB", 30, 30),
            mk("TS477T",  "Đa dạng và bảo tồn thuỷ sinh vật", 2, 2, "BB", 30, 0),
            mk("TS183",   "Luật và các điều ước quốc tế về biển", 2, 2, "BB", 30, 0),
            mk("TS481",   "Quản lý và phát triển nguồn lợi thuỷ sản", 2, 2, "BB", 30, 0),
            mk("TS482",   "Kiểm ngư và quản lý tàu cá", 2, 3, "BB", 35, 20),
            mk("TS308T",  "Kinh tế thủy sản", 2, 2, "BB", 30, 0),
            mk("TS349",   "Kinh tế tài nguyên thủy sản", 2, 2, "BB", 30, 0),
            mk("TS121",   "Phương pháp nghiên cứu kinh tế - Xã hội nghề cá", 2, 2, "BB", 25, 10),
            mk("TS432E",  "Marketing thủy sản", 2, 2, "BB", 30, 0),
            mk("TS147",   "Phương pháp nghiên cứu khoa học - thủy sản", 2, 2, "BB", 20, 20),
            mk("TS287",   "Quản lý tài nguyên thủy sinh vật", 2, 2, "BB", 30, 0),
            mk("TS157",   "Anh văn chuyên môn thủy sản", 2, 2, "BB", 30, 0),

            mk("TS315",   "Thuốc và hóa chất trong thủy sản", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("TS247ET", "Sinh học nghề cá", 2, 2, "TC", 20, 20, "", "", "TC_CSN_6"),
            mk("TS192E",  "Tập tính động vật thủy sản", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("TS103E",  "Ngư nghiệp đại cương", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("TS483E",  "Ứng dụng AI trong marketing", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6")
        ];

        const cn = [
            mk("TS241",   "Kỹ thuật sản xuất giống và nuôi cá nước ngọt", 3, 2, "BB", 30, 0),
            mk("TS409",   "Kỹ thuật sản xuất giống và nuôi giáp xác", 3, 2, "BB", 30, 0),
            mk("TS330",   "Thực tập giáo trình Kỹ thuật thủy sản", 3, 4, "BB", 0, 120),
            mk("TS473T",  "Đánh giá và quản lý nguồn lợi thủy sản", 3, 3, "BB", 35, 20),
            mk("TS231",   "Kỹ thuật khai thác thủy sản", 3, 3, "BB", 35, 20),
            mk("TS484",   "Các mô hình quản lý thủy sản", 3, 3, "BB", 45, 0),
            mk("TS356",   "Kinh tế sản xuất thủy sản", 3, 3, "BB", 45, 0),
            mk("TS351",   "Quản lý tổng hợp vùng ven biển", 3, 2, "BB", 30, 0),
            mk("TS206T",  "Xây dựng và thẩm định dự án đầu tư", 3, 2, "BB", 30, 0),
            mk("TS380",   "Quản trị doanh nghiệp thủy sản", 3, 2, "BB", 30, 0),
            mk("TS253E",  "Truy xuất nguồn gốc sản phẩm thủy sản", 3, 2, "BB", 30, 0),
            mk("TS245E",  "Quản trị chuỗi cung ứng và chuỗi giá trị thủy sản", 3, 2, "BB", 30, 0),
            mk("TS237",   "Chuyên đề phát triển kinh tế thủy sản", 3, 2, "BB", 0, 60),
            mk("TS485",   "Thực tập quản lý kinh tế thủy sản", 3, 5, "BB", 0, 150),
            mk("TS266",   "Thực tập giáo trình - QLNLTS", 3, 6, "BB", 0, 180),
            mk("TS271",   "Thực tập thực tế - TS", 3, 6, "BB", 0, 180),
            mk("TS471",   "Chuyên đề ngoại khóa", 3, 1, "BB", 15, 0),

            mk("TS204E",  "Phân tích hoạt động kinh doanh", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("TS242E",  "Logistics trong thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("TS184T",  "GIS và viễn thám trong nghề cá", 3, 2, "TC", 20, 20, "", "", "TC_CN_6"),
            mk("TS272E",  "Phát triển kinh tế biển", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("TS413T",  "Vệ sinh an toàn thực phẩm thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("TS411ET", "Quy hoạch phát triển thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("TS467",   "Kinh tế tuần hoàn", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("TS441",   "Ứng dụng công nghệ số trong thủy sản", 3, 2, "TC", 20, 20, "", "", "TC_CN_6"),
            mk("TS240",   "Kỹ thuật phân tích chất lượng nước", 3, 3, "TC", 30, 30, "TN021, TN022", "", "TC_CN_6"),

            mk("TS508",   "Luận văn tốt nghiệp - QLTS", 3, 15, "TC", 0, 450, "", "", "TC_TN_15"),
            mk("TS439",   "Tiểu luận tốt nghiệp - QLTS", 3, 6, "TC", 0, 180, "", "", "TC_TN_15"),
            mk("TS256E",  "Tổng hợp kiến thức kỹ thuật - QLTS", 3, 3, "TC", 45, 0, "MIN_120", "", "TC_TN_15"),
            mk("TS257E",  "Tổng hợp kiến thức quản lý - QLTS", 3, 3, "TC", 45, 0, "", "", "TC_TN_15"),
            mk("TS250E",  "Chuyên đề xây dựng và quản lý dự án thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("TS295E",  "Chuyên đề quản lý Nguồn lợi thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("TS238E",  "Chuyên đề các mô hình quản lý thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("TS291",   "Chuyên đề chẩn đoán bệnh động vật thủy sản", 3, 2, "TC", 0, 60, "", "", "TC_TN_15")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* =====================================================================
       6. Ngành Nuôi trồng thủy sản - Chương trình tiên tiến (7620301_TT) - K51 & K52: 163 TC
          Tiếng Anh tăng cường: 17 TC (BB 17, điều kiện); Đại cương: 35 TC (BB 31, TC 4);
          Cơ sở ngành: 44 TC (BB 44, TC 0); Chuyên ngành: 67 TC (BB 63, TC 4).
       ===================================================================== */
    function buildNuoiTrongThuySanCTTT(cohortNum) {
        const gdtcList = generalEducation(cohortNum)
            .filter(c => c.capGroup === "GDTC_3")
            .filter(c => !/ 3\b/.test(c.name) && c.code !== "TC013")
            .map(c => ({ ...c, capGroup: "GDTC_2" }));

        const lawCourse = cohortNum === 51
            ? mk("KL001E", "Pháp luật đại cương", 1, 2, "BB", 30, 0)
            : mk("KL010E", "Pháp luật đại cương và quyền con người", 1, 2, "BB", 30, 0);

        const dc = [
            /* Tiếng Anh tăng cường (17 TC bắt buộc điều kiện) */
            mk("FL010H", "Nghe nói và ngữ âm thực hành (*)", 1, 4, "BB", 60, 0, "", "", "", true),
            mk("FL011H", "Đọc hiểu (*)", 1, 3, "BB", 45, 0, "", "", "", true),
            mk("FL012H", "Viết (*)", 1, 3, "BB", 45, 0, "", "", "", true),
            mk("FL013H", "Ngữ pháp ứng dụng (*)", 1, 2, "BB", 30, 0, "", "", "", true),
            mk("FL014H", "Kỹ năng thuyết trình (*)", 1, 3, "BB", 45, 0, "", "", "", true),
            mk("FL100H", "Thi đánh giá năng lực tiếng Anh (*)", 1, 2, "BB", 30, 0, "", "", "", true),

            /* Giáo dục đại cương (35 TC: BB 31, TC 4) */
            mk("QP010E", "Giáo dục quốc phòng và An ninh 1 (*)", 1, 2, "BB", 37, 8, "Bố trí theo nhóm ngành", "", "", true),
            mk("QP011E", "Giáo dục quốc phòng và An ninh 2 (*)", 1, 2, "BB", 22, 8, "Bố trí theo nhóm ngành", "", "", true),
            mk("QP012",  "Giáo dục quốc phòng và An ninh 3 (*)", 1, 2, "BB", 24, 21, "Bố trí theo nhóm ngành", "", "", true),
            mk("QP013",  "Giáo dục quốc phòng và An ninh 4 (*)", 1, 2, "BB", 4, 56, "Bố trí theo nhóm ngành", "", "", true),

            ...gdtcList,
            mk("TC013",  "Bơi lội (*)", 1, 1, "BB", 0, 30, "", "", "", true),

            mk("CT003H", "Năng lực số ứng dụng (*)", 1, 1, "BB", 15, 0, "", "", "", true),
            mk("CT004H", "Thực hành Năng lực số ứng dụng (*)", 1, 2, "BB", 0, 60, "", "CT003H", "", true),
            mk("ML014",  "Triết học Mác - Lênin", 1, 3, "BB", 45, 0),
            mk("ML016",  "Kinh tế chính trị Mác - Lênin", 1, 2, "BB", 30, 0, "ML014"),
            mk("ML018",  "Chủ nghĩa xã hội khoa học", 1, 2, "BB", 30, 0, "ML016"),
            mk("ML019",  "Lịch sử Đảng Cộng sản Việt Nam", 1, 2, "BB", 30, 0, "ML018"),
            mk("ML021",  "Tư tưởng Hồ Chí Minh", 1, 2, "BB", 30, 0, "ML019"),
            lawCourse,

            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH011",  "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC_2"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC_2"),

            mk("TN021",  "Hóa vô cơ và hữu cơ đại cương", 1, 2, "BB", 30, 0),
            mk("TN022",  "TT. Hóa vô cơ và hữu cơ đại cương", 1, 1, "BB", 0, 30, "", "TN021"),
            mk("TN057",  "Sinh học đại cương", 1, 2, "BB", 30, 0),
            mk("TN058",  "TT. Sinh học đại cương", 1, 1, "BB", 0, 30, "", "TN057")
        ];

        const cs = [
            mk("AQ203",  "Tiếng Anh Nuôi trồng thủy sản 1", 2, 3, "BB", 45, 0),
            mk("AQ204",  "Tiếng Anh Nuôi trồng thủy sản 2", 2, 3, "BB", 45, 0),
            mk("AQ218",  "Kỹ thuật phân tích chất lượng nước", 2, 3, "BB", 30, 30),
            mk("AQ205C", "Vi sinh", 2, 3, "BB", 30, 30),
            mk("AQ206T", "Nhập môn Khoa học nghề cá", 2, 3, "BB", 45, 0),
            mk("AQ207",  "Khoa học môi trường nước", 2, 3, "BB", 45, 0),
            mk("AQ208",  "Phân loại học đại cương", 2, 3, "BB", 30, 30),
            mk("AQ209",  "Ao hồ học", 2, 3, "BB", 30, 30),
            mk("AQ210",  "Sinh thái học đại cương", 2, 2, "BB", 30, 0),
            mk("AQ211",  "Sinh lý động vật thủy sản", 2, 3, "BB", 30, 30),
            mk("AQ212",  "Dinh dưỡng động vật thủy sản", 2, 3, "BB", 30, 30),
            mk("AQ214",  "Thống kê và phép thí nghiệm", 2, 3, "BB", 30, 30),
            mk("AQ216",  "Phương pháp nghiên cứu khoa học", 2, 2, "BB", 30, 0),
            mk("AQ219",  "Thực tập giáo trình cơ sở", 2, 5, "BB", 0, 150),
            mk("AQ220",  "Sinh học cá", 2, 2, "BB", 30, 0)
        ];

        const cn = [
            mk("AQ221",   "Kỹ thuật nuôi thủy sản", 3, 3, "BB", 30, 30),
            mk("AQ103",   "Quản lý trại giống cá", 3, 2, "BB", 30, 0),
            mk("AQ303",   "Kỹ thuật nuôi giáp xác và nhuyễn thể", 3, 3, "BB", 45, 0),
            mk("AQ223",   "Quản lý trại giống giáp xác và nhuyễn thể", 3, 3, "BB", 45, 0),
            mk("AQ305",   "Đại cương về bệnh thủy sản và phương pháp chẩn đoán", 3, 3, "BB", 30, 30),
            mk("AQ306C",  "Bệnh Thủy sản", 3, 3, "BB", 30, 30),
            mk("AQ307",   "Cải tiến di truyền và quản lý nguồn lợi", 3, 3, "BB", 45, 0),
            mk("AQ230",   "Đa dạng sinh học và quản lý nguồn lợi thủy sản", 3, 2, "BB", 30, 30),
            mk("AQ224T",  "Thiết bị và công trình thủy sản", 3, 2, "BB", 30, 0),
            mk("AQ310T",  "Sản xuất thức ăn tươi sống", 3, 2, "BB", 20, 20),
            mk("AQ312",   "Kinh tế thủy sản", 3, 2, "BB", 30, 0),
            mk("AQ231",   "Thực tập giáo trình chuyên môn nước ngọt", 3, 6, "BB", 0, 180),
            mk("AQ232",   "Thực tập giáo trình chuyên môn hải sản", 3, 6, "BB", 0, 180),
            mk("AQ233",   "Chuyên đề ngoại khóa - TSTT", 3, 1, "BB", 15, 0),
            mk("AQ315",   "Thuyết trình", 3, 1, "BB", 0, 30),
            mk("AQ107",   "Thực tập thực tế - NTTS", 3, 6, "BB", 0, 180),

            mk("AQ311ET", "Quy hoạch phát triển thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_4"),
            mk("AQ227ET", "Vệ sinh an toàn thực phẩm thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_4"),
            mk("AQ228T",  "Công nghệ sinh học trong nuôi trồng thủy sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_4"),
            mk("AQ229T",  "Quan trắc sinh học môi trường nước", 3, 2, "TC", 30, 0, "", "", "TC_CN_4"),

            mk("AQ503",   "Luận văn tốt nghiệp - NTTS", 3, 15, "BB", 0, 450, "MIN_120")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* =====================================================================
       ĐĂNG KÝ ĐƠN VỊ: TRƯỜNG THỦY SẢN (K51 & K52)
       ===================================================================== */
    CTDT.registerUnit({
        name: "Trường Thủy sản",

        cohorts: {
            K51: { majors: MAJORS_THUY_SAN },
            K52: { majors: MAJORS_THUY_SAN }
        },

        curricula: {
            "7620301":    { cohorts: ["K51", "K52"], build: buildNuoiTrongThuySan },
            "7620302":    { cohorts: ["K51", "K52"], build: buildBenhHocThuySan },
            "7504105":    { cohorts: ["K51", "K52"], build: buildCongNgheCheBienThuySan },
            "7540106":    { cohorts: ["K51", "K52"], build: buildDamBaoChatLuongATTP },
            "7620305":    { cohorts: ["K51", "K52"], build: buildQuanLyThuySan },
            "7620301T": { cohorts: ["K51", "K52"], build: buildNuoiTrongThuySanCTTT }
        },

        curriculumOfMajor: {
            "7620301":    "7620301",    // Nuôi trồng thủy sản
            "7620302":    "7620302",    // Bệnh học thủy sản
            "7504105":    "7504105",    // Công nghệ chế biến thủy sản
            "7540106":    "7540106",    // Đảm bảo chất lượng và an toàn thực phẩm
            "7620305":    "7620305",    // Quản lý thủy sản
            "7620301T": "7620301T"  // Nuôi trồng thủy sản - Chương trình tiên tiến
        }
    });
})();