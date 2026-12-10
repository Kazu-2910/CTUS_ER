/* =====================================================================
   CHƯƠNG TRÌNH ĐÀO TẠO — KHOA MÔI TRƯỜNG VÀ TÀI NGUYÊN THIÊN NHIÊN (K51 - K52)
   - K51: Ban hành theo Quyết định số 3922/QĐ-ĐHCT ngày 15/8/2025
   - K52: Ban hành theo Quyết định số 2076/QĐ-ĐHCT ngày 11/5/2026
   ===================================================================== */
(function () {
    const { mk, generalEducation } = CTDT;

    const MAJORS_MT_TNTN = [
        {
            group: "Chương trình đại trà",
            items: [
                { code: "7440301", name: "Khoa học môi trường" },
                { code: "7520320", name: "Kỹ thuật Môi trường" },
                { code: "7580213", name: "Kỹ thuật cấp thoát nước" },
                { code: "7850105", name: "Quy hoạch vùng và đô thị" },
                { code: "7850103", name: "Quản lý đất đai" },
                { code: "7850101", name: "Quản lý Tài nguyên và Môi trường" }
            ]
        }
    ];

    /* Helper phần chung Đại cương (QP-AN + GDTC 3 TC + Ngoại ngữ 10 TC + Tin học + Chính trị/Pháp luật + Tự chọn XH 2 TC) */
    function buildMtTntnDCCommon(cohortNum, xh011Code) {
        const gdtcList = generalEducation(cohortNum).filter(c => c.capGroup === "GDTC_3");
        const lawCourse = cohortNum === 51
            ? mk("KL001E", "Pháp luật đại cương", 1, 2, "BB", 30, 0)
            : mk("KL010E", "Pháp luật đại cương và quyền con người", 1, 2, "BB", 30, 0);

        return [
            mk("QP010E", "Giáo dục quốc phòng và An ninh 1 (*)", 1, 2, "BB", 37, 8, "Bố trí theo nhóm ngành", "", "", true),
            mk("QP011E", "Giáo dục quốc phòng và An ninh 2 (*)", 1, 2, "BB", 22, 8, "Bố trí theo nhóm ngành", "", "", true),
            mk("QP012",  "Giáo dục quốc phòng và An ninh 3 (*)", 1, 2, "BB", 24, 21, "Bố trí theo nhóm ngành", "", "", true),
            mk("QP013",  "Giáo dục quốc phòng và An ninh 4 (*)", 1, 2, "BB", 4, 56, "Bố trí theo nhóm ngành", "", "", true),

            ...gdtcList,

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
            lawCourse,

            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk(xh011Code, "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC_2"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC_2")
        ];
    }

    /* =====================================================================
       1. Ngành Khoa học môi trường (7440301) - K51 & K52: 161 TC
          Đại cương: 48 TC (BB 33, TC 15); Cơ sở ngành: 40 TC (BB 34, TC 6); Chuyên ngành: 73 TC (BB 38, TC 35).
       ===================================================================== */
    function buildKhoaHocMoiTruong(cohortNum) {
        const dc = [
            ...buildMtTntnDCCommon(cohortNum, "XH011"),
            mk("TN023",  "Hóa phân tích đại cương", 1, 2, "BB", 30, 0),
            mk("TN024",  "TT. Hóa phân tích đại cương", 1, 1, "BB", 0, 30, "", "TN023"),
            mk("TN025",  "Sinh học đại cương A1", 1, 2, "BB", 30, 0),
            mk("TN027",  "TT. Sinh học đại cương A1", 1, 1, "BB", 0, 30, "", "TN025"),
            mk("TN028E", "Sinh học đại cương A2", 1, 2, "BB", 30, 0),
            mk("TN030",  "TT. Sinh học đại cương A2", 1, 1, "BB", 0, 30, "", "TN028E")
        ];

        const cs = [
            mk("MT150E", "Hóa môi trường ứng dụng", 2, 2, "BB", 30, 0),
            mk("MT431",  "TT. Hóa môi trường ứng dụng", 2, 2, "BB", 0, 60, "", "MT150E"),
            mk("MT101E", "Sinh thái học cơ bản", 2, 2, "BB", 30, 0),
            mk("MT437",  "TT. Sinh thái học cơ bản", 2, 2, "BB", 0, 60, "", "MT101E"),
            mk("MT107",  "Cơ sở khoa học môi trường", 2, 2, "BB", 30, 0),
            mk("MT110E", "Hệ sinh thái nông nghiệp", 2, 2, "BB", 30, 0, "", "MT101E"),
            mk("MT112E", "Hệ sinh thái thủy vực", 2, 2, "BB", 30, 0, "", "MT101E"),
            mk("MT113",  "TT. Hệ sinh thái thủy vực", 2, 1, "BB", 0, 30, "", "MT112E"),
            mk("MT114",  "Hệ sinh thái rừng", 2, 2, "BB", 30, 0, "", "MT101E"),
            mk("MT116",  "Thống kê phép thí nghiệm - MT", 2, 2, "BB", 30, 0),
            mk("MT312E", "Bảo tồn đa dạng sinh học", 2, 2, "BB", 30, 0),
            mk("MT449",  "TT. Bảo tồn đa dạng sinh học", 2, 2, "BB", 0, 60, "", "MT312E"),
            mk("MT418T", "Phương pháp nghiên cứu khoa học tài nguyên và môi trường", 2, 2, "BB", 30, 0),
            mk("MT421",  "Vi sinh môi trường", 2, 2, "BB", 30, 0),
            mk("MT422",  "TT. Vi sinh học môi trường", 2, 2, "BB", 0, 60, "", "MT421"),
            mk("MT439",  "TT. Giáo trình - KHMT", 2, 3, "BB", 0, 90),
            mk("MT303E", "Sinh vật chỉ thị môi trường", 2, 2, "BB", 30, 0),

            mk("MT246",  "Cơ sở biến đổi khí hậu", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("MT209",  "Biến đổi khí hậu và ứng phó", 2, 2, "TC", 20, 20, "", "", "TC_CSN_6"),
            mk("MT300",  "Hóa học môi trường không khí", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("MT247",  "Cơ sở môi trường đất", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("MT248",  "Công nghệ sinh học trong môi trường", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("MT309E", "Quản lý chất lượng môi trường", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6")
        ];

        const cn = [
            mk("MT324",   "Quản lý đất ngập nước", 3, 2, "BB", 30, 0),
            mk("MT201",   "Đánh giá rủi ro môi trường", 3, 2, "BB", 30, 0),
            mk("MT328",   "Đánh giá chất lượng đất, nước, không khí", 3, 2, "BB", 30, 0, "", "MT150E"),
            mk("MT119ET", "Quan trắc môi trường", 3, 2, "BB", 30, 0, "", "MT150E"),
            mk("MT446",   "TT. Quan trắc môi trường", 3, 2, "BB", 0, 60, "", "MT119ET"),
            mk("MT409E",  "Ô nhiễm và kiểm soát ô nhiễm", 3, 2, "BB", 30, 0),
            mk("MT426",   "TT. Phân tích và đánh giá chất lượng môi trường đất", 3, 2, "BB", 0, 60),
            mk("MT427",   "TT. Phân tích và đánh giá chất lượng môi trường nước", 3, 2, "BB", 0, 60),
            mk("MT245T",  "An toàn, sức khỏe và môi trường", 3, 2, "BB", 30, 0),
            mk("MT123ET", "Năng lượng và môi trường", 3, 2, "BB", 30, 0),
            mk("MT425",   "Thực tập ngành nghề - KHMT", 3, 2, "BB", 0, 60),
            mk("MT323E",  "Quản lý môi trường đô thị và khu công nghiệp", 3, 2, "BB", 30, 0),
            mk("MT342",   "Đánh giá tác động môi trường", 3, 2, "BB", 30, 0),
            mk("MT447",   "TT. Đánh giá tác động môi trường", 3, 2, "BB", 0, 60, "", "MT342"),
            mk("MT366E",  "Quản lý môi trường nông nghiệp", 3, 2, "BB", 30, 0),
            mk("MT350",   "Quản lý và xử lý chất thải rắn", 3, 2, "BB", 30, 0),
            mk("MT374E",  "Kiểm toán môi trường", 3, 2, "BB", 30, 0),
            mk("KT002T",  "Kinh tế tài nguyên môi trường", 3, 2, "BB", 30, 0),
            mk("MT319E",  "Phát triển bền vững", 3, 2, "BB", 30, 0),

            /* Nhóm tự chọn chuyên ngành 1 (6 TC) */
            mk("MT358",   "Quy hoạch môi trường", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("MT117",   "Môi trường và quản lý tài nguyên thiên nhiên", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("MT346",   "Quản lý và xử lý chất thải độc hại", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("MT316",   "Quản lý môi trường và tài nguyên biển", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("MT362",   "Ứng dụng GIS trong quản lý môi trường", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("MT438",   "TT. Ứng dụng GIS trong quản lý tài nguyên và môi trường", 3, 2, "TC", 0, 60, "", "", "TC_CN_6"),

            /* Nhóm tự chọn chuyên ngành 2 (6 TC) */
            mk("MT361",   "Quản lý và tái sử dụng chất thải hữu cơ", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("MT077",   "Kiểm kê phát thải khí nhà kính", 3, 2, "TC", 15, 30, "", "", "TC_CN_6"),
            mk("MT075",   "TT. Đo đạc khí nhà kính", 3, 2, "TC", 0, 60, "", "", "TC_CN_6B"),
            mk("MT202",   "TT. Đánh giá rủi ro môi trường", 3, 1, "TC", 0, 30, "", "MT201", "TC_CN_6B"),
            mk("MT208",   "Biogas và bảo vệ môi trường", 3, 2, "TC", 30, 0, "", "", "TC_CN_6B"),
            mk("MT317",   "Quản lý hệ thống thủy lợi và môi trường", 3, 2, "TC", 30, 0, "", "", "TC_CN_6B"),
            mk("CN004",   "Khí tượng thủy văn", 3, 2, "TC", 20, 20, "", "", "TC_CN_6B"),
            mk("MT210",   "Phục hồi sinh thái", 3, 2, "TC", 30, 0, "", "", "TC_CN_6B"),
            mk("MT301",   "Sinh thái môi trường ứng dụng", 3, 2, "TC", 30, 0, "", "", "TC_CN_6B"),
            mk("MT367",   "Phương pháp xử lý nước thải", 3, 3, "TC", 45, 0, "", "", "TC_CN_6B"),

            /* Nhóm tự chọn chuyên ngành 3 (8 TC) */
            mk("MT199E",  "Anh văn chuyên ngành tài nguyên và môi trường", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("XH019",   "Pháp văn chuyên môn - KH&CN", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("MT103E",  "Luật và chính sách môi trường", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("MT125E",  "Dân số, sức khỏe và môi trường", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("MT332T",  "Xã hội và môi trường", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("MT401",   "Báo cáo chuyên đề - KHMT", 3, 2, "TC", 15, 30, "", "", "TC_CN_8"),
            mk("MT408",   "Niên luận Tài nguyên và Môi trường", 3, 2, "TC", 0, 60, "", "", "TC_CN_8"),
            mk("MT078",   "Ứng dụng tự động hóa trong đo đạc môi trường", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),

            /* Nhóm tự chọn tốt nghiệp (15 TC) */
            mk("MT510",   "Luận văn tốt nghiệp - KHMT", 3, 15, "TC", 0, 450, "MIN_125", "", "TC_TN_15"),
            mk("MT451",   "Tiểu luận tốt nghiệp - KHMT", 3, 6, "TC", 0, 180, "MIN_125", "", "TC_TN_15"),
            mk("MT251",   "Công nghệ sinh thái", 3, 2, "TC", 20, 20, "", "", "TC_TN_15"),
            mk("MT252",   "Sinh thái đô thị", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("NN298",   "Viễn thám ứng dụng", 3, 2, "TC", 15, 30, "", "", "TC_TN_15"),
            mk("MT118E",  "Kỹ thuật truyền thông môi trường", 3, 2, "TC", 20, 20, "", "", "TC_TN_15"),
            mk("MT198",   "Tin học trong kỹ thuật môi trường", 3, 3, "TC", 30, 30, "", "", "TC_TN_15"),
            mk("MT200",   "Kỹ thuật xử lý nước cấp", 3, 3, "TC", 45, 0, "", "", "TC_TN_15"),
            mk("MT232",   "Kỹ thuật xử lý ô nhiễm không khí và tiếng ồn", 3, 3, "TC", 45, 0, "", "", "TC_TN_15"),
            mk("MT255",   "Cơ chế phát triển sạch", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("MT357",   "Công nghệ sạch", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("MT254",   "Vệ sinh môi trường", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("MT384E",  "Kinh tế chất thải", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("MT372",   "Tài nguyên và môi trường lưu vực sông Mekong", 3, 2, "TC", 15, 30, "", "", "TC_TN_15")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* =====================================================================
       2. Ngành Kỹ thuật Môi trường (7520320)
          - K51 (161 TC): ĐC 50 (35 BB, 15 TC); CSN 42 (30 BB, 12 TC); CN 69 (42 BB, 27 TC).
          - K52 (163 TC thực tế): ĐC 50 (35 BB, 15 TC); CSN 44 (32 BB, 12 TC — MT199E thành BB); CN 69 (42 BB, 27 TC).
       ===================================================================== */
    function buildKyThuatMoiTruong(cohortNum) {
        const dc = [
            ...buildMtTntnDCCommon(cohortNum, "XH011E"),
            mk("KC199",  "Hóa vô cơ và hữu cơ đại cương", 1, 3, "BB", 45, 0),
            mk("TN006",  "Toán cao cấp A", 1, 4, "BB", 60, 0),
            mk("TN014",  "Cơ và nhiệt đại cương", 1, 2, "BB", 30, 0),
            mk("MT161",  "Công nghệ môi trường đại cương", 1, 2, "BB", 30, 0)
        ];

        const cs = [
            mk("CN101E",  "Cơ lý thuyết", 2, 2, "BB", 30, 0),
            mk("MT423T",  "Thủy khí động lực học", 2, 2, "BB", 30, 0),
            mk("MT074",   "TT. Thủy khí động lực học", 2, 1, "BB", 0, 30, "", "MT423T"),
            mk("MT442",   "Đồ họa chuyên ngành - KTMT", 2, 3, "BB", 15, 60),
            mk("MT150E",  "Hóa môi trường ứng dụng", 2, 2, "BB", 30, 0),
            mk("MT431",   "TT. Hóa môi trường ứng dụng", 2, 2, "BB", 0, 60, "", "MT150E"),
            mk("MT137",   "Sinh hóa - KTMT", 2, 2, "BB", 30, 0),
            mk("MT421",   "Vi sinh môi trường", 2, 2, "BB", 30, 0),
            mk("MT422",   "TT. Vi sinh học Môi trường", 2, 2, "BB", 0, 60, "", "MT421"),
            mk("MT162T",  "Quá trình và thiết bị trong kỹ thuật môi trường", 2, 2, "BB", 30, 0),
            mk("MT418T",  "Phương pháp nghiên cứu khoa học tài nguyên và môi trường", 2, 2, "BB", 30, 0),
            mk("MT071",   "Cơ học đất nền móng", 2, 2, "BB", 30, 0),
            mk("MT072",   "TT. Cơ học đất nền móng", 2, 1, "BB", 0, 30, "", "MT071"),
            mk("MT103E",  "Luật và chính sách môi trường", 2, 2, "BB", 30, 0),
            mk("MT424",   "Thực tập giáo trình - KTMT", 2, 3, "BB", 0, 90),

            /* Ngoại ngữ chuyên ngành (K51: tự chọn 2 TC; K52: MT199E bắt buộc, XH019 tự chọn 2 TC) */
            ...(cohortNum === 51
                ? [
                    mk("MT199E", "Anh văn chuyên ngành tài nguyên và môi trường", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2A"),
                    mk("XH019",  "Pháp văn chuyên môn - KH&CN", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2A")
                  ]
                : [
                    mk("MT199E", "Anh văn chuyên ngành tài nguyên và môi trường", 2, 2, "BB", 30, 0),
                    mk("XH019",  "Pháp văn chuyên môn - KH&CN", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2A")
                  ]
            ),

            /* Nhóm tự chọn cơ sở ngành 2 (10 TC) */
            mk("CN106",   "Sức bền vật liệu - XD", 2, 3, "TC", 30, 30, "CN101E", "", "TC_CSN_10"),
            mk("MT105",   "Địa chất môi trường", 2, 2, "TC", 30, 0, "", "", "TC_CSN_10"),
            mk("MT420",   "Vật liệu môi trường", 2, 2, "TC", 30, 0, "", "", "TC_CSN_10"),
            mk("CN122",   "Bản đồ học và GIS", 2, 2, "TC", 15, 30, "", "", "TC_CSN_10"),
            mk("CN154",   "Cơ học kết cấu", 2, 3, "TC", 30, 30, "CN106", "", "TC_CSN_10"),
            mk("MT246T",  "Cơ sở biến đổi khí hậu", 2, 2, "TC", 30, 0, "", "", "TC_CSN_10"),
            mk("MT319ET", "Phát triển bền vững", 2, 2, "TC", 30, 0, "", "", "TC_CSN_10"),
            mk("MT122",   "Thủy văn môi trường", 2, 2, "TC", 30, 0, "", "", "TC_CSN_10"),
            mk("CN128",   "Kỹ thuật điện", 2, 2, "TC", 20, 20, "", "", "TC_CSN_10")
        ];

        const cn = [
            mk("MT346",   "Quản lý và xử lý chất thải độc hại", 3, 2, "BB", 30, 0),
            mk("MT330T",  "Ô nhiễm đất và kỹ thuật phục hồi", 3, 2, "BB", 30, 0),
            mk("MT232",   "Kỹ thuật xử lý ô nhiễm không khí và tiếng ồn", 3, 3, "BB", 45, 0),
            mk("MT390",   "Đồ án xử lý ô nhiễm không khí", 3, 2, "BB", 0, 60, "", "MT232"),
            mk("MT200",   "Kỹ thuật xử lý nước cấp", 3, 3, "BB", 45, 0),
            mk("MT347",   "Kỹ thuật xử lý nước thải", 3, 3, "BB", 45, 0),
            mk("MT244",   "TT. Xử lý nước cấp và nước thải", 3, 2, "BB", 0, 60, "", "MT200, MT347"),
            mk("MT391",   "Đồ án xử lý nước cấp và nước thải", 3, 2, "BB", 0, 60, "", "MT200, MT347, MT244"),
            mk("MT233",   "Quản lý và xử lý chất thải rắn", 3, 3, "BB", 45, 0),
            mk("MT445",   "TT. Xử lý chất thải rắn và khí thải", 3, 2, "BB", 0, 60, "", "MT232, MT233"),
            mk("MT392",   "Đồ án quản lý và xử lý chất thải rắn", 3, 2, "BB", 0, 60, "", "MT233, MT445"),
            mk("MT353",   "Công trình xử lý môi trường", 3, 2, "BB", 30, 0, "MT200, MT232, MT233, MT347"),
            mk("MT448",   "TT. Công trình xử lý môi trường", 3, 2, "BB", 0, 60, "", "MT353"),
            mk("MT393",   "Đồ án công trình xử lý môi trường", 3, 2, "BB", 0, 60, "", "MT353"),
            mk("MT542",   "Thực tập ngành nghề - KTMT", 3, 3, "BB", 0, 90),
            mk("MT198",   "Tin học trong kỹ thuật môi trường", 3, 3, "BB", 30, 30),
            mk("MT365",   "Quản lý và vận hành công trình xử lý môi trường", 3, 2, "BB", 30, 0, "MT353"),
            mk("MT245T",  "An toàn, sức khỏe và môi trường", 3, 2, "BB", 30, 0),

            /* Nhóm tự chọn chuyên ngành (12 TC) */
            mk("MT342",   "Đánh giá tác động môi trường", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("MT360E",  "Quản lý kỹ thuật", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("MT357T",  "Công nghệ sạch", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("MT123E",  "Năng lượng và môi trường", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("MT384ET", "Kinh tế chất thải", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("MT119ET", "Quan trắc môi trường", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("MT309E",  "Quản lý chất lượng môi trường", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("MT362",   "Ứng dụng GIS trong quản lý môi trường", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("MT358",   "Quy hoạch môi trường", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("MT361E",  "Quản lý và tái sử dụng chất thải hữu cơ", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),
            mk("MT543T",  "Kỹ thuật sinh thái", 3, 2, "TC", 30, 0, "", "", "TC_CN_12"),

            /* Nhóm tự chọn tốt nghiệp (15 TC) */
            mk("MT507",   "Luận văn tốt nghiệp - KTMT", 3, 15, "TC", 0, 450, "MIN_120", "", "TC_TN_15"),
            mk("MT452",   "Tiểu luận tốt nghiệp - KTMT", 3, 6, "TC", 0, 180, "MIN_120", "", "TC_TN_15"),
            mk("MT459",   "Chuyên đề kỹ thuật tái chế chất thải", 3, 3, "TC", 0, 90, "", "", "TC_TN_15"),
            mk("MT460",   "Chuyên đề kỹ thuật chế tạo và ứng dụng vật liệu môi trường", 3, 3, "TC", 0, 90, "", "", "TC_TN_15"),
            mk("MT461",   "Chuyên đề công nghệ sinh học môi trường", 3, 3, "TC", 0, 90, "", "", "TC_TN_15"),
            mk("MT238E",  "Thiết kế bền vững", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("MT544",   "Nền móng công trình xử lý môi trường", 3, 2, "TC", 30, 0, "", "", "TC_TN_15")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* =====================================================================
       3. Ngành Kỹ thuật cấp thoát nước (7580213) - K51 & K52: 161 TC
          Đại cương: 50 TC (BB 35, TC 15); Cơ sở ngành: 50 TC (BB 46, TC 4); Chuyên ngành: 61 TC (BB 38, TC 23).
       ===================================================================== */
    function buildKyThuatCapThoatNuoc(cohortNum) {
        const dc = [
            ...buildMtTntnDCCommon(cohortNum, "XH011"),
            mk("MT076",  "Nhập môn cấp thoát nước", 1, 2, "BB", 30, 0),
            mk("TN006",  "Toán cao cấp A", 1, 4, "BB", 60, 0),
            mk("TN048",  "Vật Lý đại cương", 1, 3, "BB", 45, 0),
            mk("MT183",  "Phương pháp trình bày và viết báo cáo kỹ thuật cơ bản", 1, 2, "BB", 20, 20)
        ];

        const cs = [
            mk("MT073",  "Thủy khí động lực học", 2, 2, "BB", 30, 0),
            mk("MT074",  "TT. Thủy khí động lực học", 2, 1, "BB", 0, 30),
            mk("CN101E", "Cơ lý thuyết", 2, 2, "BB", 30, 0),
            mk("CN106",  "Sức bền vật liệu - XD", 2, 3, "BB", 30, 30),
            mk("MT069",  "Kỹ thuật quan trắc và khai thác nguồn nước", 2, 2, "BB", 30, 0),
            mk("MT070",  "Thực tập Kỹ thuật quan trắc và khai thác nguồn nước", 2, 2, "BB", 0, 60, "", "MT069"),
            mk("MT443",  "Đồ họa chuyên ngành - KTTNN", 2, 3, "BB", 30, 30),
            mk("CN110",  "Trắc địa", 2, 2, "BB", 20, 20),
            mk("CN111",  "TT. Trắc địa", 2, 1, "BB", 0, 30),
            mk("CN124",  "Thủy lực công trình", 2, 2, "BB", 20, 20),
            mk("MT184",  "Thủy văn và địa chất thủy văn", 2, 3, "BB", 30, 30, "", "MT185"),
            mk("MT185",  "Thực tập Thủy lực và thủy văn", 2, 1, "BB", 0, 30, "", "MT184"),
            mk("KC581",  "Hệ thống kỹ thuật và trang thiết bị công trình", 2, 2, "BB", 30, 0),
            mk("MT186E", "Anh văn chuyên ngành cấp thoát nước", 2, 2, "BB", 20, 20),
            mk("MT071",  "Cơ học đất nền móng", 2, 2, "BB", 30, 0),
            mk("MT072",  "TT. Cơ học đất nền móng", 2, 1, "BB", 0, 30, "", "MT071"),
            mk("MT188",  "Hóa nước vi sinh", 2, 2, "BB", 20, 20),
            mk("MT192",  "Thực tập hóa nước vi sinh", 2, 1, "BB", 0, 30),
            mk("MT187",  "Nền móng công trình cấp thoát nước", 2, 2, "BB", 15, 30),
            mk("MT189",  "Mạng lưới cấp nước đô thị và nông thôn", 2, 2, "BB", 20, 20, "", "MT190"),
            mk("MT190",  "Đồ án mạng lưới cấp nước đô thị và nông thôn", 2, 2, "BB", 0, 60, "", "MT189"),
            mk("CN104",  "Vật liệu xây dựng", 2, 2, "BB", 30, 0),
            mk("CN123",  "Kết cấu bê-tông cơ sở", 2, 2, "BB", 20, 20),
            mk("KC354E", "Mô hình thông tin Xây dựng (BIM)", 2, 2, "BB", 20, 20),

            mk("MT181",  "Phương pháp tư duy hệ thống trong quản lý TNN", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            mk("MT179",  "Phương pháp phân tích cơ sở dữ liệu", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            mk("MT246",  "Cơ sở biến đổi khí hậu", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            mk("CN122",  "Bản đồ học và GIS", 2, 2, "TC", 15, 30, "", "", "TC_CSN_4"),
            mk("MT123E", "Năng lượng và môi trường", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            mk("MT421",  "Vi sinh môi trường", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            mk("MT116",  "Thống kê phép thí nghiệm - MT", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            mk("MT418E", "Phương pháp nghiên cứu khoa học tài nguyên và môi trường", 2, 2, "TC", 15, 30, "", "", "TC_CSN_4"),
            mk("MT101E", "Sinh thái học cơ bản", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            mk("MT550T", "Chu trình thủy văn và mô hình ứng dụng", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4")
        ];

        const cn = [
            mk("MT551",  "Thủy văn đô thị", 3, 2, "BB", 30, 0),
            mk("MT194",  "Mạng lưới thoát nước đô thị và nông thôn", 3, 2, "BB", 20, 20, "", "MT195"),
            mk("MT195",  "Đồ án mạng lưới thoát nước đô thị và nông thôn", 3, 2, "BB", 0, 60, "", "MT194"),
            mk("MT463",  "Xử lý nước cấp", 3, 2, "BB", 20, 20, "", "MT464"),
            mk("MT464",  "Đồ án xử lý nước cấp", 3, 2, "BB", 0, 60, "", "MT463"),
            mk("MT465",  "Xử lý nước thải đô thị, công nghiệp, và nông thôn", 3, 2, "BB", 20, 20, "", "MT466"),
            mk("MT466",  "Đồ án xử lý nước thải đô thị, công nghiệp, và nông thôn", 3, 2, "BB", 0, 60, "", "MT465"),
            mk("MT467",  "Thi công hệ thống cấp thoát nước", 3, 2, "BB", 20, 20, "", "MT468"),
            mk("MT468",  "Đồ án thi công hệ thống cấp thoát nước", 3, 2, "BB", 0, 60, "", "MT467"),
            mk("MT469",  "Vận hành và bảo trì hệ thống cấp thoát nước", 3, 2, "BB", 20, 20, "", "MT470"),
            mk("MT470",  "Thực tập vận hành và bảo trì hệ thống cấp thoát nước", 3, 2, "BB", 0, 60, "", "MT469"),
            mk("MT471",  "Quy hoạch và quản lý mạng lưới cấp nước", 3, 2, "BB", 20, 20, "", "MT472"),
            mk("MT472",  "Đồ án Quy hoạch và quản lý mạng lưới cấp nước", 3, 2, "BB", 0, 60, "", "MT471"),
            mk("MT487",  "Cấp thoát nước công trình dân dụng và công nghiệp", 3, 2, "BB", 30, 0, "", "MT488"),
            mk("MT488",  "Đồ án cấp thoát nước công trình dân dụng và công nghiệp", 3, 2, "BB", 0, 60, "", "MT487"),
            mk("MT489E", "Dự toán công trình cấp thoát nước", 3, 2, "BB", 0, 60),
            mk("MT475",  "Công trình thu và trạm bơm", 3, 2, "BB", 20, 20, "", "MT476"),
            mk("MT476",  "Đồ án công trình thu và trạm bơm", 3, 2, "BB", 0, 60, "", "MT475"),
            mk("MT477",  "Thực tập ngành nghề cấp thoát nước", 3, 2, "BB", 0, 60),

            /* Nhóm tự chọn chuyên ngành (8 TC) */
            mk("MT478",  "Máy thi công", 3, 2, "TC", 15, 30, "", "", "TC_CN_8"),
            mk("MT479",  "Tự động hóa trong cấp thoát nước", 3, 2, "TC", 15, 30, "", "", "TC_CN_8"),
            mk("KC243",  "Tổ chức thi công và an toàn lao động", 3, 3, "TC", 30, 30, "", "", "TC_CN_8"),
            mk("MT221",  "Quy hoạch phát triển vùng và đô thị", 3, 2, "TC", 20, 20, "", "", "TC_CN_8"),
            mk("MT474",  "Công nghệ thông tin trong quản lý hệ thống cấp thoát nước", 3, 2, "TC", 0, 60, "", "", "TC_CN_8"),
            mk("MT480",  "Ứng dụng viễn thám trong quy hoạch quản lý cấp thoát nước", 3, 2, "TC", 15, 30, "", "", "TC_CN_8"),
            mk("MT481",  "TT. Ứng dụng viễn thám trong quy hoạch quản lý cấp thoát nước", 3, 2, "TC", 0, 60, "", "", "TC_CN_8"),
            mk("MT276E", "Luật Tài nguyên nước", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("MT199E", "Anh văn chuyên ngành tài nguyên và môi trường", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("MT193",  "Kinh tế ngành Cấp thoát nước", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("MT286E", "Kiểm soát ô nhiễm nguồn nước", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),

            /* Nhóm tự chọn tốt nghiệp (15 TC) */
            mk("MT484E", "Báo cáo chuyên đề - CTN", 3, 2, "TC", 0, 60, "", "", "TC_CN_8"),
            mk("MT462",  "Hạ tầng xanh", 3, 2, "TC", 20, 20, "", "", "TC_CN_8"),
            mk("MT196",  "Giải pháp phi công trình cho cấp thoát nước bền vững", 3, 2, "TC", 20, 20, "", "", "TC_CN_8"),
            mk("MT490",  "Luận văn tốt nghiệp - CTN", 3, 15, "TC", 0, 450, "MIN_125", "", "TC_TN_15"),
            mk("MT486",  "Tiểu luận tốt nghiệp - CTN", 3, 6, "TC", 0, 180, "MIN_125", "", "TC_TN_15"),
            mk("MT411E", "Quản lý và kiểm soát chất lượng nước", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("MT412E", "Công trình trên hệ thống thủy lợi", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("MT342",  "Đánh giá tác động môi trường", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("MT415E", "Cải tạo hệ thống sông", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("MT117",  "Môi trường và quản lý tài nguyên thiên nhiên", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("CN335",  "Quy hoạch đô thị", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("MT294E", "Quản lý tổng hợp nguồn nước", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("CN514",  "Quản lý dự án xây dựng", 3, 3, "TC", 45, 0, "", "", "TC_TN_15")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* =====================================================================
       4. Ngành Quy hoạch vùng và đô thị (7580105) - K51 & K52: 161 TC
          Đại cương: 46 TC (BB 31, TC 15); Cơ sở ngành: 44 TC (BB 42, TC 2); Chuyên ngành: 71 TC (BB 48, TC 23).
       ===================================================================== */
    function buildQuyHoachVungVaDoThi(cohortNum) {
        const dc = [
            ...buildMtTntnDCCommon(cohortNum, "XH011"),
            mk("TN010",  "Xác suất thống kê", 1, 3, "BB", 45, 0),
            mk("TN013",  "Đại số tuyến tính", 1, 2, "BB", 30, 0),
            mk("MT100",  "Nhập môn quy hoạch vùng và đô thị", 1, 2, "BB", 30, 0)
        ];

        const cs = [
            mk("MT079",  "Địa chất và địa mạo", 2, 2, "BB", 20, 20),
            mk("MT092",  "Vật lý đô thị", 2, 2, "BB", 20, 20),
            mk("MT093",  "Trắc địa - bản đồ", 2, 3, "BB", 30, 30),
            mk("MT094",  "Kiến trúc đại cương", 2, 2, "BB", 30, 0),
            mk("MT095",  "Đánh giá đất đai", 2, 2, "BB", 15, 30),
            mk("MT096E", "Xã hội học đô thị", 2, 2, "BB", 30, 0),
            mk("MT097E", "Kinh tế học đô thị", 2, 2, "BB", 20, 20),
            mk("MT098",  "Đồ họa kiến trúc đại cương", 2, 2, "BB", 15, 30),
            mk("MT496",  "Hình họa vẽ kỹ thuật", 2, 3, "BB", 30, 30),
            mk("MT497",  "Bố cục không gian", 2, 2, "BB", 20, 20),
            mk("MT498",  "Kỹ thuật địa tin học", 2, 2, "BB", 15, 30),
            mk("MT499",  "Nguyên lý thiết kế công trình công cộng", 2, 2, "BB", 20, 20),
            mk("MT500E", "Pháp luật trong quản lý vùng và đô thị", 2, 3, "BB", 45, 0),
            mk("MT418",  "Phương pháp nghiên cứu khoa học tài nguyên và môi trường", 2, 2, "BB", 15, 30),
            mk("CN119",  "Nguyên lý quy hoạch", 2, 2, "BB", 20, 20),
            mk("MT086E", "Kinh tế tài nguyên đất đai và bất động sản", 2, 2, "BB", 30, 0),
            mk("KC198",  "Thống kê ứng dụng", 2, 2, "BB", 20, 20),
            mk("MT084",  "Hệ thống thông tin địa lý", 2, 3, "BB", 30, 30),
            mk("MT512E", "Môi trường và phát triển bền vững", 2, 2, "BB", 30, 0),

            mk("MT513E", "Anh văn chuyên ngành quy hoạch", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2A"),
            mk("XH019",  "Pháp văn chuyên môn - KH&CN", 2, 2, "TC", 30, 0, "FL003", "", "TC_CSN_2A")
        ];

        const cn = [
            mk("MT545",  "Quy hoạch tích hợp", 3, 2, "BB", 20, 20),
            mk("MT419",  "Quy hoạch sử dụng đất", 3, 3, "BB", 30, 30),
            mk("MT514",  "Quy hoạch đô thị", 3, 2, "BB", 20, 20),
            mk("MT515",  "Quy hoạch vùng và điểm dân cư", 3, 3, "BB", 30, 30),
            mk("CN374",  "Quy hoạch giao thông", 3, 2, "BB", 10, 25),
            mk("MT516",  "Quản lý và khai thác phát triển không gian đô thị", 3, 2, "BB", 20, 20),
            mk("MT517",  "Quản lý cơ sở hạ tầng đô thị", 3, 2, "BB", 20, 20),
            mk("MT518",  "Quản lý môi trường đô thị", 3, 2, "BB", 20, 20),
            mk("MT546",  "Tư vấn đầu tư dự án", 3, 3, "BB", 30, 30),
            mk("MT519",  "Kiến trúc cảnh quan", 3, 2, "BB", 30, 15),
            mk("MT520",  "Thiết kế đô thị", 3, 3, "BB", 60, 15),
            mk("MT521E", "Hệ thống công trình công cộng phục vụ đô thị", 3, 2, "BB", 20, 20),
            mk("MT522",  "Kinh tế vùng và đô thị", 3, 2, "BB", 20, 20),
            mk("MT523",  "Công nghệ không gian", 3, 2, "BB", 30, 15),
            mk("MT091",  "Phân tích dữ liệu không gian", 3, 2, "BB", 15, 30),
            mk("MT524",  "Mô hình hóa trong quy hoạch vùng và đô thị", 3, 2, "BB", 15, 30),
            mk("MT089",  "Khai thác và phát triển quỹ đất", 3, 2, "BB", 20, 20),
            mk("MT525",  "Đồ án 1: quy hoạch khu chức năng đô thị", 3, 2, "BB", 0, 60, "MIN_80"),
            mk("MT526",  "Đồ án 2: quy hoạch hạ tầng đô thị", 3, 2, "BB", 0, 60, "MT525"),
            mk("MT527",  "Đồ án 3: quy hoạch tổng hợp", 3, 2, "BB", 0, 60, "MT526"),
            mk("MT528",  "Thực tập rèn nghề - Quy hoạch vùng và đô thị", 3, 2, "BB", 0, 60, "MIN_100"),
            mk("MT529",  "Thực tập chuyên ngành - Quy hoạch vùng và đô thị", 3, 2, "BB", 0, 60, "MIN_100"),

            /* Nhóm tự chọn chuyên ngành (8 TC) */
            mk("MT530",  "Tin học ứng dụng Quy hoạch vùng và đô thị", 3, 2, "TC", 15, 30, "", "", "TC_CN_8"),
            mk("MT157E", "Nông nghiệp đô thị", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("MT531E", "Bảo tồn di sản", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("MT228",  "Quản lý và giảm nhẹ thiên tai", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("KC248",  "Công trình xanh", 3, 2, "TC", 25, 10, "", "", "TC_CN_8"),
            mk("MT532E", "Quy hoạch thích ứng biến đổi khí hậu", 3, 2, "TC", 20, 20, "", "", "TC_CN_8"),
            mk("MT533E", "Báo cáo chuyên đề - Quy hoạch vùng và đô thị", 3, 2, "TC", 15, 30, "", "", "TC_CN_8"),
            mk("MT547E", "Kỹ năng chuyên ngành quy hoạch vùng và đô thị", 3, 2, "TC", 20, 20, "", "", "TC_CN_8"),
            mk("MT548E", "Chính sách và quản lý nhà ở", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("MT549E", "Đô thị hóa và phát triển", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),

            /* Nhóm tự chọn tốt nghiệp (15 TC) */
            mk("MT511",  "Luận văn tốt nghiệp - QHV&ĐT", 3, 15, "TC", 0, 450, "MIN_125", "", "TC_TN_15"),
            mk("MT541",  "Tiểu luận tốt nghiệp - QHV&ĐT", 3, 6, "TC", 0, 180, "MIN_125", "", "TC_TN_15"),
            mk("MT534",  "Chuyên đề 1: Đô thị thông minh", 3, 2, "TC", 0, 60, "MIN_100", "", "TC_TN_15"),
            mk("MT535",  "Chuyên đề 2: Phát triển đô thị bền vững", 3, 2, "TC", 0, 60, "MIN_100", "", "TC_TN_15"),
            mk("MT536",  "Chuyên đề 3: Quản lý dự án", 3, 2, "TC", 0, 60, "MIN_100", "", "TC_TN_15"),
            mk("MT537",  "Chuyên đề 4: Công trình xanh đô thị", 3, 2, "TC", 0, 60, "MIN_100", "", "TC_TN_15"),
            mk("MT538",  "Chuyên đề 5: Quy hoạch tổng thể vùng và đô thị", 3, 3, "TC", 0, 90, "MIN_100", "", "TC_TN_15"),
            mk("MT539E", "Quản lý rủi ro trong quy hoạch và phát triển đô thị", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("MT540E", "Quản lý và phát triển có sự tham gia của cộng đồng", 3, 2, "TC", 30, 0, "", "", "TC_TN_15")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* =====================================================================
       5. Ngành Quản lý đất đai (7850103) - K51 & K52: 161 TC
          Đại cương: 48 TC (BB 33, TC 15); Cơ sở ngành: 35 TC (BB 33, TC 2); Chuyên ngành: 78 TC (BB 55, TC 23).
       ===================================================================== */
    function buildQuanLyDatDai(cohortNum) {
        const dc = [
            ...buildMtTntnDCCommon(cohortNum, "XH011"),
            mk("TN010",  "Xác suất thống kê", 1, 3, "BB", 45, 0),
            mk("KT101",  "Kinh tế vi mô 1", 1, 3, "BB", 45, 0),
            mk("MT080E", "Khoa học trái đất đại cương", 1, 2, "BB", 30, 0),
            mk("MT081",  "Nhập môn Quản lý đất đai", 1, 1, "BB", 15, 0)
        ];

        const cs = [
            mk("MT155",  "Trắc địa đại cương", 2, 3, "BB", 30, 30),
            mk("SP015",  "Địa chất đại cương", 2, 2, "BB", 15, 30),
            mk("CN004",  "Khí tượng thủy văn", 2, 2, "BB", 20, 20),
            mk("MT082",  "Tài nguyên đất đại cương", 2, 3, "BB", 30, 30),
            mk("NN508",  "Đánh giá đất", 2, 2, "BB", 15, 30, "", "MT082"),
            mk("NN288",  "Viễn thám đại cương", 2, 2, "BB", 20, 20),
            mk("MT083",  "Kỹ thuật bản đồ", 2, 3, "BB", 30, 30),
            mk("MT084",  "Hệ thống thông tin địa lý", 2, 3, "BB", 30, 30),
            mk("KL327",  "Luật đất đai", 2, 3, "BB", 45, 0, cohortNum === 51 ? "KL001E" : "KL010E"),
            mk("NN257E", "Lưu trữ và quản lý hồ sơ địa chính", 2, 2, "BB", 30, 0),
            mk("NN262",  "Kiểm kê và chỉnh lý biến động đất đai", 2, 2, "BB", 30, 0),
            mk("MT418",  "Phương pháp nghiên cứu khoa học tài nguyên và môi trường", 2, 2, "BB", 15, 30),
            mk("MT342",  "Đánh giá tác động môi trường", 2, 2, "BB", 30, 0),
            mk("MT157E", "Nông nghiệp đô thị", 2, 2, "BB", 30, 0),

            mk("MT199E", "Anh văn chuyên ngành tài nguyên và môi trường", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2A"),
            mk("XH019",  "Pháp văn chuyên môn - KH&CN", 2, 2, "TC", 30, 0, "FL003", "", "TC_CSN_2A")
        ];

        const cn = [
            mk("NN255",   "Quy hoạch và phát triển nông thôn", 3, 2, "BB", 30, 0),
            mk("MT419",   "Quy hoạch sử dụng đất", 3, 3, "BB", 30, 30, "", "NN508"),
            mk("MT158",   "Quản lý đô thị", 3, 2, "BB", 30, 0),
            mk("MT221",   "Quy hoạch phát triển vùng và đô thị", 3, 2, "BB", 20, 20, "MT419"),
            mk("NN176",   "Quản lý và khai thác tài nguyên đất đai", 3, 2, "BB", 30, 0, "", "MT082"),
            mk("MT197",   "Đo đạc địa chính", 3, 3, "BB", 15, 60, "MT155"),
            mk("MT085",   "Hệ thống thông tin đất đai", 3, 3, "BB", 15, 60),
            mk("NN259",   "Phân hạng và định giá đất", 3, 2, "BB", 15, 30, "", "NN508"),
            mk("NN299",   "Quản lý và phân tích thị trường bất động sản", 3, 3, "BB", 45, 0),
            mk("MT086E",  "Kinh tế tài nguyên đất đai và bất động sản", 3, 2, "BB", 30, 0),
            mk("KL423E",  "Pháp luật về thanh tra đất đai", 3, 2, "BB", 30, 0, "KL327"),
            mk("MT220",   "Quản lý nhà nước về đất đai", 3, 2, "BB", 30, 0),
            mk("MT087",   "Đăng ký đất đai", 3, 2, "BB", 15, 30),
            mk("MT088",   "Quy hoạch tổng thể kinh tế - xã hội", 3, 2, "BB", 20, 20),
            mk("MT089T",  "Khai thác và phát triển quỹ đất", 3, 2, "BB", 20, 20),
            mk("MT099",   "Mô hình hóa trong quản lý đất đai", 3, 3, "BB", 30, 30),
            mk("MT090",   "Thiết kế cảnh quan đô thị", 3, 2, "BB", 15, 30),
            mk("MT406",   "Kỹ thuật và ứng dụng UAV", 3, 2, "BB", 20, 20),
            mk("NN298",   "Viễn thám ứng dụng", 3, 2, "BB", 15, 30, "NN288"),
            mk("MT228",   "Quản lý và giảm nhẹ thiên tai", 3, 2, "BB", 30, 0),
            mk("MT091T",  "Phân tích dữ liệu không gian", 3, 2, "BB", 15, 30),
            mk("MT473",   "Chuyên đề 1 - Kỹ thuật công nghệ trong QLĐĐ", 3, 2, "BB", 0, 60, "MIN_100"),
            mk("MT482",   "Chuyên đề 2 - Quản lý nhà nước về đất đai", 3, 2, "BB", 0, 60, "MIN_100"),
            mk("MT483",   "Chuyên đề 3 - Quy hoạch và phát triển bền vững", 3, 2, "BB", 0, 60, "MIN_100"),
            mk("NN261",   "TT. Chuyên ngành - QLĐĐ", 3, 2, "BB", 0, 60),

            /* Nhóm tự chọn chuyên ngành 1 (4 TC) */
            mk("MT485",   "Phân tích số liệu tài nguyên đất", 3, 2, "TC", 15, 30, "", "", "TC_CN_4"),
            mk("MT404E",  "Báo cáo chuyên đề - QLĐĐ", 3, 2, "TC", 30, 0, "", "", "TC_CN_4"),
            mk("MT491",   "Trắc địa ảnh số", 3, 2, "TC", 15, 30, "", "", "TC_CN_4"),
            mk("NN491",   "Quan hệ đất - nước - cây trồng", 3, 2, "TC", 15, 30, "", "", "TC_CN_4"),
            mk("NN521",   "Phong thủy", 3, 2, "TC", 20, 20, "", "", "TC_CN_4"),

            /* Nhóm tự chọn chuyên ngành 2 (4 TC) */
            mk("MT492",   "Môi giới bất động sản", 3, 2, "TC", 15, 30, "", "", "TC_CN_4B"),
            mk("MT493",   "Chiến lược đầu tư và quản lý bất động sản", 3, 2, "TC", 15, 30, "", "", "TC_CN_4B"),
            mk("MT240",   "Phương pháp điều tra thông tin tài nguyên đất đai", 3, 2, "TC", 20, 20, "", "", "TC_CN_4B"),
            mk("MT225",   "Kỹ năng chuyên ngành", 3, 2, "TC", 20, 20, "", "", "TC_CN_4B"),
            mk("MT222ET", "Phát triển bền vững tài nguyên đất đai", 3, 2, "TC", 30, 0, "", "", "TC_CN_4B"),

            /* Nhóm tự chọn tốt nghiệp (15 TC) */
            mk("MT508",   "Luận văn tốt nghiệp - QLĐĐ", 3, 15, "TC", 0, 450, "MIN_125", "", "TC_TN_15"),
            mk("MT453",   "Tiểu luận tốt nghiệp - QLĐĐ", 3, 6, "TC", 0, 180, "MIN_125", "", "TC_TN_15"),
            mk("NN297",   "Hệ quản trị cơ sở dữ liệu địa chính", 3, 2, "TC", 15, 30, "", "", "TC_TN_15"),
            mk("MT261E",  "Chiến lược phát triển tài nguyên đất đai", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("MT263",   "Xử lý số liệu đo đạc", 3, 2, "TC", 15, 30, "MT197", "", "TC_TN_15"),
            mk("MT264",   "Quản lý công trình xây dựng đô thị", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("MT265E",  "Phân tích và Thiết kế HTTT địa chính", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("NN377E",  "Hệ thống canh tác", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("MT262E",  "Quản lý tổng hợp tài nguyên đất đai", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("MT231E",  "Phân tích sinh kế trong thay đổi sử dụng đất", 3, 2, "TC", 20, 20, "", "", "TC_TN_15"),
            mk("MT494E",  "Công nghệ số trong quản lý đất đai", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("MT495",   "Hệ thống thông tin bất động sản", 3, 3, "TC", 45, 0, "", "", "TC_TN_15")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* =====================================================================
       6. Ngành Quản lý Tài nguyên và Môi trường (7850101) - K51 & K52: 161 TC
          Đại cương: 45 TC (BB 30, TC 15); Cơ sở ngành: 44 TC (BB 34, TC 10); Chuyên ngành: 72 TC (BB 47, TC 25).
       ===================================================================== */
    function buildQuanLyTaiNguyenMoiTruong(cohortNum) {
        const dc = [
            ...buildMtTntnDCCommon(cohortNum, "XH011E"),
            mk("TN042",  "Sinh học đại cương", 1, 2, "BB", 30, 0),
            mk("TN043",  "TT. Sinh học đại cương", 1, 1, "BB", 0, 30, "", "TN042"),
            mk("TN023",  "Hóa phân tích đại cương", 1, 2, "BB", 30, 0),
            mk("TN024",  "TT. Hóa phân tích đại cương", 1, 1, "BB", 0, 30, "", "TN023")
        ];

        const cs = [
            mk("CN004",   "Khí tượng thủy văn", 2, 2, "BB", 20, 20),
            mk("MT101E",  "Sinh thái học cơ bản", 2, 2, "BB", 30, 0),
            mk("MT421",   "Vi sinh môi trường", 2, 2, "BB", 30, 0),
            mk("MT119ET", "Quan trắc môi trường", 2, 2, "BB", 30, 0),
            mk("MT446",   "TT. Quan trắc môi trường", 2, 2, "BB", 0, 60),
            mk("CN122",   "Bản đồ học và GIS", 2, 2, "BB", 15, 30),
            mk("MT309E",  "Quản lý chất lượng môi trường", 2, 2, "BB", 30, 0),
            mk("MT435",   "TT. Quản lý chất lượng môi trường", 2, 2, "BB", 0, 60),
            mk("MT150E",  "Hóa môi trường ứng dụng", 2, 2, "BB", 30, 0, "", "TN023"),
            mk("MT373",   "Kiểm soát ô nhiễm không khí và tiếng ồn", 2, 2, "BB", 15, 30),
            mk("MT182T",  "Mô hình hóa môi trường", 2, 2, "BB", 15, 30),
            mk("KT002T",  "Kinh tế tài nguyên môi trường", 2, 2, "BB", 30, 0),
            mk("MT103E",  "Luật và chính sách môi trường", 2, 2, "BB", 30, 0),
            mk("MT247",   "Cơ sở môi trường đất", 2, 2, "BB", 30, 0),
            mk("MT358",   "Quy hoạch môi trường", 2, 2, "BB", 30, 0),
            mk("MT418T",  "Phương pháp nghiên cứu khoa học tài nguyên và môi trường", 2, 2, "BB", 30, 0),
            mk("MT246T",  "Cơ sở Biến đổi khí hậu", 2, 2, "BB", 30, 0),

            /* Nhóm tự chọn cơ sở ngành 1 (4 TC) */
            mk("MT199E",  "Anh văn chuyên ngành tài nguyên và môi trường", 2, 2, "TC", 30, 0, "XH025", "", "TC_CSN_4"),
            mk("XH019",   "Pháp văn chuyên môn - KH&CN", 2, 2, "TC", 30, 0, "FL003", "", "TC_CSN_4"),
            mk("MT374",   "Kiểm toán môi trường", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),

            /* Nhóm tự chọn cơ sở ngành 2 (6 TC) */
            mk("MT444",   "Đồ họa chuyên ngành - QLMT", 2, 3, "TC", 30, 30, "", "", "TC_CSN_4"),
            mk("MT239",   "Chuyển hóa và lan truyền ô nhiễm", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("MT125E",  "Dân số, sức khỏe và môi trường", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("MT116T",  "Thống kê phép thí nghiệm - MT", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("MT286E",  "Kiểm soát ô nhiễm nguồn nước", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("MT217",   "Định giá giá trị dịch vụ hệ sinh thái rừng", 2, 2, "TC", 20, 20, "", "", "TC_CSN_6")
        ];

        const cn = [
            mk("MT145",   "Quản lý tài nguyên đất đai", 3, 2, "BB", 30, 0),
            mk("MT146",   "Quản lý tài nguyên rừng", 3, 2, "BB", 30, 0),
            mk("MT340E",  "Quản lý tài nguyên nước", 3, 2, "BB", 30, 0),
            mk("MT346T",  "Quản lý và xử lý chất thải độc hại", 3, 2, "BB", 30, 0),
            mk("MT165E",  "Quản lý và sử dụng tiết kiệm năng lượng", 3, 2, "BB", 30, 0),
            mk("MT323E",  "Quản lý môi trường đô thị và khu công nghiệp", 3, 2, "BB", 30, 0),
            mk("MT366E",  "Quản lý môi trường nông nghiệp", 3, 2, "BB", 30, 0),
            mk("MT316",   "Quản lý môi trường và tài nguyên biển", 3, 2, "BB", 30, 0),
            mk("MT367",   "Phương pháp xử lý nước thải", 3, 3, "BB", 45, 0),
            mk("MT350",   "Quản lý và xử lý chất thải rắn", 3, 2, "BB", 30, 0),
            mk("MT436",   "TT. Quản lý và xử lý chất thải", 3, 2, "BB", 0, 60),
            mk("MT342",   "Đánh giá tác động môi trường", 3, 2, "BB", 30, 0),
            mk("MT447",   "TT. Đánh giá tác động môi trường", 3, 2, "BB", 0, 60),
            mk("MT334",   "Quản lý tài nguyên trên cơ sở phát triển cộng đồng", 3, 2, "BB", 15, 30),
            mk("MT441",   "TT. Giáo trình quản lý tài nguyên và môi trường", 3, 3, "BB", 0, 90),
            mk("MT457",   "Thực tập ngành nghề - QLMT", 3, 3, "BB", 0, 90),
            mk("MT362",   "Ứng dụng GIS trong quản lý môi trường", 3, 2, "BB", 30, 0, "", "CN122"),
            mk("MT245T",  "An toàn, sức khỏe và môi trường", 3, 2, "BB", 30, 0),
            mk("MT405",   "Báo cáo chuyên đề - QLMT", 3, 2, "BB", 0, 60),
            mk("MT311",   "Quản lý môi trường", 3, 2, "BB", 30, 0),
            mk("MT312",   "Bảo tồn đa dạng sinh học", 3, 2, "BB", 30, 0),
            mk("MT372",   "Tài nguyên và môi trường lưu vực sông Mekong", 3, 2, "BB", 15, 30),

            /* Nhóm tự chọn chuyên ngành 1 (6 TC) */
            mk("MT248",   "Công nghệ sinh học trong môi trường", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("MT330",   "Ô nhiễm đất và kỹ thuật phục hồi", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("NN298",   "Viễn thám ứng dụng", 3, 2, "TC", 15, 30, "", "CN122", "TC_CN_6"),
            mk("MT118E",  "Kỹ thuật truyền thông môi trường", 3, 2, "TC", 20, 20, "", "", "TC_CN_6"),
            mk("MT384E",  "Kinh tế chất thải", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("MT231",   "Phân tích sinh kế trong thay đổi sử dụng đất", 3, 2, "TC", 20, 20, "", "", "TC_CN_6"),

            /* Nhóm tự chọn chuyên ngành 2 (4 TC) */
            mk("MT123ET", "Năng lượng và môi trường", 3, 2, "TC", 30, 0, "", "", "TC_CN_4"),
            mk("MT361",   "Quản lý và tái sử dụng chất thải hữu cơ", 3, 2, "TC", 30, 0, "", "", "TC_CN_4"),
            mk("MT228",   "Quản lý và giảm nhẹ thiên tai", 3, 2, "TC", 30, 0, "", "", "TC_CN_4"),
            mk("MT105",   "Địa chất môi trường", 3, 2, "TC", 30, 0, "", "", "TC_CN_4"),
            mk("MT240",   "Phương pháp điều tra thông tin tài nguyên đất đai", 3, 2, "TC", 20, 20, "", "", "TC_CN_4"),

            /* Nhóm tự chọn tốt nghiệp (15 TC) */
            mk("MT509",   "Luận văn tốt nghiệp - QLMT", 3, 15, "TC", 0, 450, "MIN_125", "", "TC_TN_15"),
            mk("MT454",   "Tiểu luận tốt nghiệp - QLMT", 3, 6, "TC", 0, 180, "MIN_125", "", "TC_TN_15"),
            mk("MT303E",  "Sinh vật chỉ thị môi trường", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("MT319E",  "Phát triển bền vững", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("MT328",   "Đánh giá chất lượng đất, nước, không khí", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("MT357",   "Công nghệ sạch", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("MT324",   "Quản lý đất ngập nước", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("MT252",   "Sinh thái đô thị", 3, 2, "TC", 15, 30, "", "", "TC_TN_15"),
            mk("MT221",   "Quy hoạch phát triển vùng và đô thị", 3, 2, "TC", 20, 20, "", "", "TC_TN_15"),
            mk("MT317",   "Quản lý hệ thống thủy lợi và môi trường", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("MT200",   "Kỹ thuật xử lý nước cấp", 3, 3, "TC", 45, 0, "", "", "TC_TN_15"),
            mk("MT198",   "Tin học trong kỹ thuật môi trường", 3, 3, "TC", 30, 30, "", "", "TC_TN_15"),
            mk("MT251",   "Công nghệ sinh thái", 3, 2, "TC", 20, 20, "", "", "TC_TN_15"),
            mk("MT426",   "Thực tập phân tích và đánh giá chất lượng môi trường đất", 3, 2, "TC", 0, 60, "", "", "TC_TN_15"),
            mk("MT427",   "Thực tập phân tích và đánh giá chất lượng môi trường nước", 3, 2, "TC", 0, 60, "", "", "TC_TN_15")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* =====================================================================
       ĐĂNG KÝ ĐƠN VỊ: KHOA MÔI TRƯỜNG VÀ TÀI NGUYÊN THIÊN NHIÊN (K51 - K52)
       ===================================================================== */
    CTDT.registerUnit({
        name: "Khoa Môi trường và Tài nguyên thiên nhiên",

        cohorts: {
            K51: { majors: MAJORS_MT_TNTN },
            K52: { majors: MAJORS_MT_TNTN }
        },

        curricula: {
            "7440301": { cohorts: ["K51", "K52"], build: buildKhoaHocMoiTruong },
            "7520320": { cohorts: ["K51", "K52"], build: buildKyThuatMoiTruong },
            "7580213": { cohorts: ["K51", "K52"], build: buildKyThuatCapThoatNuoc },
            "7850105": { cohorts: ["K51", "K52"], build: buildQuyHoachVungVaDoThi },
            "7850103": { cohorts: ["K51", "K52"], build: buildQuanLyDatDai },
            "7850101": { cohorts: ["K51", "K52"], build: buildQuanLyTaiNguyenMoiTruong }
        },

        curriculumOfMajor: {
            "7440301": "7440301", // Khoa học môi trường
            "7520320": "7520320", // Kỹ thuật Môi trường
            "7580213": "7580213", // Kỹ thuật cấp thoát nước
            "7850105": "7850105", // Quy hoạch vùng và đô thị
            "7850103": "7850103", // Quản lý đất đai
            "7850101": "7850101"  // Quản lý Tài nguyên và Môi trường
        }
    });
})();