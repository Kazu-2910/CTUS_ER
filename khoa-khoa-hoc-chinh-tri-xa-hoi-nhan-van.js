/* ==========================================================================
   Đơn vị đào tạo: Khoa Khoa học Chính trị, Xã hội và Nhân văn (Đại học Cần Thơ)
   - Ngành Báo chí (7320101) — Khóa 51 (QĐ 3922) & Khóa 52 (QĐ 3268)
   ========================================================================== */
(function () {
    const mk = (CTDT.helpers && CTDT.helpers.mk) || CTDT.mk || window.mk;
    const generalEducation = (CTDT.helpers && CTDT.helpers.generalEducation) || CTDT.generalEducation || window.generalEducation;

    const MAJORS_KHCT_K51 = [
        {
            group: "Chương trình đại trà",
            items: [
                { code: "7320101", name: "Báo chí" },
                { code: "7310201", name: "Chính trị học" },
                { code: "7810101", name: "Du lịch" },
                { code: "7810101H", name: "Du lịch - học tại Cơ sở Hậu Giang" },
                { code: "7810101S", name: "Du lịch - học tại Cơ sở Sóc Trăng" },
                { code: "7140204", name: "Giáo dục Công dân" },
                { code: "7320201", name: "Thông tin - Thư viện" },
                { code: "7229001", name: "Triết học" },
                { code: "7310301", name: "Xã hội học" },
                { code: "7229030", name: "Văn học" },
                { code: "7310630", name: "Việt Nam học - Chuyên ngành Hướng dẫn viên du lịch (Ngừng tuyển sinh từ năm 2024)" },
                { code: "7310630H", name: "Việt Nam học - Chuyên ngành Hướng dẫn viên du lịch - học tại Cơ sở Hậu Giang (Ngừng tuyển sinh từ năm 2024)" },
            ]
        }
    ];

    const MAJORS_KHCT_K52 = [
        {
            group: "Chương trình đại trà",
            items: [
                { code: "7320101", name: "Báo chí" },
                { code: "7310201", name: "Chính trị học" },
                { code: "7810101", name: "Du lịch" },
                { code: "7810101H", name: "Du lịch - học tại Cơ sở Hậu Giang" },
                { code: "7810101S", name: "Du lịch - học tại Cơ sở Sóc Trăng" },
                { code: "7140204", name: "Giáo dục Công dân" },
                { code: "7320201", name: "Thông tin - Thư viện" },
                { code: "7229001", name: "Triết học" },
                { code: "7229030", name: "Văn học" },
                { code: "7310301", name: "Xã hội học" }
            ]
        }
    ];

    /* Đại cương khối XH&NV (39 TC: BB 24, TC 15 — không gồm TN010, KT105, KT022) */
    function generalEducationXHNV(cohortNum) {
        const exclude = new Set(["TN010", "KT105", "KT022"]);
        return generalEducation(cohortNum).filter(c => !exclude.has(c.code));
    }

    /* ---------- Chương trình ngành Báo chí (7320101): 141 TC ----------
       Đại cương: 39 TC (BB 24, TC 15); Cơ sở ngành: 37 TC (BB 33, TC 4); Chuyên ngành: 65 TC (BB 49, TC 16). */
    function buildBaoChi(cohortNum) {
        const dc = generalEducationXHNV(cohortNum);

        const cs = [
            mk("XN196",  "Cơ sở lý luận báo chí và truyền thông", 2, 3, "BB", 45, 0),
            mk("XN197",  "Lao động nhà báo và hoạt động tòa soạn", 2, 3, "BB", 30, 30, "XN196"),
            mk("XN253",  "Pháp luật và đạo đức báo chí", 2, 2, "BB", 30, 0),
            mk("XN254",  "Tác phẩm báo chí", 2, 3, "BB", 30, 30, "XN196"),
            mk("XN255",  "Phương pháp nghiên cứu khoa học - Báo chí", 2, 2, "BB", 30, 0, "XN254"),
            mk("XN256E", "Lịch sử báo chí", 2, 2, "BB", 30, 0),
            mk("XH016",  "Mỹ học đại cương", 2, 2, "BB", 30, 0),
            mk("XN257E", "Quan hệ công chúng đại cương", 2, 2, "BB", 30, 0),
            mk("XN258",  "Lịch sử văn minh Việt Nam và Thế giới", 2, 3, "BB", 45, 0),
            mk("XN259",  "Ngôn ngữ báo chí, truyền thông", 2, 3, "BB", 30, 30, "XN196"),
            mk("XN260",  "Thực hành văn bản Tiếng Việt", 2, 3, "BB", 30, 30),
            mk("XN261E", "Đại cương văn học", 2, 3, "BB", 45, 0),
            mk("XN262E", "Lịch sử và văn hóa vùng đồng bằng sông Cửu Long", 2, 2, "BB", 30, 0),

            mk("XN263E", "Xã hội học báo chí", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            mk("XN264",  "Truyền thông và toàn cầu hóa", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            mk("XN265E", "Công chúng báo chí, truyền thông", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            mk("XN223",  "Tạo lập văn bản và giao tiếp hành chính", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            mk("XN266E", "Văn hóa doanh nghiệp", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4")
        ];

        const cn = [
            mk("XN375",  "Báo in và báo điện tử", 3, 3, "BB", 30, 30, "XN259"),
            mk("XN376",  "Phát thanh và truyền hình", 3, 3, "BB", 30, 30, "XN259"),
            mk("XN377",  "Các thể loại báo chí đương đại", 3, 4, "BB", 30, 60, "", "XN254"),
            mk("XN271",  "Ảnh báo chí", 3, 2, "BB", 20, 20),
            mk("XN272",  "Tin và bài phản ánh", 3, 3, "BB", 30, 30, "", "XN254"),
            mk("XN273",  "Phóng sự báo chí", 3, 3, "BB", 30, 30, "", "XN254"),
            mk("XN274",  "Bình luận báo chí", 3, 2, "BB", 20, 20, "", "XN254"),
            mk("XN275",  "Ký sự - Phim tài liệu", 3, 3, "BB", 30, 30, "", "XN254"),
            mk("XN276",  "Phỏng vấn báo chí", 3, 2, "BB", 20, 20, "", "XN254"),
            mk("XN277",  "Kỹ thuật và công nghệ báo chí, truyền thông", 3, 4, "BB", 27, 66),
            mk("XN200",  "Thực tế báo chí", 3, 2, "BB", 0, 60),
            mk("XN278",  "Thực tập báo chí", 3, 3, "BB", 0, 90, "", "XN200"),
            mk("XN279",  "Tiếng Anh chuyên ngành báo chí", 3, 3, "BB", 45, 0, "XN259"),
            mk("XN280",  "Biên tập báo chí, truyền thông", 3, 3, "BB", 30, 30, "XN259"),
            mk("XN281",  "Báo chí đa phương tiện", 3, 3, "BB", 40, 10, "", "XN277"),
            mk("XN282",  "Kịch bản báo chí, truyền thông", 3, 2, "BB", 20, 20, "XN259"),
            mk("XN283E", "Quản trị khủng hoảng truyền thông", 3, 2, "BB", 30, 0),
            mk("XN289",  "Thiết kế và đồ họa", 3, 2, "BB", 12, 36),

            /* Nhóm tự chọn 6 TC (N1 hoặc N2) */
            mk("XN285",  "Chuyên đề báo chí về Chính trị - Xã hội", 3, 2, "TC", 20, 20, "", "XN272", "TC_CN_6"),
            mk("XN286",  "Chuyên đề báo chí về Văn hóa", 3, 2, "TC", 20, 20, "", "XN272", "TC_CN_6"),
            mk("XN287E", "Chuyển đổi số báo chí", 3, 2, "TC", 30, 0, "", "", "TC_CN_6"),
            mk("XN288",  "Ứng dụng báo chí trên thiết bị di động", 3, 2, "TC", 20, 20, "", "XN277", "TC_CN_6"),
            mk("XN290",  "Xu hướng báo chí hiện đại", 3, 2, "TC", 20, 20, "", "", "TC_CN_6"),
            mk("XN291E", "Xây dựng thương hiệu", 3, 2, "TC", 20, 20, "", "", "TC_CN_6"),
            mk("XN292",  "Tổ chức sự kiện truyền thông", 3, 2, "TC", 20, 20, "", "", "TC_CN_6"),
            mk("XN293",  "Kỹ năng viết cho quan hệ công chúng", 3, 2, "TC", 20, 20, "", "", "TC_CN_6"),
            mk("XN294",  "Quảng cáo", 3, 2, "TC", 20, 20, "", "", "TC_CN_6"),
            mk("XN284",  "Kỹ năng dẫn chương trình", 3, 2, "TC", 20, 20, "", "", "TC_CN_6"),

            /* Nhóm tự chọn tốt nghiệp 10 TC */
            mk("XN502",  "Luận văn tốt nghiệp - Báo chí", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("XN501",  "Tiểu luận tốt nghiệp - Báo chí", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),
            mk("XN295E", "Định dạng chương trình truyền hình", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("XN296E", "Truyền thông chính sách", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("XN297E", "Kinh tế báo chí", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("XN298",  "Chiến lược và kế hoạch truyền thông", 3, 2, "TC", 20, 20, "", "", "TC_TN"),
            mk("XN299",  "Quản trị dự án truyền thông", 3, 2, "TC", 20, 20, "", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* ---------- Chương trình ngành Chính trị học (7310201): 141 TC ----------
       Đại cương: 46 TC (BB 31, TC 15); Cơ sở ngành: 44 TC (BB 37, TC 7); Chuyên ngành: 51 TC (BB 41, TC 10). */
    function buildChinhTriHoc(cohortNum) {
        const lawCode = cohortNum >= 52 ? "KL010E" : "KL001E";
        const lawName = cohortNum >= 52 ? "Pháp luật đại cương và quyền con người" : "Pháp luật đại cương";

        const dc = [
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
            mk("ML015",  "Triết học Mác - Lênin", 1, 4, "BB", 60, 0),
            mk("ML017",  "Kinh tế chính trị Mác - Lênin", 1, 3, "BB", 45, 0, "ML015"),
            mk("ML022",  "Chủ nghĩa xã hội khoa học", 1, 2, "BB", 30, 0, "ML017"),
            mk("ML020",  "Lịch sử Đảng Cộng sản Việt Nam", 1, 3, "BB", 45, 0, "ML022"),
            mk("ML023",  "Tư tưởng Hồ Chí Minh", 1, 2, "BB", 30, 0, "ML020"),
            mk(lawCode,  lawName, 1, 2, "BB", 30, 0),
            mk("ML226",  "Thống kê cho khoa học xã hội", 1, 2, "BB", 30, 0),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "BB", 30, 0),

            mk("XH011",  "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC")
        ];

        const cs = [
            mk("ML007",  "Logic học đại cương", 2, 2, "BB", 30, 0),
            mk("ML223",  "Phương pháp nghiên cứu khoa học lý luận chính trị", 2, 2, "BB", 30, 0),
            mk("ML358",  "Chính trị học", 2, 3, "BB", 45, 0),
            mk("ML139",  "Lịch sử tư tưởng chính trị", 2, 3, "BB", 45, 0),
            mk("ML208",  "Học thuyết chính trị Mác-Lênin", 2, 2, "BB", 30, 0),
            mk("ML121",  "Khoa học lãnh đạo", 2, 3, "BB", 45, 0),
            mk("ML360",  "Khoa học quản lý", 2, 3, "BB", 45, 0),
            mk("ML366",  "Chính sách công", 2, 2, "BB", 30, 0),
            mk("ML154",  "Hành chính và quản trị công", 2, 2, "BB", 30, 0),
            mk("ML251",  "Quản lý Nhà nước về kinh tế", 2, 2, "BB", 30, 0),
            mk("ML359",  "Thể chế chính trị thế giới đương đại", 2, 3, "BB", 45, 0),
            mk("ML206",  "Địa chính trị", 2, 2, "BB", 30, 0),
            mk("ML218",  "Những vấn đề kinh tế - chính trị đương đại", 2, 2, "BB", 30, 0),
            mk("ML319",  "Xây dựng Đảng", 2, 2, "BB", 30, 0),
            mk("ML227",  "Thực tế ngoài trường khoa học chính trị", 2, 2, "BB", 0, 60, "MIN_55"),
            mk("ML371",  "Niên luận Chính trị học", 2, 2, "BB", 0, 60, "ML223, ML358"),

            mk("ML144",  "Anh văn chuyên môn khoa học lý luận chính trị", 2, 3, "TC", 45, 0, "", "", "TC_CSN_3"),
            mk("ML145",  "Pháp văn chuyên môn khoa học lý luận chính trị", 2, 3, "TC", 45, 0, "", "", "TC_CSN_3"),
            mk("ML112E", "Lịch sử phong trào cộng sản và công nhân quốc tế", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2A"),
            mk("XN223",  "Tạo lập văn bản và giao tiếp hành chính", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2A"),
            mk("SP009",  "Tâm lý học đại cương", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2B"),
            mk("KT431E", "Hành vi tổ chức", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2B")
        ];

        const cn = [
            mk("ML202E", "Chính sách dân tộc của Đảng và Nhà nước Việt Nam", 3, 2, "BB", 30, 0),
            mk("ML142E", "Vấn đề tôn giáo và chính sách tôn giáo", 3, 2, "BB", 30, 0),
            mk("ML203E", "Chính sách đối ngoại của Đảng và Nhà nước Việt Nam", 3, 2, "BB", 30, 0),
            mk("ML141",  "Hệ thống chính trị Việt Nam", 3, 2, "BB", 30, 0),
            mk("ML209E", "Học thuyết về nhà nước và Nhà nước pháp quyền của chủ nghĩa Mác-Lênin", 3, 2, "BB", 30, 0),
            mk("ML228",  "Chuyên đề Lịch sử Đảng Cộng sản Việt Nam", 3, 2, "BB", 30, 0),
            mk("ML367",  "Đảng Chính trị", 3, 2, "BB", 30, 0),
            mk("ML238",  "Quyền lực chính trị", 3, 3, "BB", 45, 0),
            mk("ML368",  "Quyết sách chính trị", 3, 2, "BB", 30, 0),
            mk("ML233",  "Tư tưởng chính trị Hồ Chí Minh", 3, 2, "BB", 30, 0),
            mk("ML235",  "Chính trị Việt Nam trong thời kỳ quá độ lên Chủ nghĩa xã hội", 3, 3, "BB", 45, 0),
            mk("ML364",  "Chính trị học phát triển", 3, 3, "BB", 45, 0),
            mk("ML361",  "Phương pháp tiếp cận và xử lý tình huống chính trị", 3, 2, "BB", 30, 0),
            mk("ML155",  "Truyền thông chính trị", 3, 2, "BB", 30, 0),
            mk("ML140",  "Quan hệ chính trị quốc tế", 3, 3, "BB", 45, 0),
            mk("ML204E", "Chính trị học so sánh", 3, 3, "BB", 45, 0),
            mk("ML373",  "Các xu hướng chính trị đương đại", 3, 2, "BB", 30, 0),
            mk("ML222",  "Phương pháp giảng dạy khoa học lý luận chính trị", 3, 2, "BB", 30, 0),

            mk("ML374",  "Luận văn tốt nghiệp - Chính trị học", 3, 10, "TC", 0, 300, "MIN_105, ML371", "", "TC_TN"),
            mk("ML375",  "Tiểu luận tốt nghiệp - Chính trị học", 3, 4, "TC", 0, 120, "MIN_105, ML371", "", "TC_TN"),
            mk("ML377E", "Kinh điển chính trị học", 3, 3, "TC", 45, 0, "", "ML375", "TC_TN"),
            mk("KL375",  "Công pháp quốc tế", 3, 3, "TC", 45, 0, "", "ML375", "TC_TN"),
            mk("KT103",  "Quản trị học", 3, 3, "TC", 45, 0, "", "ML375", "TC_TN"),
            mk("ML312E", "Đạo đức học", 3, 3, "TC", 45, 0, "", "ML375", "TC_TN"),
            mk("ML253E", "Phương pháp viết bài luận và thuyết trình chính trị", 3, 3, "TC", 45, 0, "", "ML375", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }

/* ---------- Chương trình ngành Du lịch (7810101): 141 TC ----------
       Đại cương: 41 TC (BB 26, TC 15); Cơ sở ngành: 38 TC (BB 22, TC 16); Chuyên ngành: 62 TC (BB 50, TC 12). */
    function buildDuLich(cohortNum) {
        const lawCode = cohortNum >= 52 ? "KL010E" : "KL001E";
        const lawName = cohortNum >= 52 ? "Pháp luật đại cương và quyền con người" : "Pháp luật đại cương";
        const tt2Prereq = cohortNum >= 52 ? "XN145" : "XH559";

        const dc = [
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
            mk(lawCode,  lawName, 1, 2, "BB", 30, 0),
            mk("XH077",  "Thống kê ứng dụng trong khoa học xã hội", 1, 2, "BB", 30, 0),

            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH011",  "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC")
        ];

        const cs = [
            mk("SP200",  "Lịch sử văn minh Việt Nam", 2, 2, "BB", 30, 0),
            mk("SP235",  "Lịch sử văn minh thế giới", 2, 2, "BB", 30, 0),
            mk("XN121",  "Phong tục và lễ hội truyền thống của người Việt", 2, 3, "BB", 45, 0),
            mk("XN159",  "Đặc điểm văn hóa Đồng bằng sông Cửu Long", 2, 2, "BB", 30, 0),
            mk("XN123",  "Thủ tục hải quan và thanh toán quốc tế", 2, 2, "BB", 30, 0),
            mk("XN101E", "Địa lý tự nhiên Việt Nam – Du lịch", 2, 2, "BB", 30, 0),
            mk("XN127",  "Nghiệp vụ chào bán tour trong du lịch", 2, 2, "BB", 15, 30),
            mk("XN103",  "Địa lý du lịch thế giới", 2, 3, "BB", 45, 0),
            mk("XN128",  "Tâm lý và kỹ năng giao tiếp trong du lịch", 2, 2, "BB", 30, 0),
            mk("XH190",  "Y tế du lịch", 2, 2, "BB", 20, 20),

            /* Tự chọn cơ sở ngành — Nhóm 1 (2 TC) */
            mk("SP232E", "Dân tộc học đại cương", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2A"),
            mk("XN120",  "Kiến trúc và nghệ thuật truyền thống ở Việt Nam", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2A"),

            /* Tự chọn cơ sở ngành — Nhóm 2 (2 TC) */
            mk("XH313",  "Văn học Việt Nam đại cương", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2B"),
            mk("XN223",  "Tạo lập văn bản và giao tiếp hành chính", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2B"),
            mk("XN122",  "Tổ chức teambuilding và hoạt náo", 2, 2, "TC", 10, 40, "", "", "TC_CSN_2B"),

            /* Tự chọn ngoại ngữ chuyên ngành (12 TC) */
            mk("XN129",  "Anh văn Du lịch 1", 2, 4, "TC", 60, 0, "XH025", "", "TC_CSN_12"),
            mk("XN130",  "Anh văn Du lịch 2", 2, 4, "TC", 60, 0, "XH025", "", "TC_CSN_12"),
            mk("XN131",  "Anh văn Du lịch 3", 2, 4, "TC", 60, 0, "XH025", "", "TC_CSN_12"),
            mk("XN105",  "Pháp văn chuyên ngành – Du lịch 1", 2, 4, "TC", 12, 60, "FL003", "", "TC_CSN_12"),
            mk("XN106",  "Pháp văn chuyên ngành – Du lịch 2", 2, 4, "TC", 0, 60, "FL003", "", "TC_CSN_12"),
            mk("XN107",  "Pháp văn chuyên ngành – Du lịch 3", 2, 4, "TC", 0, 60, "FL003", "", "TC_CSN_12")
        ];

        const cn = [
            mk("XN132",  "Nhập môn du lịch", 3, 2, "BB", 30, 0),
            mk("XH409",  "Du lịch văn hóa", 3, 2, "BB", 30, 0, "XN132"),
            mk("XH415",  "Du lịch sinh thái", 3, 2, "BB", 30, 0, "XN132"),
            mk("XN124",  "Ứng dụng công nghệ thông tin và truyền thông trong du lịch", 3, 2, "BB", 10, 40),
            mk("XN126E", "Ứng dụng bản đồ trong du lịch", 3, 2, "BB", 15, 30),
            mk("XN302",  "Tổ chức sự kiện và du lịch MICE", 3, 2, "BB", 15, 30),
            mk("XN133",  "Du lịch cộng đồng và Homestay Việt Nam", 3, 2, "BB", 15, 30, "XN132"),
            mk("XN137",  "Ứng dụng địa danh học trong du lịch", 3, 3, "BB", 30, 30, "XN132"),
            mk("XN138",  "Tổ chức lãnh thổ du lịch Việt Nam", 3, 2, "BB", 30, 0, "XN132"),
            mk("XN139",  "Môi trường và tài nguyên du lịch", 3, 2, "BB", 30, 0, "XN132"),
            mk("XN378",  "Thực tế Du lịch 1", 3, 2, "BB", 0, 60, "XN132"),
            mk("XN141",  "Nghiệp vụ nhà hàng, khách sạn", 3, 3, "BB", 30, 30, "XN132"),
            mk("XN142",  "Chuyên đề tuyến điểm du lịch Việt Nam", 3, 3, "BB", 0, 90, "XN138"),
            mk("XN143",  "Quản trị dịch vụ và lữ hành", 3, 3, "BB", 5, 80, "XN142"),
            mk("XH557E", "Thị trường du lịch", 3, 2, "BB", 30, 0, "XN143"),
            mk("XH558",  "Kỹ năng thuyết minh du lịch", 3, 2, "BB", 0, 60, "XN142"),
            mk("XN145",  "Nghiệp vụ hướng dẫn du lịch", 3, 3, "BB", 20, 50, "XN142"),
            mk("XN146",  "Phương pháp nghiên cứu trong du lịch", 3, 2, "BB", 20, 20, "XH077"),
            mk("XN379",  "Thực tế Du lịch 2", 3, 2, "BB", 0, 60, tt2Prereq),
            mk("XN148E", "Pháp luật về du lịch", 3, 2, "BB", 30, 0, lawCode),
            /* Nhóm tự chọn chuyên ngành (2 TC) */
            mk("XN149",  "Thiết kế và quy hoạch du lịch", 3, 2, "TC", 30, 0, "XN138", "", "TC_CN_2"),
            mk("XN150",  "Quản lý điểm đến", 3, 2, "TC", 30, 0, "XN132", "", "TC_CN_2"),
            mk("XH426",  "Phát triển du lịch bền vững", 3, 2, "BB", 30, 0),
            mk("XH563",  "Thực tập nghiệp vụ du lịch", 3, 3, "BB", 0, 90, "", "XN141, XN142"),

            /* Nhóm tự chọn tốt nghiệp 10 TC */
            mk("XH440",  "Luận văn tốt nghiệp – Du lịch", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("XH439",  "Tiểu luận tốt nghiệp – Du lịch", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),
            mk("XN152E", "Nghiệp vụ pha chế và bếp", 3, 3, "TC", 30, 30, "", "", "TC_TN"),
            mk("XN241E", "Xây dựng thương hiệu sản phẩm du lịch", 3, 2, "TC", 10, 30, "", "", "TC_TN"),
            mk("XH137",  "Dân số và phát triển", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("XN153E", "Lịch sử Việt Nam đại cương", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("XN154E", "Du lịch sức khỏe", 3, 3, "TC", 30, 30, "", "", "TC_TN"),
            mk("XN155E", "Du lịch di sản", 3, 2, "TC", 10, 30, "", "", "TC_TN"),
            mk("XN156E", "Du lịch ẩm thực", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("XN157E", "Quản lý dịch vụ vận chuyển trong du lịch", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KT206E", "Đạo đức trong kinh doanh và văn hóa doanh nghiệp", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("XN226E", "Truyền thông và tiếp thị số trong du lịch", 3, 2, "TC", 15, 30, "", "", "TC_TN"),
            mk("XN158",  "Kỹ năng chụp ảnh và quay video du lịch", 3, 2, "TC", 15, 30, "", "", "TC_TN"),
            mk("XH564E", "Địa lý du lịch Đông Nam Á", 3, 2, "TC", 30, 0, "", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }

/* ---------- Chương trình ngành Giáo dục Công dân (7140204): 141 TC ----------
       Đại cương: 45 TC (BB 30, TC 15); Cơ sở ngành: 39 TC (BB 30, TC 9); Chuyên ngành: 57 TC (BB 47, TC 10). */
    function buildGiaoDucCongDan(cohortNum) {
        const lawCode = cohortNum >= 52 ? "KL010E" : "KL001E";
        const lawName = cohortNum >= 52 ? "Pháp luật đại cương và quyền con người" : "Pháp luật đại cương";

        const dc = [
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
            mk(lawCode,  lawName, 1, 2, "BB", 30, 0),
            mk("ML226",  "Thống kê cho khoa học xã hội", 1, 2, "BB", 30, 0),
            mk("SP009",  "Tâm lý học đại cương", 1, 2, "BB", 30, 0),
            mk("SG011E", "Quản lý hành chính nhà nước và Quản lý ngành GD&ĐT", 1, 2, "BB", 30, 0),

            mk("XH011E", "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC")
        ];

        const cs = [
            mk("ML007",  "Logic học đại cương", 2, 2, "BB", 30, 0),
            mk("SP010",  "Tâm lý học sư phạm", 2, 2, "BB", 20, 20, "SP009"),
            mk("SP079",  "Giáo dục học", 2, 3, "BB", 45, 0, "SP010"),
            mk("SG131",  "Hoạt động giáo dục trong nhà trường phổ thông", 2, 2, "BB", 15, 30, "SP079"),
            mk("ML223",  "Phương pháp nghiên cứu khoa học lý luận chính trị", 2, 2, "BB", 30, 0),
            mk("ML104E", "Lịch sử các học thuyết kinh tế", 2, 2, "BB", 30, 0),
            mk("ML218",  "Những vấn đề kinh tế - chính trị đương đại", 2, 2, "BB", 30, 0),
            mk("ML301",  "Công dân và pháp luật", 2, 2, "BB", 30, 0, `ML014, ${lawCode}`),
            mk("ML131E", "Ứng dụng công nghệ thông tin trong dạy học giáo dục công dân", 2, 2, "BB", 15, 30, "TN034, ML223"),
            mk("ML193",  "Kinh tế học", 2, 3, "BB", 45, 0),
            mk("SP062",  "Đạo đức và phương pháp dạy học đạo đức", 2, 2, "BB", 30, 0),
            mk("ML192E", "Đạo đức học", 2, 2, "BB", 30, 0),
            mk("ML227",  "Thực tế ngoài trường Khoa học Chính trị", 2, 2, "BB", 0, 60),
            mk("ML143",  "Tổ chức hoạt động trải nghiệm trong dạy học Giáo dục kinh tế và pháp luật", 2, 2, "BB", 30, 0),

            /* Nhóm tự chọn cơ sở ngành 1 (2 TC) */
            mk("SG394E", "Giáo dục hòa nhập", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2A"),
            mk("XH028",  "Xã hội học đại cương", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2A"),

            /* Nhóm tự chọn cơ sở ngành 2 (2 TC) */
            mk("ML112E", "Lịch sử phong trào cộng sản và công nhân quốc tế", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2B"),
            mk("KL136",  "Luật bảo vệ chăm sóc, giáo dục trẻ em", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2B"),
            mk("SG421",  "Kỹ năng xử lý tình huống sư phạm", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2B"),

            /* Nhóm tự chọn cơ sở ngành 3 (2 TC) */
            mk("ML142E", "Vấn đề tôn giáo và chính sách tôn giáo", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2C"),
            mk("XH012",  "Tiếng Việt thực hành", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2C"),

            /* Nhóm tự chọn ngoại ngữ chuyên ngành (3 TC) */
            mk("ML144",  "Anh văn chuyên môn Khoa học lý luận chính trị", 2, 3, "TC", 45, 0, "ML198", "", "TC_CSN_3"),
            mk("ML145",  "Pháp văn chuyên môn Khoa học lý luận chính trị", 2, 3, "TC", 45, 0, "ML196", "", "TC_CSN_3")
        ];

        const cn = [
            mk("ML102E", "Lý luận dạy học - GDCD", 3, 2, "BB", 30, 0, "SP079"),
            mk("ML313",  "Phương pháp giảng dạy - GDCD", 3, 2, "BB", 30, 0, "", "ML102E"),
            mk("ML128",  "Thiết kế chương trình Giáo dục công dân", 3, 2, "BB", 30, 0, "ML313"),
            mk("ML129",  "Đánh giá kết quả học tập Giáo dục công dân", 3, 2, "BB", 30, 0, "ML313"),
            mk("SP597",  "Kiến tập sư phạm", 3, 2, "BB", 0, 60),
            mk("ML146",  "Tập giảng - GDCD", 3, 4, "BB", 0, 120, "ML313, ML128"),
            mk("SP598",  "Thực tập sư phạm", 3, 3, "BB", 0, 90, "ML252, SP597"),
            mk("ML147",  "Giáo dục kinh tế", 3, 3, "BB", 45, 0, "ML016"),
            mk("SG532",  "Giáo dục kỹ năng sống và giá trị sống", 3, 3, "BB", 30, 30),
            mk("ML330",  "Chuyên đề Tư tưởng Hồ Chí Minh", 3, 2, "BB", 30, 0, "ML021"),
            mk("ML250",  "Niên luận - GDCD", 3, 2, "BB", 0, 60, "ML249, ML330"),
            mk("ML251",  "Quản lý nhà nước về kinh tế", 3, 2, "BB", 30, 0),
            mk("ML358",  "Chính trị học", 3, 3, "BB", 45, 0),
            mk("KL126",  "Luật Hiến pháp", 3, 3, "BB", 45, 0),
            mk("KL134",  "Luật dân sự", 3, 2, "BB", 30, 0),
            mk("KL135",  "Luật hình sự", 3, 2, "BB", 30, 0),
            mk("KL123",  "Luật lao động", 3, 3, "BB", 45, 0),
            mk("KL375",  "Công pháp quốc tế", 3, 3, "BB", 45, 0),
            mk("ML141",  "Hệ thống chính trị Việt Nam", 3, 2, "BB", 30, 0),

            /* Nhóm tự chọn tốt nghiệp (10 TC) */
            mk("ML327",  "Luận văn tốt nghiệp - GDCD", 3, 10, "TC", 0, 300, "MIN_105, ML250", "", "TC_TN"),
            mk("ML326",  "Tiểu luận tốt nghiệp - GDCD", 3, 4, "TC", 0, 120, "MIN_105, ML250", "", "TC_TN"),
            mk("ML320",  "Công tác Đảng và Đoàn thể trong trường học", 3, 2, "TC", 30, 0, "", "ML326", "TC_TN"),
            mk("ML245E", "Tác phẩm Kinh điển chủ nghĩa Mác-Lênin", 3, 2, "TC", 30, 0, "ML014", "ML326", "TC_TN"),
            mk("ML335E", "Kinh điển Tư tưởng Hồ Chí Minh", 3, 2, "TC", 30, 0, "ML021", "ML326", "TC_TN"),
            mk("ML319",  "Xây dựng Đảng", 3, 2, "TC", 30, 0, "", "ML326", "TC_TN"),
            mk("ML148E", "Mỹ học Mác - Lênin", 3, 2, "TC", 30, 0, "", "ML326", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* ---------- Chương trình ngành Thông tin - Thư viện (7320201): 141 TC ----------
       Đại cương: 44 TC (BB 29, TC 15); Cơ sở ngành: 35 TC (BB 32, TC 3); Chuyên ngành: 62 TC (BB 46, TC 16). */
    function buildThongTinThuVien(cohortNum) {
        const lawCode = cohortNum >= 52 ? "KL010E" : "KL001E";
        const lawName = cohortNum >= 52 ? "Pháp luật đại cương và quyền con người" : "Pháp luật đại cương";

        const dc = [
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
            mk(lawCode,  lawName, 1, 2, "BB", 30, 0),
            mk("SP009",  "Tâm lý học đại cương", 1, 2, "BB", 30, 0),
            mk("TV101",  "Xã hội thông tin", 1, 3, "BB", 45, 0),

            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH011",  "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC")
        ];

        const cs = [
            mk("TV301",  "Thiết kế Web", 2, 3, "BB", 30, 30),
            mk("TV114",  "Xác định và đánh giá nguồn tài nguyên thông tin", 2, 2, "BB", 20, 20),
            mk("TV115",  "Cấu trúc và tổ chức thông tin", 2, 3, "BB", 45, 0),
            mk("TV104E", "Công nghệ và các hệ thống thông tin", 2, 3, "BB", 45, 0),
            mk("TV137",  "Nhập môn công tác quản lý trong các cơ quan thông tin", 2, 3, "BB", 45, 0),
            mk("TV117",  "Quản lý nguồn tài nguyên thông tin", 2, 2, "BB", 30, 0),
            mk("TV122",  "Phương pháp nghiên cứu khoa học Thông tin - Thư viện", 2, 3, "BB", 45, 0),
            mk("TV132",  "Kỹ năng thông tin căn bản", 2, 2, "BB", 15, 30),
            mk("CT194",  "Biên tập Audio và Video", 2, 2, "BB", 15, 30),
            mk("TV334E", "Internet và các công nghệ trên Internet", 2, 2, "BB", 20, 20),
            mk("XN223",  "Tạo lập văn bản và giao tiếp hành chính", 2, 2, "BB", 30, 0),
            mk("TV123",  "Giao tiếp trong công sở", 2, 3, "BB", 45, 0),
            mk("TV264E", "Các hệ thống tổ chức và truy cập thông tin", 2, 2, "BB", 30, 0),

            /* Nhóm tự chọn cơ sở ngành (3 TC) */
            mk("CT179",  "Quản trị hệ thống", 2, 3, "TC", 30, 30, "", "", "TC_CSN_3"),
            mk("TV140",  "Nhập môn E-learning", 2, 3, "TC", 45, 0, "", "", "TC_CSN_3")
        ];

        const cn = [
            mk("TV265",  "Phương pháp thống kê trong Thông tin - Thư viện", 3, 2, "BB", 20, 20, "TV122"),
            mk("TV111",  "Anh văn chuyên ngành Thông tin - Thư viện 1", 3, 3, "BB", 45, 0),
            mk("TV112",  "Anh văn chuyên ngành Thông tin - Thư viện 2", 3, 3, "BB", 45, 0, "TV111"),
            mk("TV124",  "Định chủ đề", 3, 2, "BB", 15, 30, "TV115"),
            mk("TV125",  "Phân loại tài liệu", 3, 2, "BB", 15, 30, "TV124"),
            mk("TV266",  "AI trong thư viện", 3, 2, "BB", 30, 0),
            mk("TV126",  "Marketing trong thư viện và cơ quan thông tin", 3, 3, "BB", 45, 0),
            mk("TV262E", "Tự động hóa hoạt động thư viện", 3, 3, "BB", 45, 0, "TV104E"),
            mk("TV256",  "Quản lý nội dung Web", 3, 2, "BB", 15, 30),
            mk("TV326",  "Quản lý nguồn nhân lực và các tổ chức Thông tin - Thư viện", 3, 2, "BB", 30, 0, "TV137"),
            mk("TV327",  "Chính sách thông tin", 3, 2, "BB", 30, 0),
            mk("TV267",  "Thực tế Thông tin - Thư viện", 3, 2, "BB", 0, 60),
            mk("TV236",  "Thực tập thông tin thư viện", 3, 2, "BB", 0, 60, "MIN_100"),
            mk("TV311",  "Bảo quản tài liệu trong thư viện và cơ quan thông tin", 3, 2, "BB", 30, 0),
            mk("TV329",  "Mô tả tài liệu", 3, 2, "BB", 15, 30, "TV115"),
            mk("TV131",  "Tạo lập cơ sở dữ liệu TT - TV", 3, 3, "BB", 30, 30, "TV104E"),
            mk("TV314E", "Đào tạo kỹ năng thông tin", 3, 2, "BB", 30, 0, "TV132, TV114"),
            mk("TV331",  "Công tác phục vụ bạn đọc", 3, 2, "BB", 20, 20),
            mk("TV302E", "Quản lý nguồn tài liệu số", 3, 3, "BB", 45, 0),
            mk("TV133",  "Chuyên đề Thông tin - Thư viện", 3, 2, "BB", 0, 60, "TV265"),

            /* Nhóm tự chọn chuyên ngành 1 (2 TC) */
            mk("TV128",  "Nguồn thông tin kinh tế", 3, 2, "TC", 30, 0, "", "", "TC_CN_2A"),
            mk("TV129",  "Nguồn thông tin y tế", 3, 2, "TC", 30, 0, "", "", "TC_CN_2A"),
            mk("TV130",  "Nguồn thông tin khoa học công nghệ", 3, 2, "TC", 30, 0, "", "", "TC_CN_2A"),

            /* Nhóm tự chọn chuyên ngành 2 (2 TC) */
            mk("TN211",  "Nhập môn hệ thống thông tin địa lý", 3, 2, "TC", 20, 20, "", "", "TC_CN_2B"),
            mk("TV257",  "Siêu dữ liệu ứng dụng", 3, 2, "TC", 20, 20, "TV329, TV131", "", "TC_CN_2B"),

            /* Nhóm tự chọn chuyên ngành 3 (2 TC) */
            mk("TV268",  "Hệ thống mạng máy tính thư viện", 3, 2, "TC", 15, 30, "", "", "TC_CN_2C"),
            mk("TV263",  "Ứng dụng nghiệp vụ chuyên môn", 3, 2, "TC", 30, 0, "", "", "TC_CN_2C"),
            mk("KT337",  "Thương mại điện tử", 3, 2, "TC", 30, 0, "", "", "TC_CN_2C"),

            /* Nhóm tự chọn tốt nghiệp (10 TC) */
            mk("TV323",  "Luận văn tốt nghiệp - TT&TV", 3, 10, "TC", 0, 300, "MIN_105, TV133", "", "TC_TN"),
            mk("TV322",  "Tiểu luận tốt nghiệp - TT&TV", 3, 4, "TC", 0, 120, "MIN_105, TV133", "", "TC_TN"),
            mk("KT314E", "Hệ thống thông tin kinh tế", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("TV261",  "Quản trị văn phòng trong các cơ quan thông tin", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("TV269E", "Khởi nghiệp với dịch vụ thông tin", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("TV135",  "Quản lý dự án thư viện và các cơ quan thông tin", 3, 2, "TC", 15, 30, "", "", "TC_TN"),
            mk("TV136",  "Dịch vụ thư viện dành cho trẻ em", 3, 2, "TC", 20, 20, "", "", "TC_TN"),
            mk("TV310",  "Hệ thống thông tin thư viện các nước", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("TV316E", "Công tác địa chí", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("TV319E", "Kinh doanh xuất bản phẩm", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("TV332E", "Các dịch vụ thư viện đặc biệt", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("TV333E", "Xuất bản điện tử", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("XN110",  "Kỹ thuật nhiếp ảnh và quay video", 3, 2, "TC", 30, 0, "", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* ---------- Chương trình ngành Triết học (7229001): 141 TC ----------
       Đại cương: 46 TC (BB 31, TC 15); Cơ sở ngành: 35 TC (BB 33, TC 2); Chuyên ngành: 60 TC (BB 50, TC 10). */
    function buildTrietHoc(cohortNum) {
        const lawCode = cohortNum >= 52 ? "KL010E" : "KL001E";
        const lawName = cohortNum >= 52 ? "Pháp luật đại cương và quyền con người" : "Pháp luật đại cương";

        const dc = [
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
            mk("ML015",  "Triết học Mác - Lênin", 1, 4, "BB", 60, 0),
            mk("ML017",  "Kinh tế chính trị Mác - Lênin", 1, 3, "BB", 45, 0, "ML015"),
            mk("ML022",  "Chủ nghĩa xã hội khoa học", 1, 2, "BB", 30, 0, "ML017"),
            mk("ML020",  "Lịch sử Đảng Cộng sản Việt Nam", 1, 3, "BB", 45, 0, "ML022"),
            mk("ML023",  "Tư tưởng Hồ Chí Minh", 1, 2, "BB", 30, 0, "ML020"),
            mk(lawCode,  lawName, 1, 2, "BB", 30, 0),
            mk("ML226",  "Thống kê cho khoa học xã hội", 1, 2, "BB", 30, 0),
            mk("SP009",  "Tâm lý học đại cương", 1, 2, "BB", 30, 0),

            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH011",  "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC")
        ];

        const cs = [
            /* Nhóm tự chọn ngoại ngữ chuyên ngành (2 TC) */
            mk("ML194",  "Anh văn chuyên môn - Triết học", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2A"),
            mk("ML195",  "Pháp văn chuyên môn - Triết học", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2A"),

            mk("ML122",  "Phương pháp nghiên cứu khoa học - Triết học", 2, 2, "BB", 30, 0),
            mk("SP023",  "Lịch sử Việt Nam đại cương", 2, 3, "BB", 45, 0),
            mk("SP234",  "Lý luận và lịch sử tôn giáo", 2, 2, "BB", 30, 0),
            mk("ML123E", "Triết học trong khoa học tự nhiên", 2, 2, "BB", 30, 0),
            mk("XH016",  "Mỹ học đại cương", 2, 2, "BB", 30, 0),
            mk("ML312E", "Đạo đức học", 2, 3, "BB", 45, 0),
            mk("ML358",  "Chính trị học", 2, 3, "BB", 45, 0),
            mk("ML149",  "Khoa học tổ chức", 2, 2, "BB", 30, 0),
            mk("ML150",  "Triết học về trí tuệ nhân tạo", 2, 2, "BB", 30, 0),
            mk("ML126",  "Thực tế ngoài trường - Triết học", 2, 2, "BB", 0, 60),
            mk("ML007",  "Logic học đại cương", 2, 2, "BB", 30, 0),
            mk("ML346E", "Logic biện chứng", 2, 2, "BB", 30, 0, "ML007"),
            mk("ML209E", "Học thuyết về nhà nước và nhà nước pháp quyền của chủ nghĩa Mác-Lênin", 2, 2, "BB", 30, 0),
            mk("ML348",  "Phương pháp giảng dạy Triết học", 2, 2, "BB", 30, 0),
            mk("ML151",  "Quản trị và phát triển nguồn nhân lực", 2, 2, "BB", 30, 0)
        ];

        const cn = [
            mk("ML210",  "Lịch sử triết học Ấn Độ - cổ trung đại", 3, 3, "BB", 45, 0),
            mk("ML215",  "Lịch sử triết học Trung Hoa - cổ trung đại", 3, 4, "BB", 60, 0),
            mk("ML212",  "Lịch sử triết học Hy Lạp - La Mã cổ đại", 3, 3, "BB", 45, 0),
            mk("ML214",  "Lịch sử triết học Tây Âu thời trung cổ", 3, 2, "BB", 30, 0),
            mk("ML213",  "Lịch sử triết học Tây Âu thời kỳ phục hưng và cận đại", 3, 3, "BB", 45, 0),
            mk("ML211",  "Lịch sử triết học cổ điển Đức", 3, 3, "BB", 45, 0),
            mk("ML344E", "Lịch sử triết học Mác - Lênin", 3, 2, "BB", 30, 0, "ML211"),
            mk("ML242",  "Lịch sử tư tưởng triết học Việt Nam", 3, 3, "BB", 45, 0),
            mk("ML230",  "Triết học phương Tây hiện đại", 3, 3, "BB", 45, 0, "ML344E"),
            mk("ML349",  "Chuyên đề Chủ nghĩa duy vật biện chứng", 3, 2, "BB", 30, 0, "ML344E"),
            mk("ML350",  "Chuyên đề Phép biện chứng duy vật", 3, 3, "BB", 45, 0, "ML349"),
            mk("ML247",  "Chuyên đề Lý luận nhận thức", 3, 2, "BB", 30, 0, "ML350"),
            mk("ML351",  "Chuyên đề Lý luận hình thái kinh tế - xã hội", 3, 3, "BB", 45, 0, "ML350"),
            mk("ML352E", "Tư tưởng triết học Hồ Chí Minh", 3, 2, "BB", 30, 0),
            mk("ML236",  "Chuyên đề Triết học về con người", 3, 3, "BB", 45, 0, "ML350"),
            mk("ML237",  "Tác phẩm kinh điển triết học", 3, 3, "BB", 45, 0, "ML350"),
            mk("ML239",  "Niên luận Lịch sử Triết học", 3, 2, "BB", 0, 60, "", "ML344E"),
            mk("ML240",  "Niên luận Triết học duy vật biện chứng", 3, 2, "BB", 0, 60, "", "ML350"),
            mk("ML241",  "Niên luận Triết học duy vật lịch sử", 3, 2, "BB", 0, 60, "", "ML351"),

            /* Nhóm tự chọn tốt nghiệp (10 TC) */
            mk("ML401",  "Luận văn tốt nghiệp - Triết học", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("ML402",  "Tiểu luận tốt nghiệp - Triết học", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),
            mk("ML152",  "Triết học khoa học", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("ML153",  "Lý thuyết về công quyền", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("ML231E", "Triết học văn hóa", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("ML232E", "Triết học xã hội", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("ML234E", "Tư tưởng triết học trong kinh doanh", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("ML225E", "Phương thức sản xuất châu Á", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("ML121",  "Khoa học lãnh đạo", 3, 3, "TC", 45, 0, "", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* ---------- Chương trình ngành Văn học (7229030): 141 TC ----------
       Đại cương: 39 TC (BB 24, TC 15); Cơ sở ngành: 35 TC (BB 31, TC 4); Chuyên ngành: 67 TC (BB 51, TC 16). */
    function buildVanHoc(cohortNum) {
        const lawCode = cohortNum >= 52 ? "KL010E" : "KL001E";
        const lawName = cohortNum >= 52 ? "Pháp luật đại cương và quyền con người" : "Pháp luật đại cương";

        const dc = [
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
            mk(lawCode,  lawName, 1, 2, "BB", 30, 0),

            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC")
        ];

        const cs = [
            mk("XH016",  "Mỹ học đại cương", 2, 2, "BB", 30, 0),
            mk("XN204",  "Đại cương văn hóa Việt Nam", 2, 3, "BB", 45, 0),
            mk("XN209",  "Nghệ thuật học", 2, 2, "BB", 30, 0),
            mk("XN216",  "Nguyên lý lý luận văn học", 2, 3, "BB", 45, 0),
            mk("XN187",  "Tác phẩm và thể loại văn học", 2, 3, "BB", 45, 0, "XN216"),
            mk("SP531",  "Tiến trình văn học", 2, 2, "BB", 30, 0, "XN216"),
            mk("XN188",  "Hán văn", 2, 3, "BB", 30, 30),
            mk("XH196",  "Chữ Nôm", 2, 3, "BB", 45, 0, "XN188"),
            mk("XN214",  "Ngữ âm - Từ vựng - Ngữ nghĩa tiếng Việt", 2, 3, "BB", 45, 0),
            mk("XN215",  "Ngữ pháp học tiếng Việt", 2, 3, "BB", 45, 0, "XN214"),
            mk("SP533",  "Phong cách học tiếng Việt", 2, 2, "BB", 30, 0),
            mk("XN223",  "Tạo lập văn bản và giao tiếp hành chính", 2, 2, "BB", 30, 0),

            /* Nhóm tự chọn cơ sở ngành (4 TC) */
            mk("XH580",  "Từ Hán Việt", 2, 2, "TC", 30, 0, "XN214", "", "TC_CSN_4"),
            mk("XN201E", "Báo chí truyền thông đại cương", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            mk("XN219E", "Phê bình văn học Việt Nam hiện đại", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            mk("XH114E", "Các thể thơ Việt Nam", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4")
        ];

        const cn = [
            mk("XH567",  "Văn học dân gian đại cương", 3, 3, "BB", 45, 0),
            mk("XN240",  "Văn học Việt Nam từ thế kỷ X đến giữa thế kỷ XVIII", 3, 3, "BB", 45, 0),
            mk("XN247",  "Văn học Việt Nam từ giữa thế kỷ XVIII đến hết thế kỷ XIX", 3, 3, "BB", 45, 0, "XN240"),
            mk("XN236",  "Văn học Việt Nam 1900-1945", 3, 4, "BB", 60, 0, "XN247"),
            mk("XN237",  "Văn học Việt Nam 1945-1975", 3, 3, "BB", 45, 0, "XN236"),
            mk("XN238",  "Văn học Việt Nam từ 1975 đến nay", 3, 2, "BB", 30, 0, "XN237"),
            mk("XN235",  "Văn học Trung Quốc", 3, 4, "BB", 60, 0),
            mk("XN248",  "Văn học Ấn Độ và Đông Bắc Á", 3, 3, "BB", 45, 0),
            mk("XN189",  "Văn học châu Âu từ cổ đại đến đương đại", 3, 4, "BB", 60, 0),
            mk("XN233",  "Văn học Nga", 3, 4, "BB", 60, 0),
            mk("XN250",  "Văn học Mỹ và các nước Mỹ Latinh", 3, 3, "BB", 45, 0),
            mk("XN251",  "Lý luận văn học hiện đại trong nghiên cứu tác phẩm", 3, 3, "BB", 45, 0, "XN216"),
            mk("XH116",  "Phương pháp nghiên cứu văn học", 3, 2, "BB", 30, 0),
            mk("XN190",  "Niên luận - Văn học", 3, 2, "BB", 0, 60, "MIN_60"),
            mk("XH193",  "Kỹ năng giao tiếp xã hội", 3, 2, "BB", 30, 0),
            mk("XN191",  "Văn học và văn hóa đại chúng", 3, 2, "BB", 15, 30),
            mk("XH218",  "Thực tế ngoài trường - Văn học", 3, 2, "BB", 0, 60),
            mk("XN192",  "Thực tập văn học", 3, 2, "BB", 0, 60),

            /* Nhóm tự chọn chuyên ngành - Định hướng N1 (6 TC) */
            mk("XN222",  "Sáng tác và biên tập tác phẩm văn chương", 3, 2, "TC", 30, 0, "", "", "TC_CN_N1"),
            mk("XH113E", "Ngôn ngữ văn chương", 3, 2, "TC", 30, 0, "", "", "TC_CN_N1"),
            mk("SG298",  "Ngữ dụng học tiếng Việt", 3, 2, "TC", 30, 0, "", "", "TC_CN_N1"),
            mk("XN227E", "Văn hoá Nam Bộ", 3, 2, "TC", 30, 0, "", "", "TC_CN_N1"),
            mk("XN193",  "Thực hành văn học", 3, 2, "TC", 0, 60, "", "", "TC_CN_N1"),
            mk("XN194E", "Văn học Đồng bằng sông Cửu Long đương đại", 3, 2, "TC", 30, 0, "", "", "TC_CN_N1"),

            /* Nhóm tự chọn chuyên ngành - Định hướng N2 (6 TC) */
            mk("XN202",  "Biên tập các loại hình báo chí truyền thông", 3, 2, "TC", 30, 0, "", "", "TC_CN_N2"),
            mk("XN213",  "Nghiệp vụ nhà báo", 3, 2, "TC", 20, 20, "", "", "TC_CN_N2"),
            mk("XH117",  "Ngôn ngữ báo chí", 3, 2, "TC", 30, 0, "", "", "TC_CN_N2"),
            mk("XN224",  "Thể loại báo chí", 3, 2, "TC", 30, 0, "", "", "TC_CN_N2"),
            mk("XN243",  "Kịch bản truyền thông", 3, 2, "TC", 30, 0, "", "", "TC_CN_N2"),
            mk("XN195",  "Thực hành báo chí và truyền thông", 3, 2, "TC", 0, 60, "", "", "TC_CN_N2"),

            /* Nhóm tự chọn tốt nghiệp (10 TC) */
            mk("XH347",  "Luận văn tốt nghiệp - Văn học", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("XH346",  "Tiểu luận tốt nghiệp - Văn học", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),
            mk("XN199",  "Ngữ pháp học chức năng tiếng Việt", 3, 2, "TC", 30, 0, "XN215", "", "TC_TN"),
            mk("XH579E", "Tiểu thuyết Việt Nam hiện đại", 3, 2, "TC", 30, 0, "XN236", "", "TC_TN"),
            mk("XN230E", "Văn học Đông Nam Á", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("XH581E", "Tiểu thuyết cổ điển Trung Quốc", 3, 2, "TC", 30, 0, "XN235", "", "TC_TN"),
            mk("XN229E", "Văn học dân gian Nam Bộ", 3, 2, "TC", 30, 0, "XH567", "", "TC_TN"),
            mk("XH583E", "Tiếp nhận văn học", 3, 2, "TC", 30, 0, "", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }

    /* ---------- Chương trình ngành Xã hội học (7310301): 141 TC ----------
       Đại cương: 41 TC (BB 26, TC 15); Cơ sở ngành: 49 TC (BB 43, TC 6); Chuyên ngành: 51 TC (BB 37, TC 14). */
    function buildXaHoiHoc(cohortNum) {
        const lawCode = cohortNum >= 52 ? "KL010E" : "KL001E";
        const lawName = cohortNum >= 52 ? "Pháp luật đại cương và quyền con người" : "Pháp luật đại cương";

        const dc = [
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
            mk(lawCode,  lawName, 1, 2, "BB", 30, 0),
            mk("SP009",  "Tâm lý học đại cương", 1, 2, "BB", 30, 0),

            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH011",  "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC")
        ];

        const cs = [
            mk("XH078",  "Nhập môn xã hội học", 2, 3, "BB", 45, 0),
            mk("XH076",  "Tâm lý học xã hội", 2, 2, "BB", 30, 0),
            mk("XN113",  "Công tác xã hội", 2, 3, "BB", 45, 0),
            mk("XN343",  "Lịch sử xã hội học", 2, 3, "BB", 45, 0),
            mk("XN220",  "Phương pháp nghiên cứu khoa học xã hội", 2, 3, "BB", 45, 0),
            mk("XH077",  "Thống kê ứng dụng trong khoa học xã hội", 2, 2, "BB", 30, 0),
            mk("XN203",  "Chính sách công", 2, 3, "BB", 30, 30),
            mk("XN115E", "Nhân học đại cương", 2, 2, "BB", 30, 0),
            mk("XN118",  "Các vấn đề xã hội đương đại", 2, 3, "BB", 45, 0),
            mk("XN119",  "Sinh kế, đánh giá nông thôn có sự tham gia (PRA)", 2, 3, "BB", 30, 30),
            mk("PD303",  "Phát triển cộng đồng", 2, 3, "BB", 35, 20),
            mk("XH137",  "Dân số và phát triển", 2, 2, "BB", 30, 0),
            mk("XN244",  "Lý thuyết xã hội học hiện đại", 2, 3, "BB", 45, 0),
            mk("PD330",  "Xây dựng và quản lý dự án phát triển nông thôn", 2, 2, "BB", 25, 10),
            mk("XN217",  "Phân tích và xử lý số liệu", 2, 3, "BB", 0, 90),
            mk("XN218",  "Phát triển bền vững", 2, 3, "BB", 30, 30),

            /* Nhóm tự chọn cơ sở ngành 1 (4 TC) */
            mk("XN372E", "Xã hội học lối sống", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            mk("PD309",  "Tổ chức Chính trị - Xã hội - Nghề nghiệp", 2, 2, "TC", 25, 10, "", "", "TC_CSN_4"),
            mk("KT214",  "Tổ chức sự kiện", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            mk("XN110",  "Kỹ thuật nhiếp ảnh và quay video", 2, 2, "TC", 30, 0, "", "", "TC_CSN_4"),
            

            /* Nhóm tự chọn cơ sở ngành 2 (2 TC) */
            mk("XH584",  "Văn hóa, dân cư, môi trường Đồng bằng sông Cửu Long", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2A"),
            mk("XH016",  "Mỹ học đại cương", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2A"),
        ];

        const cn = [
            mk("XN114",  "Anh văn chuyên ngành - XHH", 3, 3, "BB", 45, 0),
            mk("XN341",  "Thực tế xã hội học", 3, 2, "BB", 0, 60),
            mk("XN225",  "Thực hành công tác xã hội", 3, 3, "BB", 15, 60),
            mk("XN210",  "Nghiên cứu khoa học xã hội ứng dụng", 3, 4, "BB", 30, 60),
            mk("XN347",  "Xã hội học nông thôn", 3, 3, "BB", 30, 30),
            mk("XN348E", "Xã hội học đô thị", 3, 2, "BB", 30, 0),
            mk("XN349",  "Xã hội học kinh tế", 3, 2, "BB", 30, 0),
            mk("XN353",  "Xã hội học gia đình", 3, 3, "BB", 30, 30),
            mk("XN354",  "Xã hội học về giới", 3, 3, "BB", 45, 0),
            mk("XN363",  "Xã hội học chính trị", 3, 2, "BB", 30, 0),
            mk("XN355",  "Xã hội học truyền thông đại chúng", 3, 3, "BB", 30, 30),
            mk("XN245",  "Thực tập nghề nghiệp cuối khóa", 3, 3, "BB", 0, 90),
            mk("XN366E", "Xã hội học y tế", 3, 2, "BB", 30, 0),
            mk("XN367",  "Xã hội học quản lý", 3, 2, "BB", 30, 0),

            /* Nhóm tự chọn chuyên ngành (4 TC) */
            mk("XN223",  "Tạo lập văn bản và giao tiếp hành chính", 3, 2, "TC", 30, 0, "", "", "TC_CN_4"),
            mk("XN365E", "Xã hội học tôn giáo", 3, 2, "TC", 30, 0, "", "", "TC_CN_4"),
            mk("XN364",  "Xã hội học tội phạm", 3, 2, "TC", 30, 0, "", "", "TC_CN_4"),
            mk("KN001E", "Kỹ năng mềm", 3, 2, "TC", 20, 20, "", "", "TC_CN_4"),

            /* Nhóm tự chọn tốt nghiệp (10 TC) */
            mk("XN381",  "Luận văn tốt nghiệp", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("XN382",  "Tiểu luận tốt nghiệp", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),
            mk("XN371",  "Xã hội học về dư luận xã hội", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("XN369E", "Xã hội học môi trường", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("XN205E", "Địa lý nhân văn", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("XN370E", "Xã hội học giáo dục", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("XN352E", "Xã hội học văn hóa", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("XN373E", "Xã hội học du lịch", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KT431E", "Hành vi tổ chức", 3, 2, "TC", 30, 0, "", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }
/* ---------- Chương trình ngành Việt Nam học - Chuyên ngành Hướng dẫn viên du lịch (7310630): 141 TC ----------
       Áp dụng K51 (QĐ 2423/QĐ-ĐHCT ngày 05/6/2023), ngừng tuyển sinh từ năm 2024; có cả Cơ sở Hậu Giang (7310630H).
       Đại cương: 41 TC (BB 26, TC 15); Cơ sở ngành: 41 TC (BB 25, TC 16); Chuyên ngành: 59 TC (BB 45, TC 14). */
    function buildVietNamHoc(cohortNum) {
        const dc = [
            mk("QP010E", "Giáo dục quốc phòng và An ninh 1 (*)", 1, 2, "BB", 37, 8, "Bố trí theo nhóm ngành"),
            mk("QP011E", "Giáo dục quốc phòng và An ninh 2 (*)", 1, 2, "BB", 22, 8, "Bố trí theo nhóm ngành"),
            mk("QP012",  "Giáo dục quốc phòng và An ninh 3 (*)", 1, 2, "BB", 24, 21, "Bố trí theo nhóm ngành"),
            mk("QP013",  "Giáo dục quốc phòng và An ninh 4 (*)", 1, 2, "BB", 4, 56, "Bố trí theo nhóm ngành"),
            ...generalEducation(cohortNum).filter(c => c.capGroup === "GDTC_3"),

            mk("XH023",  "Anh văn căn bản 1 (*)", 1, 4, "TC", 60, 0, "", "", "NN_10"),
            mk("XH024",  "Anh văn căn bản 2 (*)", 1, 3, "TC", 45, 0, "XH023", "", "NN_10"),
            mk("XH025",  "Anh văn căn bản 3 (*)", 1, 3, "TC", 45, 0, "XH024", "", "NN_10"),
            mk("XH031",  "Anh văn tăng cường 1 (*)", 1, 4, "TC", 60, 0, "XH025", "", "NN_10"),
            mk("XH032",  "Anh văn tăng cường 2 (*)", 1, 3, "TC", 45, 0, "XH031", "", "NN_10"),
            mk("XH033",  "Anh văn tăng cường 3 (*)", 1, 3, "TC", 45, 0, "XH032", "", "NN_10"),
            mk("FL001",  "Pháp văn căn bản 1 (*)", 1, 4, "TC", 60, 0, "", "", "NN_10"),
            mk("FL002",  "Pháp văn căn bản 2 (*)", 1, 3, "TC", 45, 0, "FL001", "", "NN_10"),
            mk("FL003",  "Pháp văn căn bản 3 (*)", 1, 3, "TC", 45, 0, "FL002", "", "NN_10"),
            mk("FL007",  "Pháp văn tăng cường 1 (*)", 1, 4, "TC", 60, 0, "FL003", "", "NN_10"),
            mk("FL008",  "Pháp văn tăng cường 2 (*)", 1, 3, "TC", 45, 0, "FL007", "", "NN_10"),
            mk("FL009",  "Pháp văn tăng cường 3 (*)", 1, 3, "TC", 45, 0, "FL008", "", "NN_10"),

            mk("TN033",  "Tin học căn bản (*)", 1, 1, "BB", 15, 0),
            mk("TN034",  "Thực hành Tin học căn bản (*)", 1, 2, "BB", 0, 60, "TN033"),
            mk("ML014",  "Triết học Mác - Lênin", 1, 3, "BB", 45, 0),
            mk("ML016",  "Kinh tế chính trị Mác - Lênin", 1, 2, "BB", 30, 0, "ML014"),
            mk("ML018",  "Chủ nghĩa xã hội khoa học", 1, 2, "BB", 30, 0, "ML016"),
            mk("ML019",  "Lịch sử Đảng Cộng sản Việt Nam", 1, 2, "BB", 30, 0, "ML018"),
            mk("ML021",  "Tư tưởng Hồ Chí Minh", 1, 2, "BB", 30, 0, "ML019"),
            mk("KL001E", "Pháp luật đại cương", 1, 2, "BB", 30, 0),
            mk("XH077",  "Thống kê ứng dụng trong khoa học xã hội", 1, 2, "BB", 15, 30),

            /* Tự chọn đại cương (chọn 2 TC) */
            mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH011",  "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("KT022",  "Kỹ năng giao tiếp", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
            mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC")
        ];

        const cs = [
            mk("SP200",  "Lịch sử văn minh Việt Nam", 2, 2, "BB", 30, 0),
            mk("SP235",  "Lịch sử văn minh thế giới", 2, 2, "BB", 30, 0),
            mk("XN234",  "Phong tục và lễ hội Việt Nam", 2, 2, "BB", 30, 0),
            mk("XH584",  "Văn hóa, dân cư, môi trường Đồng bằng sông Cửu Long", 2, 2, "BB", 30, 0),
            mk("XN198",  "Nghiệp vụ xuất nhập cảnh và thanh toán quốc tế", 2, 2, "BB", 30, 0),
            mk("XH151E", "Ứng dụng công nghệ thông tin trong du lịch", 2, 2, "BB", 15, 30, "TN034"),
            mk("XH386",  "Bản đồ du lịch", 2, 2, "BB", 15, 30),
            mk("XN101",  "Địa lý tự nhiên Việt Nam - Du lịch", 2, 2, "BB", 30, 0),
            mk("XN212",  "Nghiệp vụ chào bán tour và chăm sóc khách hàng", 2, 2, "BB", 30, 0),
            mk("XN103",  "Địa lý du lịch thế giới", 2, 3, "BB", 45, 0),
            mk("XH429",  "Tâm lý du khách và nghệ thuật giao tiếp", 2, 2, "BB", 30, 0),
            mk("XH190",  "Y tế du lịch", 2, 2, "BB", 20, 20),

            /* Tự chọn cơ sở ngành — Nhóm 1 (2 TC) */
            mk("SP232E", "Dân tộc học đại cương", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2A"),
            mk("XN206",  "Kiến trúc và nghệ thuật truyền thống Việt Nam", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2A"),

            /* Tự chọn cơ sở ngành — Nhóm 2 (2 TC) */
            mk("XH313",  "Văn học Việt Nam đại cương", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2B"),
            mk("XN223",  "Tạo lập văn bản và giao tiếp hành chính", 2, 2, "TC", 30, 0, "", "", "TC_CSN_2B"),

            /* Tự chọn ngoại ngữ chuyên ngành (chọn 12 TC: Anh hoặc Pháp) */
            mk("XH187",  "Tiếng Anh chuyên ngành - Du lịch 1", 2, 4, "TC", 60, 0, "XH025", "", "TC_CSN_12"),
            mk("XH188",  "Tiếng Anh chuyên ngành - Du lịch 2", 2, 4, "TC", 60, 0, "XH025", "", "TC_CSN_12"),
            mk("XH189",  "Tiếng Anh chuyên ngành - Du lịch 3", 2, 4, "TC", 60, 0, "XH025", "", "TC_CSN_12"),
            mk("XN105",  "Tiếng Pháp chuyên ngành - Du lịch 1", 2, 4, "TC", 60, 0, "FL003", "", "TC_CSN_12"),
            mk("XN106",  "Tiếng Pháp chuyên ngành - Du lịch 2", 2, 4, "TC", 60, 0, "FL003", "", "TC_CSN_12"),
            mk("XN107",  "Tiếng Pháp chuyên ngành - Du lịch 3", 2, 4, "TC", 60, 0, "FL003", "", "TC_CSN_12")
        ];

        const cn = [
            mk("XH414",  "Tổng quan du lịch", 3, 2, "BB", 30, 0),
            mk("XH409",  "Du lịch văn hóa", 3, 2, "BB", 30, 0, "XH414"),
            mk("XH415E", "Du lịch sinh thái", 3, 2, "BB", 30, 0, "XH414"),
            mk("XN302",  "Tổ chức sự kiện và Du lịch MICE", 3, 2, "BB", 30, 0),

            /* Tự chọn chuyên ngành — Nhóm 1 (2 TC) */
            mk("XN301",  "Du lịch cộng đồng và Homestay", 3, 2, "TC", 30, 0, "XH414", "", "TC_CN_2A"),
            mk("XN303E", "Du lịch biển đảo", 3, 2, "TC", 30, 0, "XH414", "", "TC_CN_2A"),
            /* Tự chọn chuyên ngành — Nhóm 2 (2 TC) */
            mk("XN304",  "Du lịch tôn giáo - tâm linh", 3, 2, "TC", 30, 0, "XH414", "", "TC_CN_2B"),
            mk("XN305E", "Du lịch làng nghề", 3, 2, "TC", 30, 0, "XH414", "", "TC_CN_2B"),

            mk("XH435",  "Địa danh du lịch Việt Nam", 3, 2, "BB", 30, 0, "XH414"),
            mk("XH416",  "Hệ thống lãnh thổ du lịch", 3, 2, "BB", 30, 0, "XH414"),
            mk("XH556",  "Tài nguyên và môi trường du lịch Việt Nam", 3, 2, "BB", 30, 0, "XH414"),
            mk("XN306",  "Thực tế ngoài trường - Du lịch 1", 3, 2, "BB", 0, 60, "XH414"),
            mk("XN307",  "Nghiệp vụ nhà hàng, khách sạn - Du lịch", 3, 3, "BB", 30, 30, "XH414"),
            mk("XN374",  "Chuyên đề tuyến điểm du lịch", 3, 3, "BB", 10, 70, "XH416"),
            mk("XH442",  "Lữ hành nội địa và quốc tế", 3, 3, "BB", 15, 60, "XH416"),
            mk("XH557E", "Thị trường du lịch", 3, 2, "BB", 30, 0, "XH442"),
            mk("XH558",  "Kỹ năng thuyết trình du lịch", 3, 2, "BB", 15, 30),
            mk("XH559",  "Nghiệp vụ hướng dẫn du lịch", 3, 3, "BB", 30, 30, "XN374"),
            mk("XH560",  "Phương pháp nghiên cứu - Du lịch", 3, 2, "BB", 20, 20, "XH077, XH414"),
            mk("XN246",  "Thực tế ngoài trường - Du lịch 2", 3, 2, "BB", 0, 60, "XH559"),
            mk("XN310E", "Luật du lịch", 3, 2, "BB", 30, 0, "KL001E, XH414"),
            mk("XH562",  "Quy hoạch du lịch", 3, 2, "BB", 30, 0, "XH416"),
            mk("XH426",  "Phát triển du lịch bền vững", 3, 2, "BB", 30, 0, "XH409, XH415E"),
            mk("XH563",  "Thực tập nghiệp vụ du lịch", 3, 3, "BB", 0, 90, "XH559, XN307"),

            /* Nhóm tự chọn tốt nghiệp 10 TC */
            mk("XH440",  "Luận văn tốt nghiệp - Du lịch", 3, 10, "TC", 0, 300, "MIN_105", "", "TC_TN"),
            mk("XH439",  "Tiểu luận tốt nghiệp - Du lịch", 3, 4, "TC", 0, 120, "MIN_105", "", "TC_TN"),
            mk("XN207",  "Kỹ năng hoạt náo và tổ chức teambuilding", 3, 2, "TC", 10, 40, "", "", "TC_TN"),
            mk("XN211",  "Nghiệp vụ bếp và bar", 3, 2, "TC", 15, 30, "", "", "TC_TN"),
            mk("XN241E", "Xây dựng thương hiệu sản phẩm du lịch", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("XH137",  "Dân số và phát triển", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("SP019",  "Danh nhân đất Việt", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("KT206E", "Đạo đức kinh doanh và văn hóa doanh nghiệp du lịch", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("XN226E", "Truyền thông và tiếp thị số trong du lịch", 3, 2, "TC", 15, 30, "", "", "TC_TN"),
            mk("XN110",  "Kỹ thuật nhiếp ảnh và quay Video", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("XN221E", "Quản lý và giám sát hoạt động du lịch tại điểm đến", 3, 2, "TC", 30, 0, "", "", "TC_TN"),
            mk("XH564E", "Địa lý du lịch Đông Nam Á", 3, 2, "TC", 30, 0, "", "", "TC_TN")
        ];

        return [...dc, ...cs, ...cn];
    }

/* ---------- Đăng ký đơn vị ---------- */
    CTDT.registerUnit({
        name: "Khoa Khoa học Chính trị, Xã hội và Nhân văn",

        cohorts: {
            K51: { majors: MAJORS_KHCT_K51 },
            K52: { majors: MAJORS_KHCT_K52 }
        },

        curricula: {
            "7310201": { cohorts: ["K51", "K52"], build: buildChinhTriHoc },
            "7320101": { cohorts: ["K51", "K52"], build: buildBaoChi },
            "7810101": { cohorts: ["K51", "K52"], build: buildDuLich },
            "7140204": { cohorts: ["K51", "K52"], build: buildGiaoDucCongDan },
            "7320201": { cohorts: ["K51", "K52"], build: buildThongTinThuVien },
            "7229001": { cohorts: ["K51", "K52"], build: buildTrietHoc },
            "7229030": { cohorts: ["K51", "K52"], build: buildVanHoc },
            "7310301": { cohorts: ["K51", "K52"], build: buildXaHoiHoc },
            "7310630": { cohorts: ["K51"], build: buildVietNamHoc },
        },

        curriculumOfMajor: {
            "7310201":    "7310201", // Chính trị học
            "7320101":    "7320101", // Báo chí
            "7810101":    "7810101", // Du lịch
            "7810101H": "7810101H",// Du lịch - học tại Cơ sở Hậu Giang
            "7810101S": "7810101S",// Du lịch - học tại Cơ sở Sóc Trăng
            "7810101H": "7810101", // Du lịch (Cơ sở Hậu Giang - K52)
            "7810101S": "7810101", // Du lịch (Cơ sở Sóc Trăng - K52)
            "7140204":    "7140204", // Giáo dục Công dân
            "7320201":    "7320201", // Thông tin - Thư viện
            "7229001":    "7229001", // Triết học
            "7229030":    "7229030",  // Văn học
            "7310301":    "7310301", // Xã hội học
            "7310630":    "7310630", // Việt Nam học - Hướng dẫn viên du lịch (K51, ngừng tuyển sinh 2024)
            "7310630H":   "7310630", // Việt Nam học - Hướng dẫn viên du lịch - Cơ sở Hậu Giang (K51)
        }
    });
})();