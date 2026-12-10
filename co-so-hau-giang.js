/* ==========================================================================
   Đơn vị đào tạo: Cơ sở Hậu Giang (Đại học Cần Thơ)
   - Ngành Kinh doanh nông nghiệp (7620114) — Khóa 51 (QĐ 3922) & Khóa 52 (QĐ 3268)
   ========================================================================== */
(function () {
    const mk = (CTDT.helpers && CTDT.helpers.mk) || CTDT.mk || window.mk;
    const generalEducation = (CTDT.helpers && CTDT.helpers.generalEducation) || CTDT.generalEducation || window.generalEducation;

    const MAJORS_HG = [
        {
            group: "Chương trình đại trà",
            items: [
                { code: "7620114H", name: "Kinh doanh nông nghiệp" }
            ]
        }
    ];

    /* ---------- Chương trình ngành Kinh doanh nông nghiệp (7620114H): 141 TC ----------
       Đại cương: 47 TC (BB 32, TC 15); Cơ sở ngành: 41 TC (BB 38, TC 3); Chuyên ngành: 53 TC (BB 29, TC 24). */
    function buildKinhDoanhNongNghiepHG(cohortNum) {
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

    /* ---------- Đăng ký đơn vị ---------- */
    CTDT.registerUnit({
        name: "Cơ sở Hậu Giang",

        cohorts: {
            K51: { majors: MAJORS_HG },
            K52: { majors: MAJORS_HG }
        },

        curricula: {
            "7620114H": { cohorts: ["K51", "K52"], build: buildKinhDoanhNongNghiepHG }
        },

        curriculumOfMajor: {
            "7620114H": "7620114H" // Kinh doanh nông nghiệp
        }
    });
})();