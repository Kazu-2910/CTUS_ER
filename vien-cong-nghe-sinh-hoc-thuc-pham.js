/* =====================================================================
   CHƯƠNG TRÌNH ĐÀO TẠO — VIỆN CÔNG NGHỆ SINH HỌC VÀ THỰC PHẨM (K51 - K52)
   Ban hành theo Quyết định số 3922/QĐ-ĐHCT ngày 15/8/2025
   ===================================================================== */
(function () {
    const { mk, generalEducation } = CTDT;

    const MAJORS_CNSH_TP = [
        {
            group: "Chương trình chất lượng cao",
            items: [
                { code: "7540101C", name: "Công nghệ thực phẩm (CTCLC)" }
            ]
        },
        {
            group: "Chương trình tiên tiến",
            items: [
                { code: "7420201T", name: "Công nghệ Sinh học (CTTT)" }
            ]
        },
        {
            group: "Chương trình đại trà",
            items: [
                { code: "7540101", name: "Công nghệ thực phẩm" },
                { code: "7420201", name: "Công nghệ Sinh học" },
                { code: "7540104", name: "Công nghệ sau thu hoạch" }
            ]
        }
    ];

    /* Helper tiếng Anh tăng cường 17 TC cho CTCLC và CTTT */
    function buildAvTangCuong17() {
        return [
            mk("FL010H", "Nghe nói và ngữ âm thực hành (*)", 1, 4, "BB", 60, 0, "", "", "AV_TC_17", true),
            mk("FL011H", "Đọc hiểu (*)", 1, 3, "BB", 45, 0, "", "", "AV_TC_17", true),
            mk("FL012H", "Viết (*)", 1, 3, "BB", 45, 0, "", "", "AV_TC_17", true),
            mk("FL013H", "Ngữ pháp ứng dụng (*)", 1, 2, "BB", 30, 0, "", "", "AV_TC_17", true),
            mk("FL014H", "Kỹ năng thuyết trình (*)", 1, 3, "BB", 45, 0, "", "", "AV_TC_17", true),
            mk("FL100H", "Thi đánh giá năng lực tiếng Anh (*)", 1, 2, "BB", 30, 0, "", "", "AV_TC_17", true)
        ];
    }

    /* Helper phần chung Đại cương cho chương trình Đại trà (QP-AN + GDTC 3 TC + Ngoại ngữ 10 TC + Tin học + Chính trị/Pháp luật + Tự chọn 2 TC) */
    function buildDaiTraDCCommon(cohortNum, xh011Code, xh014Code) {
        const gdtcList = generalEducation(cohortNum).filter(c => c.capGroup === "GDTC_3");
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
            mk("CT004",  "Thực hành Năng lực số ứng dụng (*)", 1, 2, "BB", 0, 60, "CT003", "", "", true),
            mk("ML014",  "Triết học Mác - Lênin", 1, 3, "BB", 45, 0),
            mk("ML016",  "Kinh tế chính trị Mác - Lênin", 1, 2, "BB", 30, 0, "ML014"),
            mk("ML018",  "Chủ nghĩa xã hội khoa học", 1, 2, "BB", 30, 0, "ML016"),
            mk("ML019",  "Lịch sử Đảng Cộng sản Việt Nam", 1, 2, "BB", 30, 0, "ML018"),
            mk("ML021",  "Tư tưởng Hồ Chí Minh", 1, 2, "BB", 30, 0, "ML019"),
            mk("KL001E", "Pháp luật đại cương", 1, 2, "BB", 30, 0),

            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk(xh011Code, "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk(xh014Code, "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC_2"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC_2")
        ];
    }

    /* =====================================================================
       1. Ngành Công nghệ thực phẩm - Chất lượng cao (7540101C) - 168 TC
          AV tăng cường: 17 TC; Đại cương: 49 TC (BB 44, TC 5);
          Cơ sở ngành: 49 TC (BB 45, TC 4); Chuyên ngành: 53 TC (BB 24, TC 29).
       ===================================================================== */
    function buildCntpClc(cohortNum) {
        const gdtcList = generalEducation(cohortNum).filter(c => c.capGroup === "GDTC_3");

        const dc = [
            ...buildAvTangCuong17(),
            mk("QP010E", "Giáo dục quốc phòng và An ninh 1 (*)", 1, 2, "BB", 37, 8, "Bố trí theo nhóm ngành", "", "", true),
            mk("QP011E", "Giáo dục quốc phòng và An ninh 2 (*)", 1, 2, "BB", 22, 8, "Bố trí theo nhóm ngành", "", "", true),
            mk("QP012",  "Giáo dục quốc phòng và An ninh 3 (*)", 1, 2, "BB", 24, 21, "Bố trí theo nhóm ngành", "", "", true),
            mk("QP013",  "Giáo dục quốc phòng và An ninh 4 (*)", 1, 2, "BB", 4, 56, "Bố trí theo nhóm ngành", "", "", true),
            ...gdtcList,
            mk("CT003H", "Năng lực số ứng dụng (*)", 1, 1, "BB", 15, 0, "", "", "", true),
            mk("CT004H", "Thực hành Năng lực số ứng dụng (*)", 1, 2, "BB", 0, 60, "CT003H", "", "", true),
            mk("ML014",  "Triết học Mác - Lênin", 1, 3, "BB", 45, 0),
            mk("ML016",  "Kinh tế chính trị Mác - Lênin", 1, 2, "BB", 30, 0, "ML014"),
            mk("ML018",  "Chủ nghĩa xã hội khoa học", 1, 2, "BB", 30, 0, "ML016"),
            mk("ML019",  "Lịch sử Đảng Cộng sản Việt Nam", 1, 2, "BB", 30, 0, "ML018"),
            mk("ML021",  "Tư tưởng Hồ Chí Minh", 1, 2, "BB", 30, 0, "ML019"),
            mk("KL001E", "Pháp luật đại cương", 1, 2, "BB", 30, 0),

            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH011",  "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC_2"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC_2"),

            mk("TN006",  "Toán cao cấp A", 1, 4, "BB", 60, 0),
            mk("TN014",  "Cơ và nhiệt đại cương", 1, 2, "BB", 30, 0),
            mk("TN015",  "TT. Cơ nhiệt đại cương", 1, 1, "BB", 0, 30),
            mk("TN039",  "Hóa học đại cương", 1, 2, "BB", 30, 0),
            mk("TN020",  "TT. Hóa học đại cương", 1, 1, "BB", 0, 30),
            mk("TN023",  "Hóa phân tích đại cương", 1, 2, "BB", 30, 0),
            mk("TN024",  "TT. Hóa phân tích đại cương", 1, 1, "BB", 0, 30),
            mk("TN021H", "Hóa hữu cơ", 1, 2, "BB", 30, 0),
            mk("TN042",  "Sinh học đại cương", 1, 2, "BB", 30, 0),
            mk("TN010",  "Xác suất thống kê", 1, 3, "BB", 45, 0)
        ];

        const cs = [
            mk("NS100",   "Thực tập nhận thức ngành nghề (ngoài trường)", 2, 1, "BB", 0, 30),
            mk("CS128",   "Hóa sinh công nghiệp", 2, 2, "BB", 30, 0, "TN042"),
            mk("CS129",   "TT. Hóa sinh công nghiệp", 2, 1, "BB", 0, 30, "TN042"),
            mk("NN121H",  "Nhiệt kỹ thuật", 2, 2, "BB", 30, 0),
            mk("CS136",   "Các quá trình hóa lý trong công nghệ thực phẩm", 2, 2, "BB", 30, 0, "TN039"),
            mk("CS137",   "TT. Các quá trình hóa lý trong công nghệ thực phẩm", 2, 1, "BB", 0, 30),
            mk("NS250",   "Điện kỹ thuật", 2, 2, "BB", 20, 20),
            mk("NS133",   "Cơ học lưu chất và vật liệu rời", 2, 2, "BB", 20, 20),
            mk("NS142",   "Truyền nhiệt trong chế biến thực phẩm", 2, 2, "BB", 20, 20, "NN121H"),
            mk("NS129H",  "Các quá trình truyền khối", 2, 2, "BB", 20, 20, "NN121H", "NS123H"),
            mk("NS123H",  "Tổng kê vật chất và năng lượng", 2, 2, "BB", 30, 0),
            mk("NS132",   "Kỹ thuật lò hơi", 2, 2, "BB", 20, 20, "NN121H"),
            mk("NS143E",  "Hình họa và vẽ kỹ thuật - CNTP", 2, 3, "BB", 30, 30),
            mk("NS127H",  "Thiết kế thí nghiệm", 2, 2, "BB", 20, 20, "TN010"),
            mk("NS134",   "Lý thuyết điều khiển tự động trong CNTP", 2, 3, "BB", 30, 30, "NS250"),
            mk("NS135T",  "Mô hình hóa và mô phỏng trong CNTP", 2, 2, "BB", 20, 20, "TN010"),
            mk("NS136",   "Máy và thiết bị chế biến thực phẩm", 2, 2, "BB", 30, 0, "NS143E", "NS133, NS142"),
            mk("NS137",   "Đồ án quá trình và thiết bị CNTP", 2, 2, "BB", 0, 60, "NS143E, NS123H, NS129H"),
            mk("NS138",   "Thực tập thiết bị chế biến thực phẩm (nhà máy)", 2, 3, "BB", 0, 90, "NS133, NS142, NS129H, NS123H"),
            mk("NS124H",  "Hóa học thực phẩm", 2, 3, "BB", 30, 30),
            mk("NS125H",  "Vi sinh thực phẩm", 2, 3, "BB", 30, 30),
            mk("NS126HE", "Sinh hoạt học thuật 1", 2, 1, "BB", 0, 30),
            mk("NS130H",  "Kỹ thuật các quá trình sinh học trong chế biến thực phẩm", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            mk("NS128H",  "An toàn và ô nhiễm trong sản xuất thực phẩm", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),

            mk("NN167",   "Nước cấp, nước thải kỹ nghệ", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            mk("NN152T",  "Vật lý học thực phẩm", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            mk("NS140",   "Kỹ thuật phân tích hiện đại trong CNTP", 2, 2, "TC", 20, 20, "", "", "TC_CSN_4")
        ];

        const cn = [
            mk("NS300H",  "Phụ gia trong chế biến thực phẩm", 3, 2, "BB", 30, 0, "NS124H"),
            mk("NS301HT", "Bao bì thực phẩm", 3, 2, "BB", 30, 0, "NS124H"),
            mk("NS302H",  "Phân tích cảm quan và thị hiếu người tiêu dùng", 3, 2, "BB", 20, 20, "NS124H"),
            mk("NS303H",  "Nguyên lý bảo quản và chế biến thực phẩm", 3, 2, "BB", 30, 0, "NS124H, NS125H"),
            mk("NS304HT", "Các quá trình nhiệt độ cao trong chế biến thực phẩm", 3, 2, "BB", 20, 20, "NN121H"),
            mk("NS305HT", "Các quá trình nhiệt độ thấp trong chế biến thực phẩm", 3, 2, "BB", 20, 20, "NN121H"),
            mk("NS306H",  "Kỹ thuật lên men thực phẩm", 3, 2, "BB", 20, 20, "NS125H"),
            mk("NS307H",  "Dinh dưỡng người", 3, 2, "BB", 30, 0, "NS124H"),
            mk("NS308HE", "Sinh hoạt học thuật 2", 3, 1, "BB", 0, 30, "NS126HE"),
            mk("NS202HET","Phương pháp nghiên cứu khoa học - CNTP", 3, 2, "BB", 20, 20, "NS127H"),
            mk("NS317H",  "Thực tập công nghệ chế biến thực phẩm (nhà máy)", 3, 3, "BB", 0, 90, "NS303H"),

            /* Nhóm công nghệ chế biến thực phẩm chuyên sâu (chọn 6 TC) */
            mk("NS309H",  "Công nghệ chế biến thịt và thủy sản", 3, 3, "TC", 30, 30, "NS303H", "", "TC_CN_6"),
            mk("NS310H",  "Công nghệ chế biến các sản phẩm từ sữa và thức uống", 3, 3, "TC", 30, 30, "NS303H", "", "TC_CN_6"),
            mk("NS311H",  "Công nghệ chế biến và bảo quản ngũ cốc", 3, 3, "TC", 30, 30, "NS303H", "", "TC_CN_6"),
            mk("NS312H",  "Công nghệ chế biến và bảo quản rau quả", 3, 3, "TC", 30, 30, "NS303H", "", "TC_CN_6"),

            /* Nhóm học phần phát triển nghề nghiệp (chọn 8 TC) */
            mk("NS318H",  "Quản lý chất lượng và Luật thực phẩm", 3, 2, "BB", 30, 0, "NS125H, NS300H"),
            mk("NS389E",  "Quản lý sản xuất trong công nghiệp thực phẩm", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("CN201",   "Quản lý dự án công nghiệp", 3, 2, "TC", 20, 20, "", "", "TC_CN_8"),
            mk("KT136",   "Quản trị Marketing", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("NS313HET","Thực phẩm chức năng", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("NS314HT", "Phát triển sản phẩm mới", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("NS315H",  "Quản trị chuỗi chất lượng cung ứng thực phẩm", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),
            mk("NS316HET","Sản xuất sạch hơn", 3, 2, "TC", 30, 0, "", "", "TC_CN_8"),

            /* Học phần luận văn tốt nghiệp / tự chọn tốt nghiệp (15 TC) */
            mk("NS514H",  "Luận văn tốt nghiệp - CNTP", 3, 15, "TC", 0, 450, "MIN_120", "", "TC_TN_15"),
            mk("NS427H",  "Tiểu luận tốt nghiệp - CNTP", 3, 6, "TC", 0, 180, "MIN_120", "", "TC_TN_15"),
            mk("CS216HE", "Công nghệ chế biến thực phẩm 1", 3, 3, "TC", 30, 30, "", "", "TC_TN_15"),
            mk("CS217HE", "Công nghệ chế biến thực phẩm 2", 3, 3, "TC", 30, 30, "", "", "TC_TN_15"),
            mk("CS218HE", "Kỹ thuật các quá trình chế biến thực phẩm hiện đại", 3, 3, "TC", 30, 30, "", "", "TC_TN_15"),
            mk("CS134E",  "Logistic và quản lý chuỗi cung ứng thực phẩm", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("CS130E",  "Thiết kế nhà máy thực phẩm", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("NS506HE", "Quản lý và tận dụng phụ phẩm trong sản xuất thực phẩm", 3, 2, "TC", 30, 0, "", "", "TC_TN_15")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* =====================================================================
       2. Ngành Công nghệ thực phẩm (7540101) - 161 TC
          Đại cương: 52 TC (BB 37, TC 15); Cơ sở ngành: 50 TC (BB 44, TC 6); Chuyên ngành: 59 TC (BB 32, TC 27).
       ===================================================================== */
    function buildCntpDaiTra(cohortNum) {
        const dc = [
            ...buildDaiTraDCCommon(cohortNum, "XH011", "XH014"),
            mk("TN059",  "Toán cao cấp B", 1, 3, "BB", 45, 0),
            mk("TN048",  "Vật lý đại cương", 1, 3, "BB", 45, 0),
            mk("TN049",  "TT. Vật lý đại cương", 1, 1, "BB", 0, 30),
            mk("TN039",  "Hóa học đại cương", 1, 2, "BB", 30, 0),
            mk("TN020",  "TT. Hóa học đại cương", 1, 1, "BB", 0, 30),
            mk("TN023",  "Hóa phân tích đại cương", 1, 2, "BB", 30, 0),
            mk("TN024",  "TT. Hóa phân tích đại cương", 1, 1, "BB", 0, 30)
        ];

        const cs = [
            mk("NS287",   "Thực tập nhận thức ngành nghề - ngoài trường", 2, 2, "BB", 0, 60),
            mk("CS128",   "Hóa sinh công nghiệp", 2, 2, "BB", 30, 0),
            mk("CS129",   "Thực tập Hóa sinh công nghiệp", 2, 1, "BB", 0, 30),
            mk("CS112",   "Vi sinh học đại cương", 2, 3, "BB", 45, 0),
            mk("CS113",   "Thực hành Vi sinh học đại cương", 2, 1, "BB", 0, 30),
            mk("CS136",   "Các quá trình hóa lý trong công nghệ thực phẩm", 2, 2, "BB", 30, 0),
            mk("CS137",   "TT. Các quá trình hóa lý trong công nghệ thực phẩm", 2, 1, "BB", 0, 30),
            mk("NS250",   "Điện kỹ thuật", 2, 2, "BB", 20, 20),
            mk("NS109",   "Cơ học lưu chất và vật liệu rời", 2, 2, "BB", 30, 0),
            mk("NS292",   "Truyền nhiệt", 2, 2, "BB", 30, 0),
            mk("NS291",   "Truyền khối", 2, 2, "BB", 30, 0),
            mk("NS112",   "Tổng kê vật chất và năng lượng", 2, 2, "BB", 30, 0),
            mk("NS113",   "Thực tập kỹ thuật thực phẩm (PTN)", 2, 2, "BB", 0, 60, "NS109, NS292, NS291"),
            mk("NN206",   "TT. Kỹ thuật thực phẩm (nhà máy)", 2, 2, "BB", 0, 60, "NS291, NS292"),
            mk("NN153",   "Thống kê phép thí nghiệm - CNTP", 2, 2, "BB", 20, 20),
            mk("NN125",   "Nhiệt kỹ thuật", 2, 2, "BB", 20, 20),
            mk("NN155E",  "Hình họa và vẽ kỹ thuật", 2, 2, "BB", 20, 20),
            mk("NN164",   "Đồ án Kỹ thuật thực phẩm", 2, 2, "BB", 0, 60, "NS109, NS291, NS292, NS112"),
            mk("NN165ET", "Phương pháp nghiên cứu khoa học - CNTP", 2, 2, "BB", 20, 20, "NN153"),
            mk("NN158E",  "Anh văn chuyên ngành - CNTP", 2, 2, "BB", 30, 0),
            mk("NN208E",  "Máy chế biến thực phẩm", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("NS114",   "Kỹ thuật các quá trình sinh học trong chế biến thực phẩm", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("NN166",   "An toàn và ô nhiễm trong sản xuất thực phẩm", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),

            mk("NN167",   "Nước cấp, nước thải kỹ nghệ", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("NN157E",  "Tin học ứng dụng - CNTP", 2, 2, "TC", 15, 30, "", "", "TC_CSN_6"),
            mk("CS130",   "Thiết kế nhà máy thực phẩm", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("NN152T",  "Vật lý học thực phẩm", 2, 2, "BB", 30, 0),
            mk("NN151",   "Phụ gia trong chế biến thực phẩm", 2, 2, "BB", 30, 0),
            mk("NN226T",  "Bao bì thực phẩm", 2, 2, "BB", 30, 0)
        ];

        const cn = [
            mk("NS275E",  "Sinh hoạt học thuật ngành nghề", 3, 2, "BB", 0, 60),
            mk("NN144",   "Hóa học thực phẩm", 3, 2, "BB", 30, 0),
            mk("NN145",   "TT. Hóa học thực phẩm", 3, 1, "BB", 0, 30),
            mk("NS319",   "Vi sinh thực phẩm", 3, 2, "BB", 20, 20),
            mk("NN180",   "Nguyên lý bảo quản và chế biến thực phẩm", 3, 2, "BB", 30, 0),
            mk("NS248",   "Đánh giá cảm quan và thị hiếu người tiêu dùng", 3, 2, "BB", 20, 20),
            mk("CS139T",  "Các quá trình nhiệt độ cao trong chế biến thực phẩm", 3, 2, "BB", 30, 0),
            mk("CS140T",  "Các quá trình nhiệt độ thấp trong chế biến thực phẩm", 3, 2, "BB", 30, 0),
            mk("NS326T",  "Kỹ thuật lên men thực phẩm", 3, 2, "BB", 30, 0),
            mk("NS440",   "Thực tập kỹ thuật cơ sở công nghệ thực phẩm", 3, 3, "BB", 0, 90, "", "NS326T"),
            mk("NN207",   "Dinh dưỡng người", 3, 2, "BB", 30, 0, "NS328"),
            mk("NS328",   "Quản lý chất lượng và luật thực phẩm", 3, 2, "BB", 20, 20),
            mk("NN213",   "TT. Công nghệ thực phẩm (nhà máy)", 3, 3, "BB", 0, 90, "NS328"),
            mk("NN214",   "TT. Công nghệ thực phẩm (PTN)", 3, 3, "BB", 0, 90),
            mk("CS131",   "Kinh doanh và marketing thực phẩm", 3, 2, "BB", 30, 0),

            /* Nhóm chuyên đề chế biến (chọn 10 TC) */
            mk("NS239T",  "Chuyên đề Công nghệ chế biến và bảo quản rau củ quả", 3, 2, "TC", 30, 0, "", "NN214", "TC_CN_10"),
            mk("NS393T",  "Chuyên đề Công nghệ chế biến và bảo quản ngũ cốc", 3, 2, "TC", 30, 0, "", "NN214", "TC_CN_10"),
            mk("CS141",   "Chuyên đề Công nghệ chế biến thịt và gia cầm", 3, 2, "TC", 30, 0, "", "NN214", "TC_CN_10"),
            mk("CS142",   "Chuyên đề Công nghệ chế biến thủy và hải sản", 3, 2, "TC", 30, 0, "", "NN214", "TC_CN_10"),
            mk("CS143",   "Chuyên đề Công nghệ chế biến sữa và sản phẩm sữa", 3, 2, "TC", 30, 0, "", "NN214", "TC_CN_10"),
            mk("CS144",   "Chuyên đề Công nghệ sản xuất rượu bia và nước giải khát", 3, 2, "TC", 30, 0, "", "NN214", "TC_CN_10"),
            mk("CS145",   "Chuyên đề Công nghệ chế biến đường - Bánh kẹo", 3, 2, "TC", 30, 0, "", "NN214", "TC_CN_10"),
            mk("CS146E",  "Chuyên đề Công nghệ chế biến chè, cà phê, ca cao", 3, 2, "TC", 30, 0, "", "NN214", "TC_CN_10"),

            /* Nhóm học phần tự chọn chuyên ngành (chọn 2 TC) */
            mk("NS269",   "Quản lý chuỗi sản xuất thực phẩm", 3, 2, "TC", 30, 0, "", "", "TC_CN_2"),
            mk("KT345",   "Quản trị chất lượng sản phẩm", 3, 2, "TC", 30, 0, "", "", "TC_CN_2"),
            mk("NS247E",  "Công tác kỹ sư công nghệ thực phẩm", 3, 2, "TC", 30, 0, "", "", "TC_CN_2"),
            mk("CS138",   "Sản xuất sạch hơn", 3, 2, "TC", 30, 0, "", "", "TC_CN_2"),

            /* Nhóm học phần luận văn / tự chọn tốt nghiệp (15 TC) */
            mk("NS514",   "Luận văn tốt nghiệp - CNTP", 3, 15, "TC", 0, 450, "MIN_125", "", "TC_TN_15"),
            mk("NS427",   "Tiểu luận tốt nghiệp - CNTP", 3, 6, "TC", 0, 180, "MIN_125", "", "TC_TN_15"),
            mk("NS335ET", "Thực phẩm chức năng", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("NS336T",  "Phát triển sản phẩm mới", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("NS333E",  "Công nghệ chế biến dầu - mỡ thực phẩm", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("NS339",   "Quản lý và tận dụng phụ phẩm trong sản xuất thực phẩm", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("NS341E",  "Truy xuất nguồn gốc", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("NN225E",  "Công nghệ thực phẩm truyền thống", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("NS240E",  "Công nghệ chế biến thực phẩm đóng hộp", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("NS223E",  "Công nghệ sau thu hoạch nông sản", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("NS392E",  "Kỹ thuật chế biến món ăn", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("CS311E",  "Protein và enzim học", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("CS312",   "TT. Protein và enzim học", 3, 1, "TC", 0, 30, "", "", "TC_TN_15"),
            mk("CN340E",  "Quản lý sản xuất công nghiệp", 3, 3, "TC", 30, 30, "", "", "TC_TN_15")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* =====================================================================
       3. Ngành Công nghệ Sinh học - Chương trình tiên tiến (7420201T) - 158 TC
          AV tăng cường: 17 TC; Đại cương: 47 TC (BB 42, TC 5);
          Cơ sở ngành: 40 TC (BB 40, TC 0); Chuyên ngành: 54 TC (BB 33, TC 21).
       ===================================================================== */
    function buildCnshCttt(cohortNum) {
        const gdtcList = generalEducation(cohortNum).filter(c => c.capGroup === "GDTC_3");

        const dc = [
            ...buildAvTangCuong17(),
            mk("QP010E", "Giáo dục quốc phòng và An ninh 1 (*)", 1, 2, "BB", 37, 8, "Bố trí theo nhóm ngành", "", "", true),
            mk("QP011E", "Giáo dục quốc phòng và An ninh 2 (*)", 1, 2, "BB", 22, 8, "Bố trí theo nhóm ngành", "", "", true),
            mk("QP012",  "Giáo dục quốc phòng và An ninh 3 (*)", 1, 2, "BB", 24, 21, "Bố trí theo nhóm ngành", "", "", true),
            mk("QP013",  "Giáo dục quốc phòng và An ninh 4 (*)", 1, 2, "BB", 4, 56, "Bố trí theo nhóm ngành", "", "", true),
            ...gdtcList,
            mk("CT003H", "Năng lực số ứng dụng (*)", 1, 1, "BB", 15, 0, "", "", "", true),
            mk("CT004H", "Thực hành Năng lực số ứng dụng (*)", 1, 2, "BB", 0, 60, "CT003H", "", "", true),
            mk("ML014",  "Triết học Mác - Lênin", 1, 3, "BB", 45, 0),
            mk("ML016",  "Kinh tế chính trị Mác - Lênin", 1, 2, "BB", 30, 0, "ML014"),
            mk("ML018",  "Chủ nghĩa xã hội khoa học", 1, 2, "BB", 30, 0, "ML016"),
            mk("ML019",  "Lịch sử Đảng Cộng sản Việt Nam", 1, 2, "BB", 30, 0, "ML018"),
            mk("ML021",  "Tư tưởng Hồ Chí Minh", 1, 2, "BB", 30, 0, "ML019"),
            mk("KL001E", "Pháp luật đại cương", 1, 2, "BB", 30, 0),

            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH011",  "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH014E", "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC_2"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC_2"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC_2"),

            mk("BS110C", "Sinh học đại cương 1", 1, 3, "BB", 45, 0),
            mk("BS210C", "Thực hành sinh học đại cương 1", 1, 1, "BB", 0, 30),
            mk("BT227",  "Hóa học đại cương", 1, 3, "BB", 45, 0),
            mk("BT224",  "Thực hành hóa học đại cương", 1, 1, "BB", 0, 30),
            mk("BT228",  "Hóa học hữu cơ", 1, 2, "BB", 30, 0),
            mk("BT229",  "Thực hành Hóa học hữu cơ", 1, 1, "BB", 0, 30),
            mk("BT200",  "Toán cao cấp", 1, 3, "BB", 45, 0),
            mk("BT214",  "Vật lý", 1, 3, "BB", 45, 0),
            mk("BT215",  "Thực hành Vật lý", 1, 1, "BB", 0, 30)
        ];

        const cs = [
            mk("BS111C", "Sinh học đại cương 2", 2, 3, "BB", 45, 0, "BS110C"),
            mk("BS211C", "Thực hành sinh học đại cương 2", 2, 1, "BB", 0, 30, "BS210C"),
            mk("MI301C", "Vi sinh đại cương", 2, 3, "BB", 45, 0, "BS111C"),
            mk("MI302C", "Thực hành vi sinh đại cương", 2, 1, "BB", 0, 30, "BS211C"),
            mk("BC461C", "Sinh hóa 1", 2, 3, "BB", 45, 0),
            mk("BT230",  "Thực hành sinh hóa 1", 2, 1, "BB", 0, 30, "BT229"),
            mk("BC462C", "Sinh hóa 2", 2, 3, "BB", 45, 0, "BC461C"),
            mk("BT231",  "Thực hành sinh hóa 2", 2, 1, "BB", 0, 30, "BT230"),
            mk("BT118",  "Kỹ năng viết trong khoa học và kỹ thuật", 2, 3, "BB", 45, 0),
            mk("BT202",  "Di truyền học cơ bản", 2, 3, "BB", 45, 0, "BS111C"),
            mk("BT203",  "Thực tập Di truyền học cơ bản", 2, 1, "BB", 0, 30),
            mk("BT225E", "Chuyên đề công nghệ sinh học 1", 2, 2, "BB", 30, 0),
            mk("BT226E", "Chuyên đề công nghệ sinh học 2", 2, 2, "BB", 30, 0),
            mk("BT147",  "Đạo đức và Phương pháp nghiên cứu khoa học", 2, 2, "BB", 30, 0),
            mk("BT117",  "Thống kê sinh học và Phương pháp thí nghiệm", 2, 3, "BB", 30, 30),
            mk("BT200C", "Thực tập nhận thức", 2, 1, "BB", 0, 30),
            mk("BT216",  "Công nghệ sinh học căn bản", 2, 3, "BB", 45, 0),
            mk("BT302",  "Sinh học phân tử", 2, 3, "BB", 45, 0, "BC462C"),
            mk("BT303",  "Thực tập Sinh học phân tử", 2, 1, "BB", 0, 30, "", "BT302")
        ];

        const cn = [
            mk("BT480C",  "Thực tập cơ sở sản xuất", 3, 3, "BB", 0, 90),
            mk("HR486C",  "Công nghệ sinh học trong nông nghiệp", 3, 3, "BB", 45, 0),
            mk("BT297",   "Virus học", 3, 2, "BB", 30, 0, "MI301C"),
            mk("BT298",   "Thực tập Virus học", 3, 1, "BB", 0, 30, "MI302C"),
            mk("BT223",   "Công nghệ di truyền", 3, 2, "BB", 30, 0),
            mk("BT217",   "TT. Công nghệ di truyền", 3, 1, "BB", 15, 60, "", "BT302"),
            mk("BT303CE", "Tin sinh học", 3, 3, "BB", 30, 30),
            mk("BT218",   "Công nghệ sinh học trong y dược", 3, 2, "BB", 30, 0),
            mk("BT219",   "Công nghệ sinh học trong môi trường", 3, 2, "BB", 30, 0),
            mk("BT220",   "Công nghệ sinh học thực phẩm", 3, 2, "BB", 30, 0),
            mk("BT221",   "Công nghệ sinh học vi sinh vật", 3, 2, "BB", 30, 0),
            mk("BT499C",  "Luận văn tốt nghiệp", 3, 10, "BB", 0, 300, "MIN_105"),

            /* Nhóm tự chọn chuyên ngành (21 TC) */
            mk("MM433C",  "Bộ gen vi sinh vật", 3, 2, "TC", 30, 0, "", "BT302", "TC_CN_21"),
            mk("BT306C",  "Protein học", 3, 3, "TC", 45, 0, "BC462C", "", "TC_CN_21"),
            mk("BT406C",  "TT. Protein học", 3, 1, "TC", 0, 30, "", "", "TC_CN_21"),
            mk("BT304C",  "Công nghệ lên men thực phẩm", 3, 2, "TC", 30, 0, "MI301C", "", "TC_CN_21"),
            mk("BT404C",  "TT. Công nghệ lên men thực phẩm", 3, 1, "TC", 0, 30, "MI302C", "", "TC_CN_21"),
            mk("FS440C",  "Vi sinh thực phẩm", 3, 2, "TC", 30, 0, "MI301C", "", "TC_CN_21"),
            mk("FS441C",  "TT. Vi sinh thực phẩm", 3, 1, "TC", 0, 30, "MI302C", "", "TC_CN_21"),
            mk("BT307CE", "Khía cạnh kinh tế xã hội của công nghệ sinh học", 3, 2, "TC", 30, 0, "", "", "TC_CN_21"),
            mk("BT299E",  "An toàn sinh học và hệ thống quản lý", 3, 2, "TC", 30, 0, "", "", "TC_CN_21"),
            mk("BT300E",  "Sinh lý người và động vật", 3, 3, "TC", 45, 0, "", "", "TC_CN_21"),
            mk("AQ228",   "Công nghệ sinh học trong nuôi trồng thủy sản", 3, 2, "TC", 21, 30, "", "", "TC_CN_21"),
            mk("CS443C",  "Công nghệ sinh học và chọn giống thủy sản", 3, 2, "TC", 30, 0, "", "BT302", "TC_CN_21"),
            mk("CS444C",  "TT. Công nghệ sinh học và chọn giống thủy sản", 3, 1, "TC", 0, 30, "", "", "TC_CN_21"),
            mk("BT313",   "Đa dạng sinh học", 3, 2, "TC", 30, 0, "BS111C", "", "TC_CN_21"),
            mk("BT305C",  "Nuôi cấy mô tế bào thực vật", 3, 2, "TC", 30, 0, "", "", "TC_CN_21"),
            mk("BT405C",  "TT. Nuôi cấy mô tế bào thực vật", 3, 1, "TC", 0, 30, "", "BT302", "TC_CN_21"),
            mk("CS441C",  "Công nghệ sinh học và chọn giống thực vật", 3, 2, "TC", 30, 0, "", "", "TC_CN_21"),
            mk("CS442C",  "TT. Công nghệ sinh học và chọn giống thực vật", 3, 1, "TC", 0, 30, "", "", "TC_CN_21"),
            mk("CS465C",  "Sinh lý thực vật", 3, 2, "TC", 30, 0, "BS111C", "", "TC_CN_21"),
            mk("CS466C",  "TT. Sinh lý thực vật", 3, 1, "TC", 0, 30, "", "", "TC_CN_21"),
            mk("BT148",   "Ứng dụng AI trong công nghệ sinh học", 3, 2, "TC", 30, 0, "", "", "TC_CN_21"),
            mk("BT149",   "Công nghệ sinh học nano", 3, 2, "TC", 30, 0, "", "", "TC_CN_21"),
            mk("BT150",   "Miễn dịch học và công nghệ sản xuất vaccine", 3, 2, "TC", 30, 0, "", "", "TC_CN_21")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* =====================================================================
       4. Ngành Công nghệ Sinh học (7420201) - 141 TC
          Đại cương: 47 TC (BB 32, TC 15); Cơ sở ngành: 42 TC (BB 37, TC 5); Chuyên ngành: 52 TC (BB 31, TC 21).
       ===================================================================== */
    function buildCnshDaiTra(cohortNum) {
        const dc = [
            ...buildDaiTraDCCommon(cohortNum, "XH011", "XH014E"),
            mk("TN021",  "Hóa vô cơ và hữu cơ đại cương", 1, 2, "BB", 30, 0),
            mk("TN022",  "TT. Hóa vô cơ và hữu cơ đại cương", 1, 1, "BB", 0, 30, "TN021"),
            mk("TN009E", "Toán cao cấp C", 1, 2, "BB", 30, 0),
            mk("TN016",  "Điện và quang đại cương", 1, 2, "BB", 30, 0),
            mk("TN017",  "TT. Điện và quang đại cương", 1, 1, "BB", 0, 30, "TN016")
        ];

        const cs = [
            mk("TN025",  "Sinh học đại cương A1", 2, 2, "BB", 30, 0),
            mk("TN027",  "TT. Sinh học đại cương A1", 2, 1, "BB", 0, 30, "TN025"),
            mk("TN028E", "Sinh học đại cương A2", 2, 2, "BB", 30, 0, "TN025"),
            mk("TN030",  "TT. Sinh học đại cương A2", 2, 1, "BB", 0, 30, "TN028E", "TN027"),
            mk("CS102",  "Sinh học phân tử", 2, 3, "BB", 45, 0, "", "TN028E"),
            mk("CS103",  "TT. Sinh học phân tử", 2, 1, "BB", 0, 30, "CS102"),
            mk("TN023",  "Hóa phân tích đại cương", 2, 2, "BB", 30, 0, "", "TN021"),
            mk("TN024",  "TT. Hóa phân tích đại cương", 2, 1, "BB", 0, 30, "TN023", "TN022"),
            mk("CS147",  "Đạo đức và Phương pháp nghiên cứu khoa học", 2, 2, "BB", 30, 0),
            mk("CS112",  "Vi sinh học đại cương", 2, 3, "BB", 45, 0, "TN028E"),
            mk("CS113",  "TT. Vi sinh học đại cương", 2, 1, "BB", 0, 30, "TN030", "CS112"),
            mk("CS114",  "Sinh hóa", 2, 3, "BB", 45, 0, "TN021"),
            mk("CS115",  "TT. Sinh hóa", 2, 1, "BB", 0, 30, "TN022", "CS114"),
            mk("CS118",  "Phương pháp phân tích vi sinh vật", 2, 2, "BB", 30, 0, "CS112"),
            mk("CS119",  "TT. Phương pháp phân tích vi sinh vật", 2, 1, "BB", 0, 30, "CS113", "CS118"),
            mk("CS124",  "Cơ sở di truyền học", 2, 2, "BB", 30, 0, "TN028E"),
            mk("CS125",  "TT. Cơ sở di truyền học", 2, 1, "BB", 0, 30, "", "CS124"),
            mk("CS126",  "Kỹ thuật phân tích và thiết bị", 2, 2, "BB", 30, 0),
            mk("CS127",  "TT. Kỹ thuật phân tích và thiết bị", 2, 1, "BB", 0, 30, "", "CS126"),
            mk("CS117",  "Thống kê sinh học và phương pháp thí nghiệm", 2, 3, "BB", 30, 30),
            mk("CS302E", "Nhập môn công nghệ sinh học", 2, 2, "BB", 30, 0),

            mk("CS110",  "Anh văn chuyên ngành - CNSH", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2A"),
            mk("XH019",  "Pháp văn chuyên môn - KH&CN", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2A"),
            mk("NN129",  "Sinh lý thực vật B", 2, 2, "TC", 30, 0, "", "", "TC_CSN_3"),
            mk("NN130",  "TT. Sinh lý thực vật", 2, 1, "TC", 0, 30, "", "NN129", "TC_CSN_3"),
            mk("SP417",  "Sinh lý người và động vật", 2, 3, "TC", 45, 0, "", "", "TC_CSN_3"),
            mk("CS201E", "Vi khuẩn học", 2, 3, "TC", 45, 0, "CS112", "", "TC_CSN_3"),
            mk("CS316",  "Nấm học", 2, 2, "TC", 30, 0, "CS112", "", "TC_CSN_3"),
            mk("CS317",  "TT. Nấm học", 2, 1, "TC", 0, 30, "CS113", "CS316", "TC_CSN_3"),
            mk("CS347",  "Sinh thái vi sinh vật", 2, 2, "TC", 30, 0, "", "", "TC_CSN_3"),
            mk("KT104",  "Maketing căn bản", 2, 3, "TC", 45, 0, "", "", "TC_CSN_3")
        ];

        const cn = [
            mk("CS108",  "Virus học đại cương", 3, 2, "BB", 30, 0, "CS112"),
            mk("CS116",  "TT. Virus học đại cương", 3, 1, "BB", 0, 30, "CS113", "CS108"),
            mk("CS104E", "Vi sinh học công nghiệp", 3, 2, "BB", 30, 0, "CS112"),
            mk("CS105",  "TT. Vi sinh học công nghiệp", 3, 1, "BB", 0, 30, "", "CS104E"),
            mk("CS304",  "Thực tế cơ sở - CNSH", 3, 1, "BB", 0, 30),
            mk("CS311E", "Protein và Enzim học", 3, 2, "BB", 30, 0, "CS114"),
            mk("CS312",  "TT. Protein và Enzim học", 3, 1, "BB", 0, 30, "", "CS311E"),
            mk("CS313E", "Tin sinh học", 3, 2, "BB", 15, 30),
            mk("CS320",  "Công nghệ di truyền", 3, 2, "BB", 30, 0),
            mk("CS211",  "TT. Công nghệ di truyền", 3, 1, "BB", 0, 30, "", "CS320"),
            mk("CS326E", "Báo cáo chuyên đề công nghệ sinh học", 3, 2, "BB", 30, 0),
            mk("CS327",  "Nuôi cấy mô tế bào thực vật và động vật", 3, 3, "BB", 45, 0),
            mk("CS328",  "TT. Nuôi cấy mô tế bào thực vật và động vật", 3, 1, "BB", 0, 30, "", "CS327"),
            mk("CS329",  "Công nghệ sinh học thực phẩm", 3, 2, "BB", 30, 0),
            mk("TN397",  "Sinh học miễn dịch", 3, 2, "BB", 30, 0),
            mk("CS344",  "Công nghệ sinh học trong y dược", 3, 2, "BB", 30, 0),
            mk("CS212",  "Công nghệ sinh học trong môi trường", 3, 2, "BB", 30, 0),
            mk("NN375E", "Công nghệ sinh học trong nông nghiệp", 3, 2, "BB", 20, 20),

            /* Nhóm học phần tự chọn chuyên ngành (11 TC) */
            mk("CS213E", "Vi sinh học y dược", 3, 2, "TC", 30, 0, "CS112", "", "TC_CN_11"),
            mk("CS209E", "Chẩn đoán phân tử", 3, 2, "TC", 30, 0, "", "", "TC_CN_11"),
            mk("CS338E", "Vaccin học", 3, 2, "TC", 30, 0, "", "", "TC_CN_11"),
            mk("CS343E", "Chất điều hòa sinh trưởng thực vật", 3, 2, "TC", 30, 0, "", "", "TC_CN_11"),
            mk("CS345",  "Vi sinh vật nông nghiệp", 3, 2, "TC", 30, 0, "CS112", "", "TC_CN_11"),
            mk("CS106",  "Vi sinh học môi trường", 3, 2, "TC", 30, 0, "CS112", "", "TC_CN_11"),
            mk("CS107",  "TT. Vi sinh học môi trường", 3, 1, "TC", 0, 30, "CS113", "CS106", "TC_CN_11"),
            mk("CS303",  "An toàn trong thực phẩm và môi trường", 3, 2, "TC", 30, 0, "CS112", "", "TC_CN_11"),
            mk("CS299E", "An toàn sinh học và hệ thống quản lý", 3, 2, "TC", 30, 0, "CS112", "", "TC_CN_11"),
            mk("CS300E", "Khía cạnh kinh tế xã hội của công nghệ sinh học", 3, 2, "TC", 30, 0, "", "", "TC_CN_11"),
            mk("CS318",  "Lên men thực phẩm", 3, 2, "TC", 30, 0, "", "", "TC_CN_11"),
            mk("CS319",  "TT. Lên men thực phẩm", 3, 1, "TC", 0, 30, "", "CS318", "TC_CN_11"),
            mk("CS214",  "Vi sinh học thực phẩm", 3, 2, "TC", 30, 0, "CS112", "", "TC_CN_11"),
            mk("CS215",  "TT. Vi sinh học thực phẩm", 3, 1, "TC", 0, 30, "CS113", "CS214", "TC_CN_11"),
            mk("CS148",  "Ứng dụng AI trong công nghệ sinh học", 3, 2, "TC", 30, 0, "", "", "TC_CN_11"),
            mk("CS149",  "Công nghệ sinh học nano", 3, 2, "TC", 30, 0, "", "", "TC_CN_11"),

            /* Nhóm học phần luận văn / tự chọn tốt nghiệp (10 TC) */
            mk("CS323",  "Luận văn tốt nghiệp - CNSH", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN_10"),
            mk("CS322",  "Tiêu luận tốt nghiệp - CNSH", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN_10"),
            mk("NS335E", "Thực phẩm chức năng", 3, 2, "TC", 30, 0, "", "", "TC_TN_10"),
            mk("NS114",  "Kỹ thuật các quá trình sinh học trong chế biến thực phẩm", 3, 2, "TC", 30, 0, "", "", "TC_TN_10"),
            mk("NS251",  "Độc chất học thực phẩm", 3, 2, "TC", 30, 0, "", "", "TC_TN_10"),
            mk("NS383",  "Công nghệ sinh học thực vật", 3, 2, "TC", 20, 20, "", "", "TC_TN_10"),
            mk("MT251",  "Công nghệ sinh thái", 3, 2, "TC", 20, 20, "", "", "TC_TN_10"),
            mk("MT312",  "Bảo tồn đa dạng sinh học", 3, 2, "TC", 30, 0, "", "", "TC_TN_10"),
            mk("NN442",  "Sinh học phân tử cây trồng", 3, 2, "TC", 30, 0, "", "", "TC_TN_10"),
            mk("NN495E", "Công nghệ sinh học vật nuôi", 3, 2, "TC", 20, 20, "", "", "TC_TN_10"),
            mk("NN532",  "Kiểm nghiệm dược thú y", 3, 2, "TC", 20, 20, "", "", "TC_TN_10"),
            mk("TN130",  "Sinh học rong", 3, 2, "TC", 30, 0, "", "", "TC_TN_10"),
            mk("TN339",  "Độc chất học môi trường", 3, 2, "TC", 30, 0, "", "", "TC_TN_10"),
            mk("TN384E", "Thử nghiệm sinh học", 3, 2, "TC", 30, 0, "", "", "TC_TN_10"),
            mk("TS255",  "Ứng dụng công nghệ sinh học trong thủy sản", 3, 2, "TC", 20, 20, "", "", "TC_TN_10"),
            mk("NN513",  "Công nghệ sinh học trong bảo vệ thực vật", 3, 2, "TC", 20, 20, "", "", "TC_TN_10")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* =====================================================================
       5. Ngành Công nghệ sau thu hoạch (7540104) - 161 TC
          Đại cương: 51 TC (BB 36, TC 15); Cơ sở ngành: 50 TC (BB 44, TC 6); Chuyên ngành: 60 TC (BB 35, TC 25).
       ===================================================================== */
    function buildCongNgheSauThuHoach(cohortNum) {
        const dc = [
            ...buildDaiTraDCCommon(cohortNum, "XH011E", "XH014E"),
            mk("TN059",  "Toán cao cấp B", 1, 3, "BB", 45, 0),
            mk("TN039",  "Hóa học đại cương", 1, 2, "BB", 30, 0),
            mk("TN020",  "TT. Hóa học đại cương", 1, 1, "BB", 0, 30),
            mk("TN021",  "Hóa vô cơ và hữu cơ đại cương", 1, 2, "BB", 30, 0),
            mk("TN022",  "TT. Hóa vô cơ và hữu cơ đại cương", 1, 1, "BB", 0, 30),
            mk("TN025",  "Sinh học đại cương A1", 1, 2, "BB", 30, 0),
            mk("TN027",  "TT. Sinh học đại cương A1", 1, 1, "BB", 0, 30)
        ];

        const cs = [
            mk("NS220",   "Thực tập hoạt động sau thu hoạch (Ngoài trường)", 2, 2, "BB", 0, 60),
            mk("CS128",   "Hóa sinh công nghiệp", 2, 2, "BB", 30, 0),
            mk("CS129",   "TT. Hóa sinh công nghiệp", 2, 1, "BB", 0, 30),
            mk("CS112",   "Vi sinh học đại cương", 2, 3, "BB", 45, 0),
            mk("CS113",   "Thực hành Vi sinh học đại cương", 2, 1, "BB", 0, 30),
            mk("NN152T",  "Vật lý học thực phẩm", 2, 2, "BB", 30, 0),
            mk("NS222",   "Sinh lý nông sản sau thu hoạch", 2, 2, "BB", 20, 20),
            mk("NN473",   "Quản lý dịch hại rau hoa quả", 2, 2, "BB", 20, 20),
            mk("NN125",   "Nhiệt kỹ thuật", 2, 2, "BB", 20, 20),
            mk("NS109",   "Cơ học lưu chất và vật liệu rời", 2, 2, "BB", 30, 0),
            mk("NS292",   "Truyền nhiệt", 2, 2, "BB", 30, 0, "NN125", "NS112"),
            mk("NS291",   "Truyền khối", 2, 2, "BB", 30, 0, "", "NS112"),
            mk("NS112",   "Tổng kê vật chất và năng lượng", 2, 2, "BB", 30, 0, "NN125", "NS109, NS292, NS291"),
            mk("NS113",   "Thực tập kỹ thuật thực phẩm (PTN)", 2, 2, "BB", 0, 60),
            mk("NS213",   "Thiết bị thu hoạch và bảo quản nông sản", 2, 2, "BB", 20, 20),
            mk("NN155E",  "Hình họa và Vẽ kỹ thuật", 2, 2, "BB", 20, 20),
            mk("NN226T",  "Bao bì thực phẩm", 2, 2, "BB", 30, 0),
            mk("NS441",   "Thực tập cơ sở CNSTH (nhà máy)", 2, 3, "BB", 0, 90),
            mk("NN153",   "Thống kê phép thí nghiệm - CNTP", 2, 2, "BB", 20, 20),
            mk("NN165ET", "Phương pháp nghiên cứu khoa học - CNTP", 2, 2, "BB", 20, 20),
            mk("CS132E",  "Anh văn chuyên ngành - CNSTH", 2, 2, "BB", 30, 0),

            mk("NN151",   "Phụ gia trong chế biến thực phẩm", 2, 2, "BB", 30, 0,),
            mk("NS114",   "Kỹ thuật các quá trình sinh học trong chế biến thực phẩm", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("NS215",   "Dụng cụ và thiết bị đo - CNSTH", 2, 2, "TC", 15, 30, "", "", "TC_CSN_6"),
            mk("CS133",   "Ứng dụng IoT trong hoạt động sau thu hoạch", 2, 2, "TC", 20, 20, "", "", "TC_CSN_6"),
            mk("NN166",   "An toàn và ô nhiễm trong sản xuất thực phẩm", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("NN167",   "Nước cấp, nước thải kỹ nghệ", 2, 2, "TC", 30, 0, "", "", "TC_CSN_6"),
            mk("NN157E",  "Tin học ứng dụng - CNTP", 2, 2, "TC", 15, 30, "", "", "TC_CSN_6")
        ];

        const cn = [
            mk("NN144",   "Hóa học thực phẩm", 3, 2, "BB", 30, 0),
            mk("NN145",   "Thực tập hóa học thực phẩm", 3, 1, "BB", 0, 30),
            mk("NS274",   "Seminar chuyên ngành", 3, 2, "BB", 0, 60),
            mk("CS134",   "Logistic và quản lý chuỗi cung ứng thực phẩm", 3, 2, "BB", 30, 0),
            mk("NN180",   "Nguyên lý bảo quản và chế biến thực phẩm", 3, 2, "BB", 30, 0),
            mk("NS221",   "Xử lý và tồn trữ lạnh nông sản", 3, 2, "BB", 20, 20),
            mk("NS259",   "Kỹ thuật thông gió kho bảo quản", 3, 2, "BB", 30, 0),
            mk("NS248",   "Đánh giá cảm quan và thị hiếu người tiêu dùng", 3, 2, "BB", 20, 20),
            mk("NS328",   "Quản lý chất lượng và luật thực phẩm", 3, 2, "BB", 20, 20),
            mk("NS224",   "Công nghệ sau thu hoạch rau quả", 3, 2, "BB", 30, 0),
            mk("NS223",   "Công nghệ sau thu hoạch ngũ cốc", 3, 2, "BB", 30, 0),
            mk("NS387",   "Công nghệ sau thu hoạch thủy hải sản", 3, 2, "BB", 30, 0),
            mk("NS388",   "Công nghệ sau thu hoạch súc sản", 3, 2, "BB", 30, 0),
            mk("NS390",   "Thực tập kỹ thuật sau thu hoạch (Nhà máy)", 3, 3, "BB", 0, 90),
            mk("NS391",   "Thực tập kỹ thuật sau thu hoạch (PTN)", 3, 3, "BB", 0, 90, "NS223, NS224, NS387, NS388"),
            mk("CS153",   "Thực hành nông nghiệp tốt (GAP và BAP)", 3, 2, "BB", 20, 20),
            mk("CS135",   "Kiểm soát bệnh và côn trùng nông sản thực phẩm sau thu hoạch", 3, 2, "BB", 30, 0),

            /* Nhóm tự chọn chuyên ngành (10 TC) */
            mk("CS131",   "Kinh doanh và marketing thực phẩm", 3, 2, "TC", 30, 0, "", "", "TC_CN_10"),
            mk("NN207",   "Dinh dưỡng người", 3, 2, "TC", 30, 0, "", "", "TC_CN_10"),
            mk("NS336T",  "Phát triển sản phẩm mới", 3, 2, "TC", 30, 0, "", "", "TC_CN_10"),
            mk("NS251E",  "Độc chất học thực phẩm", 3, 2, "TC", 30, 0, "", "", "TC_CN_10"),
            mk("NS339E",  "Quản lý và tận dụng phụ phẩm trong sản xuất thực phẩm", 3, 2, "TC", 20, 20, "", "", "TC_CN_10"),
            mk("NS319",   "Vi sinh thực phẩm", 3, 2, "TC", 20, 20, "", "", "TC_CN_10"),
            mk("CS138",   "Sản xuất sạch hơn", 3, 2, "TC", 30, 0, "", "", "TC_CN_10"),
            mk("NS335ET", "Thực phẩm chức năng", 3, 2, "TC", 30, 0, "", "", "TC_CN_10"),
            mk("KT005E",  "Quản trị doanh nghiệp đại cương", 3, 2, "TC", 30, 0, "", "", "TC_CN_10"),
            mk("NS193",   "Kỹ thuật sấy và bảo quản nông sản thực phẩm", 3, 2, "TC", 20, 20, "", "", "TC_CN_10"),
            mk("NS240E",  "Công nghệ chế biến thực phẩm đóng hộp", 3, 2, "TC", 30, 0, "", "", "TC_CN_10"),
            mk("NS340E",  "Môi trường - An ninh lương thực và an toàn thực phẩm", 3, 2, "TC", 30, 0, "", "", "TC_CN_10"),

            /* Nhóm học phần luận văn / tự chọn tốt nghiệp (15 TC) */
            mk("NS515",   "Luận văn tốt nghiệp - CNSTH", 3, 15, "TC", 0, 450, "MIN_125", "", "TC_TN_15"),
            mk("NS428",   "Tiểu luận tốt nghiệp - CNSTH", 3, 6, "TC", 0, 180, "MIN_125", "", "TC_TN_15"),
            mk("CS141",   "Chuyên đề Công nghệ chế biến thịt và gia cầm", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("CS142",   "Chuyên đề Công nghệ chế biến thủy và hải sản", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("CS143",   "Chuyên đề Công nghệ chế biến sữa và sản phẩm sữa", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("CS144",   "Chuyên đề Công nghệ sản xuất rượu bia và nước giải khát", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("CS145",   "Chuyên đề Công nghệ chế biến đường - Bánh kẹo", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("CS146",   "Chuyên đề Công nghệ chế biến chè, cà phê, ca cao", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("NS239T",  "Chuyên đề Công nghệ chế biến và bảo quản rau củ quả", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("NS393T",  "Chuyên đề Công nghệ chế biến và bảo quản ngũ cốc", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("NS392E",  "Kỹ thuật chế biến món ăn", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("NN225E",  "Công nghệ thực phẩm truyền thống", 3, 2, "TC", 15, 30, "", "", "TC_TN_15"),
            mk("NS333E",  "Công nghệ chế biến dầu - mỡ thực phẩm", 3, 2, "TC", 30, 0, "", "", "TC_TN_15"),
            mk("CS311E",  "Protein và enzim học", 3, 2, "TC", 15, 30, "", "", "TC_TN_15"),
            mk("CS312",   "TT. Protein và enzim học", 3, 1, "TC", 0, 30, "", "", "TC_TN_15")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* =====================================================================
       ĐĂNG KÝ ĐƠN VỊ: VIỆN CÔNG NGHỆ SINH HỌC VÀ THỰC PHẨM (K51 - K52)
       ===================================================================== */
    CTDT.registerUnit({
        name: "Viện Công nghệ sinh học và Thực phẩm",

        cohorts: {
            K51: { majors: MAJORS_CNSH_TP },
            K52: { majors: MAJORS_CNSH_TP }
        },

        curricula: {
            "7540101C": { cohorts: ["K51", "K52"], build: buildCntpClc },
            "7540101":  { cohorts: ["K51", "K52"], build: buildCntpDaiTra },
            "7420201T": { cohorts: ["K51", "K52"], build: buildCnshCttt },
            "7420201":  { cohorts: ["K51", "K52"], build: buildCnshDaiTra },
            "7540104":  { cohorts: ["K51", "K52"], build: buildCongNgheSauThuHoach }
        },

        curriculumOfMajor: {
            "7540101C": "7540101C", // Công nghệ thực phẩm (Chất lượng cao)
            "7420201T": "7420201T", // Công nghệ Sinh học - Chương trình tiên tiến
            "7540101":  "7540101",  // Công nghệ thực phẩm
            "7420201":  "7420201",  // Công nghệ Sinh học
            "7540104":  "7540104"   // Công nghệ sau thu hoạch
        }
    });
})();