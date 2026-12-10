/* =====================================================================
   CHƯƠNG TRÌNH ĐÀO TẠO — KHOA LUẬT (K51 & K52)
   - K51: Ban hành theo Quyết định số 3922/QĐ-ĐHCT ngày 15/8/2025
   - K52: Ban hành theo Quyết định số 3268/QĐ-ĐHCT ngày 23/6/2026
   ===================================================================== */
(function () {
    const { mk, generalEducation } = CTDT;

    const MAJORS_LUAT_K51 = [
        {
            group: "Chương trình đại trà",
            items: [
                { code: "7380101", name: "Luật - Chuyên ngành Luật hành chính" },
                { code: "7380101H", name: "Luật - Chuyên ngành Luật hành chính - học tại Cơ sở Hậu Giang" },
                { code: "7380101S", name: "Luật - Chuyên ngành Luật hành chính - học tại Cơ sở Sóc Trăng" },
                { code: "7380103", name: "Luật dân sự và tố tụng dân sự" },
                { code: "7380107", name: "Luật Kinh tế" },
            ]
        }
    ];

    const MAJORS_LUAT_K52 = [
        {
            group: "Chương trình đại trà",
            items: [
                { code: "7380101",    name: "Luật" },
                { code: "7380101H", name: "Luật - học tại Cơ sở Hậu Giang" },
                { code: "7380101S", name: "Luật - học tại Cơ sở Sóc Trăng" },
                { code: "7380103",    name: "Luật dân sự và tố tụng dân sự" },
                { code: "7380107",    name: "Luật Kinh tế" },
            ]
        }
    ];

    /* Helper chung cho khối Đại cương nhóm Luật (24 TC BB + 13 TC GDTC/NN = 37 TC, chưa tính 6 TC TC_DC_6) - K51 */
    function buildLuatDCBaseK51(cohortNum) {
        return [
            mk("QP010E", "Giáo dục quốc phòng và An ninh 1 (*)", 1, 2, "BB", 37, 8, "Bố trí theo nhóm ngành", "", "", true),
            mk("QP011E", "Giáo dục quốc phòng và An ninh 2 (*)", 1, 2, "BB", 22, 8, "Bố trí theo nhóm ngành", "", "", true),
            mk("QP012",  "Giáo dục quốc phòng và An ninh 3 (*)", 1, 2, "BB", 24, 21, "Bố trí theo nhóm ngành", "", "", true),
            mk("QP013",  "Giáo dục quốc phòng và An ninh 4 (*)", 1, 2, "BB", 4, 56, "Bố trí theo nhóm ngành", "", "", true),
            ...generalEducation(cohortNum).filter(c => c.capGroup === "GDTC_3"),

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
            mk("KL051",  "Quyền con người", 1, 2, "BB", 30, 0)
        ];
    }

    /* =====================================================================
       I. KHÓA 51 (QĐ 3922/QĐ-ĐHCT ngày 15/8/2025)
       ===================================================================== */

    /* ---------- K51 - 1. Ngành Luật - CN Luật hành chính (7380101): 141 TC ----------
       Đại cương: 43 TC (BB 24, TC 19); Cơ sở ngành: 38 TC (BB 36, TC 2); Chuyên ngành: 60 TC (BB 40, TC 20). */
    function buildLuatK51(cohortNum) {
        const dc = [
            ...buildLuatDCBaseK51(cohortNum),
            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("XH011",  "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("KL233E", "Học thuyết pháp lý", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC_6"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC_6")
        ];

        const cs = [
            mk("KL101",  "Lý luận nhà nước và pháp luật 1", 2, 2, "BB", 30, 0),
            mk("KL102",  "Lý luận nhà nước và pháp luật 2", 2, 2, "BB", 30, 0, "KL101"),
            mk("KL301",  "Luật hiến pháp 1", 2, 2, "BB", 30, 0),
            mk("KL302",  "Luật hiến pháp 2", 2, 2, "BB", 30, 0, "KL301"),
            mk("KL113E", "Lịch sử nhà nước và pháp luật", 2, 2, "BB", 30, 0),
            mk("KL105",  "Luật so sánh", 2, 2, "BB", 30, 0, "KL102"),
            mk("KL115",  "Phương pháp nghiên cứu khoa học - Luật", 2, 2, "BB", 30, 0, "KL102"),
            mk("KL118",  "Luật hình sự phần chung", 2, 2, "BB", 30, 0),
            mk("KL119",  "Luật hình sự phần riêng", 2, 2, "BB", 30, 0, "KL118"),
            mk("KL231",  "Luật dân sự: Chủ thể, tài sản, quyền sở hữu và quyền thừa kế", 2, 2, "BB", 30, 0),
            mk("KL133",  "Luật dân sự: Nghĩa vụ dân sự", 2, 2, "BB", 30, 0, "KL231"),
            mk("KL131",  "Pháp luật thương mại 1", 2, 2, "BB", 30, 0, "KL302"),
            mk("KL132",  "Pháp luật thương mại 2", 2, 2, "BB", 30, 0, "KL131"),
            mk("KL122",  "Luật hôn nhân và gia đình", 2, 2, "BB", 30, 0, "KL231"),
            mk("KL123",  "Luật lao động", 2, 3, "BB", 45, 0),
            mk("KL124",  "Luật tài chính nhà nước", 2, 3, "BB", 45, 0, "KL131"),
            mk("KL114",  "Soạn thảo văn bản pháp luật", 2, 2, "BB", 30, 0),

            /* Tự chọn cơ sở ngành (2 TC) */
            mk("KL116",  "Thuật ngữ pháp lý - Tiếng Anh", 2, 2, "TC", 30, 0, "XH025", "", "TC_CSN_2A"),
            mk("KL117",  "Thuật ngữ pháp lý - Tiếng Pháp", 2, 2, "TC", 30, 0, "FL003", "", "TC_CSN_2A")
        ];

        const cn = [
            mk("KL303",  "Luật hành chính 1", 3, 2, "BB", 30, 0, "KL102"),
            mk("KL304",  "Luật hành chính 2", 3, 2, "BB", 30, 0, "KL303"),
            mk("KL210",  "Pháp luật về quy hoạch và giải phóng mặt bằng", 3, 2, "BB", 30, 0, "KL327"),
            mk("KL353",  "Pháp luật về khiếu nại và khiếu kiện hành chính", 3, 2, "BB", 30, 0, "KL302"),
            mk("KL365",  "Pháp luật về thanh tra", 3, 2, "BB", 30, 0, "KL304"),
            mk("KL371",  "Luật tố tụng hình sự", 3, 2, "BB", 30, 0, "KL119"),
            mk("KL227",  "Pháp luật tố tụng dân sự", 3, 3, "BB", 30, 30, "KL133"),
            mk("KL327",  "Luật đất đai", 3, 3, "BB", 45, 0, "KL302"),
            mk("KL328",  "Luật môi trường", 3, 2, "BB", 30, 0),
            mk("KL375",  "Công pháp quốc tế", 3, 3, "BB", 45, 0, "KL302"),
            mk("KL376",  "Tư pháp quốc tế", 3, 3, "BB", 45, 0, "KL302"),
            mk("KL377",  "Pháp luật về xây dựng", 3, 2, "BB", 30, 0, "KL327"),
            mk("KL383",  "Quản lý nhà nước về hộ tịch", 3, 2, "BB", 30, 0, "KL302"),
            mk("KL385",  "Thủ tục hành chính về nhà đất", 3, 2, "BB", 30, 0, "KL327"),
            mk("KL335",  "Pháp luật về sở hữu trí tuệ", 3, 2, "BB", 30, 0, "KL302"),
            mk("KL404",  "Luật hợp đồng thông dụng", 3, 2, "BB", 30, 0, "KL302"),
            mk("KL386",  "Pháp luật về nhà ở", 3, 2, "BB", 30, 0, "KL327"),
            mk("KL378",  "Luật hành chính 3", 3, 2, "BB", 30, 0, "KL304"),

            /* Nhóm tự chọn chuyên ngành 1 (10 TC) */
            mk("KL380E", "Luật an sinh xã hội", 3, 2, "TC", 30, 0, "", "", "TC_CN_10"),
            mk("KL211E", "Luật hiến pháp nước ngoài", 3, 2, "TC", 30, 0, "KL302", "", "TC_CN_10"),
            mk("KL212E", "Luật hành chính các nước", 3, 2, "TC", 30, 0, "KL304", "", "TC_CN_10"),
            mk("KL229E", "Luật hiến pháp chuyên sâu", 3, 2, "TC", 30, 0, "KL302", "", "TC_CN_10"),
            mk("KL333",  "Luật thương mại quốc tế", 3, 2, "TC", 30, 0, "", "KL376", "TC_CN_10"),
            mk("KL406",  "Thực hành nghề Luật", 3, 2, "TC", 12, 36, "MIN_70", "", "TC_CN_10"),
            mk("KL344",  "Bảo đảm nghĩa vụ", 3, 2, "TC", 30, 0, "KL302", "", "TC_CN_10"),
            mk("KL420E", "Pháp luật về giá đất", 3, 2, "TC", 30, 0, "KL327", "", "TC_CN_10"),

            /* Nhóm tự chọn tốt nghiệp (10 TC) */
            mk("KL370",  "Luận văn tốt nghiệp - Luật", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("KL411",  "Tiểu luận tốt nghiệp - Luật", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),
            mk("KL431",  "Thực tập tốt nghiệp", 3, 2, "TC", 0, 60, "MIN_105", "KL411", "TC_TN"),
            mk("KL418E", "Quản lý nhà nước về đô thị và nông thôn", 3, 2, "TC", 30, 0, "KL303", "", "TC_TN"),
            mk("KL419",  "Kỹ thuật soạn thảo văn bản hành chính", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KL397",  "Nghiệp vụ tòa án", 3, 2, "TC", 0, 60, "MIN_105", "", "TC_TN"),
            mk("KL382E", "Tổ chức công sở và nhân sự hành chính", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KL421E", "Các hoạt động hành chính tư pháp", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KL422E", "Xử phạt vi phạm hành chính trong một số lĩnh vực", 3, 2, "TC", 30, 0, "KL304", "", "TC_TN"),
            mk("KL423E", "Pháp luật về thanh tra đất đai", 3, 2, "TC", 30, 0, "KL327", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* ---------- K51 - 2. Ngành Luật dân sự và tố tụng dân sự (7380103): 141 TC ----------
       Đại cương: 43 TC (BB 24, TC 19); Cơ sở ngành: 41 TC (BB 37, TC 4); Chuyên ngành: 57 TC (BB 39, TC 18). */
    function buildLuatDanSuK51(cohortNum) {
        const dc = [
            ...buildLuatDCBaseK51(cohortNum),
            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC_6"),
            mk("XH011",  "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC_6"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_6")
        ];

        const cs = [
            mk("KL101",  "Lý luận Nhà nước và pháp luật 1", 2, 2, "BB", 30, 0),
            mk("KL102",  "Lý luận Nhà nước và pháp luật 2", 2, 2, "BB", 30, 0, "KL101"),
            mk("KL301",  "Luật Hiến pháp 1", 2, 2, "BB", 30, 0),
            mk("KL302",  "Luật Hiến pháp 2", 2, 2, "BB", 30, 0, "KL301"),

            /* Nhóm tự chọn cơ sở ngành 1 (2 TC) */
            mk("KL105",  "Luật so sánh", 2, 2, "TC", 30, 0, "KL102", "", "TC_CSN_2A"),
            mk("KL113E", "Lịch sử nhà nước và pháp luật", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2A"),

            mk("KL115",  "Phương pháp nghiên cứu khoa học - Luật", 2, 2, "BB", 30, 0, "KL102"),
            mk("KL127E", "Luật hành chính", 2, 3, "BB", 45, 0, "", "KL102"),
            mk("KL130",  "Luật dân sự: lý luận chung về luật dân sự", 2, 2, "BB", 30, 0),
            mk("KL131",  "Pháp luật thương mại 1", 2, 2, "BB", 30, 0, "KL302"),
            mk("KL132",  "Pháp luật thương mại 2", 2, 2, "BB", 30, 0, "KL131"),
            mk("KL123",  "Luật lao động", 2, 3, "BB", 45, 0),
            mk("KL124",  "Luật tài chính nhà nước", 2, 3, "BB", 45, 0, "KL131"),
            mk("KL327",  "Luật đất đai", 2, 3, "BB", 45, 0, "KL302"),
            mk("KL375",  "Công pháp quốc tế", 2, 3, "BB", 45, 0, "KL302"),
            mk("KL114",  "Soạn thảo văn bản pháp luật", 2, 2, "BB", 30, 0),
            mk("KL328",  "Luật môi trường", 2, 2, "BB", 30, 0),
            mk("KL210",  "Pháp luật về quy hoạch và giải phóng mặt bằng", 2, 2, "BB", 30, 0, "KL327"),

            /* Nhóm tự chọn cơ sở ngành 2 (2 TC) */
            mk("KL116",  "Thuật ngữ pháp lý - Tiếng Anh", 2, 2, "TC", 30, 0, "XH025", "", "TC_CSN_2B"),
            mk("KL117",  "Thuật ngữ pháp lý - Tiếng Pháp", 2, 2, "TC", 30, 0, "FL003", "", "TC_CSN_2B")
        ];

        const cn = [
            mk("KL224",  "Luật dân sự: Tài sản, quyền sở hữu và quyền thừa kế", 3, 3, "BB", 45, 0, "KL130"),
            mk("KL204",  "Luật dân sự: Nghĩa vụ dân sự và hợp đồng dân sự", 3, 3, "BB", 45, 0, "", "KL224"),
            mk("KL140E", "Pháp luật về bảo đảm thực hiện nghĩa vụ", 3, 2, "BB", 30, 0, "KL302"),
            mk("KL207",  "Pháp luật về quan hệ hôn nhân và quan hệ gia đình", 3, 3, "BB", 45, 0, "", "KL224"),
            mk("KL222",  "Luật hình sự: Những vấn đề lý luận về tội phạm", 3, 2, "BB", 30, 0),
            mk("KL223",  "Luật hình sự: Những vấn đề lý luận về hình phạt", 3, 2, "BB", 30, 0, "KL222"),
            mk("KL203",  "Luật hình sự: Định tội và định khung hình phạt", 3, 3, "BB", 45, 0, "KL223"),
            mk("KL226",  "Những vấn đề lý luận chung về luật tố tụng dân sự", 3, 2, "BB", 30, 0, "", "KL204"),
            mk("KL206",  "Trình tự, thủ tục giải quyết vụ việc dân sự", 3, 3, "BB", 45, 0, "KL226"),
            mk("KL237",  "Luật Tố tụng hình sự", 3, 3, "BB", 45, 0, "", "KL203"),
            mk("KL238",  "Thực hành Luật Tố tụng hình sự", 3, 3, "BB", 0, 90, "KL226"),
            mk("KL335",  "Pháp luật về sở hữu trí tuệ", 3, 2, "BB", 30, 0, "KL302"),
            mk("KL137",  "Pháp luật về hợp đồng thông dụng", 3, 2, "BB", 30, 0, "KL302"),
            mk("KL141",  "Pháp luật về thi hành án dân sự", 3, 2, "BB", 15, 30, "KL206"),
            mk("KL376",  "Tư pháp quốc tế", 3, 3, "BB", 45, 0, "KL302"),
            mk("KL142",  "Kỹ năng giải quyết vụ việc dân sự", 3, 2, "BB", 0, 60, "KL226"),

            /* Nhóm tự chọn chuyên ngành 1 (8 TC) */
            mk("KL233E", "Học thuyết pháp lý", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("KL143",  "Luật Dân sự các nước", 3, 2, "TC", 30, 0, "KL204", "", "TC_CN_8"),
            mk("KL380E", "Luật an sinh xã hội", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("KL333",  "Luật thương mại quốc tế", 3, 2, "TC", 30, 0, "", "KL376", "TC_CN_8"),
            mk("KL108E", "Luật dân sự La Mã", 3, 2, "TC", 30, 0, "KL130", "", "TC_CN_8"),
            mk("KL406",  "Thực hành nghề luật", 3, 2, "TC", 12, 36, "MIN_70", "", "TC_CN_8"),
            mk("KL353",  "Pháp luật về khiếu nại và khiếu kiện hành chính", 3, 2, "TC", 30, 0, "KL302", "", "TC_CN_8"),
            mk("KL139E", "Pháp luật về bất động sản", 3, 2, "TC", 30, 0, "KL224", "", "TC_CN_8"),
            mk("KL138E", "Pháp luật về trách nhiệm dân sự", 3, 2, "TC", 30, 0, "KL204", "", "TC_CN_8"),
            mk("KL428E", "Pháp luật về kinh doanh bảo hiểm", 3, 2, "TC", 30, 0, "KL302", "", "TC_CN_8"),
            mk("KL396",  "Pháp luật về thương mại điện tử", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),

            /* Nhóm tự chọn tốt nghiệp (10 TC) */
            mk("KL370",  "Luận văn tốt nghiệp - Luật", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("KL411",  "Tiểu luận tốt nghiệp - Luật", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),
            mk("KL412",  "Chuyên đề luật hình sự và tố tụng hình sự", 3, 2, "TC", 10, 40, "MIN_105", "", "TC_TN"),
            mk("KL413E", "Chuyên đề luật dân sự và tố tụng dân sự", 3, 2, "TC", 30, 0, "MIN_105", "", "TC_TN"),
            mk("KL414E", "Chuyên đề luật thương mại và tố tụng thương mại", 3, 2, "TC", 30, 0, "MIN_105", "", "TC_TN"),
            mk("KL415E", "Chuyên đề luật hành chính và tố tụng hành chính", 3, 2, "TC", 30, 0, "MIN_105", "", "TC_TN"),
            mk("KL416E", "Chuyên đề luật sở hữu trí tuệ và chuyển giao công nghệ", 3, 2, "TC", 30, 0, "MIN_105", "", "TC_TN"),
            mk("KL397",  "Nghiệp vụ tòa án", 3, 2, "TC", 0, 60, "MIN_105", "", "TC_TN"),
            mk("KL417E", "Pháp luật về bảo vệ quyền lợi người tiêu dùng", 3, 2, "TC", 30, 0, "KL204", "", "TC_TN"),
            mk("KL198",  "Đạo đức nghề luật", 3, 2, "TC", 16, 28, "", "", "TC_TN"),
            mk("KL401",  "Tội phạm học", 3, 2, "TC", 30, 0, "KL222", "", "TC_TN"),
            mk("KL431",  "Thực tập tốt nghiệp", 3, 2, "TC", 0, 60, "MIN_105", "KL411", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* ---------- K51 - 3. Ngành Luật Kinh tế (7380107): 141 TC ----------
       Đại cương: 43 TC (BB 24, TC 19); Cơ sở ngành: 40 TC (BB 38, TC 2); Chuyên ngành: 58 TC (BB 40, TC 18). */
    function buildLuatKinhTeK51(cohortNum) {
        const dc = [
            ...buildLuatDCBaseK51(cohortNum),
            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("KN001",  "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC_6"),
            mk("XH011",  "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("KN002",  "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC_6"),
            mk("KL233E", "Học thuyết pháp lý", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("KL113E", "Lịch sử nhà nước và Pháp luật", 1, 2, "TC", 30, 0, "", "", "TC_DC_6")
        ];

        const cs = [
            mk("KL101",  "Lý luận Nhà nước và pháp luật 1", 2, 2, "BB", 30, 0),
            mk("KL102",  "Lý luận Nhà nước và pháp luật 2", 2, 2, "BB", 30, 0, "KL101"),
            mk("KL301",  "Luật hiến pháp 1", 2, 2, "BB", 30, 0),
            mk("KL302",  "Luật hiến pháp 2", 2, 2, "BB", 30, 0, "KL301"),
            mk("KL210",  "Pháp luật về quy hoạch và giải phóng mặt bằng", 2, 2, "BB", 30, 0, "KL327"),
            mk("KL105",  "Luật so sánh", 2, 2, "BB", 30, 0, "KL102"),
            mk("KL115",  "Phương pháp nghiên cứu khoa học - Luật", 2, 2, "BB", 30, 0, "KL102"),
            mk("KL127",  "Luật hành chính", 2, 3, "BB", 45, 0, "KL102"),
            mk("KL122",  "Luật hôn nhân và gia đình", 2, 2, "BB", 30, 0, "KL231"),
            mk("KL118",  "Luật hình sự phần chung", 2, 2, "BB", 30, 0),
            mk("KL119",  "Luật hình sự phần riêng", 2, 2, "BB", 30, 0, "KL118"),
            mk("KL371",  "Luật tố tụng hình sự", 2, 2, "BB", 30, 0, "KL119"),
            mk("KL231",  "Luật dân sự: Chủ thể, tài sản, quyền sở hữu và quyền thừa kế", 2, 2, "BB", 30, 0),
            mk("KL133",  "Luật dân sự: Nghĩa vụ dân sự", 2, 2, "BB", 30, 0, "KL231"),
            mk("KL375",  "Công pháp quốc tế", 2, 3, "BB", 45, 0, "KL302"),
            mk("KL327",  "Luật đất đai", 2, 3, "BB", 45, 0, "KL302"),
            mk("KL213",  "Luật môi trường", 2, 3, "BB", 45, 0),

            /* Tự chọn cơ sở ngành (2 TC) */
            mk("KL116",  "Thuật ngữ pháp lý - Tiếng Anh", 2, 2, "TC", 30, 0, "XH025", "", "TC_CSN_2A"),
            mk("KL117",  "Thuật ngữ pháp lý - Tiếng Pháp", 2, 2, "TC", 30, 0, "FL003", "", "TC_CSN_2A")
        ];

        const cn = [
            mk("KL214",  "Pháp luật về thương nhân", 3, 3, "BB", 45, 0, "", "KL231"),
            mk("KL215",  "Luật thương mại", 3, 3, "BB", 45, 0, "KL214"),
            mk("KL230",  "Luật tố tụng thương mại và phá sản", 3, 3, "BB", 45, 0, "KL215"),
            mk("KL384",  "Luật về kinh doanh bất động sản", 3, 2, "BB", 30, 0, "KL327", "KL215"),
            mk("KL331",  "Tư pháp quốc tế 1", 3, 2, "BB", 30, 0, "", "KL231"),
            mk("KL332",  "Tư pháp quốc tế 2", 3, 2, "BB", 30, 0, "KL331"),
            mk("KL232",  "Luật thương mại quốc tế tư", 3, 3, "BB", 45, 0, "KL331"),
            mk("KL393",  "Pháp luật về đầu tư", 3, 2, "BB", 30, 0, "KL214"),
            mk("KL322",  "Luật lao động 1", 3, 2, "BB", 30, 0),
            mk("KL218",  "Luật lao động 2", 3, 2, "BB", 30, 0, "KL322"),
            mk("KL228E", "Luật ngân sách nhà nước", 3, 2, "BB", 30, 0, "KL302, KL127"),
            mk("KL219",  "Luật thuế", 3, 3, "BB", 45, 0, "KL214, KL228E"),
            mk("KL388E", "Luật ngân hàng", 3, 2, "BB", 30, 0, "KL214"),
            mk("KL335",  "Pháp luật về sở hữu trí tuệ", 3, 2, "BB", 30, 0, "KL302"),
            mk("KL235",  "Pháp luật về cạnh tranh và bảo vệ quyền lợi người tiêu dùng", 3, 3, "BB", 45, 0, "KL215"),
            mk("KL396",  "Pháp luật về thương mại điện tử", 3, 2, "BB", 30, 0, "KL215"),
            mk("KL374",  "Luật tố tụng dân sự", 3, 2, "BB", 30, 0, "KL133"),

            /* Nhóm tự chọn chuyên ngành 1 (8 TC) */
            mk("KL391E", "Pháp luật về chứng khoán và thị trường chứng khoán", 3, 2, "TC", 30, 0, "KL214", "", "TC_CN_8"),
            mk("KL392E", "Pháp luật về hoạt động xuất nhập khẩu", 3, 2, "TC", 30, 0, "KL215", "", "TC_CN_8"),
            mk("KL427",  "Pháp luật về hợp đồng trong thương mại", 3, 2, "TC", 30, 0, "", "KL215", "TC_CN_8"),
            mk("KL428E", "Pháp luật về kinh doanh bảo hiểm", 3, 2, "TC", 30, 0, "", "KL215", "TC_CN_8"),
            mk("KL406",  "Thực hành nghề Luật", 3, 2, "TC", 12, 36, "MIN_70", "", "TC_CN_8"),
            mk("KL217E", "Luật thương mại quốc tế công", 3, 2, "TC", 30, 0, "KL375", "", "TC_CN_8"),
            mk("KL236E", "Pháp luật về khiếu nại và khiếu kiện", 3, 2, "TC", 30, 0, "KL127", "", "TC_CN_8"),
            mk("KL221",  "Kỹ thuật soạn thảo hợp đồng thương mại", 3, 2, "TC", 30, 0, "KL215", "KL427", "TC_CN_8"),

            /* Nhóm tự chọn tốt nghiệp (10 TC) */
            mk("KL370",  "Luận văn tốt nghiệp - Luật", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("KL411",  "Tiểu luận tốt nghiệp - Luật", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),
            mk("KL424E", "Luật thương mại chuyên sâu", 3, 4, "TC", 60, 0, "KL230", "", "TC_TN"),
            mk("KL344E", "Bảo đảm nghĩa vụ", 3, 2, "TC", 30, 0, "KL302", "", "TC_TN"),
            mk("KL425E", "Pháp luật về các hiệp định thương mại", 3, 2, "TC", 30, 0, "KL217E", "", "TC_TN"),
            mk("KL431",  "Thực tập tốt nghiệp (**)", 3, 2, "TC", 0, 60, "MIN_105", "KL411", "TC_TN"),
            mk("KL395E", "Luật thuế quốc tế", 3, 2, "TC", 30, 0, "KL219", "", "TC_TN"),
            mk("KL199",  "Kỹ thuật soạn thảo văn bản", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KL234E", "Pháp luật về kinh doanh dịch vụ Logistics", 3, 2, "TC", 30, 0, "KL215", "", "TC_TN"),
            mk("KL397",  "Nghiệp vụ toà án", 3, 2, "TC", 0, 60, "MIN_105", "", "TC_TN"),
            mk("KL380E", "Luật an sinh xã hội", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KL198",  "Đạo đức nghề luật", 3, 2, "TC", 16, 28, "", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* =====================================================================
       II. KHÓA 52 (QĐ 3268/QĐ-ĐHCT ngày 23/6/2026)
       ===================================================================== */

    /* Helper chung cho khối Đại cương nhóm Luật (22 TC BB + 13 TC GDTC/NN = 35 TC, chưa tính 6 TC TC_DC_6) - K52 */
    function buildLuatDCBaseK52(cohortNum) {
        return [
            mk("QP010E", "Giáo dục quốc phòng và An ninh 1 (*)", 1, 2, "BB", 37, 8, "Bố trí theo nhóm ngành", "", "", true),
            mk("QP011E", "Giáo dục quốc phòng và An ninh 2 (*)", 1, 2, "BB", 22, 8, "Bố trí theo nhóm ngành", "", "", true),
            mk("QP012",  "Giáo dục quốc phòng và An ninh 3 (*)", 1, 2, "BB", 24, 21, "Bố trí theo nhóm ngành", "", "", true),
            mk("QP013",  "Giáo dục quốc phòng và An ninh 4 (*)", 1, 2, "BB", 4, 56, "Bố trí theo nhóm ngành", "", "", true),
            ...generalEducation(cohortNum).filter(c => c.capGroup === "GDTC_3"),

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
            mk("ML021",  "Tư tưởng Hồ Chí Minh", 1, 2, "BB", 30, 0, "ML019")
        ];
    }

/* Helper chung cho thành phần Thực tập, trải nghiệm (07 TC bắt buộc) - K52 */
    function buildLuatThucTapK52() {
        return [
            mk("KL282", "Trải nghiệm thực tế", 3, 2, "TC", 0, 60, "MIN_70", "", "TC_TT_LUAT"),
            mk("KL283", "Trải nghiệm thực hành nghề luật", 3, 2, "TC", 0, 60, "MIN_70", "", "TC_TT_LUAT"),
            mk("KL284", "Trải nghiệm phiên tòa giả định", 3, 2, "TC", 0, 60, "MIN_70", "", "TC_TT_LUAT"),
            mk("KL285", "Thực tập", 3, 5, "BB", 0, 150, "MIN_105")
        ];
    }

    /* ---------- K52 - 1. Ngành Luật (7380101): 141 TC ---------- */
    function buildLuatK52(cohortNum) {
        const dc = [
            ...buildLuatDCBaseK52(cohortNum),
            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("XH011",  "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC_6"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC_6")
        ];

        const cs = [
            mk("KL051",  "Quyền con người", 2, 2, "BB", 30, 0),
            mk("KL101",  "Lý luận nhà nước và pháp luật 1", 2, 2, "BB", 30, 0),
            mk("KL102",  "Lý luận nhà nước và pháp luật 2", 2, 2, "BB", 30, 0, "KL101"),
            mk("KL113E", "Lịch sử nhà nước và pháp luật", 2, 2, "BB", 30, 0),
            mk("KL145",  "Tư duy, lập luận và kỹ năng viết trong nghề luật", 2, 2, "BB", 30, 0),
            mk("KL149",  "Nghề luật và đạo đức nghề luật", 2, 2, "BB", 30, 0),
            mk("KL233E", "Học thuyết pháp lý", 2, 2, "BB", 30, 0),
            mk("KL328",  "Luật môi trường", 2, 2, "BB", 30, 0),

            mk("KL105E", "Luật so sánh", 2, 2, "TC", 30, 0, "KL102", "", "TC_CSN_4"),
            mk("KL115",  "Phương pháp nghiên cứu khoa học - Luật", 2, 2, "TC", 30, 0, "KL102", "", "TC_CSN_4"),
            mk("KL116E", "Thuật ngữ pháp lý - Tiếng Anh", 2, 2, "TC", 30, 0, "XH025", "", "TC_CSN_4"),
            mk("KL117E", "Thuật ngữ pháp lý - Tiếng Pháp", 2, 2, "TC", 30, 0, "FL003", "", "TC_CSN_4"),
            mk("KL146E", "Pháp luật về an sinh xã hội", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4")
        ];

        const cn = [
            mk("KL118",  "Luật hình sự phần chung", 3, 2, "BB", 30, 0),
            mk("KL122",  "Luật hôn nhân và gia đình", 3, 2, "BB", 30, 0, "KL231"),
            mk("KL123",  "Luật lao động", 3, 3, "BB", 45, 0),
            mk("KL126",  "Luật hiến pháp", 3, 3, "BB", 45, 0),
            mk("KL133",  "Luật dân sự: Nghĩa vụ dân sự", 3, 2, "BB", 30, 0, "KL231"),
            mk("KL208",  "Luật hình sự quốc tế", 3, 2, "BB", 30, 0, "KL118"),
            mk("KL215",  "Luật thương mại", 3, 3, "BB", 45, 0),
            mk("KL231",  "Luật dân sự: Chủ thể, tài sản, quyền sở hữu và quyền thừa kế", 3, 2, "BB", 30, 0),
            mk("KL263",  "Luật hình sự phần tội phạm", 3, 2, "BB", 30, 0, "KL118"),
            mk("KL239",  "Luật hành chính Việt Nam", 3, 2, "BB", 30, 0, "", "KL102"),
            mk("KL240",  "Xây dựng văn bản pháp luật và văn bản hành chính", 3, 2, "BB", 30, 0),
            mk("KL241",  "Pháp luật về bồi thường, hỗ trợ và tái định cư", 3, 2, "BB", 30, 0, "KL327"),
            mk("KL246",  "Luật tài chính nhà nước", 3, 2, "BB", 30, 0, "KL126"),
            mk("KL247",  "Luật quốc tế công", 3, 2, "BB", 30, 0, "KL126"),
            mk("KL248",  "Pháp luật về ASEAN", 3, 2, "BB", 30, 0, "KL126"),
            mk("KL249",  "Pháp luật quốc tế và Việt Nam về kinh doanh có trách nhiệm", 3, 2, "BB", 30, 0),
            mk("KL264",  "Pháp luật về tố tụng hình sự", 3, 3, "BB", 45, 0, "KL118", "KL263"),
            mk("KL265",  "Tội phạm học và phòng chống tham nhũng", 3, 2, "BB", 30, 0),
            mk("KL266",  "Luật tố tụng dân sự", 3, 3, "BB", 45, 0, "KL133"),
            mk("KL327",  "Luật đất đai", 3, 3, "BB", 45, 0, "KL126"),
            mk("KL333",  "Luật thương mại quốc tế", 3, 2, "BB", 30, 0, "", "KL376"),
            mk("KL335",  "Pháp luật về sở hữu trí tuệ", 3, 2, "BB", 30, 0, "KL126"),
            mk("KL353",  "Pháp luật về khiếu nại và khiếu kiện hành chính", 3, 2, "BB", 30, 0, "KL126"),
            mk("KL376",  "Tư pháp quốc tế", 3, 3, "BB", 45, 0, "KL133"),

            mk("KL138E", "Pháp luật về trách nhiệm dân sự", 3, 2, "TC", 30, 0, "KL133", "", "TC_CN_8"),
            mk("KL242",  "Pháp luật về xây dựng và nhà ở", 3, 2, "TC", 30, 0, "KL327", "", "TC_CN_8"),
            mk("KL258",  "Pháp luật về giải quyết tranh chấp kinh doanh, thương mại", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("KL257E", "Pháp luật về thương mại điện tử và kinh tế số", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("KL259",  "Pháp luật lao động quốc tế", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("KL260",  "Pháp luật về giải quyết tranh chấp đầu tư quốc tế", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("KL267E", "Pháp luật về bảo đảm thực hiện nghĩa vụ dân sự", 3, 2, "TC", 30, 0, "KL133", "", "TC_CN_8"),
            mk("KL268E", "Pháp luật về tư pháp người chưa thành niên", 3, 2, "TC", 30, 0, "MIN_70", "", "TC_CN_8"),
            mk("KL269",  "Kỹ năng định tội", 3, 2, "TC", 30, 0, "KL118", "", "TC_CN_8"),
            mk("KL365",  "Pháp luật về thanh tra", 3, 2, "TC", 30, 0, "KL239", "", "TC_CN_8"),

            mk("KL370",  "Luận văn tốt nghiệp - Luật", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("KL411",  "Tiểu luận tốt nghiệp - Luật", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),
            mk("KL141",  "Pháp luật về thi hành án dân sự", 3, 2, "TC", 30, 0, "KL266", "", "TC_TN"),
            mk("KL238",  "Thực hành Luật tố tụng hình sự", 3, 2, "TC", 15, 30, "KL264", "", "TC_TN"),
            mk("KL243E", "Pháp luật về xử phạt vi phạm hành chính trong một số lĩnh vực", 3, 2, "TC", 30, 0, "KL239", "", "TC_TN"),
            mk("KL244",  "Pháp luật về quy hoạch", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KL256",  "Luật điều ước quốc tế", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KL261E", "Pháp luật quốc tế về sở hữu trí tuệ", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KL270",  "Pháp luật về thi hành án hình sự", 3, 2, "TC", 30, 0, "KL264", "", "TC_TN"),
            mk("KL391E", "Pháp luật về chứng khoán và thị trường chứng khoán", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KL393",  "Pháp luật về đầu tư", 3, 2, "TC", 30, 0, "", "KL215", "TC_TN"),
            mk("KL397",  "Nghiệp vụ tòa án", 3, 2, "TC", 0, 60, "MIN_105", "", "TC_TN"),

            ...buildLuatThucTapK52()
        ];

        return [...dc, ...cs, ...cn];
    }

    /* ---------- K52 - 2. Ngành Luật dân sự và tố tụng dân sự (7380103): 141 TC ---------- */
    function buildLuatDanSuK52(cohortNum) {
        const dc = [
            ...buildLuatDCBaseK52(cohortNum),
            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("XH011",  "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC_6"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC_6")
        ];

        const cs = [
            mk("KL052",  "Quyền con người trong pháp luật dân sự", 2, 2, "BB", 30, 0),
            mk("KL101",  "Lý luận nhà nước và pháp luật 1", 2, 2, "BB", 30, 0),
            mk("KL102",  "Lý luận nhà nước và pháp luật 2", 2, 2, "BB", 30, 0, "KL101"),
            mk("KL113E", "Lịch sử nhà nước và pháp luật", 2, 2, "BB", 30, 0),
            mk("KL144",  "Luật dân sự 1", 2, 2, "BB", 30, 0),
            mk("KL145",  "Tư duy, lập luận và kỹ năng viết trong nghề luật", 2, 2, "BB", 30, 0),
            mk("KL149",  "Nghề luật và đạo đức nghề luật", 2, 2, "BB", 30, 0),
            mk("KL233E", "Học thuyết pháp lý", 2, 2, "BB", 30, 0),

            mk("KL105E", "Luật so sánh", 2, 2, "TC", 30, 0, "KL102", "", "TC_CSN_4"),
            mk("KL115",  "Phương pháp nghiên cứu khoa học - Luật", 2, 2, "TC", 30, 0, "KL102", "", "TC_CSN_4"),
            mk("KL116E", "Thuật ngữ pháp lý - Tiếng Anh", 2, 2, "TC", 30, 0, "XH025", "", "TC_CSN_4"),
            mk("KL117E", "Thuật ngữ pháp lý - Tiếng Pháp", 2, 2, "TC", 30, 0, "FL003", "", "TC_CSN_4"),
            mk("KL150E", "Pháp luật về giới và bình đẳng giới", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4")
        ];

        const cn = [
            mk("KL118",  "Luật hình sự phần chung", 3, 2, "BB", 30, 0),
            mk("KL137",  "Pháp luật về hợp đồng thông dụng", 3, 2, "BB", 30, 0, "KL274"),
            mk("KL147",  "Luật hành chính và tố tụng hành chính", 3, 3, "BB", 45, 0, "KL102"),
            mk("KL207",  "Pháp luật về quan hệ hôn nhân và quan hệ gia đình", 3, 3, "BB", 45, 0, "KL273"),
            mk("KL215",  "Luật thương mại", 3, 3, "BB", 45, 0),
            mk("KL240",  "Xây dựng văn bản pháp luật và văn bản hành chính", 3, 2, "BB", 30, 0),
            mk("KL241",  "Pháp luật về bồi thường, hỗ trợ và tái định cư", 3, 2, "BB", 30, 0, "KL327"),
            mk("KL245",  "Luật hiến pháp Việt Nam", 3, 2, "BB", 30, 0),
            mk("KL246",  "Luật tài chính nhà nước", 3, 2, "BB", 30, 0, "KL245"),
            mk("KL251",  "Công pháp quốc tế và pháp luật về ASEAN", 3, 3, "BB", 45, 0, "KL245"),
            mk("KL255",  "Luật lao động", 3, 2, "BB", 30, 0),
            mk("KL263",  "Luật hình sự phần tội phạm", 3, 2, "BB", 30, 0, "KL118"),
            mk("KL264",  "Pháp luật về tố tụng hình sự", 3, 3, "BB", 45, 0, "KL118", "KL263"),
            mk("KL265",  "Tội phạm học và phòng chống tham nhũng", 3, 2, "BB", 30, 0),
            mk("KL267E", "Pháp luật về bảo đảm thực hiện nghĩa vụ dân sự", 3, 2, "BB", 30, 0, "KL274"),
            mk("KL273",  "Luật dân sự 2", 3, 3, "BB", 45, 0, "KL144"),
            mk("KL274",  "Luật dân sự 3", 3, 3, "BB", 45, 0, "KL273"),
            mk("KL275",  "Luật tố tụng dân sự 1", 3, 2, "BB", 30, 0, "KL274"),
            mk("KL276",  "Luật tố tụng dân sự 2", 3, 2, "BB", 15, 30, "KL275"),
            mk("KL277",  "Luật tố tụng dân sự 3", 3, 2, "BB", 0, 60, "KL276"),
            mk("KL327",  "Luật đất đai", 3, 3, "BB", 45, 0, "KL245"),
            mk("KL328",  "Luật môi trường", 3, 2, "BB", 30, 0),
            mk("KL333",  "Luật thương mại quốc tế", 3, 2, "BB", 30, 0),
            mk("KL335",  "Pháp luật về sở hữu trí tuệ", 3, 2, "BB", 30, 0, "KL245"),
            mk("KL376",  "Tư pháp quốc tế", 3, 3, "BB", 45, 0, "KL274"),

            mk("KL108E", "Luật dân sự La Mã", 3, 2, "TC", 30, 0, "KL144", "", "TC_CN_4"),
            mk("KL138E", "Pháp luật về trách nhiệm dân sự", 3, 2, "TC", 30, 0, "KL274", "", "TC_CN_4"),
            mk("KL141",  "Pháp luật về thi hành án dân sự", 3, 2, "TC", 30, 0, "KL276", "", "TC_CN_4"),
            mk("KL143",  "Luật dân sự các nước", 3, 2, "TC", 30, 0, "KL274", "", "TC_CN_4"),
            mk("KL278",  "Pháp luật về bảo hộ quyền sở hữu trí tuệ trong thời đại công nghệ số", 3, 2, "TC", 30, 0, "KL335", "", "TC_CN_4"),
            mk("KL279",  "Pháp luật về công chứng", 3, 2, "TC", 30, 0, "KL144", "", "TC_CN_4"),

            mk("KL370",  "Luận văn tốt nghiệp - Luật", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("KL411",  "Tiểu luận tốt nghiệp - Luật", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),
            mk("KL139E", "Pháp luật về bất động sản", 3, 2, "TC", 30, 0, "KL273", "", "TC_TN"),
            mk("KL249",  "Pháp luật quốc tế và Việt Nam về kinh doanh có trách nhiệm", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KL257E", "Pháp luật về thương mại điện tử và kinh tế số", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KL268E", "Pháp luật về tư pháp người chưa thành niên", 3, 2, "TC", 30, 0, "MIN_70", "", "TC_TN"),
            mk("KL280",  "Pháp luật về giải quyết tranh chấp ngoài Tòa án", 3, 2, "TC", 30, 0, "MIN_70", "", "TC_TN"),
            mk("KL281",  "Pháp luật về bảo vệ trẻ em", 3, 2, "TC", 30, 0, "KL245", "", "TC_TN"),
            mk("KL397",  "Nghiệp vụ Tòa án", 3, 2, "TC", 0, 60, "MIN_105", "", "TC_TN"),
            mk("KL417E", "Pháp luật về bảo vệ quyền lợi người tiêu dùng", 3, 2, "TC", 30, 0, "KL273", "", "TC_TN"),
            mk("KL428E", "Pháp luật về kinh doanh bảo hiểm", 3, 2, "TC", 30, 0, "", "KL215", "TC_TN"),

            ...buildLuatThucTapK52()
        ];

        return [...dc, ...cs, ...cn];
    }

    /* ---------- K52 - 3. Ngành Luật Kinh tế (7380107): 141 TC ---------- */
    function buildLuatKinhTeK52(cohortNum) {
        const dc = [
            ...buildLuatDCBaseK52(cohortNum),
            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("XH011",  "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_6"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC_6"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC_6"),
            mk("KL098",  "Kinh tế học pháp luật", 1, 2, "TC", 30, 0, "", "", "TC_DC_6")
        ];

        const cs = [
            mk("KL101",  "Lý luận Nhà nước và pháp luật 1", 2, 2, "BB", 30, 0),
            mk("KL102",  "Lý luận Nhà nước và pháp luật 2", 2, 2, "BB", 30, 0, "KL101"),
            mk("KL113E", "Lịch sử nhà nước và pháp luật", 2, 2, "BB", 30, 0),
            mk("KL145",  "Tư duy, lập luận và kỹ năng viết trong nghề luật", 2, 2, "BB", 30, 0),
            mk("KL148",  "Pháp luật về thương mại: Phần 1", 2, 3, "BB", 45, 0, "KL272"),
            mk("KL149",  "Nghề luật và đạo đức nghề luật", 2, 2, "BB", 30, 0),
            mk("KL233E", "Học thuyết pháp lý", 2, 2, "BB", 30, 0),
            mk("KL053",  "Quyền con người và pháp luật kinh tế", 2, 2, "BB", 30, 0),

            mk("KL115",  "Phương pháp nghiên cứu khoa học - luật", 2, 2, "TC", 30, 0, "KL102", "", "TC_CSN_4"),
            mk("KL116E", "Thuật ngữ pháp lý - Tiếng Anh", 2, 2, "TC", 30, 0, "XH025", "", "TC_CSN_4"),
            mk("KL117E", "Thuật ngữ pháp lý - Tiếng Pháp", 2, 2, "TC", 30, 0, "FL003", "", "TC_CSN_4"),
            mk("KL146E", "Pháp luật về an sinh xã hội", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            mk("KL249",  "Pháp luật quốc tế và Việt Nam về kinh doanh có trách nhiệm", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4")
        ];

        const cn = [
            mk("KL122",  "Luật hôn nhân và gia đình", 3, 2, "BB", 30, 0, "KL272"),
            mk("KL147",  "Luật hành chính và tố tụng hành chính", 3, 3, "BB", 45, 0, "KL102"),
            mk("KL218",  "Luật lao động 2", 3, 2, "BB", 30, 0, "KL322"),
            mk("KL219",  "Luật thuế", 3, 3, "BB", 45, 0, "KL148, KL253"),
            mk("KL235",  "Pháp luật về cạnh tranh và bảo vệ quyền lợi người tiêu dùng", 3, 3, "BB", 45, 0, "KL250"),
            mk("KL240",  "Xây dựng văn bản pháp luật và văn bản hành chính", 3, 2, "BB", 30, 0, "KL102"),
            mk("KL241",  "Pháp luật về bồi thường, hỗ trợ và tái định cư", 3, 2, "BB", 30, 0, "KL327"),
            mk("KL245",  "Luật Hiến pháp Việt Nam", 3, 2, "BB", 30, 0),
            mk("KL250",  "Pháp luật về thương mại: Phần 2", 3, 2, "BB", 30, 0, "KL148"),
            mk("KL251",  "Công pháp quốc tế và pháp luật về ASEAN", 3, 3, "BB", 45, 0, "KL245"),
            mk("KL252",  "Pháp luật về giải quyết tranh chấp kinh doanh, thương mại và phá sản", 3, 3, "BB", 45, 0, "KL250"),
            mk("KL253",  "Pháp luật tài chính", 3, 3, "BB", 45, 0, "KL245, KL147"),
            mk("KL265",  "Tội phạm học và phòng chống tham nhũng", 3, 2, "BB", 30, 0),
            mk("KL271",  "Luật hình sự", 3, 3, "BB", 45, 0),
            mk("KL272",  "Luật dân sự", 3, 3, "BB", 45, 0),
            mk("KL322",  "Luật lao động 1", 3, 2, "BB", 30, 0),
            mk("KL327",  "Luật đất đai", 3, 3, "BB", 45, 0, "KL245"),
            mk("KL328",  "Luật môi trường", 3, 2, "BB", 30, 0),
            mk("KL333",  "Luật thương mại quốc tế", 3, 2, "BB", 30, 0, "", "KL376"),
            mk("KL335",  "Pháp luật về sở hữu trí tuệ", 3, 2, "BB", 30, 0, "KL245"),
            mk("KL371",  "Luật tố tụng hình sự", 3, 2, "BB", 30, 0, "KL271"),
            mk("KL374",  "Luật tố tụng dân sự", 3, 2, "BB", 30, 0, "KL272"),
            mk("KL376",  "Tư pháp quốc tế", 3, 3, "BB", 45, 0, "KL272"),
            mk("KL393",  "Pháp luật về đầu tư", 3, 2, "BB", 30, 0, "", "KL148"),

            mk("KL221",  "Kỹ thuật soạn thảo hợp đồng thương mại", 3, 2, "TC", 30, 0, "KL250", "", "TC_CN_4"),
            mk("KL234E", "Pháp luật về kinh doanh dịch vụ Logistics", 3, 2, "TC", 30, 0, "KL250", "", "TC_CN_4"),
            mk("KL262",  "Pháp luật về kinh doanh bất động sản", 3, 2, "TC", 30, 0, "KL250", "", "TC_CN_4"),
            mk("KL267E", "Pháp luật về bảo đảm thực hiện nghĩa vụ dân sự", 3, 2, "TC", 30, 0, "KL272", "", "TC_CN_4"),
            mk("KL388E", "Luật ngân hàng", 3, 2, "TC", 30, 0, "KL148", "", "TC_CN_4"),
            mk("KL427",  "Pháp luật về hợp đồng trong thương mại", 3, 2, "TC", 30, 0, "KL250", "", "TC_CN_4"),
            mk("KL428E", "Pháp luật về kinh doanh bảo hiểm", 3, 2, "TC", 30, 0, "", "KL250", "TC_CN_4"),

            mk("KL105E", "Luật so sánh", 3, 2, "TC", 30, 0, "KL102", "", "TC_TN"),
            mk("KL217E", "Luật thương mại quốc tế công", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KL254",  "Pháp luật về xúc tiến thương mại", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KL257E", "Pháp luật về thương mại điện tử và kinh tế số", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KL259",  "Pháp luật lao động quốc tế", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KL260",  "Pháp luật về giải quyết tranh chấp đầu tư quốc tế", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KL261E", "Pháp luật quốc tế về sở hữu trí tuệ", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KL391E", "Pháp luật về chứng khoán và thị trường chứng khoán", 3, 2, "TC", 30, 0, "KL148", "", "TC_TN"),
            mk("KL370",  "Luận văn tốt nghiệp - Luật", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("KL411",  "Tiểu luận tốt nghiệp - Luật", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),

            ...buildLuatThucTapK52()
        ];

        return [...dc, ...cs, ...cn];
    }

    /* =====================================================================
       III. ĐĂNG KÝ ĐƠN VỊ (K51 & K52)
       ===================================================================== */
    CTDT.registerUnit({
        name: "Khoa Luật",

        cohorts: {
            K51: { majors: MAJORS_LUAT_K51 },
            K52: { majors: MAJORS_LUAT_K52 }
        },

        curricula: {
            "7380101": {
                cohorts: ["K51", "K52"],
                build: (cohortNum) => cohortNum === 51 ? buildLuatK51(cohortNum) : buildLuatK52(cohortNum)
            },
            "7380103": {
                cohorts: ["K51", "K52"],
                build: (cohortNum) => cohortNum === 51 ? buildLuatDanSuK51(cohortNum) : buildLuatDanSuK52(cohortNum)
            },
            "7380107": {
                cohorts: ["K51", "K52"],
                build: (cohortNum) => cohortNum === 51 ? buildLuatKinhTeK51(cohortNum) : buildLuatKinhTeK52(cohortNum)
            }
        },

        curriculumOfMajor: {
            "7380101":    "7380101", // Luật / Luật (CN Luật hành chính)
            "7380101S":    "7380101S", // Luật / Luật (CN Luật hành chính)
            "7380101H":    "7380101H", // Luật / Luật (CN Luật hành chính)
            "7380101H": "7380101", // Luật (Cơ sở Hậu Giang - K52)
            "7380101S": "7380101", // Luật (Cơ sở Sóc Trăng - K52)
            "7380103":    "7380103", // Luật dân sự và tố tụng dân sự
            "7380107":    "7380107"  // Luật Kinh tế
        }
    });
})();