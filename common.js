/* =============================================================================
   common.js — DỮ LIỆU DÙNG CHUNG CHO TẤT CẢ ĐƠN VỊ ĐÀO TẠO
   Phải được nạp TRƯỚC các file đơn vị (xem thứ tự thẻ <script> trong ctdt.html).
   ============================================================================= */
(function () {
    const ELECTIVE_CAPS = {
        GDTC_3:   { max: 3,  label: "Giáo dục thể chất (tối đa 3 TC)" },
        NN_10:    { max: 10, label: "Tự chọn Ngoại ngữ (tối đa 10 TC)" },
        TC_DC:    { max: 2,  label: "Tự chọn Đại cương (tối đa 2 TC)" },
        TC_CSN_4: { max: 4,  label: "Tự chọn Cơ sở ngành (tối đa 4 TC)" },
        TC_CSN:   { max: 6,  label: "Tự chọn Cơ sở ngành (tối đa 6 TC)" },
        TC_CN:    { max: 13, label: "Tự chọn Chuyên ngành (tối đa 13 TC)" },
        TC_TN:    { max: 10, label: "Tự chọn Tốt nghiệp (tối đa 10 TC)" },
        TC_CN_9:  { max: 9,  label: "Tự chọn Chuyên ngành (tối đa 9 TC)" },
        TC_CN_8:  { max: 8,  label: "Tự chọn Chuyên ngành (tối đa 8 TC)" },
        TC_CN_16: { max: 16, label: "Tự chọn Chuyên ngành (tối đa 16 TC)" },
        TC_CN_18: { max: 18, label: "Tự chọn Chuyên ngành (tối đa 18 TC)" },
        TC_CSN_5: { max: 5,  label: "Tự chọn Cơ sở ngành (tối đa 5 TC)" },
        TC_CSN_8: { max: 8,  label: "Tự chọn Cơ sở ngành (tối đa 8 TC)" },
        TC_CN_13: { max: 13, label: "Tự chọn Chuyên ngành (tối đa 13 TC)" },
        TC_CN_15: { max: 15, label: "Tự chọn Chuyên ngành (tối đa 15 TC)" },
        TC_CN_14: { max: 14, label: "Tự chọn Chuyên ngành (tối đa 14 TC)" },
        TC_CSN_7: { max: 7,  label: "Tự chọn Cơ sở ngành (tối đa 7 TC)" },
        TC_CSN_12: { max: 12, label: "Tự chọn Cơ sở ngành (tối đa 12 TC)" },
        TC_TN_12:  { max: 12, label: "Tự chọn Tốt nghiệp (tối đa 12 TC)" },
        TC_CN_2:   { max: 2, label: "Tự chọn Chuyên ngành (tối đa 2 TC)" },
        TC_CN_2B:  { max: 2, label: "Tự chọn Chuyên ngành (tối đa 2 TC)" },
        TC_CN_2C:  { max: 2, label: "Tự chọn Chuyên ngành (tối đa 2 TC)" },
        TC_CSN_2A: { max: 2, label: "Tự chọn Cơ sở ngành (tối đa 2 TC)" },
        TC_CSN_2C: { max: 2, label: "Tự chọn Cơ sở ngành (tối đa 2 TC)" },
        TC_CSN_3:  { max: 3, label: "Tự chọn Cơ sở ngành (tối đa 3 TC)" },
        TC_CN_N1:  { max: 6, xor: "VH_N12", label: "Tự chọn Chuyên ngành - Định hướng N1 (tối đa 6 TC)" },
        TC_CN_N2:  { max: 6, xor: "VH_N12", label: "Tự chọn Chuyên ngành - Định hướng N2 (tối đa 6 TC)" },
        TC_CN_4:   { max: 4, label: "Tự chọn Chuyên ngành (tối đa 4 TC)" },
        TC_DC_6:   { max: 6, label: "Tự chọn Đại cương (tối đa 6 TC)" },
        TC_TT_LUAT: { max: 2, isMandatoryGroup: true, label: "Học phần trải nghiệm (chọn 2 TC trong 3 học phần)" },
        TC_CN_10:  { max: 10, label: "Tự chọn Chuyên ngành (tối đa 10 TC)" },
        TC_CSN_2B: { max: 2, label: "Tự chọn Cơ sở ngành (2 TC)" },
        GDTC_2:    { max: 2, isCondition: true, label: "Giáo dục thể chất 1+2 (điều kiện, 2 TC)" },
        TC_DC_2:   { max: 2, label: "Tự chọn Giáo dục đại cương (2 TC)" },
        TC_CSN_6:  { max: 6, label: "Tự chọn Cơ sở ngành (6 TC)" },
        TC_CN_2A:  { max: 2, label: "Tự chọn Chuyên ngành (2 TC)" },
        TC_CN_12:  { max: 12, label: "Tự chọn Chuyên ngành (12 TC)" },
        TC_TN_15:  { max: 15, label: "Tốt nghiệp / Học phần thay thế (15 TC)" },
        TC_CN_6:   { max: 6, label: "Tự chọn Chuyên ngành (6 TC)" },
        TC_CSN_10: { max: 10, label: "Tự chọn Cơ sở ngành (10 TC)" },
        TC_CN_4B:  { max: 4,  label: "Tự chọn Chuyên ngành (4 TC)" },
        TC_CN_6B:  { max: 6,  label: "Tự chọn Chuyên ngành (6 TC)" },
        AV_TC_17:  { max: 17, label: "Tiếng Anh tăng cường (17 TC)" },
        TC_DC_5:   { max: 5,  label: "Tự chọn Giáo dục đại cương (5 TC)" },
        TC_CN_11:  { max: 11, label: "Tự chọn Chuyên ngành (11 TC)" },
        TC_CN_21:  { max: 21, label: "Tự chọn Chuyên ngành (21 TC)" },
        TC_TN_10:  { max: 10, label: "Tự chọn Tốt nghiệp (10 TC)" },
        TC_CN_3A:  { max: 3,  label: "Tự chọn Chuyên ngành (3 TC)" },
        TC_CN_2D:  { max: 2, label: "Tự chọn Chuyên ngành (2 TC)" },
        TC_CN_3B:  { max: 3, label: "Tự chọn Chuyên ngành (3 TC)" },
        TC_CN_3C:  { max: 3, label: "Tự chọn Chuyên ngành (3 TC)" },
        TC_CN_3D:  { max: 3, label: "Tự chọn Chuyên ngành (3 TC)" },
        TC_CN_3:  { max: 3, label: "Tự chọn Chuyên ngành (3 TC)" }
    };

    const BLOCK_NAMES = { 0: "Nhóm Tiếng Anh tăng cường", 1: "Nhóm Đại cương", 2: "Nhóm Cơ sở ngành", 3: "Nhóm Chuyên ngành" };

    function mk(code, name, block, credits, type, lt, th, prereq, coreq, capGroup) {
        const c = {
            code, name, block, blockName: BLOCK_NAMES[block], credits, type,
            lt, th, prereq: prereq || "", coreq: coreq || ""
        };
        if (capGroup) c.capGroup = capGroup;
        return c;
    }

    /* Các môn Giáo dục thể chất (nhóm tự chọn GDTC_3 - 3 TC) */
    const GDTC_COURSES = [
        {"code": "TC009", "name": "Bóng bàn 1 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "", "coreq": ""},
        {"code": "TC010", "name": "Bóng bàn 2 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "TC009", "coreq": ""},
        {"code": "TC022", "name": "Bóng bàn 3 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "TC010", "coreq": ""},
        {"code": "TC005", "name": "Bóng chuyền 1 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "", "coreq": ""},
        {"code": "TC006", "name": "Bóng chuyền 2 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "TC005", "coreq": ""},
        {"code": "TC020", "name": "Bóng chuyền 3 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "TC006", "coreq": ""},
        {"code": "TC007", "name": "Bóng đá 1 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "", "coreq": ""},
        {"code": "TC008", "name": "Bóng đá 2 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "TC007", "coreq": ""},
        {"code": "TC021", "name": "Bóng đá 3 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "TC008", "coreq": ""},
        {"code": "TC028", "name": "Bóng rổ 1 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "", "coreq": ""},
        {"code": "TC029", "name": "Bóng rổ 2 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "TC028", "coreq": ""},
        {"code": "TC030", "name": "Bóng rổ 3 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "TC029", "coreq": ""},
        {"code": "TC011", "name": "Cầu lông 1 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "", "coreq": ""},
        {"code": "TC012", "name": "Cầu lông 2 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "TC011", "coreq": ""},
        {"code": "TC023", "name": "Cầu lông 3 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "TC012", "coreq": ""},
        {"code": "TC025", "name": "Cờ vua 1 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "", "coreq": ""},
        {"code": "TC026", "name": "Cờ vua 2 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "TC025", "coreq": ""},
        {"code": "TC027", "name": "Cờ vua 3 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "TC026", "coreq": ""},
        {"code": "TC001", "name": "Điền kinh 1 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "", "coreq": ""},
        {"code": "TC002", "name": "Điền kinh 2 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "TC001", "coreq": ""},
        {"code": "TC024", "name": "Điền kinh 3 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "TC002", "coreq": ""},
        {"code": "TC003", "name": "Taekwondo 1 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "", "coreq": ""},
        {"code": "TC004", "name": "Taekwondo 2 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "TC003", "coreq": ""},
        {"code": "TC019", "name": "Taekwondo 3 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "TC004", "coreq": ""},
        {"code": "TC031", "name": "Tennis 1 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "", "coreq": ""},
        {"code": "TC032", "name": "Tennis 2 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "TC031", "coreq": ""},
        {"code": "TC033", "name": "Tennis 3 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "TC032", "coreq": ""},
        {"code": "TC016", "name": "Thể dục nhịp điệu 1 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "", "coreq": ""},
        {"code": "TC017", "name": "Thể dục nhịp điệu 2 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "TC016", "coreq": ""},
        {"code": "TC018", "name": "Thể dục nhịp điệu 3 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "TC017", "coreq": ""},
        {"code": "TC013", "name": "Bơi lội (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "capGroup": "GDTC_3", "lt": 0, "th": 30, "prereq": "", "coreq": ""}
    ];

    /* Khối kiến thức Giáo dục đại cương hệ Đại trà (47 TC) */
    const GENERAL_EDUCATION = [
        {"code": "QP010E", "name": "Giáo dục quốc phòng và An ninh 1 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 2, "type": "BB", "lt": 37, "th": 8, "prereq": "", "coreq": "", "noteCond": "Bố trí theo nhóm ngành"},
        {"code": "QP011E", "name": "Giáo dục quốc phòng và An ninh 2 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 2, "type": "BB", "lt": 22, "th": 8, "prereq": "", "coreq": "", "noteCond": "Bố trí theo nhóm ngành"},
        {"code": "QP012", "name": "Giáo dục quốc phòng và An ninh 3 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 2, "type": "BB", "lt": 14, "th": 16, "prereq": "", "coreq": "", "noteCond": "Bố trí theo nhóm ngành"},
        {"code": "QP013", "name": "Giáo dục quốc phòng và An ninh 4 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 2, "type": "BB", "lt": 4, "th": 56, "prereq": "", "coreq": "", "noteCond": "Bố trí theo nhóm ngành"},
        ...GDTC_COURSES,
        {"code": "XH023", "name": "Anh văn căn bản 1 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 4, "type": "TC", "capGroup": "NN_10", "langTrack": "AV", "lt": 60, "th": 0, "prereq": "", "coreq": "XH024, XH025"},
        {"code": "XH024", "name": "Anh văn căn bản 2 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 3, "type": "TC", "capGroup": "NN_10", "langTrack": "AV", "lt": 45, "th": 0, "prereq": "", "coreq": "XH023, XH025"},
        {"code": "XH025", "name": "Anh văn căn bản 3 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 3, "type": "TC", "capGroup": "NN_10", "langTrack": "AV", "lt": 45, "th": 0, "prereq": "", "coreq": "XH023, XH024"},
        {"code": "XH031", "name": "Anh văn tăng cường 1 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 4, "type": "TC", "capGroup": "NN_10", "langTrack": "AV", "lt": 60, "th": 0, "prereq": "", "coreq": "XH032, XH033"},
        {"code": "XH032", "name": "Anh văn tăng cường 2 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 3, "type": "TC", "capGroup": "NN_10", "langTrack": "AV", "lt": 45, "th": 0, "prereq": "", "coreq": "XH031, XH033"},
        {"code": "XH033", "name": "Anh văn tăng cường 3 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 3, "type": "TC", "capGroup": "NN_10", "langTrack": "AV", "lt": 45, "th": 0, "prereq": "", "coreq": "XH031, XH032"},
        {"code": "FL001", "name": "Pháp văn căn bản 1 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 4, "type": "TC", "capGroup": "NN_10", "langTrack": "PV", "lt": 60, "th": 0, "prereq": "", "coreq": "FL002, FL003"},
        {"code": "FL002", "name": "Pháp văn căn bản 2 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 3, "type": "TC", "capGroup": "NN_10", "langTrack": "PV", "lt": 45, "th": 0, "prereq": "", "coreq": "FL001, FL003"},
        {"code": "FL003", "name": "Pháp văn căn bản 3 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 3, "type": "TC", "capGroup": "NN_10", "langTrack": "PV", "lt": 45, "th": 0, "prereq": "", "coreq": "FL001, FL002"},
        {"code": "FL007", "name": "Pháp văn tăng cường 1 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 4, "type": "TC", "capGroup": "NN_10", "langTrack": "PV", "lt": 60, "th": 0, "prereq": "", "coreq": "FL008, FL009"},
        {"code": "FL008", "name": "Pháp văn tăng cường 2 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 3, "type": "TC", "capGroup": "NN_10", "langTrack": "PV", "lt": 45, "th": 0, "prereq": "", "coreq": "FL007, FL009"},
        {"code": "FL009", "name": "Pháp văn tăng cường 3 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 3, "type": "TC", "capGroup": "NN_10", "langTrack": "PV", "lt": 45, "th": 0, "prereq": "", "coreq": "FL007, FL008"},
        {"code": "CT003", "name": "Năng lực số ứng dụng (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 1, "type": "BB", "lt": 15, "th": 0, "prereq": "", "coreq": "CT004"},
        {"code": "CT004", "name": "Thực hành năng lực số ứng dụng (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 2, "type": "BB", "lt": 0, "th": 60, "prereq": "", "coreq": "CT003"},
        {"code": "ML014", "name": "Triết học Mác - Lênin", "block": 1, "blockName": "Nhóm Đại cương", "credits": 3, "type": "BB", "lt": 45, "th": 0, "prereq": "", "coreq": ""},
        {"code": "ML016", "name": "Kinh tế chính trị Mác - Lênin", "block": 1, "blockName": "Nhóm Đại cương", "credits": 2, "type": "BB", "lt": 30, "th": 0, "prereq": "ML014", "coreq": ""},
        {"code": "ML018", "name": "Chủ nghĩa xã hội khoa học", "block": 1, "blockName": "Nhóm Đại cương", "credits": 2, "type": "BB", "lt": 30, "th": 0, "prereq": "ML016", "coreq": ""},
        {"code": "ML019", "name": "Lịch sử Đảng Cộng sản Việt Nam", "block": 1, "blockName": "Nhóm Đại cương", "credits": 2, "type": "BB", "lt": 30, "th": 0, "prereq": "ML018", "coreq": ""},
        {"code": "ML021", "name": "Tư tưởng Hồ Chí Minh", "block": 1, "blockName": "Nhóm Đại cương", "credits": 2, "type": "BB", "lt": 30, "th": 0, "prereq": "ML019", "coreq": ""},
        {"code": "KL001E", "name": "Pháp luật đại cương", "block": 1, "blockName": "Nhóm Đại cương", "credits": 2, "type": "BB", "lt": 30, "th": 0, "prereq": "", "coreq": ""},
        {"code": "TN010", "name": "Xác suất thống kê", "block": 1, "blockName": "Nhóm Đại cương", "credits": 3, "type": "BB", "lt": 45, "th": 0, "prereq": "", "coreq": ""},
        {"code": "KT105", "name": "Toán kinh tế 1", "block": 1, "blockName": "Nhóm Đại cương", "credits": 3, "type": "BB", "lt": 45, "th": 0, "prereq": "", "coreq": ""},
        {"code": "KT022", "name": "Kỹ năng giao tiếp", "block": 1, "blockName": "Nhóm Đại cương", "credits": 2, "type": "BB", "lt": 30, "th": 0, "prereq": "", "coreq": ""},
        {"code": "XH028", "name": "Xã hội học đại cương", "block": 1, "blockName": "Nhóm Đại cương", "credits": 2, "type": "TC", "capGroup": "TC_DC", "lt": 30, "th": 0, "prereq": "", "coreq": ""},
        {"code": "XH014", "name": "Văn bản và lưu trữ học đại cương", "block": 1, "blockName": "Nhóm Đại cương", "credits": 2, "type": "TC", "capGroup": "TC_DC", "lt": 30, "th": 0, "prereq": "", "coreq": ""},
        {"code": "KN002E", "name": "Đổi mới sáng tạo và khởi nghiệp", "block": 1, "blockName": "Nhóm Đại cương", "credits": 2, "type": "TC", "capGroup": "TC_DC", "lt": 20, "th": 20, "prereq": "", "coreq": ""}
    ];

    /* Khối Tiếng Anh tăng cường (17 TC) + Đại cương hệ Chất lượng cao (31 TC) = 48 TC */
    const GENERAL_EDUCATION_CLC = [
        mk("FL010H", "Nghe nói và ngữ âm thực hành (*)", 0, 4, "BB", 60, 0),
        mk("FL011H", "Đọc hiểu (*)", 0, 3, "BB", 45, 0),
        mk("FL012H", "Viết (*)", 0, 3, "BB", 45, 0),
        mk("FL013H", "Ngữ pháp ứng dụng (*)", 0, 2, "BB", 30, 0),
        mk("FL014H", "Kỹ năng thuyết trình (*)", 0, 3, "BB", 45, 0),
        mk("FL100H", "Thi đánh giá năng lực tiếng Anh (*)", 0, 2, "BB", 30, 0),
        {"code": "QP010E", "name": "Giáo dục quốc phòng và An ninh 1 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 2, "type": "BB", "lt": 37, "th": 8, "prereq": "", "coreq": "", "noteCond": "Bố trí theo nhóm ngành"},
        {"code": "QP011E", "name": "Giáo dục quốc phòng và An ninh 2 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 2, "type": "BB", "lt": 22, "th": 8, "prereq": "", "coreq": "", "noteCond": "Bố trí theo nhóm ngành"},
        {"code": "QP012", "name": "Giáo dục quốc phòng và An ninh 3 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 2, "type": "BB", "lt": 14, "th": 16, "prereq": "", "coreq": "", "noteCond": "Bố trí theo nhóm ngành"},
        {"code": "QP013", "name": "Giáo dục quốc phòng và An ninh 4 (*)", "block": 1, "blockName": "Nhóm Đại cương", "credits": 2, "type": "BB", "lt": 4, "th": 56, "prereq": "", "coreq": "", "noteCond": "Bố trí theo nhóm ngành"},
        ...GDTC_COURSES,
        mk("CT003H", "Năng lực số ứng dụng (*)", 1, 1, "BB", 15, 0, "", "CT004H"),
        mk("CT004H", "Thực hành Năng lực số ứng dụng (*)", 1, 2, "BB", 0, 60, "CT003H"),
        mk("ML014",  "Triết học Mác - Lênin", 1, 3, "BB", 45, 0),
        mk("ML016",  "Kinh tế chính trị Mác - Lênin", 1, 2, "BB", 30, 0, "ML014"),
        mk("ML018",  "Chủ nghĩa xã hội khoa học", 1, 2, "BB", 30, 0, "ML016"),
        mk("ML019",  "Lịch sử Đảng Cộng sản Việt Nam", 1, 2, "BB", 30, 0, "ML018"),
        mk("ML021",  "Tư tưởng Hồ Chí Minh", 1, 2, "BB", 30, 0, "ML019"),
        mk("KT052H", "Xác suất thống kê", 1, 2, "BB", 30, 0),
        mk("KL001E", "Pháp luật đại cương", 1, 2, "BB", 30, 0),
        mk("ML007",  "Logic học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
        mk("XH011E", "Cơ sở văn hóa Việt Nam", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
        mk("XH012",  "Tiếng Việt thực hành", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
        mk("XH014",  "Văn bản và lưu trữ học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
        mk("XH028",  "Xã hội học đại cương", 1, 2, "TC", 30, 0, "", "", "TC_DC"),
        mk("KN001E", "Kỹ năng mềm", 1, 2, "TC", 20, 20, "", "", "TC_DC"),
        mk("KN002E", "Đổi mới sáng tạo và khởi nghiệp", 1, 2, "TC", 20, 20, "", "", "TC_DC")
    ];

    function mapLawByCohort(list, cohortNum) {
        return list.map(c => (cohortNum >= 52 && c.code === "KL001E")
            ? { ...c, code: "KL010E", name: "Pháp luật đại cương và quyền con người" }
            : { ...c });
    }

    function generalEducation(cohortNum) {
        return mapLawByCohort(GENERAL_EDUCATION, cohortNum);
    }

    function generalEducationCLC(cohortNum) {
        return mapLawByCohort(GENERAL_EDUCATION_CLC, cohortNum);
    }

    window.CTDT = {
        units: [],
        ELECTIVE_CAPS,
        BLOCK_NAMES,
        mk,
        generalEducation,
        generalEducationCLC,
        registerUnit(def) { this.units.push(def); }
    };
})();