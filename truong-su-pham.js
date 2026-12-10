/* =====================================================================
   CHƯƠNG TRÌNH ĐÀO TẠO — TRƯỜNG SƯ PHẠM (K51, K52)
   Ban hành theo Quyết định số 3268/QĐ-ĐHCT ngày 23/6/2026
   Trường có 14 ngành, file này có đủ 14 ngành (đều 141 TC):
     7140201 Giáo dục Mầm non          7140202 Giáo dục Tiểu học
     7140206 Giáo dục Thể chất         7140209 Sư phạm Toán học
     7140210 Sư phạm Tin học           7140211 Sư phạm Vật lý
     7140212 Sư phạm Hóa học           7140213 Sư phạm Sinh học
     7140217 Sư phạm Ngữ văn           7140218 Sư phạm Lịch sử
     7140219 Sư phạm Địa lý            7140247 Sư phạm Khoa học tự nhiên
     7140249 Sư phạm Lịch sử - Địa lý  7310403 Tâm lý học giáo dục
   Pháp luật đại cương: K51 dùng KL001E, K52 dùng KL010E (common.js tự đổi theo khóa).
   Phải được nạp SAU common.js.
   ===================================================================== */
(function () {
    if (!window.CTDT) return;
    const { mk, generalEducation, ELECTIVE_CAPS } = window.CTDT;

    /* Nhóm tự chọn riêng của đơn vị (tiền tố SP_ để không trùng khóa với đơn vị khác).
       Hậu tố A/B/C: nhiều nhóm cùng khối và cùng số TC trong một ngành.
       Tên nhóm hiển thị lấy từ label (ctdt.html: CAP_NAMES[g] || label || g). */
    Object.assign(ELECTIVE_CAPS, {
        SP_CN_14    : { max: 14, label: "Nhóm tự chọn chuyên ngành" },
        SP_CN_2A    : { max: 2, label: "Nhóm tự chọn chuyên ngành" },
        SP_CN_2B    : { max: 2, label: "Nhóm tự chọn chuyên ngành" },
        SP_CN_2C    : { max: 2, label: "Nhóm tự chọn chuyên ngành" },
        SP_CN_2D    : { max: 2, label: "Nhóm tự chọn chuyên ngành" },
        SP_CN_3A    : { max: 3, label: "Nhóm tự chọn chuyên ngành" },
        SP_CN_3B    : { max: 3, label: "Nhóm tự chọn chuyên ngành" },
        SP_CN_3C    : { max: 3, label: "Nhóm tự chọn chuyên ngành" },
        SP_CN_3D    : { max: 3, label: "Nhóm tự chọn chuyên ngành" },
        SP_CN_3E    : { max: 3, label: "Nhóm tự chọn chuyên ngành" },
        SP_CN_3F    : { max: 3, label: "Nhóm tự chọn chuyên ngành" },
        SP_CN_4     : { max: 4, label: "Nhóm tự chọn chuyên ngành" },
        SP_CN_6     : { max: 6, label: "Nhóm tự chọn chuyên ngành" },
        SP_CN_8     : { max: 8, label: "Nhóm tự chọn chuyên ngành" },
        SP_CSN_2A   : { max: 2, label: "Nhóm tự chọn cơ sở ngành" },
        SP_CSN_2B   : { max: 2, label: "Nhóm tự chọn cơ sở ngành" },
        SP_CSN_2C   : { max: 2, label: "Nhóm tự chọn cơ sở ngành" },
        SP_CSN_2D   : { max: 2, label: "Nhóm tự chọn cơ sở ngành" },
        SP_CSN_3    : { max: 3, label: "Nhóm tự chọn cơ sở ngành" },
        SP_CSN_4    : { max: 4, label: "Nhóm tự chọn cơ sở ngành" },
        SP_NNCM_2   : { max: 2, label: "Nhóm tự chọn – Ngoại ngữ chuyên môn (Anh văn hoặc Pháp văn)" },
        SP_TN_10    : { max: 10, label: "Nhóm học phần tốt nghiệp / học phần thay thế" }
    });

    /* ------------------------------------------------------------------
       Tiện ích
       row = [mã, tên, số TC, LT, TH, tiên quyết, song hành]
       Tiên quyết theo số tín chỉ ghi dạng "MIN_105" (hiển thị "≥ 105 TC").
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

    /* Ngoại ngữ (chọn 10 TC: Anh văn HOẶC Pháp văn).
       Văn bản Sư phạm ghi học phần học trước ở cột SONG HÀNH (không phải tiên quyết).
       none: các mã mà văn bản của ngành đó không ghi học phần học trước. */
    const NN_COREQ = {
        XH024: "XH023", XH025: "XH024", XH031: "XH025", XH032: "XH031", XH033: "XH032",
        FL002: "FL001", FL003: "FL002", FL007: "FL003", FL008: "FL007", FL009: "FL008"
    };
    function nn10(n, none) {
        none = none || [];
        return generalEducation(n)
            .filter(c => c.capGroup === "NN_10")
            .map(c => ({ ...c, prereq: "", coreq: none.includes(c.code) ? "" : (NN_COREQ[c.code] || "") }));
    }

    function ml() {
        return rows(1, null, [
            ["ML014", "Triết học Mác - Lênin", 3, 45, 0],
            ["ML016", "Kinh tế chính trị Mác - Lênin", 2, 30, 0, "ML014"],
            ["ML018", "Chủ nghĩa xã hội khoa học", 2, 30, 0, "ML016"],
            ["ML019", "Lịch sử Đảng Cộng sản Việt Nam", 2, 30, 0, "ML018"],
            ["ML021", "Tư tưởng Hồ Chí Minh", 2, 30, 0, "ML019"]
        ]);
    }

    /* Khối đại cương chung: QP, GDTC (trừ ngành GDTC), ngoại ngữ, năng lực số, Mác - Lênin, pháp luật,
       nhóm tự chọn đại cương TC_DC (chọn 2 TC; danh sách học phần khác nhau theo ngành, nên ghi trong o.tcdc)
       và các học phần bắt buộc riêng của ngành (o.extra).
       o.noGdtc: ngành Giáo dục Thể chất không có nhóm GDTC (TC100).
       o.nnNone: xem nn10(). */
    function dc(n, o) {
        return [
            ...qp(n), ...(o.noGdtc ? [] : gdtc(n)), ...nn10(n, o.nnNone),
            ...rows(1, null, [
                ["CT003", "Năng lực số ứng dụng (*)", 1, 15, 0],
                ["CT004", "Thực hành Năng lực số ứng dụng (*)", 2, 0, 60, "", "CT003"]
            ]),
            ...ml(), ...kl(n),
            ...rows(1, "TC_DC", o.tcdc),
            ...rows(1, null, o.extra || [])
        ];
    }


    /* =========================================================================
       GIÁO DỤC MẦM NON (7140201) — 141 TC = 41 + 43 + 57
       ========================================================================= */
    function buildGDMN(n) {
        const dcx = dc(n, {
            tcdc: [
                ["ML007", "Logic học đại cương", 2, 30, 0],
                ["XH028", "Xã hội học đại cương", 2, 30, 0],
                ["XH011", "Cơ sở văn hóa Việt Nam", 2, 30, 0],
                ["XH012", "Tiếng Việt thực hành", 2, 30, 0],
                ["XH014", "Văn bản và lưu trữ học đại cương", 2, 30, 0],
                ["KN001E", "Kỹ năng mềm", 2, 20, 20],
                ["KN002E", "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20]
            ]
        });
        const csn = [
            ...rows(2, null, [
                ["SP009", "Tâm lý học đại cương", 2, 30, 0],
                ["SG058", "Tâm lý học trẻ em lứa tuổi mầm non", 3, 45, 0, "SP009"],
                ["SG059", "Giáo dục học mầm non", 3, 45, 0, "SG058"],
                ["SG011E", "Quản lý hành chính Nhà nước và quản lý ngành GD&ĐT", 2, 30, 0],
                ["SG060", "Giáo dục hòa nhập trong trường mầm non", 2, 30, 0]
            ]),
            ...rows(2, "SP_CSN_2A", [
                ["SG114", "Giáo dục so sánh và giáo dục bền vững", 2, 30, 0],
                ["SG061", "Giáo dục sớm trong bối cảnh giáo dục mầm non", 2, 30, 0],
                ["SE101", "Kỹ năng giao tiếp và ứng xử sư phạm của giáo viên mầm non", 2, 30, 0]
            ]),
            ...rows(2, null, [
                ["SG063", "Phương pháp nghiên cứu khoa học giáo dục mầm non", 2, 30, 0],
                ["SG064", "Lý luận dạy học mầm non", 2, 30, 0],
                ["SG065E", "Vệ sinh và phòng bệnh trẻ em", 2, 30, 0],
                ["SG066E", "Dinh dưỡng trẻ em", 2, 30, 0],
                ["SG067E", "Sinh lý học trẻ em", 2, 30, 0],
                ["SG068", "Âm nhạc cơ bản", 2, 15, 30],
                ["SG069", "Nhạc cụ", 2, 0, 60],
                ["SG070", "Nghệ thuật múa cơ bản", 2, 15, 30],
                ["SG071", "Nghệ thuật tạo hình cơ bản", 3, 15, 60],
                ["SG072", "Văn học trẻ em", 2, 30, 0],
                ["SE207", "Toán cơ bản", 2, 30, 0],
                ["SE208", "Tiếng Việt cơ bản", 2, 30, 0],
                ["SE102", "Thực tế ngoài trường giáo dục mầm non", 2, 0, 60],
                ["SG076", "Phát triển chương trình giáo dục mầm non", 2, 30, 0]
            ]),
            ...rows(2, "SP_CSN_2B", [
                ["SG077E", "Giáo dục kỹ năng sống cho trẻ mầm non", 2, 30, 0],
                ["SG078", "Giáo dục cảm xúc xã hội cho trẻ mầm non", 2, 30, 0],
                ["SG079", "Sơ cứu và phòng chống tai nạn thương tích cho trẻ mầm non", 2, 15, 30]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["SG451", "Đánh giá sự phát triển của trẻ mầm non", 2, 30, 0],
                ["SG453", "Ứng dụng công nghệ thông tin trong dạy học ở trường mầm non", 2, 15, 30],
                ["SG469", "Thiết kế đồ dùng, đồ chơi cho trẻ", 2, 15, 30],
                ["SG486E", "Quản lý nhóm, lớp ở trường mầm non", 2, 30, 0],
                ["SG471", "Kiến tập Sư phạm giáo dục mầm non", 2, 0, 60, "", "SG059"],
                ["SG472", "Thực tập Sư phạm giáo dục mầm non", 3, 0, 90, "", "SG471"],
                ["SG473", "Phương pháp tổ chức cho trẻ khám phá môi trường xung quanh", 3, 15, 60],
                ["SG474", "Phương pháp tổ chức hoạt động giáo dục thể chất cho trẻ mầm non", 3, 15, 60],
                ["SG475", "Phương pháp dạy múa cho trẻ mầm non", 3, 15, 60, "SG070"],
                ["SG476", "Phương pháp phát triển ngôn ngữ cho trẻ mầm non", 3, 30, 30],
                ["SG477", "Phương pháp cho trẻ làm quen tác phẩm văn học", 3, 30, 30],
                ["SG478", "Phương pháp tổ chức hoạt động tạo hình cho trẻ mầm non", 3, 15, 60, "SG071"],
                ["SG479", "Phương pháp hình thành biểu tượng toán cho trẻ mầm non", 3, 15, 60],
                ["SG480", "Phương pháp dạy học âm nhạc cho trẻ mầm non", 3, 15, 60, "SG068"],
                ["SG489", "Chuẩn bị cho trẻ vào lớp 1", 2, 15, 30],
                ["SG482", "Rèn luyện nghiệp vụ sư phạm giáo dục mầm non", 2, 0, 60],
                ["SG483", "Tổ chức hoạt động vui chơi cho trẻ mầm non", 2, 15, 30]
            ]),
            ...rows(3, "SP_CN_4", [
                ["SG484", "Giáo dục đặc biệt và can thiệp sớm", 2, 30, 0],
                ["SG485E", "Tham vấn trong giáo dục mầm non", 2, 30, 0],
                ["SE103", "Phương pháp đọc kể diễn cảm", 2, 15, 30, "SG072"],
                ["SG487E", "Giáo dục tích hợp trong giáo dục mầm non", 2, 30, 0],
                ["SG488E", "Các mô hình giáo dục mầm non", 2, 30, 0],
                ["SG481", "Tổ chức hoạt động Giáo dục STEM/STEAM trong trường mầm non", 2, 15, 30]
            ]),
            ...rows(3, "SP_TN_10", [
                ["SG491E", "Luận văn tốt nghiệp giáo dục mầm non", 10, 0, 300, "MIN_105"],
                ["SG490E", "Tiểu luận tốt nghiệp giáo dục mầm non", 4, 0, 120, "MIN_105"],
                ["SG051E", "Trò chơi hình thành biểu tượng toán cho trẻ mầm non", 2, 15, 30],
                ["SG052E", "Tiếng Anh dành cho trẻ em mẫu giáo", 2, 15, 30],
                ["SG053", "Dàn dựng ca múa nhạc ở trường mầm non", 2, 0, 60],
                ["SG054", "Mỹ thuật ứng dụng ở trường mầm non", 2, 0, 60],
                ["SG055E", "Xây dựng môi trường tâm lý xã hội ở trường mầm non", 2, 30, 0],
                ["SG056", "Tổ chức hoạt động trải nghiệm ở trường mầm non", 2, 15, 30],
                ["SE104E", "Công nghệ giáo dục", 2, 30, 0]
            ])
        ];
        return [...dcx, ...csn, ...cn];
    }

    /* =========================================================================
       GIÁO DỤC TIỂU HỌC (7140202) — 141 TC = 39 + 44 + 58
       ========================================================================= */
    function buildGDTH(n) {
        const dcx = dc(n, {
            tcdc: [
                ["ML007", "Logic học đại cương", 2, 30, 0],
                ["XH028", "Xã hội học đại cương", 2, 30, 0],
                ["XH011", "Cơ sở văn hóa Việt Nam", 2, 30, 0],
                ["XH012", "Tiếng Việt thực hành", 2, 30, 0],
                ["XH014", "Văn bản và lưu trữ học đại cương", 2, 30, 0],
                ["KN001E", "Kỹ năng mềm", 2, 20, 20],
                ["KN002E", "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20]
            ]
        });
        const csn = [
            ...rows(2, null, [
                ["SP009", "Tâm lý học đại cương", 2, 30, 0],
                ["SG113", "Tâm lý học sư phạm giáo dục tiểu học", 2, 30, 0, "SP009"],
                ["SP049", "Giáo dục học - GDTH", 3, 30, 30, "SG113"],
                ["SG011E", "Quản lý hành chính Nhà nước và quản lý ngành GD&ĐT", 2, 30, 0]
            ]),
            ...rows(2, "SP_CSN_2A", [
                ["SG114E", "Giáo dục so sánh và giáo dục bền vững", 2, 30, 0, "SP049"],
                ["SG394E", "Giáo dục hòa nhập", 2, 30, 0, "SG113"],
                ["SG421", "Kỹ năng xử lý tình huống sư phạm", 2, 30, 0]
            ]),
            ...rows(2, null, [
                ["SE105", "Phương pháp nghiên cứu khoa học giáo dục tiểu học", 2, 15, 30],
                ["SP045", "Lý luận dạy học tiểu học", 2, 30, 0],
                ["SE106", "Cơ sở khoa học tự nhiên", 2, 30, 0],
                ["SE107E", "Cơ sở khoa học xã hội", 2, 15, 30],
                ["SP061", "Lý thuyết tập hợp và logic toán", 2, 30, 0]
            ]),
            ...rows(2, "SP_CSN_2B", [
                ["SP103E", "Số học", 2, 30, 0],
                ["SG094", "Lý thuyết số", 2, 30, 0]
            ]),
            ...rows(2, null, [
                ["SP132", "Xác suất thống kê - GDTH", 2, 30, 0],
                ["SE108", "Toán sơ cấp ở tiểu học", 2, 30, 0],
                ["SG129E", "Sinh lý và bệnh lý trẻ em giáo dục tiểu học", 2, 30, 0],
                ["SE210", "Ngữ âm và từ vựng tiếng Việt - GDTH", 3, 45, 0],
                ["SE109", "Ngữ pháp và phong cách tiếng Việt", 3, 45, 0, "SE210"],
                ["SG425", "Văn học thiếu nhi", 3, 45, 0],
                ["SE110", "Thực tế ngoài trường giáo dục tiểu học", 2, 0, 60],
                ["SG128", "Môi trường và giáo dục môi trường ở tiểu học", 2, 30, 0],
                ["SG430", "Phát triển chương trình giáo dục tiểu học", 2, 30, 0]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["SG438", "Phương pháp dạy học khoa học tự nhiên và xã hội", 3, 45, 0, "SE106, SE107E"],
                ["SG116", "Đánh giá kết quả học tập giáo dục tiểu học", 2, 30, 0],
                ["SG120", "Ứng dụng công nghệ thông tin trong dạy học GDTH", 2, 15, 30],
                ["SP076", "Rèn luyện chữ viết - GDTH", 2, 30, 0],
                ["SG124", "Tập giảng Toán giáo dục tiểu học", 2, 0, 60, "SE116"],
                ["SE111", "Tập giảng Tiếng Việt", 2, 0, 60, "SE113"],
                ["SP597", "Kiến tập Sư phạm", 2, 0, 60, "SP049"],
                ["SP598", "Thực tập Sư phạm", 3, 0, 90],
                ["SG115", "Hoạt động giáo dục trong nhà trường tiểu học", 2, 15, 30, "SP049"],
                ["SG399", "Dạy học tác phẩm văn học theo thể loại - Tiểu học", 2, 30, 0],
                ["SE112", "Lý luận dạy học Tiếng Việt tiểu học", 2, 30, 0],
                ["SE113", "Phương pháp dạy học Tiếng Việt tiểu học", 3, 45, 0, "SE112"],
                ["SE114", "Lí luận và phương pháp dạy học công nghệ ở tiểu học", 2, 30, 0],
                ["SP062", "Đạo đức và phương pháp dạy học đạo đức", 2, 30, 0],
                ["SE115", "Lý luận dạy học toán tiểu học", 2, 30, 0],
                ["SE116", "Phương pháp dạy học toán tiểu học", 3, 45, 0, "SE115"],
                ["SP118E", "Anh văn chuyên ngành - GDTH", 2, 30, 0],
                ["SG122", "Rèn luyện nghiệp vụ sư phạm giáo dục tiểu học", 2, 30, 0],
                ["SG406", "Dạy học trải nghiệm - Tiểu học", 2, 30, 0],
                ["SG375", "Phương pháp công tác đội giáo dục tiểu học", 2, 15, 30]
            ]),
            ...rows(3, "SP_CN_4", [
                ["SG458", "Mỹ thuật và phương pháp dạy học Mỹ thuật", 2, 30, 0],
                ["SE117", "Âm nhạc và phương pháp dạy học âm nhạc giáo dục tiểu học", 2, 30, 0],
                ["SG234", "Dạy học giải toán có lời văn ở tiểu học", 2, 30, 0],
                ["SP067E", "Bồi dưỡng năng lực cảm thụ văn học", 2, 30, 0],
                ["SP069E", "Phát triển tư duy qua dạy toán", 2, 30, 0]
            ]),
            ...rows(3, "SP_TN_10", [
                ["SG401E", "Luận văn tốt nghiệp giáo dục tiểu học", 10, 0, 300, "MIN_105"],
                ["SG351E", "Tiểu luận tốt nghiệp giáo dục tiểu học", 4, 0, 120, "MIN_105"],
                ["SG233", "Trò chơi sư phạm trong dạy học toán tiểu học", 2, 30, 0],
                ["SP072", "Phân tích tác phẩm văn học dân gian trong nhà trường", 2, 30, 0],
                ["SG400E", "Dạy học tiếng Việt cho học sinh dân tộc thiểu số", 2, 15, 30],
                ["SG235", "Dạy học chính tả ở tiểu học theo đặc điểm phương ngữ", 2, 30, 0],
                ["SP071", "Rèn kỹ năng thực hành Tiếng Việt", 2, 30, 0],
                ["SE118", "Tổ chức hoạt động Giáo dục STEM/STEAM trong trường tiểu học", 2, 15, 30],
                ["SE104E", "Công nghệ giáo dục", 2, 30, 0]
            ])
        ];
        return [...dcx, ...csn, ...cn];
    }

    /* =========================================================================
       GIÁO DỤC THỂ CHẤT (7140206) — 141 TC = 38 + 42 + 61
       ========================================================================= */
    function buildGDTC(n) {
        const dcx = dc(n, {
            noGdtc: true,
            tcdc: [
                ["ML007", "Logic học đại cương", 2, 30, 0],
                ["XH028", "Xã hội học đại cương", 2, 30, 0],
                ["XH011", "Cơ sở văn hóa Việt Nam", 2, 30, 0],
                ["XH012", "Tiếng Việt thực hành", 2, 30, 0],
                ["XH014", "Văn bản và lưu trữ học đại cương", 2, 30, 0],
                ["KN001E", "Kỹ năng mềm", 2, 20, 20],
                ["KN002E", "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20]
            ],
            extra: [
                ["SP009", "Tâm lý học đại cương", 2, 30, 0]
            ]
        });
        const csn = [
            ...rows(2, null, [
                ["SP010", "Tâm lý học sư phạm", 2, 20, 20, "SP009"],
                ["SP079", "Giáo dục học", 3, 45, 0, "SP010"]
            ]),
            ...rows(2, "SP_CSN_2A", [
                ["SG114E", "Giáo dục so sánh và giáo dục bền vững", 2, 30, 0, "SP079"],
                ["SG394E", "Giáo dục hòa nhập", 2, 30, 0],
                ["SG421", "Kỹ năng xử lý tình huống sư phạm", 2, 30, 0]
            ]),
            ...rows(2, null, [
                ["SG131", "Hoạt động giáo dục trong nhà trường phổ thông", 2, 15, 30, "SP079"],
                ["TC125E", "Lịch sử Thể dục thể thao", 2, 30, 0],
                ["TC101E", "Tâm lý học Thể dục thể thao", 2, 30, 0]
            ]),
            ...rows(2, "SP_CSN_3", [
                ["TC107", "Giải phẩu người", 3, 45, 0],
                ["TC133", "Giải phẩu học Thể dục thể thao", 3, 45, 0]
            ]),
            ...rows(2, null, [
                ["TC134", "Lý luận và phương pháp Giáo dục thể chất", 3, 45, 0],
                ["TC135", "Lý luận và phương pháp Giáo dục thể chất trong trường học", 3, 45, 0],
                ["TC126", "Sinh lý học Thể dục thể thao", 3, 45, 0],
                ["TC124", "Y học Thể dục thể thao", 2, 30, 0],
                ["TC110E", "Toán thống kê Thể dục thể thao", 2, 30, 0],
                ["TC111", "Đo lường Thể dục thể thao", 2, 30, 0, "TC110E"],
                ["TC122", "Phương pháp nghiên cứu khoa học Thể dục thể thao", 2, 15, 30, "TC110E, TC111"]
            ]),
            ...rows(2, "SP_CSN_4", [
                ["TC136", "Sinh hóa Thể dục thể thao", 2, 30, 0],
                ["TC123", "Sinh cơ học Thể dục thể thao", 2, 30, 0],
                ["TC154", "Vệ sinh học Thể dục thể thao", 2, 30, 0],
                ["TC223E", "Văn hóa học Thể dục thể thao", 2, 30, 0],
                ["TC220E", "Quản lý học Thể dục thể thao và Olympic", 2, 30, 0],
                ["TC137", "Ứng dụng công nghệ thông tin trong dạy học Giáo dục thể chất", 2, 0, 60]
            ]),
            ...rows(2, null, [
                ["SG011E", "Quản lý hành chính Nhà nước và quản lý ngành GD&ĐT", 2, 30, 0],
                ["TC138", "Thực tế ngoài trường Giáo dục thể chất", 3, 0, 90]
            ])
        ];
        const cn = [
            ...rows(3, "SP_NNCM_2", [
                ["TC114", "Anh văn chuyên môn Thể dục thể thao", 2, 30, 0, "FL003"],
                ["XH018", "Pháp văn chuyên môn - KHXH", 2, 30, 0]
            ]),
            ...rows(3, null, [
                ["TC129E", "Thiết kế chương trình môn học Giáo dục thể chất", 2, 15, 30],
                ["TC128", "Đánh giá môn học Giáo dục thể chất", 2, 30, 0],
                ["TC139", "Tập giảng Giáo dục thể chất", 2, 0, 60, "TC134"],
                ["SP597", "Kiến tập Sư phạm", 2, 0, 60, "SP079"],
                ["SP598", "Thực tập Sư phạm", 3, 0, 90, "TC139, SP597"],
                ["TC140", "Thể dục", 3, 15, 60],
                ["TC141", "Điền kinh", 3, 15, 60],
                ["TC142", "Bóng chuyển", 3, 15, 60],
                ["TC143", "Bóng đá", 3, 15, 60],
                ["TC144", "Cầu lông", 3, 15, 60]
            ]),
            ...rows(3, "SP_CN_14", [
                ["TC145", "Bóng bàn", 2, 0, 60],
                ["TC146", "Đá cầu", 2, 0, 60],
                ["TC395", "Bơi lội", 2, 0, 60],
                ["TC147", "Bóng rổ", 2, 0, 60],
                ["TC314", "Trò chơi vận động", 2, 0, 60],
                ["TC219", "Taekwondo", 2, 0, 60],
                ["TC148", "Võ Cổ truyền", 2, 0, 60],
                ["TC149", "Võ Vovinam", 2, 0, 60]
            ]),
            ...rows(3, null, [
                ["TC150", "Bóng chuyền nâng cao", 3, 15, 60, "TC142"],
                ["TC151", "Bóng đá nâng cao", 3, 15, 60, "TC143"],
                ["TC152", "Cầu lông nâng cao", 3, 15, 60, "TC144"]
            ]),
            ...rows(3, "SP_TN_10", [
                ["TC400", "Luận văn tốt nghiệp - TDTT", 10, 0, 300, "MIN_105"],
                ["TC399", "Tiểu luận tốt nghiệp - TDTT", 4, 0, 120, "MIN_105"],
                ["TC394", "Cờ vua", 2, 15, 30],
                ["TC317", "Quần vợt", 3, 15, 60],
                ["TC153", "Pickleball", 3, 15, 60],
                ["TC396", "Bóng ném", 2, 15, 30],
                ["TC321", "Karatedo", 3, 15, 60],
                ["TC218", "Khiêu vũ Thể thao", 2, 15, 30],
                ["TC221", "Thể thao giải trí và phương pháp tổ chức", 2, 15, 30]
            ])
        ];
        return [...dcx, ...csn, ...cn];
    }

    /* =========================================================================
       SƯ PHẠM TOÁN HỌC (7140209) — 141 TC = 43 + 37 + 61
       ========================================================================= */
    function buildSPTOAN(n) {
        const dcx = dc(n, {
            tcdc: [
                ["ML007", "Logic học đại cương", 2, 30, 0],
                ["XH028", "Xã hội học đại cương", 2, 30, 0],
                ["XH011", "Cơ sở văn hóa Việt Nam", 2, 30, 0],
                ["XH012", "Tiếng Việt thực hành", 2, 30, 0],
                ["XH014", "Văn bản và lưu trữ học đại cương", 2, 30, 0],
                ["KN001E", "Kỹ năng mềm", 2, 20, 20],
                ["KN002E", "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20]
            ],
            extra: [
                ["SG011E", "Quản lý hành chính nhà nước và quản lý ngành GD&ĐT", 2, 30, 0],
                ["SP009", "Tâm lý học đại cương", 2, 30, 0]
            ]
        });
        const csn = [
            ...rows(2, null, [
                ["SP010", "Tâm lý học sư phạm", 2, 20, 20, "SP009"],
                ["SP079", "Giáo dục học", 3, 45, 0, "SP010"]
            ]),
            ...rows(2, "SP_CSN_2A", [
                ["SG114E", "Giáo dục so sánh và giáo dục bền vững", 2, 30, 0, "SP079"],
                ["SG394E", "Giáo dục hòa nhập", 2, 30, 0],
                ["SG421", "Kỹ năng xử lý tình huống sư phạm", 2, 30, 0]
            ]),
            ...rows(2, null, [
                ["SG131", "Hoạt động giáo dục trong nhà trường phổ thông", 2, 15, 30, "SP079"],
                ["SG439", "Phương pháp nghiên cứu khoa học Giáo dục", 2, 15, 30],
                ["SP101", "Cơ sở logic và lý thuyết tập hợp", 2, 30, 0],
                ["SP102", "Đại số tuyến tính", 3, 45, 0],
                ["SP111", "Giải tích hàm một biến", 3, 45, 0],
                ["SP113E", "Hình học giải tích", 2, 30, 0],
                ["SP304E", "Quy hoạch tuyến tính", 2, 30, 0, "", "SP102"],
                ["SG426E", "Lý thuyết đồ thị và tổ hợp", 3, 45, 0],
                ["SP116", "Hình học sơ cấp", 3, 45, 0],
                ["SP117", "Đại số sơ cấp", 3, 45, 0],
                ["SP103E", "Số học", 2, 30, 0],
                ["SP585", "Xác suất thống kê - Toán", 3, 45, 0, "", "SP111"]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["SG151E", "Nguyên lý dạy học Toán", 2, 30, 0],
                ["SG153E", "Thiết kế chương trình Toán", 2, 30, 0],
                ["SG155", "Đánh giá kết quả học tập Toán", 2, 30, 0, "", "SG153E"],
                ["SG152", "Phương pháp dạy học Toán", 2, 30, 0]
            ]),
            ...rows(3, "SP_CN_2A", [
                ["SG157", "Niên luận - Toán học", 2, 0, 60],
                ["SG156", "Ứng dụng công nghệ thông tin trong dạy học Toán", 2, 30, 0]
            ]),
            ...rows(3, null, [
                ["SE119", "Trí tuệ nhân tạo trong giáo dục Toán học", 2, 30, 0],
                ["SG376", "Anh văn chuyên ngành sư phạm Toán", 2, 30, 0],
                ["SG158", "Tập giảng Toán", 2, 0, 60],
                ["SP597", "Kiến tập Sư phạm", 2, 0, 60, "SP079"],
                ["SP598", "Thực tập Sư phạm", 3, 0, 90, "SG158"],
                ["SP303", "Lý thuyết nhóm", 2, 30, 0, "", "SP101, SP102"],
                ["SP084", "Hình học Aphin và Euclide", 3, 45, 0, "", "SP102"],
                ["SP302", "Tôpô đại cương", 2, 30, 0, "", "SP101"],
                ["SP318", "Độ đo và tích phân LơBe", 2, 30, 0],
                ["SP085", "Lý thuyết vành và trường", 3, 45, 0, "", "SP303"],
                ["SP112", "Giải tích hàm nhiều biến", 3, 45, 0, "", "SP111"],
                ["SP314", "Hình học xạ ảnh", 2, 30, 0, "", "SP084"],
                ["SG435", "Hình học vi phân", 2, 30, 0, "", "SP102, SP112"],
                ["SP319", "Giải tích hàm", 3, 45, 0, "SP102", "SP112, SP302, SP318"]
            ]),
            ...rows(3, "SP_CN_8", [
                ["SP130E", "Lịch sử Toán", 2, 30, 0],
                ["SE120", "Tổ chức hoạt động trải nghiệm và hướng nghiệp trong dạy học Toán", 2, 30, 0],
                ["SP082", "Giải tích số", 2, 30, 0, "", "SP102, SP112"],
                ["SG459", "Nhập môn toán tài chính", 2, 30, 0],
                ["SP317", "Phương trình đạo hàm riêng", 2, 30, 0, "", "SP112"],
                ["SP321", "Môđun trên vành giao hoán", 2, 30, 0, "SP102", "SP085"],
                ["SP329", "Hình học họa hình", 2, 30, 0, "", "SP116"],
                ["SP115", "Hàm phức", 2, 30, 0, "", "SP112"],
                ["SG245", "Giải tích lồi", 2, 30, 0]
            ]),
            ...rows(3, "SP_TN_10", [
                ["SP346E", "Luận văn tốt nghiệp - SPTH", 10, 0, 300, "MIN_105"],
                ["SP333E", "Tiểu luận tốt nghiệp - Toán học", 4, 0, 120, "MIN_105"],
                ["SP312", "Hoạt động dạy và học môn Toán", 2, 30, 0],
                ["SG244E", "Các xu hướng dạy học toán", 2, 30, 0],
                ["SE121", "Giáo dục STEM", 2, 30, 0],
                ["SE122", "Các chủ đề dạy học Đại số và Giải tích", 3, 45, 0],
                ["SE123", "Các chủ đề dạy học Hình học và đo lường", 3, 45, 0],
                ["SE124", "Các chủ đề dạy học Thống kê và Xác suất", 3, 45, 0],
                ["SE125", "Lập trình trong Toán học", 3, 45, 0],
                ["SE104E", "Công nghệ Giáo dục", 2, 30, 0]
            ])
        ];
        return [...dcx, ...csn, ...cn];
    }

    /* =========================================================================
       SƯ PHẠM TIN HỌC (7140210) — 141 TC = 43 + 38 + 60
       ========================================================================= */
    function buildSPTIN(n) {
        const dcx = dc(n, {
            tcdc: [
                ["ML007", "Logic học đại cương", 2, 30, 0],
                ["XH028", "Xã hội học đại cương", 2, 30, 0],
                ["XH011E", "Cơ sở văn hóa Việt Nam", 2, 30, 0],
                ["XH012", "Tiếng Việt thực hành", 2, 30, 0],
                ["CT100", "Kỹ năng học đại học", 2, 20, 20],
                ["XH014", "Văn bản và lưu trữ học đại cương", 2, 30, 0],
                ["KN001E", "Kỹ năng mềm", 2, 20, 20],
                ["KN002E", "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20]
            ],
            extra: [
                ["SP009", "Tâm lý học đại cương", 2, 30, 0],
                ["SG011E", "Quản lý HCNN và quản lý ngành GD&ĐT", 2, 30, 0]
            ]
        });
        const csn = [
            ...rows(2, null, [
                ["SP010", "Tâm lý học sư phạm", 2, 20, 20, "SP009"],
                ["SP079", "Giáo dục học", 3, 45, 0, "", "SP010"],
                ["SG131", "Hoạt động giáo dục trong nhà trường phổ thông", 2, 15, 30, "SP079"],
                ["SG114E", "Giáo dục so sánh và giáo dục bền vững", 2, 30, 0, "SP079"]
            ]),
            ...rows(2, "SP_CSN_2A", [
                ["SG080", "Phương pháp nghiên cứu khoa học tự nhiên", 2, 15, 30],
                ["CT195", "Thiết kế ấn phẩm báo chí", 2, 30, 0],
                ["SG089E", "Ứng dụng CNTT trong dạy học Tin học", 2, 15, 30],
                ["SG394E", "Giáo dục hòa nhập", 2, 30, 0],
                ["SG090E", "Niên luận", 2, 30, 0]
            ]),
            ...rows(2, null, [
                ["SP585", "Xác suất thống kê – toán", 3, 45, 0]
            ]),
            ...rows(2, "SP_CSN_3", [
                ["SP111", "Giải tích hàm một biến", 3, 45, 0],
                ["TN001", "Vi - tích phân A1", 3, 45, 0]
            ]),
            ...rows(2, null, [
                ["SP102", "Đại số tuyến tính", 3, 45, 0],
                ["CT101", "Lập trình căn bản A", 4, 30, 60]
            ]),
            ...rows(2, "SP_CSN_4", [
                ["CT172", "Toán rời rạc", 4, 60, 0],
                ["SE126", "Toán rời rạc trong dạy học Tin học", 4, 60, 0]
            ]),
            ...rows(2, null, [
                ["CT177", "Cấu trúc dữ liệu", 3, 30, 30, "", "CT101"],
                ["SG385E", "Anh văn chuyên ngành Tin học", 2, 30, 0]
            ]),
            ...rows(2, "SP_CSN_2B", [
                ["CT132", "Linh kiện điện tử", 2, 30, 0],
                ["SE127E", "Đạo đức, pháp luật, văn hóa trong môi trường số", 2, 30, 0]
            ]),
            ...rows(2, null, [
                ["CT176", "Lập trình hướng đối tượng", 3, 30, 30, "", "CT101"]
            ])
        ];
        const cn = [
            ...rows(3, "SP_CN_2A", [
                ["SG081E", "Nguyên lý dạy học Tin học", 2, 30, 0],
                ["SG419", "Lý luận dạy học Toán và Khoa học tự nhiên", 2, 30, 0]
            ]),
            ...rows(3, null, [
                ["SG093", "Phương pháp dạy học Tin học", 3, 30, 30],
                ["SG083", "Thiết kế chương trình Tin học", 2, 30, 0],
                ["SG085", "Đánh giá kết quả học tập Tin học", 2, 15, 30]
            ]),
            ...rows(3, "SP_CN_3A", [
                ["CT174", "Phân tích và thiết kế thuật toán", 3, 30, 30],
                ["SE128", "Phân tích và thiết kế thuật toán trong dạy học Tin học", 3, 30, 30]
            ]),
            ...rows(3, "SP_CN_3B", [
                ["CT175", "Lý thuyết đồ thị", 3, 30, 30, "CT177"],
                ["SG426E", "Lý thuyết đồ thị và tổ hợp", 3, 45, 0]
            ]),
            ...rows(3, null, [
                ["CT173", "Kiến trúc máy tính", 3, 45, 0],
                ["CT180", "Cơ sở dữ liệu", 3, 30, 30, "", "CT177"],
                ["CT178", "Nguyên lý hệ điều hành", 3, 30, 30, "", "CT173"],
                ["CT112", "Mạng máy tính", 3, 30, 30, "", "CT178"]
            ]),
            ...rows(3, "SP_CN_2B", [
                ["CT194", "Biên tập Audio và Video", 2, 15, 30],
                ["SE129E", "Lập trình trực quan", 2, 30, 0]
            ]),
            ...rows(3, "SP_CN_3C", [
                ["CT495", "Dựng phim hoạt hình", 3, 30, 30, "CT194"],
                ["SE130", "Lập trình Python trong giáo dục phổ thông", 3, 30, 30],
                ["CT196", "Dựng hình 2D, 3D", 3, 30, 30]
            ]),
            ...rows(3, "SP_CN_2C", [
                ["CT225", "Lập trình Python", 2, 20, 20, "CT176"],
                ["SE131E", "AI và Công nghệ đa phương tiện trong giáo dục", 2, 15, 30]
            ]),
            ...rows(3, null, [
                ["SG086", "Tập giảng Tin học", 2, 0, 60, "", "SG083"],
                ["SP597", "Kiến tập sư phạm", 2, 0, 60, "", "SP079"],
                ["SP598", "Thực tập sư phạm", 3, 0, 90, "", "SG086"]
            ]),
            ...rows(3, "SP_CN_3D", [
                ["SE132", "STEM Robotics trong trường phổ thông", 3, 30, 30],
                ["KC326E", "Công nghệ IoT và ứng dụng", 3, 30, 30, "CT132"],
                ["CT259", "Tổng quan về hệ thống e-Learning", 3, 45, 0]
            ]),
            ...rows(3, "SP_CN_3E", [
                ["CT188", "Nhập môn lập trình web", 3, 30, 30],
                ["CT428", "Lập trình Web", 3, 30, 30, "", "CT176, CT180"],
                ["CT251", "Phát triển ứng dụng trên Windows", 3, 30, 30, "", "CT176, CT180"],
                ["CT207", "Phát triển phần mềm mã nguồn mở", 3, 30, 30]
            ]),
            ...rows(3, "SP_CN_3F", [
                ["CT109", "Phân tích và thiết kế hệ thống thông tin", 3, 30, 30, "", "CT180"],
                ["CT266", "Lập trình game", 3, 30, 30, "", "CT251, CT428"],
                ["SG391E", "Xử lý số liệu thống kê", 3, 30, 30]
            ]),
            ...rows(3, "SP_TN_10", [
                ["SG392E", "Luận văn tốt nghiệp", 10, 0, 300, "MIN_105"],
                ["CT190", "Nhập môn trí tuệ nhân tạo", 2, 20, 20],
                ["SG393E", "Tiểu luận tốt nghiệp - SP Tin học", 4, 0, 120, "MIN_105"],
                ["CT113", "Nhập môn công nghệ phần mềm", 2, 20, 20],
                ["CT223", "Quản lý dự án phần mềm", 3, 30, 30, "", "CT113"],
                ["CT272", "Thương mại điện tử - CNTT", 3, 30, 30],
                ["CT335", "Thiết kế và cài đặt mạng", 3, 30, 30, "", "CT112"],
                ["CT332", "Trí tuệ nhân tạo", 3, 30, 30],
                ["CT453", "Mỹ thuật web", 2, 15, 30],
                ["CT274", "Lập trình cho thiết bị di động", 3, 30, 30],
                ["CT275", "Công nghệ web", 3, 30, 30, "CT188"],
                ["SE133", "Công nghệ Web và Ứng dụng", 3, 30, 30],
                ["SE134", "Nghệ thuật số và Thiết kế web", 3, 30, 30],
                ["SE135", "Dạy học chuyên đề theo định hướng Khoa học máy tính", 3, 30, 30],
                ["SE136", "Dạy học chuyên đề theo định hướng Tin học ứng dụng", 3, 30, 30],
                ["SE104E", "Công nghệ giáo dục", 2, 30, 0],
                ["SE137E", "Tổ chức hoạt động trải nghiệm và hướng nghiệp trong dạy học Tin học", 2, 30, 0]
            ])
        ];
        return [...dcx, ...csn, ...cn];
    }

    /* =========================================================================
       SƯ PHẠM VẬT LÝ (7140211) — 141 TC = 43 + 40 + 58
       ========================================================================= */
    function buildSPVL(n) {
        const dcx = dc(n, {
            tcdc: [
                ["ML007", "Logic học đại cương", 2, 30, 0],
                ["XH028", "Xã hội học đại cương", 2, 30, 0],
                ["XH011E", "Cơ sở văn hóa Việt Nam", 2, 30, 0],
                ["XH012", "Tiếng Việt thực hành", 2, 30, 0],
                ["XH014", "Văn bản và lưu trữ học đại cương", 2, 30, 0],
                ["KN001E", "Kỹ năng mềm", 2, 20, 20],
                ["KN002E", "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20]
            ],
            extra: [
                ["SP009", "Tâm lý học đại cương", 2, 30, 0],
                ["SG011E", "Quản lý hành chính nhà nước và quản lý ngành GD&ĐT", 2, 30, 0]
            ]
        });
        const csn = [
            ...rows(2, null, [
                ["SP010", "Tâm lý học sư phạm", 2, 20, 20, "SP009"],
                ["SP079", "Giáo dục học", 3, 45, 0, "SP010"]
            ]),
            ...rows(2, "SP_CSN_2A", [
                ["SG114E", "Giáo dục so sánh và giáo dục bền vững", 2, 30, 0, "SP079"],
                ["SG394E", "Giáo dục hòa nhập", 2, 30, 0, "SP079"],
                ["SG421", "Kỹ năng xử lý tình huống sư phạm", 2, 30, 0, "SP079"]
            ]),
            ...rows(2, null, [
                ["SG131", "Hoạt động giáo dục trong nhà trường phổ thông", 2, 15, 30, "SP079"],
                ["SE138", "Tổ chức hoạt động trải nghiệm và hướng nghiệp trong dạy học Vật lý", 2, 15, 30, "SP079"]
            ]),
            ...rows(2, "SP_CSN_2B", [
                ["SG439", "Phương pháp nghiên cứu khoa học Giáo dục", 2, 15, 30],
                ["SG080", "Phương pháp nghiên cứu Khoa học Tự nhiên", 2, 15, 30]
            ]),
            ...rows(2, null, [
                ["SE139", "Toán cơ sở cho Vật lý", 3, 45, 0],
                ["SE140", "Toán nâng cao cho Vật lý", 2, 30, 0, "SE139"],
                ["SE141", "Cơ học đại cương", 4, 60, 0],
                ["SP135", "Nhiệt học và nhiệt động lực học", 2, 30, 0],
                ["SP136", "Thực tập cơ nhiệt", 2, 5, 50, "SE141, SP135"],
                ["SE142", "Điện từ học: Lý thuyết và ứng dụng", 4, 60, 0],
                ["SE143", "Quang học đại cương", 2, 30, 0],
                ["SE144", "Thực tập Điện - Quang", 2, 0, 60, "SE142, SE143"],
                ["SE145", "Vật lý nguyên tử và hạt nhân đại cương", 3, 45, 0, "SE143"],
                ["SP589", "Các phương pháp Toán Lý", 3, 45, 0, "SE140"]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["SE146", "Lý luận dạy học Vật lý", 2, 30, 0, "SP079"],
                ["SG162", "Phương pháp dạy học Vật lý", 2, 15, 30, "SE146"],
                ["SG163", "Thiết kế chương trình Vật lý", 2, 30, 0, "SE146"],
                ["SG165", "Đánh giá kết quả học tập Vật lý", 2, 15, 30, "SE146"],
                ["SG167", "Tập giảng Vật lý", 2, 12, 36, "SG162"],
                ["SG357", "Ứng dụng công nghệ thông tin trong dạy học Vật lý", 2, 15, 30, "CT004, SE146"],
                ["SP146", "Thực tế ngoài trường - Vật lý", 1, 0, 30],
                ["SG132", "Phương pháp giảng dạy thí nghiệm Vật lý phổ thông", 2, 10, 40, "SE146"],
                ["SP597", "Kiến tập sư phạm", 2, 0, 60, "SP079"],
                ["SP598", "Thực tập Sư phạm", 3, 0, 90, "SG167", "SP597"],
                ["SP150", "Anh văn chuyên môn Vật lý", 2, 30, 0, "XH025"],
                ["SE147", "Kỹ thuật điện Vật lý", 2, 30, 0, "SE142"],
                ["SE148", "Thực tập Kỹ thuật điện Vật lý", 1, 0, 30, "", "SE147"],
                ["SE149", "Kỹ thuật điện tử cơ bản", 3, 45, 0],
                ["SE150", "Thực tập kỹ thuật điện tử cơ bản", 2, 0, 60, "", "SE149"],
                ["SE151", "Cơ học lượng tử", 4, 60, 0, "SP589"],
                ["SP437", "Cơ lý thuyết - Vật lý", 2, 30, 0, "SE141"],
                ["TN271", "Điện động lực học", 2, 30, 0, "SP589", "SE142"],
                ["SG249", "Vật lý thống kê", 2, 30, 0, "SE151"],
                ["SP438E", "Thiên văn học", 2, 28, 4],
                ["SP357", "Vật lý chất rắn", 2, 30, 0, "SE151"]
            ]),
            ...rows(3, "SP_CN_4", [
                ["SP360", "Quang phổ", 2, 25, 10],
                ["SP368E", "Vật lý hạt cơ bản", 2, 30, 0, "SE151"],
                ["SP366E", "Vật lý nano và ứng dụng", 2, 30, 0],
                ["SG047", "Vật lý mô phỏng", 2, 15, 30]
            ]),
            ...rows(3, "SP_TN_10", [
                ["SP376E", "Luận văn tốt nghiệp - Vật lý", 10, 0, 300, "MIN_105"],
                ["SP375E", "Tiểu luận tốt nghiệp - Vật lý", 4, 0, 120, "MIN_105"],
                ["SP361", "Phương pháp giảng dạy bài tập Vật lý phổ thông", 2, 30, 0, "SE146"],
                ["SG166E", "Giáo dục môi trường trong dạy học Vật lý", 2, 30, 0, "SE146"],
                ["SP369", "Cảm biến trong đo lường", 2, 15, 30, "SE149"],
                ["SE152", "Giáo dục STEM trong dạy học Vật lý", 2, 15, 30, "SE146"],
                ["SE153", "Vật lý y sinh", 2, 30, 0],
                ["SG252E", "Vật lý plasma và ứng dụng", 2, 30, 0, "SE142"],
                ["SG257E", "Vật lý laser", 2, 30, 0, "SE143"],
                ["SG255E", "Lịch sử Vật lý", 2, 30, 0],
                ["SE154", "Khoa học vật liệu", 2, 30, 0],
                ["SE104E", "Công nghệ giáo dục", 2, 30, 0]
            ])
        ];
        return [...dcx, ...csn, ...cn];
    }

    /* =========================================================================
       SƯ PHẠM HÓA HỌC (7140212) — 141 TC = 41 + 37 + 63
       ========================================================================= */
    function buildSPHH(n) {
        const dcx = dc(n, {
            tcdc: [
                ["ML007", "Logic học đại cương", 2, 30, 0],
                ["XH028", "Xã hội học đại cương", 2, 30, 0],
                ["XH011E", "Cơ sở văn hóa Việt Nam", 2, 30, 0],
                ["XH012", "Tiếng Việt thực hành", 2, 30, 0],
                ["XH014", "Văn bản và lưu trữ học đại cương", 2, 30, 0],
                ["KN001E", "Kỹ năng mềm", 2, 20, 20],
                ["KN002E", "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20]
            ],
            extra: [
                ["SP009", "Tâm lý học đại cương", 2, 30, 0]
            ]
        });
        const csn = [
            ...rows(2, null, [
                ["SP010", "Tâm lý học sư phạm", 2, 20, 20, "SP009"],
                ["SP079", "Giáo dục học", 3, 45, 0, "SP010"]
            ]),
            ...rows(2, "SP_CSN_2A", [
                ["SG114E", "Giáo dục so sánh và giáo dục bền vững", 2, 30, 0, "SP079"],
                ["SG394E", "Giáo dục hòa nhập", 2, 30, 0],
                ["SG421", "Kỹ năng xử lý tình huống sư phạm", 2, 30, 0]
            ]),
            ...rows(2, null, [
                ["SG131", "Hoạt động giáo dục trong nhà trường phổ thông", 2, 15, 30, "SP079"]
            ]),
            ...rows(2, "SP_CSN_2B", [
                ["SG439", "Phương pháp nghiên cứu khoa học Giáo dục", 2, 15, 30],
                ["SE155", "Phương pháp nghiên cứu khoa học trong hóa học", 2, 15, 30]
            ]),
            ...rows(2, null, [
                ["SG011E", "Quản lý HCNN và quản lý ngành GD&ĐT", 2, 30, 0],
                ["SG175", "Ứng dụng công nghệ thông tin trong dạy học Hóa học", 2, 15, 30],
                ["SG103", "Toán cho Hóa học", 2, 30, 0],
                ["SE156", "Vật lý cho Hóa học", 2, 30, 0],
                ["SP292", "Hóa cơ sở 1", 2, 30, 0],
                ["SG258", "Hóa cơ sở 2", 3, 45, 0, "SP292"],
                ["SG259", "Thực tập hóa cơ sở", 2, 0, 60, "SP292", "SG258"],
                ["SE157", "Cơ sở nhiệt động hóa học - Hóa keo", 3, 45, 0, "SG258"],
                ["SE158", "Hóa học vô cơ 1", 3, 45, 0, "SG258"],
                ["SE159", "Hóa học hữu cơ 1", 3, 45, 0, "SG258"],
                ["SP191", "Anh Văn chuyên ngành Sư phạm Hóa", 2, 30, 0]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["SE160E", "Lý luận dạy học Hóa học", 2, 30, 0],
                ["SG424", "Phát triển chương trình giáo dục Hóa học", 2, 30, 0],
                ["SG174", "Đánh giá kết quả học tập Hóa học", 2, 15, 30],
                ["SG171", "Phương pháp dạy học Hóa học", 2, 15, 30],
                ["SP386", "TT. Phương pháp giảng dạy hóa học", 2, 0, 60, "SG171"],
                ["SG176", "Tập giảng Hóa học", 2, 0, 60, "SG171"],
                ["SP597", "Kiến tập sư phạm", 2, 0, 60, "SG176"],
                ["SP598", "Thực tập Sư phạm", 3, 0, 90, "SG176", "SP597"],
                ["SE161", "Động học phản ứng và Điện hóa học", 3, 45, 0, "SG258"],
                ["SP158", "TT. Hóa lý", 2, 0, 60, "SE157", "SE161"],
                ["SP517", "Hóa lượng tử", 2, 30, 0, "SG258"],
                ["SE162", "Hóa học vô cơ 2", 3, 45, 0, "SG258"],
                ["SP384", "TT. Hóa vô cơ", 2, 0, 60, "", "SE162"],
                ["SE163", "Hóa học phân tích 1", 3, 45, 0, "SG258"],
                ["SE164", "Hóa học phân tích 2", 3, 45, 0, "SE163"],
                ["SP390", "TT. Hóa phân tích - SP.Hóa", 2, 0, 60, "SE163", "SE164"],
                ["SP392", "Phương pháp phân tích công cụ", 2, 30, 0],
                ["SP393", "TT. Phương pháp phân tích công cụ", 1, 0, 30, "", "SP392"],
                ["SE165", "Hóa học hữu cơ 2", 3, 45, 0, "SE159"],
                ["SE166", "Phổ nghiệm hữu cơ cơ bản", 2, 30, 0, "SE159"],
                ["SP388", "TT. Hóa hữu cơ", 2, 0, 60, "SE159", "SE165"],
                ["SP378", "Sinh hóa - SP.Hóa", 2, 30, 0, "SE165"],
                ["SP406", "TT. Sinh hóa", 1, 0, 30, "", "SP378"],
                ["SP519", "Thiết kế bài tập Hóa học", 2, 30, 0],
                ["SE167", "Tham quan thực tế Hóa học", 1, 0, 30]
            ]),
            ...rows(3, "SP_TN_10", [
                ["SP408E", "Luận văn tốt nghiệp - Hóa học", 10, 0, 300, "MIN_105"],
                ["SP407E", "Tiểu luận tốt nghiệp - Hóa học", 4, 0, 120, "MIN_105"],
                ["SP385", "Hóa công nghệ và Hóa nông nghiệp", 2, 30, 0],
                ["SP410E", "Lịch sử Hóa học", 2, 30, 0],
                ["SP395E", "Giáo dục môi trường qua giảng dạy Hóa học", 2, 30, 0],
                ["SG497", "Hóa học và đời sống", 2, 30, 0],
                ["SG506", "Hóa học hợp chất thiên nhiên", 2, 30, 0],
                ["TN395E", "Kỹ thuật tách chiết hợp chất thiên nhiên", 2, 30, 0],
                ["SP411E", "Kỹ thuật phòng thí nghiệm Hóa học", 2, 30, 0],
                ["SP405E", "Hóa học phức chất", 2, 30, 0],
                ["SG440E", "Danh pháp Hóa học", 2, 30, 0],
                ["SG441", "Cơ chế phản ứng hữu cơ cơ bản", 2, 30, 0, "SE165"],
                ["SG442E", "Hóa học tinh thể", 2, 30, 0],
                ["SE168E", "Tổ chức hoạt động trải nghiệm và hướng nghiệp trong dạy học Hóa học", 2, 15, 30],
                ["SG444", "Các phương pháp vật lý ứng dụng trong Hóa học", 2, 30, 0],
                ["SG445E", "Tổ chức dạy học chủ đề STEM trong môn Hóa học ở trường THPT", 2, 15, 30, "SG439"],
                ["SE104E", "Công nghệ giáo dục", 2, 30, 0]
            ])
        ];
        return [...dcx, ...csn, ...cn];
    }

    /* =========================================================================
       SƯ PHẠM SINH HỌC (7140213) — 141 TC = 43 + 42 + 56
       ========================================================================= */
    function buildSPSH(n) {
        const dcx = dc(n, {
            tcdc: [
                ["ML007", "Logic học đại cương", 2, 30, 0],
                ["XH028", "Xã hội học đại cương", 2, 30, 0],
                ["XH011E", "Cơ sở văn hóa Việt Nam", 2, 30, 0],
                ["XH012", "Tiếng Việt thực hành", 2, 30, 0],
                ["XH014E", "Văn bản và lưu trữ học đại cương", 2, 30, 0],
                ["KN001E", "Kỹ năng mềm", 2, 20, 20],
                ["KN002E", "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20]
            ],
            extra: [
                ["SP009", "Tâm lý học đại cương", 2, 30, 0],
                ["SG011E", "Quản lý Hành chính nhà nước và QL ngành GD&ĐT", 2, 30, 0]
            ]
        });
        const csn = [
            ...rows(2, null, [
                ["SP010", "Tâm lý học sư phạm", 2, 20, 20, "SP009"],
                ["SP079", "Giáo dục học", 3, 45, 0, "SP010"],
                ["SG131", "Hoạt động giáo dục trong nhà trường phổ thông", 2, 15, 30]
            ]),
            ...rows(2, "SP_CSN_2A", [
                ["SG114E", "Giáo dục so sánh và giáo dục bền vững", 2, 30, 0],
                ["SG394E", "Giáo dục hòa nhập", 2, 30, 0],
                ["SG421", "Kỹ năng xử lý tình huống Sư phạm", 2, 30, 0]
            ]),
            ...rows(2, "SP_CSN_2B", [
                ["SG262", "Kỹ thuật vẽ trong Sinh học", 2, 15, 30],
                ["TN149", "Mô động vật", 2, 30, 0],
                ["TN339", "Độc chất học môi trường", 2, 30, 0]
            ]),
            ...rows(2, null, [
                ["TN021", "Hóa vô cơ và hữu cơ đại cương", 2, 30, 0],
                ["TN022", "TT. Hóa vô cơ và hữu cơ đại cương", 1, 0, 30],
                ["SG189", "Vật lý cho Sinh học", 2, 30, 0]
            ]),
            ...rows(2, "SP_CSN_2C", [
                ["TN128", "Thống kê Sinh học", 2, 30, 0],
                ["SG447E", "Thiết kế thí nghiệm và xử lý số liệu trong Sinh học", 2, 15, 30]
            ]),
            ...rows(2, null, [
                ["SG449", "Sinh học phân tử và tế bào", 2, 30, 0],
                ["SG434", "TT. Sinh học phân tử và tế bào", 1, 0, 30],
                ["SG448", "Sinh học cơ thể", 2, 30, 0, "SG449"],
                ["SP176", "Động vật không xương sống", 2, 30, 0, "SG448"],
                ["SP177", "TT. động vật không xương sống", 1, 0, 30, "", "SP176"],
                ["SP178", "Hình thái giải phẫu thực vật", 2, 30, 0, "SG448"],
                ["SP179", "TT. Hình thái giải phẫu thực vật", 1, 0, 30, "", "SP178"],
                ["SP180", "Động vật có xương sống", 2, 30, 0, "SP176"],
                ["SP181", "TT. Động vật có xương sống", 1, 0, 30, "", "SP180"],
                ["SP168", "Phân loại thực vật A", 2, 30, 0, "SP178"],
                ["SP190", "TT. Phân loại thực vật A", 1, 0, 30, "", "SP168"],
                ["SG461", "Vi sinh vật và Ứng dụng", 3, 45, 0, "SG449"],
                ["SG462", "TT. Vi sinh vật và ứng dụng", 1, 0, 30, "", "SG461"],
                ["SP574", "Sinh hóa - SP. Sinh học", 2, 30, 0, "SG449"],
                ["SP575", "TT. Sinh hóa - SP. Sinh học", 1, 0, 30, "", "SP574"]
            ])
        ];
        const cn = [
            ...rows(3, "SP_CN_2A", [
                ["SG439", "Phương pháp nghiên cứu khoa học Giáo dục", 2, 15, 30],
                ["SG080", "Phương pháp nghiên cứu khoa học Tự nhiên", 2, 15, 30]
            ]),
            ...rows(3, null, [
                ["SG510", "Lý luận dạy học Sinh học", 2, 30, 0],
                ["SG193", "Phương pháp dạy học Sinh học", 2, 15, 30],
                ["SE169", "Phát triển chương trình giáo dục Sinh học", 2, 15, 30],
                ["SG183", "Đánh giá kết quả học tập Sinh học", 2, 15, 30],
                ["SG184E", "Ứng dụng công nghệ thông tin trong dạy học Sinh học", 2, 15, 30],
                ["SG188", "Tập giảng Sinh học", 2, 0, 60, "SE169"],
                ["SP597", "Kiến tập sư phạm", 2, 0, 60],
                ["SP598", "Thực tập Sư phạm", 3, 0, 90, "SG188", "SP597"]
            ]),
            ...rows(3, "SP_NNCM_2", [
                ["SP184", "Anh văn chuyên ngành Sinh học", 2, 30, 0],
                ["SG428", "Pháp văn chuyên ngành Sư phạm Sinh học", 2, 30, 0]
            ]),
            ...rows(3, null, [
                ["SP576", "Sinh lý thực vật - SP. Sinh học", 2, 30, 0, "SP178"],
                ["SP577", "TT. Sinh lý thực vật - SP. Sinh học", 1, 0, 30, "", "SP576"],
                ["SP167", "Sinh thái học", 2, 30, 0],
                ["SP415", "Giải phẫu người và động vật", 2, 30, 0, "SG448"],
                ["SP416", "TT. Giải phẫu người và động vật", 1, 0, 30, "", "SP415"],
                ["SP417", "Sinh lý người và động vật", 3, 45, 0, "SP415"],
                ["SP418", "TT. Sinh lý người và động vật", 1, 0, 30, "", "SP417"],
                ["SP419", "Di truyền và chọn giống", 3, 45, 0, "SG448"],
                ["SP420", "TT. Di truyền và chọn giống", 1, 0, 30, "", "SP419"],
                ["SP550", "Công nghệ gen và tế bào", 2, 30, 0, "SG449"],
                ["SG465", "Phương pháp giảng dạy thí nghiệm Sinh học phổ thông", 1, 0, 30],
                ["SP528E", "Tiến hóa", 2, 30, 0],
                ["SG466", "Phương pháp thiết kế câu hỏi và bài tập Sinh học phổ thông", 2, 30, 0, "", "SP419"],
                ["SG460", "Thực tập giáo trình Sinh học", 2, 0, 60, "SP168, SP180"]
            ]),
            ...rows(3, "SP_TN_10", [
                ["SG405E", "Luận văn tốt nghiệp - SP. Sinh học", 10, 0, 300, "MIN_105"],
                ["SG355E", "Tiểu luận tốt nghiệp - SP. Sinh học", 4, 0, 120, "MIN_105"],
                ["SG191", "Niên luận Sinh học", 2, 0, 60],
                ["SP428E", "Đấu tranh sinh học và ứng dụng", 2, 30, 0],
                ["SG467E", "Ứng dụng Sinh học trong sản xuất nông nghiệp", 2, 30, 0],
                ["SP431E", "Tập tính động vật", 2, 30, 0, "SP417"],
                ["SG450E", "Sinh học và phát triển bền vững", 2, 30, 0],
                ["SG263E", "Kỹ thuật phòng thí nghiệm - Sinh học", 2, 15, 30],
                ["SP545E", "Sinh học phát triển động vật và thực vật", 2, 30, 0],
                ["SE170", "Tổ chức hoạt động trải nghiệm và hướng nghiệp trong dạy học Sinh học", 2, 15, 30],
                ["SG265", "Giáo dục môi trường", 2, 30, 0],
                ["SG468E", "Dạy học Sinh học theo hướng phân hóa và tích hợp", 2, 30, 0],
                ["SE171", "Giáo dục STEM trong dạy học Sinh học", 2, 15, 30],
                ["SE104E", "Công nghệ giáo dục", 2, 30, 0]
            ])
        ];
        return [...dcx, ...csn, ...cn];
    }

    /* =========================================================================
       SƯ PHẠM NGỮ VĂN (7140217) — 141 TC = 43 + 36 + 62
       ========================================================================= */
    function buildSPNV(n) {
        const dcx = dc(n, {
            nnNone: ["XH024", "XH025", "XH031"],
            tcdc: [
                ["ML007", "Logic học đại cương", 2, 30, 0],
                ["XH028", "Xã hội học đại cương", 2, 30, 0],
                ["SG102", "Ngôn ngữ học đại cương", 2, 30, 0],
                ["XH012", "Tiếng Việt thực hành", 2, 30, 0],
                ["XH014", "Văn bản và lưu trữ học đại cương", 2, 30, 0],
                ["KN001E", "Kỹ năng mềm", 2, 20, 20],
                ["KN002E", "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20]
            ],
            extra: [
                ["SP009", "Tâm lý học đại cương", 2, 30, 0],
                ["XH011", "Cơ sở văn hóa Việt Nam", 2, 30, 0]
            ]
        });
        const csn = [
            ...rows(2, null, [
                ["SP010", "Tâm lý học sư phạm", 2, 20, 20, "SP009"],
                ["SP079", "Giáo dục học", 3, 45, 0, "SP010"]
            ]),
            ...rows(2, "SP_CSN_2A", [
                ["SG114E", "Giáo dục so sánh và giáo dục bền vững", 2, 30, 0, "SP079"],
                ["SG394E", "Giáo dục hòa nhập", 2, 30, 0],
                ["SG421", "Kỹ năng xử lý tình huống sư phạm", 2, 30, 0]
            ]),
            ...rows(2, "SP_CSN_2B", [
                ["SG439", "Phương pháp nghiên cứu khoa học Giáo dục", 2, 15, 30],
                ["SE202", "Phương pháp nghiên cứu khoa học Ngữ văn", 2, 15, 30]
            ]),
            ...rows(2, null, [
                ["SG011E", "Quản lý HCNN và quản lý ngành GD&ĐT", 2, 30, 0]
            ]),
            ...rows(2, "SP_CSN_2C", [
                ["SG131", "Hoạt động giáo dục trong nhà trường phổ thông", 2, 15, 30, "SP079"],
                ["SE203", "Tổ chức hoạt động trải nghiệm và hướng nghiệp trong dạy học Ngữ văn", 2, 15, 30, "SP079"]
            ]),
            ...rows(2, null, [
                ["SP513", "Nguyên lý lý luận văn học", 2, 30, 0],
                ["SG374", "Tác phẩm văn học và thể loại văn học", 2, 30, 0, "SP513"],
                ["SP531", "Tiến trình văn học", 2, 30, 0, "SG374"],
                ["SP524", "Ngữ âm và Từ vựng tiếng Việt", 3, 45, 0],
                ["SE204", "Ngữ pháp tiếng Việt", 3, 45, 0, "SP524"],
                ["SP512", "Văn học dân gian Việt Nam", 3, 45, 0],
                ["SG377", "Văn bản Hán văn Trung Quốc", 2, 30, 0],
                ["SG219", "Văn bản Hán văn Việt Nam", 2, 30, 0, "SG377"],
                ["SG220", "Văn bản chữ Nôm", 2, 30, 0, "SG219"],
                ["SG350", "Thực tế ngoài trường Ngữ văn", 2, 0, 60]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["SG112", "Nguyên lý dạy học Ngữ văn", 2, 30, 0, "SP079"],
                ["SE209", "Phát triển chương trình Ngữ văn", 2, 30, 0, "SG139"],
                ["SG207", "Đánh giá kết quả học tập Ngữ văn", 2, 15, 30, "SG112"],
                ["SG139", "Phương pháp dạy học Ngữ văn", 2, 15, 30, "SG112"],
                ["SG208", "Ứng dụng công nghệ thông tin trong dạy học Ngữ văn", 2, 15, 30, "CT004"],
                ["SG209", "Tập giảng Ngữ văn", 2, 0, 60, "SG207"],
                ["SP597", "Kiến tập sư phạm", 2, 0, 60, "SG209"],
                ["SP598", "Thực tập sư phạm", 3, 0, 90, "", "SP597"],
                ["SE205", "Văn bản và Ngữ pháp văn bản tiếng Việt", 2, 30, 0, "SE204"],
                ["SP533", "Phong cách học tiếng Việt", 2, 30, 0, "SE205"],
                ["SG298", "Ngữ dụng học tiếng Việt", 2, 30, 0, "SE205"],
                ["SP515", "Văn học Việt Nam trung đại 1 (thế kỷ X - nửa đầu XVIII)", 2, 30, 0],
                ["SG212", "Văn học Việt Nam trung đại 2 (nửa cuối thế kỷ XVIII - nửa đầu XIX)", 3, 45, 0, "SP515"],
                ["SG213", "Văn học Việt Nam trung đại 3 (nửa cuối thế kỷ XIX)", 2, 30, 0, "SG212"],
                ["SG214", "Văn học Việt Nam hiện đại 1 (1900 - 1930)", 2, 30, 0, "SG213"],
                ["SG215", "Văn học Việt Nam hiện đại 2 (1930 - 1945)", 2, 30, 0, "SG214"],
                ["SG216", "Văn học Việt Nam hiện đại 3 (1945 - 1975)", 2, 30, 0, "SG215"],
                ["SG436", "Văn học Việt Nam hiện đại 4 (1975 - đầu thế kỉ XXI)", 2, 30, 0, "", "SG216"],
                ["SP529", "Văn học Nga", 2, 30, 0],
                ["SP527", "Văn học Châu Âu", 3, 45, 0],
                ["SG218", "Văn học Châu Á", 3, 45, 0],
                ["SP534", "Văn học Châu Mỹ", 2, 30, 0]
            ]),
            ...rows(3, "SP_CN_4", [
                ["SG454", "Văn bản nghị luận và phương pháp dạy văn bản nghị luận", 2, 30, 0, "SG139"],
                ["SG455", "Văn bản thông tin và phương pháp dạy văn bản thông tin", 2, 30, 0, "SG139"],
                ["SP566", "Lịch sử phê bình văn học Việt Nam", 2, 30, 0, "SG215"],
                ["SE206", "Ngữ nghĩa học tiếng Việt", 2, 30, 0, "SP524"]
            ]),
            ...rows(3, "SP_TN_10", [
                ["SP540E", "Luận văn tốt nghiệp - SP. Ngữ văn", 10, 0, 300, "MIN_105"],
                ["SP539E", "Tiểu luận tốt nghiệp - SP. Ngữ văn", 4, 0, 120, "MIN_105"],
                ["SP536", "Thơ Đường trong nhà trường phổ thông", 2, 30, 0, "", "SG377"],
                ["SG299E", "Từ Hán Việt với việc giảng dạy Ngữ văn ở trường THPT", 2, 30, 0, "SG377"],
                ["SP535E", "Vấn đề đổi mới trong văn học Việt Nam nửa cuối thế kỷ XIX", 2, 30, 0, "SG213"],
                ["SP537E", "Văn xuôi quốc ngữ Nam bộ cuối thế kỷ XIX đầu thế kỷ XX", 2, 30, 0, "SG214"],
                ["SP596E", "Văn học Đồng bằng sông Cửu Long sau 1975", 2, 30, 0, "SG215", "SG436"],
                ["SP538E", "Ý thức cá nhân trong Thơ Mới", 2, 30, 0, "SG215"],
                ["SG354E", "Phương ngữ học", 2, 30, 0, "SG298"],
                ["SG437E", "Tổ chức dạy học chuyên đề Ngữ văn", 2, 30, 0, "SE209"],
                ["SG446E", "Văn học nước ngoài trong nhà trường phổ thông", 2, 30, 0, "", "SP529, SP527, SG218, SP534"],
                ["SE104E", "Công nghệ giáo dục", 2, 30, 0]
            ])
        ];
        return [...dcx, ...csn, ...cn];
    }

    /* =========================================================================
       SƯ PHẠM LỊCH SỬ (7140218) — 141 TC = 41 + 25 + 75
       ========================================================================= */
    function buildSPLS(n) {
        const dcx = dc(n, {
            tcdc: [
                ["ML007", "Logic học đại cương", 2, 30, 0],
                ["XH028", "Xã hội học đại cương", 2, 30, 0],
                ["XH011", "Cơ sở văn hóa Việt Nam", 2, 30, 0],
                ["XH012", "Tiếng Việt thực hành", 2, 30, 0],
                ["XH014", "Văn bản và lưu trữ học đại cương", 2, 30, 0],
                ["KN001E", "Kỹ năng mềm", 2, 20, 20],
                ["KN002E", "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20]
            ],
            extra: [
                ["SP009", "Tâm lý học đại cương", 2, 30, 0]
            ]
        });
        const csn = [
            ...rows(2, null, [
                ["SP010", "Tâm lý học sư phạm", 2, 20, 20, "SP009"],
                ["SP079", "Giáo dục học", 3, 45, 0, "SP010"],
                ["SG131", "Hoạt động giáo dục trong nhà trường phổ thông", 2, 15, 30, "SP079"]
            ]),
            ...rows(2, "SP_CSN_2A", [
                ["SG114E", "Giáo dục so sánh và giáo dục bền vững", 2, 30, 0, "SP079"],
                ["SG394E", "Giáo dục hòa nhập", 2, 30, 0, "SP079"],
                ["SG421", "Kỹ năng xử lý tình huống sư phạm", 2, 30, 0, "SP079"]
            ]),
            ...rows(2, "SP_CSN_2B", [
                ["SG439", "Phương pháp nghiên cứu khoa học Giáo dục", 2, 15, 30],
                ["SE172", "Phương pháp nghiên cứu Khoa học xã hội", 2, 15, 30]
            ]),
            ...rows(2, null, [
                ["SG140", "Nhập môn khoa học Lịch sử", 2, 30, 0],
                ["SG109", "Phương pháp luận sử học", 2, 30, 0],
                ["SP231", "Khảo cổ học", 2, 30, 0],
                ["SP232E", "Dân tộc học đại cương", 2, 30, 0],
                ["SG011E", "Quản lý Hành chính nhà nước và quản lý ngành GD&ĐT", 2, 30, 0],
                ["SE173", "Địa lý đại cương", 2, 30, 0],
                ["SE174", "Hán Nôm cơ sở", 2, 30, 0]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["SE175", "Lịch sử Thế giới cổ trung đại", 3, 45, 0, "SG140"],
                ["SE176", "Lịch sử Thế giới cận đại", 4, 60, 0, "SE175"],
                ["SE177", "Lịch sử Thế giới hiện đại", 4, 60, 0, "SE176"],
                ["SE178", "Lịch sử Việt Nam cổ trung đại", 4, 60, 0, "SG140"],
                ["SE179", "Lịch sử Việt Nam cận đại", 4, 60, 0, "SE178"],
                ["SE180", "Lịch sử Việt Nam hiện đại", 3, 45, 0, "SE179"],
                ["SE181", "Nghiên cứu và giảng dạy lịch sử địa phương", 2, 15, 30],
                ["SP241E", "Ứng dụng công nghệ thông tin trong dạy học lịch sử ở Trường phổ thông", 2, 15, 30, "SP079"],
                ["SG105", "Phương pháp dạy học Lịch sử", 2, 15, 30, "SP079"],
                ["SE182", "Lý luận dạy học Lịch sử", 2, 30, 0, "SP079"],
                ["SG108", "Đánh giá kết quả học tập Lịch sử", 2, 15, 30, "SP079"],
                ["SE183", "Phát triển chương trình môn Lịch sử", 2, 30, 0, "SP079"]
            ]),
            ...rows(3, "SP_CN_2A", [
                ["SP240", "Rèn luyện nghiệp vụ Sư phạm Lịch sử", 2, 15, 30, "SE182"],
                ["SE184", "Tổ chức hoạt động trải nghiệm và hướng nghiệp trong dạy học lịch sử", 2, 15, 30, "SE182"]
            ]),
            ...rows(3, "SP_CN_2B", [
                ["SG409", "Lịch sử Nhật Bản từ năm 1868 đến nay", 2, 30, 0],
                ["SE185", "Cải cách và đổi mới ở châu Á từ thế kỉ XIX đến XX", 2, 30, 0]
            ]),
            ...rows(3, null, [
                ["SG396", "Cách mạng tư sản và sự phát triển của chủ nghĩa tư bản", 2, 30, 0],
                ["SP236", "Lịch sử quan hệ quốc tế", 2, 30, 0],
                ["SP233", "Lịch sử Đông Nam Á", 2, 30, 0],
                ["SP506", "Lịch sử ngoại giao Việt Nam", 2, 30, 0],
                ["SP025", "Lịch sử khẩn hoang Nam Bộ", 2, 30, 0],
                ["SP200", "Lịch sử văn minh Việt Nam", 2, 30, 0],
                ["SP234", "Lý luận và lịch sử tôn giáo", 2, 30, 0]
            ]),
            ...rows(3, "SP_CN_2C", [
                ["SE186", "Lịch sử tư tưởng Việt Nam và thế giới", 2, 30, 0],
                ["SP235", "Lịch sử văn minh Thế giới", 2, 30, 0]
            ]),
            ...rows(3, "SP_CN_2D", [
                ["SE187", "Nghệ thuật quân sự trong lịch sử Việt Nam", 2, 30, 0],
                ["SG408", "Lịch sử chủ quyền Việt Nam ở biển Đông", 2, 30, 0]
            ]),
            ...rows(3, null, [
                ["SG378", "Tập giảng môn lịch sử", 2, 0, 60, "SG105"],
                ["SG452", "Thực tế ngoài trường - Sư phạm Lịch sử", 2, 0, 60],
                ["SP597", "Kiến tập sư phạm", 2, 0, 60, "SG378"],
                ["SP598", "Thực tập Sư phạm", 3, 0, 90, "", "SP597"]
            ]),
            ...rows(3, "SP_TN_10", [
                ["SP511E", "Luận văn tốt nghiệp - Lịch sử", 10, 0, 300, "MIN_105"],
                ["SP510E", "Tiểu luận tốt nghiệp - Lịch sử", 4, 0, 120, "MIN_105"],
                ["SP196E", "Anh văn chuyên môn Lịch sử", 2, 30, 0],
                ["SG304E", "Phong tục tập quán các dân tộc Việt Nam", 2, 30, 0],
                ["SG432E", "Lịch sử giáo dục Việt Nam", 2, 30, 0],
                ["SP019", "Danh nhân đất Việt", 2, 30, 0],
                ["SG397E", "Chiến tranh và cách mạng trong lịch sử Việt Nam", 2, 30, 0],
                ["SG398E", "Chiến tranh và hoà bình trong thế kỉ XX", 2, 30, 0],
                ["SG427", "Một số cuộc cải cách trong lịch sử Việt Nam", 2, 30, 0],
                ["SE104E", "Công nghệ giáo dục", 2, 30, 0]
            ])
        ];
        return [...dcx, ...csn, ...cn];
    }

    /* =========================================================================
       SƯ PHẠM ĐỊA LÝ (7140219) — 141 TC = 41 + 41 + 59
       ========================================================================= */
    function buildSPDL(n) {
        const dcx = dc(n, {
            tcdc: [
                ["ML007", "Logic học đại cương", 2, 30, 0],
                ["XH028", "Xã hội học đại cương", 2, 30, 0],
                ["XH011E", "Cơ sở văn hóa Việt Nam", 2, 30, 0],
                ["XH012", "Tiếng Việt thực hành", 2, 30, 0],
                ["XH014", "Văn bản và lưu trữ học đại cương", 2, 30, 0],
                ["KN001E", "Kỹ năng mềm", 2, 20, 20],
                ["KN002E", "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20]
            ],
            extra: [
                ["SP009", "Tâm lý học đại cương", 2, 30, 0]
            ]
        });
        const csn = [
            ...rows(2, null, [
                ["SP010", "Tâm lý học sư phạm", 2, 20, 20, "SP009"],
                ["SP079", "Giáo dục học", 3, 45, 0, "SP010"]
            ]),
            ...rows(2, "SP_CSN_2A", [
                ["SG114E", "Giáo dục so sánh và giáo dục bền vững", 2, 30, 0, "SP079"],
                ["SG394E", "Giáo dục hòa nhập", 2, 30, 0],
                ["SG421", "Kỹ năng xử lý tình huống sư phạm", 2, 30, 0],
                ["SE188", "Giáo dục Địa lý theo định hướng phát triển bền vững", 2, 30, 0]
            ]),
            ...rows(2, "SP_CSN_2B", [
                ["SG131", "Hoạt động giáo dục trong nhà trường phổ thông", 2, 15, 30, "SP079"],
                ["SE189", "Thực hành kỹ năng giáo dục", 2, 0, 60, "SP079"]
            ]),
            ...rows(2, "SP_CSN_2C", [
                ["SG439", "Phương pháp nghiên cứu khoa học Giáo dục", 2, 15, 30],
                ["SE172", "Phương pháp nghiên cứu khoa học xã hội", 2, 15, 30]
            ]),
            ...rows(2, null, [
                ["SG316", "Trắc địa cơ bản", 2, 15, 30],
                ["SG130", "Bản đồ học", 3, 15, 60],
                ["SG433", "Toán ứng dụng cho Địa lý", 3, 45, 0],
                ["SP015", "Địa chất đại cương", 2, 15, 30],
                ["SG317", "Khoa học Trái Đất", 2, 30, 0],
                ["SG318", "Thạch quyển", 2, 30, 0],
                ["SE190", "Khí quyển và Thủy quyển", 4, 60, 0],
                ["SE191", "Thổ nhưỡng quyển và Sinh quyển", 4, 60, 0]
            ]),
            ...rows(2, "SP_CSN_2D", [
                ["SG314E", "Dân số và phát triển", 2, 30, 0],
                ["SG315E", "Di cư an toàn", 2, 30, 0]
            ]),
            ...rows(2, null, [
                ["SG325", "Địa lý kinh tế - xã hội đại cương", 4, 60, 0],
                ["SG011E", "Quản lý HCNN và quản lý ngành GD&ĐT", 2, 30, 0]
            ])
        ];
        const cn = [
            ...rows(3, "SP_NNCM_2", [
                ["SP220", "Anh văn chuyên môn Địa lý", 2, 30, 0, "XH025"],
                ["XH018", "Pháp văn chuyên môn - KHXH", 2, 30, 0, "FL003"]
            ]),
            ...rows(3, null, [
                ["XH142", "Lý luận dạy học môn Địa lý", 2, 30, 0],
                ["SG111", "Phương pháp dạy học Địa lý", 2, 15, 30, "SP079"],
                ["SE192", "Phát triển chương trình Địa lý", 2, 30, 0, "XH142"],
                ["SG307", "Đánh giá kết quả học tập Địa lý", 2, 15, 30, "XH142"],
                ["SG308", "Ứng dụng công nghệ thông tin trong dạy học Địa lý", 2, 15, 30],
                ["SG309", "Tập giảng Địa lý", 2, 0, 60, "SP480"],
                ["SG312", "Kỹ thuật dạy học Địa lý", 3, 15, 60, "XH142"],
                ["SP597", "Kiến tập sư phạm", 2, 0, 60, "SG309"],
                ["SP598", "Thực tập Sư phạm", 3, 0, 90, "", "SP597"],
                ["SP477", "Địa lý tự nhiên Việt Nam", 3, 45, 0, "SG317"],
                ["SP478", "Địa lý tự nhiên các châu", 4, 60, 0, "SG317"],
                ["SG327", "Hệ thông tin địa lý - GIS", 3, 15, 60],
                ["SP480", "Địa lý kinh tế - xã hội Việt Nam", 4, 60, 0],
                ["SE193", "Địa lý kinh tế - xã hội thế giới", 3, 45, 0],
                ["SE194", "Địa lý khu vực và quốc gia", 3, 45, 0],
                ["SG326", "Thực tế ngoài trường địa lý", 3, 0, 90, "SP480"],
                ["SP473", "Địa lý du lịch", 2, 15, 30]
            ]),
            ...rows(3, "SP_CN_2A", [
                ["SG329E", "Dân cư và môi trường Đồng bằng sông Cửu Long", 2, 30, 0],
                ["SE195", "Tổ chức hoạt động trải nghiệm và hướng nghiệp trong dạy học Địa lý", 2, 15, 30]
            ]),
            ...rows(3, "SP_TN_10", [
                ["SP493E", "Luận văn tốt nghiệp - Địa lý", 10, 0, 300, "MIN_105"],
                ["SP492E", "Tiểu luận tốt nghiệp - Địa lý", 4, 0, 120, "MIN_105"],
                ["SP016", "Địa danh Việt Nam", 2, 15, 30],
                ["SG333", "Địa lý đô thị", 2, 30, 0],
                ["SG332E", "Địa lý Đông Nam Á", 2, 30, 0],
                ["ML206", "Địa chính trị", 2, 30, 0],
                ["SE196", "Lịch sử đại cương", 2, 30, 0],
                ["SG356E", "Sử dụng số liệu thống kê trong dạy học địa lý", 2, 15, 30],
                ["SE104E", "Công nghệ giáo dục", 2, 30, 0]
            ])
        ];
        return [...dcx, ...csn, ...cn];
    }

    /* =========================================================================
       SƯ PHẠM KHOA HỌC TỰ NHIÊN (7140247) — 141 TC = 43 + 43 + 55
       ========================================================================= */
    function buildSPKHTN(n) {
        const dcx = dc(n, {
            nnNone: ["XH031", "FL007"],
            tcdc: [
                ["ML007", "Logic học đại cương", 2, 30, 0],
                ["XH028", "Xã hội học đại cương", 2, 30, 0],
                ["XH011E", "Cơ sở văn hóa Việt Nam", 2, 30, 0],
                ["XH012", "Tiếng Việt thực hành", 2, 30, 0],
                ["XH014", "Văn bản và lưu trữ học đại cương", 2, 30, 0],
                ["KN001E", "Kỹ năng mềm", 2, 20, 20],
                ["KN002E", "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20]
            ],
            extra: [
                ["SP009", "Tâm lý học đại cương", 2, 30, 0],
                ["SG011E", "Quản lý Hành chính nhà nước và QL ngành GD&ĐT", 2, 30, 0]
            ]
        });
        const csn = [
            ...rows(2, "SP_CSN_2A", [
                ["SG006", "Tư vấn tâm lý học đường", 2, 20, 20],
                ["SP010", "Tâm lý học Sư phạm", 2, 20, 20]
            ]),
            ...rows(2, null, [
                ["SP079", "Giáo dục học", 3, 45, 0]
            ]),
            ...rows(2, "SP_CSN_2B", [
                ["SG114E", "Giáo dục so sánh và giáo dục bền vững", 2, 30, 0],
                ["SG394E", "Giáo dục hòa nhập", 2, 30, 0]
            ]),
            ...rows(2, null, [
                ["SG007", "Cơ - Nhiệt", 4, 45, 30],
                ["SG008", "Điện - Từ", 3, 30, 30],
                ["SG009", "Quang học – Sư phạm Khoa học tự nhiên", 3, 30, 30],
                ["SG010", "Hóa học cơ sở", 3, 30, 30],
                ["SG012", "Hóa vô cơ", 3, 30, 30],
                ["SG013", "Hóa hữu cơ", 3, 30, 30],
                ["SG014", "Hóa sinh", 2, 30, 0],
                ["SG015", "Sinh học tế bào", 3, 30, 30],
                ["SG016", "Sinh học cơ thể động vật", 4, 45, 30],
                ["SG017", "Sinh học cơ thể thực vật", 4, 45, 30],
                ["SG018", "Con người và sức khỏe", 2, 30, 0],
                ["SG019", "Toán cho Khoa học tự nhiên", 2, 30, 0]
            ])
        ];
        const cn = [
            ...rows(3, "SP_CN_2A", [
                ["SG131", "Hoạt động giáo dục trong nhà trường phổ thông", 2, 15, 30],
                ["SG421", "Kỹ năng xử lý tình huống Sư phạm", 2, 30, 0]
            ]),
            ...rows(3, null, [
                ["SG080", "Phương pháp nghiên cứu khoa học tự nhiên", 2, 15, 30],
                ["SG439", "Phương pháp nghiên cứu khoa học giáo dục", 2, 15, 30],
                ["SG095", "Lý luận dạy học Khoa học tự nhiên", 2, 15, 30],
                ["SG096", "Phương pháp dạy học Khoa học tự nhiên", 2, 15, 30],
                ["SG097", "Phát triển chương trình giáo dục Khoa học tự nhiên", 2, 15, 30],
                ["SG098", "Dạy học các chủ đề Khoa học tự nhiên theo định hướng STEM", 2, 15, 30],
                ["SG099", "Phương pháp thiết kế câu hỏi và bài tập khoa học tự nhiên", 2, 15, 30],
                ["SG499", "Phương pháp giảng dạy thí nghiệm Khoa học tự nhiên", 2, 15, 30],
                ["SG500", "Đánh giá kết quả học tập Khoa học tự nhiên", 2, 15, 30],
                ["SG494", "Ứng dụng công nghệ thông tin trong dạy học Khoa học tự nhiên", 2, 15, 30],
                ["SG495", "Tập giảng - Sư phạm Khoa học tự nhiên", 2, 0, 60]
            ]),
            ...rows(3, "SP_CN_2B", [
                ["SG496E", "Trái đất và bầu trời", 2, 30, 0],
                ["SP438E", "Thiên văn học", 2, 28, 4],
                ["SG317E", "Khoa học trái đất", 2, 30, 0]
            ]),
            ...rows(3, null, [
                ["SG497", "Hóa học và đời sống", 2, 30, 0],
                ["SG498", "Di truyền học - Sư phạm Khoa học tự nhiên", 3, 30, 30],
                ["SP528E", "Tiến hóa", 2, 30, 0],
                ["SG501E", "Sinh thái học và bảo vệ môi trường", 2, 30, 0],
                ["SG509", "Kỹ thuật an toàn và quản lý phòng thí nghiệm", 1, 0, 30],
                ["SP597", "Kiến tập sư phạm", 2, 0, 60],
                ["SP598", "Thực tập Sư phạm", 3, 0, 90, "", "SP597"],
                ["SG050", "Anh văn chuyên môn - Sư phạm Khoa học tự nhiên", 2, 30, 0],
                ["SG502", "Thực tập giáo trình Khoa học tự nhiên", 2, 0, 60]
            ]),
            ...rows(3, "SP_TN_10", [
                ["SG505", "Luận văn tốt nghiệp - Sư phạm Khoa học tự nhiên", 10, 0, 300, "MIN_105"],
                ["SG504", "Tiểu luận tốt nghiệp - Sư phạm Khoa học tự nhiên", 4, 0, 120, "MIN_105"],
                ["SG503", "Niên luận - Sư phạm Khoa học tự nhiên", 2, 0, 60],
                ["SE197", "Tổ chức hoạt động trải nghiệm và hướng nghiệp trong dạy học Khoa học tự nhiên", 2, 15, 30],
                ["SG440E", "Danh pháp hóa học", 2, 30, 0],
                ["SG442E", "Hóa học tinh thể", 2, 30, 0],
                ["SP405E", "Hóa học phức chất", 2, 30, 0],
                ["SG506", "Hóa học hợp chất thiên nhiên", 2, 30, 0],
                ["SG507", "Sinh thái nhân văn", 2, 30, 0],
                ["SG508", "Tài nguyên thiên nhiên", 2, 30, 0],
                ["SP372E", "Vật lý môi trường", 2, 30, 0],
                ["SP141", "Vật lý nguyên tử và hạt nhân", 2, 30, 0],
                ["SG047", "Vật lý mô phỏng", 2, 15, 30],
                ["SG048", "Nhập môn công nghệ sinh học", 2, 30, 0],
                ["SG049", "Vi sinh học", 2, 20, 20],
                ["SE104E", "Công nghệ giáo dục", 2, 30, 0]
            ])
        ];
        return [...dcx, ...csn, ...cn];
    }

    /* =========================================================================
       SƯ PHẠM LỊCH SỬ - ĐỊA LÝ (7140249) — 141 TC = 41 + 32 + 68
       ========================================================================= */
    function buildSPSD(n) {
        const dcx = dc(n, {
            tcdc: [
                ["ML007", "Logic học đại cương", 2, 30, 0],
                ["XH028", "Xã hội học đại cương", 2, 30, 0],
                ["XH011", "Cơ sở văn hóa Việt Nam", 2, 30, 0],
                ["XH012", "Tiếng Việt thực hành", 2, 30, 0],
                ["XH014", "Văn bản và lưu trữ học đại cương", 2, 30, 0],
                ["KN001E", "Kỹ năng mềm", 2, 20, 20],
                ["KN002E", "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20]
            ],
            extra: [
                ["SP009", "Tâm lý học đại cương", 2, 30, 0]
            ]
        });
        const csn = [
            ...rows(2, null, [
                ["SP010", "Tâm lý học sư phạm", 2, 20, 20, "SP009"],
                ["SP079", "Giáo dục học", 3, 45, 0, "SP010"]
            ]),
            ...rows(2, "SP_CSN_2A", [
                ["SG114E", "Giáo dục so sánh và giáo dục bền vững", 2, 30, 0, "SP079"],
                ["SG394E", "Giáo dục hòa nhập", 2, 30, 0],
                ["SG421", "Kỹ năng xử lý tình huống sư phạm", 2, 30, 0]
            ]),
            ...rows(2, "SP_CSN_2B", [
                ["SG131", "Hoạt động giáo dục trong nhà trường phổ thông", 2, 15, 30, "SP079"],
                ["SE189", "Thực hành kỹ năng giáo dục", 2, 0, 60, "SP079"]
            ]),
            ...rows(2, "SP_CSN_2C", [
                ["SG439", "Phương pháp nghiên cứu khoa học giáo dục", 2, 15, 30],
                ["SE172", "Phương pháp nghiên cứu khoa học xã hội", 2, 15, 30]
            ]),
            ...rows(2, null, [
                ["SG109", "Phương pháp luận sử học", 2, 30, 0],
                ["SG130", "Bản đồ học", 3, 15, 60],
                ["SG020", "Nhập môn lịch sử - địa lý", 2, 30, 0],
                ["SG317", "Khoa học Trái Đất", 2, 30, 0],
                ["SG021", "Cơ sở địa lý tự nhiên", 3, 45, 0],
                ["SG022", "Cơ sở địa lý kinh tế xã hội", 3, 45, 0],
                ["SP231", "Khảo cổ học", 2, 30, 0],
                ["SP232E", "Dân tộc học đại cương", 2, 30, 0],
                ["SG011E", "Quản lý Hành chính nhà nước và quản lý ngành GD&ĐT", 2, 30, 0]
            ])
        ];
        const cn = [
            ...rows(3, null, [
                ["SE198", "Lịch sử Thế giới", 4, 60, 0],
                ["SE199", "Lịch sử Thế giới trong chương trình THCS", 2, 30, 0, "SE198"],
                ["SE200", "Lịch sử Việt Nam", 4, 60, 0],
                ["SE201", "Lịch sử Việt Nam trong chương trình THCS", 2, 30, 0, "SE200"],
                ["SG029", "Địa lý và lịch sử Đông Nam Á", 2, 30, 0],
                ["SG037", "Địa lý Việt Nam", 3, 45, 0],
                ["SG038", "Địa lý Thế giới", 3, 45, 0],
                ["SG030", "Phương pháp dạy học Lịch sử - Địa lý", 2, 15, 30],
                ["SG031", "Đánh giá kết quả học tập Lịch sử - Địa lý", 2, 15, 30],
                ["SG032", "Thiết kế chương trình Lịch sử - Địa lý", 2, 30, 0],
                ["SG033", "Nguyên lý dạy học Lịch sử - Địa lý", 2, 30, 0],
                ["SG034E", "Ứng dụng công nghệ thông tin trong dạy học Lịch sử - Địa lý", 2, 15, 30],
                ["SG035", "Kỹ thuật dạy học Lịch sử - Địa lý", 2, 15, 30],
                ["SG036", "Tập giảng Lịch sử - Địa lý", 2, 0, 60, "SG030"],
                ["SP597", "Kiến tập sư phạm", 2, 0, 60, "SG036"],
                ["SP598", "Thực tập sư phạm", 3, 0, 90, "", "SP597"],
                ["SG039", "Thực tế ngoài trường Lịch sử - Địa lý", 3, 0, 90],
                ["SG040E", "Lịch sử và địa lý địa phương", 2, 30, 0]
            ]),
            ...rows(3, "SP_NNCM_2", [
                ["SG041", "Anh văn chuyên môn Lịch sử - Địa lý", 2, 30, 0],
                ["XH018", "Pháp văn chuyên môn - KHXH", 2, 30, 0]
            ]),
            ...rows(3, null, [
                ["SG042E", "Chủ đề tích hợp Lịch sử - Địa lý ở trường THCS", 2, 30, 0],
                ["SG043", "Tổ chức hoạt động trải nghiệm Lịch sử - Địa lý", 2, 15, 30],
                ["SG044", "Ứng dụng GIS trong dạy học lịch sử - địa lý", 2, 15, 30]
            ]),
            ...rows(3, "SP_CN_6", [
                ["SG045", "Lịch sử văn minh", 2, 30, 0],
                ["SP473", "Địa lý du lịch", 2, 15, 30],
                ["SG329E", "Dân cư và môi trường Đồng bằng sông Cửu Long", 2, 30, 0],
                ["SP025", "Lịch sử khẩn hoang Nam bộ", 2, 30, 0],
                ["SP506", "Lịch sử ngoại giao Việt Nam", 2, 30, 0],
                ["SG046", "Biển đảo Việt Nam", 2, 30, 0]
            ]),
            ...rows(3, "SP_TN_10", [
                ["SG493E", "Luận văn tốt nghiệp Lịch sử - Địa lý", 10, 0, 300, "MIN_105"],
                ["SG492E", "Tiểu luận tốt nghiệp Lịch sử - Địa lý", 4, 0, 120, "MIN_105"],
                ["ML206", "Địa chính trị", 2, 30, 0],
                ["SP016", "Địa danh Việt Nam", 2, 15, 30],
                ["SG314E", "Dân số và phát triển", 2, 30, 0],
                ["SG432", "Lịch sử giáo dục Việt Nam", 2, 30, 0],
                ["SP019", "Danh nhân đất Việt", 2, 30, 0],
                ["SP236", "Lịch sử quan hệ quốc tế", 2, 30, 0],
                ["SG427", "Một số cuộc cải cách trong lịch sử Việt Nam", 2, 30, 0],
                ["SG356E", "Sử dụng số liệu thống kê trong dạy học Địa lý", 2, 15, 30],
                ["SE104E", "Công nghệ giáo dục", 2, 30, 0]
            ])
        ];
        return [...dcx, ...csn, ...cn];
    }

    /* =========================================================================
       TÂM LÝ HỌC GIÁO DỤC (7310403) — 141 TC = 41 + 44 + 56
       ========================================================================= */
    function buildTLHGD(n) {
        const dcx = dc(n, {
            tcdc: [
                ["ML007", "Logic học đại cương", 2, 30, 0],
                ["XH028", "Xã hội học đại cương", 2, 30, 0],
                ["XH011", "Cơ sở văn hóa Việt Nam", 2, 30, 0],
                ["XH012", "Tiếng Việt thực hành", 2, 30, 0],
                ["XH014", "Văn bản và lưu trữ học đại cương", 2, 30, 0],
                ["KN001E", "Kỹ năng mềm", 2, 20, 20],
                ["KN002E", "Đổi mới sáng tạo và khởi nghiệp", 2, 20, 20]
            ],
            extra: [
                ["SG011E", "Quản lý Hành chính nhà nước và QL ngành GD&ĐT", 2, 30, 0]
            ]
        });
        const csn = [
            ...rows(2, null, [
                ["SG001", "Nhập môn Tâm lý học", 3, 45, 0],
                ["SP009", "Tâm lý học đại cương", 2, 30, 0],
                ["SP079", "Giáo dục học", 3, 45, 0, "SP009"]
            ]),
            ...rows(2, "SP_CSN_2A", [
                ["SG394E", "Giáo dục hòa nhập", 2, 30, 0, "SP079"],
                ["SG114E", "Giáo dục so sánh và giáo dục bền vững", 2, 30, 0, "SP079"]
            ]),
            ...rows(2, "SP_CSN_2B", [
                ["SG002", "Phương pháp học tập ở bậc đại học", 2, 20, 20],
                ["SG003", "Tổ chức hoạt động học tập", 2, 20, 20]
            ]),
            ...rows(2, null, [
                ["SG131", "Hoạt động giáo dục trong nhà trường phổ thông", 2, 15, 30, "SP079"],
                ["SG004", "Tâm lý học giao tiếp", 3, 30, 30],
                ["SG005", "Sinh lý học thần kinh cấp cao", 4, 45, 30],
                ["SG513E", "Tâm lý học xã hội", 3, 30, 30],
                ["SG514", "Tâm lý học phát triển", 3, 30, 30],
                ["SG515", "Quản lý hành vi học sinh", 3, 30, 30],
                ["SG516E", "Ứng dụng CNTT trong tư vấn học đường", 3, 30, 30]
            ]),
            ...rows(2, "SP_NNCM_2", [
                ["SG517E", "Tiếng Anh chuyên ngành Tâm lý học giáo dục", 2, 20, 20],
                ["SG518E", "Tiếng Pháp chuyên ngành Tâm lý học giáo dục", 2, 20, 20]
            ]),
            ...rows(2, null, [
                ["SG519", "Các lý thuyết dạy học", 3, 35, 20],
                ["SG520", "Lý thuyết tâm lý học", 3, 30, 30],
                ["SG521E", "Tâm lý học trí tuệ", 3, 30, 30]
            ])
        ];
        const cn = [
            ...rows(3, "SP_CN_2A", [
                ["SG522E", "Tâm lý học khác biệt", 2, 20, 20],
                ["SG523E", "Tâm lý học sức khỏe", 2, 20, 20],
                ["SG524E", "Tâm lý học nhân cách", 2, 20, 20],
                ["SG525E", "Tâm lý học tích cực", 2, 20, 20],
                ["SG526E", "Tâm lý học quản lý", 2, 20, 20]
            ]),
            ...rows(3, null, [
                ["SG527", "Phương pháp nghiên cứu tâm lý học giáo dục", 3, 30, 30],
                ["SG528", "Thống kê trong nghiên cứu Tâm lý học giáo dục", 2, 20, 20],
                ["SG529", "Đo lường trong giáo dục", 2, 20, 20, "SP079"],
                ["SG530", "Nghiên cứu trường hợp trong Tâm lý học", 2, 20, 20],
                ["SG531", "Giáo dục cảm xúc xã hội", 3, 30, 30, "SP079"],
                ["SG532", "Giáo dục kỹ năng sống và giá trị sống", 3, 30, 30, "SP079"],
                ["SP010", "Tâm lý học sư phạm", 2, 20, 20, "SP009"],
                ["SG533", "Giáo dục giới tính", 3, 30, 30, "SP079"],
                ["SG534E", "Phối hợp các lực lượng trong giáo dục", 2, 30, 0, "SP079"],
                ["SG535", "Tham vấn học đường", 3, 30, 30],
                ["SG536", "Kỹ năng thích ứng với sự thay đổi", 3, 30, 30],
                ["SG537", "Kỹ năng điều chỉnh cảm xúc", 2, 20, 20],
                ["SG538E", "Khó khăn trong học tập của học sinh", 2, 20, 20],
                ["SG539", "Dịch vụ tham vấn học đường", 3, 30, 30],
                ["SG540", "Tâm lý học hướng nghiệp", 2, 20, 20],
                ["SG541", "Thực tế", 3, 0, 90]
            ]),
            ...rows(3, "SP_CN_4", [
                ["SG542", "Thực tập nghiên cứu", 4, 0, 120],
                ["SG543", "Thực tập giảng dạy Hoạt động trải nghiệm, hướng nghiệp", 4, 0, 120],
                ["SG544", "Thực tập tư vấn học đường", 4, 0, 120]
            ]),
            ...rows(3, "SP_TN_10", [
                ["SG554", "Luận văn tốt nghiệp", 10, 0, 300],
                ["SG549", "Tiểu luận tốt nghiệp Tâm lý học giáo dục", 4, 0, 120],
                ["SG545", "Kỹ năng tham vấn nhóm", 3, 30, 30],
                ["SG546", "Kỹ năng tham vấn cá nhân", 3, 30, 30],
                ["SG547", "Chẩn đoán tâm lý", 3, 30, 30],
                ["SG548", "Tham vấn phòng ngừa trong trường học", 3, 30, 30],
                ["SG550", "Phương pháp giảng dạy hoạt động trải nghiệm, hướng nghiệp", 3, 15, 60, "SP079"],
                ["SG551", "Phong cách dạy học", 3, 30, 30, "SP079"],
                ["SG552", "Kỷ luật tích cực", 3, 30, 30, "SP079"],
                ["SG553", "Giáo dục đặc biệt", 3, 30, 30, "SP079"]
            ])
        ];
        return [...dcx, ...csn, ...cn];
    }

    /* =========================================================================
       ĐĂNG KÝ ĐƠN VỊ — K51, K52 (14/14 ngành)
       ========================================================================= */
    const M_GDMN   = { code: "7140201", name: "Giáo dục Mầm non" };
    const M_GDTH   = { code: "7140202", name: "Giáo dục Tiểu học" };
    const M_GDTC   = { code: "7140206", name: "Giáo dục Thể chất" };
    const M_SPTOAN = { code: "7140209", name: "Sư phạm Toán học" };
    const M_SPTIN  = { code: "7140210", name: "Sư phạm Tin học" };
    const M_SPVL   = { code: "7140211", name: "Sư phạm Vật lý" };
    const M_SPHH   = { code: "7140212", name: "Sư phạm Hóa học" };
    const M_SPSH   = { code: "7140213", name: "Sư phạm Sinh học" };
    const M_SPNV   = { code: "7140217", name: "Sư phạm Ngữ văn" };
    const M_SPLS   = { code: "7140218", name: "Sư phạm Lịch sử" };
    const M_SPDL   = { code: "7140219", name: "Sư phạm Địa lý" };
    const M_SPKHTN = { code: "7140247", name: "Sư phạm Khoa học tự nhiên" };
    const M_SPSD   = { code: "7140249", name: "Sư phạm Lịch sử - Địa lý" };
    const M_TLHGD  = { code: "7310403", name: "Tâm lý học giáo dục" };

    const BOTH = ["K51", "K52"];
    const MAJORS = [M_GDMN, M_GDTH, M_GDTC, M_SPTOAN, M_SPTIN, M_SPVL, M_SPHH, M_SPSH, M_SPNV, M_SPLS, M_SPDL, M_SPKHTN, M_SPSD, M_TLHGD];

    function majors() {
        return [{ group: "Chương trình đại trà", items: MAJORS }];
    }

    window.CTDT.registerUnit({
        id: "truong-su-pham",
        name: "Trường Sư phạm",
        cohorts: {
            K51: { majors: majors() },
            K52: { majors: majors() }
        },
        curriculumOfMajor: {
            "7140201": "gdmn",
            "7140202": "gdth",
            "7140206": "gdtc",
            "7140209": "sptoan",
            "7140210": "sptin",
            "7140211": "spvl",
            "7140212": "sphh",
            "7140213": "spsh",
            "7140217": "spnv",
            "7140218": "spls",
            "7140219": "spdl",
            "7140247": "spkhtn",
            "7140249": "spsd",
            "7310403": "tlhgd"
        },
        curricula: {
            gdmn: { cohorts: BOTH, build: buildGDMN },
            gdth: { cohorts: BOTH, build: buildGDTH },
            gdtc: { cohorts: BOTH, build: buildGDTC },
            sptoan: { cohorts: BOTH, build: buildSPTOAN },
            sptin: { cohorts: BOTH, build: buildSPTIN },
            spvl: { cohorts: BOTH, build: buildSPVL },
            sphh: { cohorts: BOTH, build: buildSPHH },
            spsh: { cohorts: BOTH, build: buildSPSH },
            spnv: { cohorts: BOTH, build: buildSPNV },
            spls: { cohorts: BOTH, build: buildSPLS },
            spdl: { cohorts: BOTH, build: buildSPDL },
            spkhtn: { cohorts: BOTH, build: buildSPKHTN },
            spsd: { cohorts: BOTH, build: buildSPSD },
            tlhgd: { cohorts: BOTH, build: buildTLHGD }
        }
    });
})();