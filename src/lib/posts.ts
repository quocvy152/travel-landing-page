// Cú pháp nội dung: "### " đề mục, "- " danh sách, **chữ** in đậm, [chữ](/duong-dan) liên kết.
export type Post = {
    subtitle: string;
    title: string;
    image: string;
    slug: string;
    description: string;
    date: string;
    content: string;
};

export const blogPosts: Post[] = [
    {
        subtitle: "Đi khám bệnh",
        title: "Thuê xe đi bệnh viện TP.HCM từ Tây Ninh: giờ đi và lưu ý",
        image: "/images/di-benh-vien.svg",
        slug: "thue-xe-di-benh-vien-tphcm-tu-tay-ninh",
        description: "Kinh nghiệm thuê xe đi bệnh viện TP.HCM từ Tây Ninh: nên xuất phát mấy giờ, giấy tờ cần mang, chọn xe 4 hay 7 chỗ và khi nào phải gọi 115.",
        date: "2027-01-03",
        content: `
            Từ Tây Ninh lên các bệnh viện lớn ở TP.HCM khoảng 100 km, thường mất 2 đến 3 giờ. Muốn có mặt lúc 7:00, bạn nên đi từ khoảng 4:00. Thuê xe riêng có tài xế giúp người bệnh được đón tận nhà, ngồi nghỉ trên đường và có xe chờ đưa về sau khi khám.

            ### Lưu ý quan trọng: cấp cứu hãy gọi 115
            Xe 4 chỗ và 7 chỗ chỉ phù hợp với người bệnh ổn định, tự ngồi được, đi khám theo lịch hoặc xuất viện về nhà. Nếu người bệnh khó thở, đau ngực, yếu liệt, lơ mơ, chảy máu nhiều hoặc phải nằm trong lúc di chuyển, hãy gọi 115 hoặc đến cơ sở y tế gần nhất. Khi bác sĩ yêu cầu chuyển viện, hãy hỏi bệnh viện về xe cứu thương.

            ### Nên xuất phát lúc mấy giờ?
            - **Thời gian chạy xe:** tính 2 giờ rưỡi đến 3 giờ vì sáng sớm trong tuần cửa ngõ thành phố hay đông.
            - **Muốn đến lúc 7:00:** đi khoảng 4:00.
            - **Có hẹn lúc 9:00:** đi khoảng 5:30, để dư thời gian tìm phòng khám và làm thủ tục.
            Nếu có lịch hẹn theo giờ, bạn không cần đến quá sớm. Hãy đặt lịch trước qua ứng dụng hoặc tổng đài của bệnh viện để đỡ phải xếp hàng.

            ### Địa chỉ một số bệnh viện lớn ở TP.HCM
            - **Bệnh viện Chợ Rẫy:** 201B Nguyễn Chí Thanh, phường Chợ Lớn.
            - **Bệnh viện Đại học Y Dược, cơ sở 1:** 215 Hồng Bàng, phường Chợ Lớn.
            - **Bệnh viện Ung Bướu, cơ sở 1:** 3 Nơ Trang Long, khu vực Bình Thạnh.
            - **Bệnh viện Ung Bướu, cơ sở 2:** đường D400, khu vực Thủ Đức.
            Nhiều bệnh viện có hơn một cơ sở và cách nhau khá xa. Bạn hãy gửi cho tài xế đúng địa chỉ trên giấy hẹn. Giờ khám ngoài giờ và thứ Bảy mỗi nơi một khác, nên gọi bệnh viện hỏi lại trước ngày đi.

            ### Giấy tờ cần mang theo
            - Căn cước công dân hoặc ứng dụng VNeID.
            - Thẻ bảo hiểm y tế, bản giấy hoặc trên ứng dụng VNeID, VssID.
            - Giấy chuyển viện và giấy hẹn khám lại, nếu có.
            - Hồ sơ bệnh, kết quả xét nghiệm, phim chụp và toa thuốc cũ.
            - Thuốc đang dùng hằng ngày.

            ### Bảo hiểm y tế khi khám ở TP.HCM
            Mức chi trả tùy vào bệnh viện và việc bạn có giấy chuyển viện hay không. Từ ngày 1/7/2026, người tự đi khám ngoại trú ở bệnh viện cấp chuyên sâu vốn là tuyến tỉnh được trả 50% mức hưởng. Với bệnh viện từng thuộc tuyến trung ương như Chợ Rẫy, bạn nên xin giấy chuyển viện trước. Hãy hỏi nơi đăng ký khám ban đầu hoặc tổng đài bệnh viện để biết trường hợp của mình.

            ### Nên chọn xe 4 chỗ hay 7 chỗ?
            - **Xe 4 chỗ:** người bệnh đi cùng 1 đến 2 người nhà, ít đồ đạc.
            - **Xe 7 chỗ:** cần ngả ghế cho thoải mái, mang xe lăn gấp hoặc nhiều đồ khi nhập viện.
            Xem thêm [cách chọn xe theo số người và hành lý](/blog/nen-thue-xe-4-cho-hay-7-cho).

            ### Báo gì cho nhà xe khi đặt?
            - Giờ hẹn khám và địa chỉ đúng cơ sở.
            - Người bệnh có đi lại khó, say xe hay cần dừng nghỉ nhiều lần không.
            - Có mang xe lăn không, loại gấp được hay không.
            - Dự kiến khám đến mấy giờ, cần xe chờ hay chỉ đi một chiều.
            - Giá đã gồm phí cầu đường, phí đậu xe và phí chờ chưa.
            Giờ khám xong khó đoán trước, nên bạn cần hỏi kỹ cách tính phí chờ. Bài [7 điều nên hỏi khi thuê xe hợp đồng](/blog/xe-hop-dong-du-lich-la-gi) có danh sách đầy đủ hơn.

            ### Để người bệnh đỡ mệt trên đường
            - Hỏi bác sĩ trước xem có cần nhịn ăn hay ngưng thuốc nào không.
            - Mang áo khoác mỏng, gối cổ, nước và túi nôn.
            - Dừng nghỉ giữa đường nếu người bệnh khó ngồi lâu.
            - Lưu số của tài xế và hẹn sẵn điểm đón, vì cổng bệnh viện thường đông và khó đậu xe.

            Nhà xe Thanh Nhân nhận đưa đón khám bệnh từ Tây Ninh lên TP.HCM bằng xe 4 và 7 chỗ có tài xế. Gọi 0903 383 234, cho biết giờ hẹn và tên bệnh viện để được báo giá.
        `,
    },
    {
        subtitle: "Núi Bà Đen",
        title: "Thuê xe đi Núi Bà Đen có tài xế: kinh nghiệm đi về trong ngày",
        image: "/images/nui-ba-den.svg",
        slug: "thue-xe-di-nui-ba-den-co-tai-xe",
        description: "Kinh nghiệm thuê xe đi Núi Bà Đen có tài xế: quãng đường, giờ cáp treo, giá vé tham khảo, nên chọn xe 4 hay 7 chỗ và cách đi về trong ngày.",
        date: "2027-01-02",
        content: `
            Núi Bà Đen cách trung tâm Tây Ninh khoảng 11 km và cách TP.HCM khoảng 100 km, nên bạn có thể đi về trong ngày. Nếu đi cùng người lớn tuổi hoặc trẻ nhỏ, thuê xe có tài xế giúp cả nhà không phải lo đường sá, chỗ đậu xe hay lái xe về khi đã mệt.

            ### Đi Núi Bà Đen mất bao lâu?
            - **Từ trung tâm Tây Ninh:** khoảng 20 đến 30 phút.
            - **Từ TP.HCM:** khoảng 2 đến 3 giờ, tùy điểm đón và tình trạng kẹt xe.
            Cuối tuần, rằm và dịp đầu năm đường vào chân núi rất đông. Bạn nên đi sớm để tránh xếp hàng ở ga cáp treo.

            ### Giờ cáp treo và giá vé tham khảo
            Theo thông tin Sun World công bố cho năm 2026, cáp treo chạy khoảng 6:00 đến 20:00 ngày thường, và 5:30 đến 21:00 vào cuối tuần, ngày lễ. Giá vé khứ hồi tham khảo:
            - **Tuyến Chùa Hang:** 250.000 đồng người lớn, 150.000 đồng trẻ em. Tuyến này hợp với người đi viếng chùa Bà.
            - **Tuyến đỉnh Vân Sơn:** 450.000 đồng người lớn, 350.000 đồng trẻ em. Tuyến này lên đỉnh núi.
            Giờ chạy và giá vé thay đổi theo mùa và dịp lễ. Bạn nên xem lại trên trang của Sun World trước ngày đi.

            ### Nên thuê xe 4 chỗ hay 7 chỗ?
            Nhóm 1 đến 3 người đi xe 4 chỗ là vừa. Gia đình từ 4 người, có ông bà hoặc mang theo đồ cúng, nên chọn xe 7 chỗ để ngồi thoải mái. Bạn có thể xem thêm bài [nên thuê xe 4 chỗ hay 7 chỗ](/blog/nen-thue-xe-4-cho-hay-7-cho).

            ### Gợi ý lịch đi trong ngày từ TP.HCM
            - **6:00:** xe đón tại nhà.
            - **8:30:** đến chân núi, mua vé và lên cáp treo.
            - **11:30:** xuống núi, ăn trưa.
            - **13:30:** ghé Tòa Thánh Tây Ninh.
            - **15:00:** lên xe về, ghé mua bánh tráng và muối tôm.

            ### Cần chuẩn bị gì?
            - Áo khoác mỏng, vì trên đỉnh núi mát và nhiều gió hơn dưới chân núi.
            - Giày đế bằng, dễ đi bộ.
            - Trang phục kín đáo nếu có viếng chùa.
            - Nước uống và thuốc say xe cho trẻ nhỏ.

            ### Khi đặt xe nên báo trước những gì?
            Hãy cho nhà xe biết ngày giờ đi, điểm đón, số người, có trẻ em hay người lớn tuổi không và dự định ở lại núi bao lâu. Bạn cũng nên hỏi rõ giá đã gồm xăng, phí cầu đường, phí đậu xe và thời gian chờ chưa.

            Nhà xe Thanh Nhân ở ngay Tây Ninh, nhận chuyến đi Núi Bà Đen bằng xe 4 và 7 chỗ có tài xế. Bạn gọi 0903 383 234 để được báo giá theo điểm đón.
        `,
    },
    {
        subtitle: "Xe hợp đồng",
        title: "Xe hợp đồng du lịch là gì? 7 điều nên hỏi trước khi đặt xe",
        image: "/images/xe-hop-dong.svg",
        slug: "xe-hop-dong-du-lich-la-gi",
        description: "Xe hợp đồng du lịch là gì, khác taxi và xe khách ra sao, cần giấy tờ nào và 7 điều nên hỏi nhà xe trước khi đặt để tránh phát sinh chi phí.",
        date: "2027-01-02",
        content: `
            Xe hợp đồng du lịch là xe có tài xế được thuê trọn chuyến theo thỏa thuận trước. Bạn và nhà xe thống nhất ngày giờ, lộ trình, loại xe và giá. Xe chỉ phục vụ nhóm của bạn, không đón thêm khách dọc đường.

            ### Xe hợp đồng khác gì taxi và xe khách?
            - **Taxi** tính tiền theo đồng hồ hoặc ứng dụng, hợp với quãng ngắn trong thành phố.
            - **Xe khách** chạy tuyến và giờ cố định, rẻ nếu đi một mình nhưng phải ra bến và đi chung.
            - **Xe hợp đồng** đón tận nơi, đi theo lịch của bạn và chờ khi bạn tham quan. Càng đông người, chi phí chia đầu người càng dễ chịu.

            ### Giấy tờ bạn nên biết
            Theo Nghị định 158/2024/NĐ-CP, được sửa đổi bởi Nghị định 218/2026/NĐ-CP, xe chở khách theo hợp đồng phải có phù hiệu "XE HỢP ĐỒNG" dán trên kính trước. Tài xế cần mang theo hợp đồng vận chuyển và danh sách hành khách, bản giấy hoặc bản điện tử.
            Từ ngày 15/8/2026, Nghị định 238/2026/NĐ-CP quy định phạt tài xế 1 đến 2 triệu đồng nếu thiếu hợp đồng, thiếu danh sách hoặc chở người không có tên trong danh sách. Vì vậy, khi nhà xe xin tên từng người trong đoàn, bạn nên gửi đầy đủ và báo lại nếu có người thay đổi.

            ### 7 điều nên hỏi trước khi đặt xe
            - **Giá gồm những gì?** Hỏi rõ xăng, phí cầu đường, phí đậu xe và tiền ăn của tài xế.
            - **Tính theo chuyến hay theo ngày?** Nếu theo ngày, hỏi số km và số giờ tối đa.
            - **Phụ thu khi nào?** Ví dụ đi thêm điểm, về trễ, đi dịp lễ Tết hoặc qua đêm.
            - **Xe đời nào, bao nhiêu chỗ?** Nên xin ảnh xe thật.
            - **Đặt cọc bao nhiêu?** Hỏi luôn điều kiện đổi ngày và hủy chuyến.
            - **Ai là tài xế?** Xin tên và số điện thoại trước ngày đi.
            - **Có hợp đồng và hóa đơn không?** Điều này quan trọng với công ty và đoàn đông người.

            ### Thỏa thuận nên ghi lại những gì?
            Dù chỉ nhắn qua Zalo, bạn vẫn nên có một tin nhắn chốt đủ các ý: ngày giờ đón, điểm đón và trả, lộ trình, loại xe, tổng giá, khoản đã gồm, khoản chưa gồm và tiền cọc. Khi có thay đổi, hai bên chỉ cần mở lại tin nhắn này.

            ### Khi nào nên thuê xe hợp đồng?
            - Gia đình đi chơi, hành hương hoặc về quê cùng nhiều hành lý.
            - Đi sân bay vào sáng sớm hoặc đêm khuya. Xem thêm [kinh nghiệm đi sân bay Tân Sơn Nhất từ Tây Ninh](/blog/xe-tay-ninh-di-san-bay-tan-son-nhat).
            - Có nhiều điểm dừng trong ngày, ví dụ [lịch trình Tây Ninh 1 ngày](/blog/lich-trinh-du-lich-tay-ninh-1-ngay).

            Bạn cần thuê xe 4 hoặc 7 chỗ có tài xế ở Tây Ninh? Gọi nhà xe Thanh Nhân theo số 0903 383 234 và cứ hỏi đủ 7 câu trên.
        `,
    },
    {
        subtitle: "Chọn xe",
        title: "Nên thuê xe 4 chỗ hay 7 chỗ? Cách chọn theo số người và hành lý",
        image: "/images/xe-7-cho-innova.webp",
        slug: "nen-thue-xe-4-cho-hay-7-cho",
        description: "So sánh thuê xe 4 chỗ và 7 chỗ có tài xế: mỗi xe chở thoải mái mấy khách, để được bao nhiêu hành lý và trường hợp nào nên chọn xe nào.",
        date: "2027-01-02",
        content: `
            Trả lời nhanh: đi 1 đến 3 người, ít hành lý thì chọn xe 4 chỗ. Đi từ 4 người trở lên, có người lớn tuổi, trẻ nhỏ hoặc nhiều vali thì chọn xe 7 chỗ.

            ### Số chỗ đã tính cả tài xế
            Đây là điều nhiều người quên khi đặt xe. Xe 4 chỗ loại sedan thường có 5 ghế kể cả ghế tài xế, ngồi thoải mái nhất là 3 khách. Xe 7 chỗ còn 6 ghế cho khách.
            Hàng ghế thứ ba của xe 7 chỗ hẹp hơn hai hàng trước, hợp với trẻ em hoặc người vóc nhỏ. Nhóm 4 đến 5 khách đi xe 7 chỗ là thoải mái nhất.

            ### Hành lý để được bao nhiêu?
            - **Xe 4 chỗ:** cốp vừa khoảng 2 vali cỡ trung và vài túi nhỏ.
            - **Xe 7 chỗ, dùng đủ 3 hàng ghế:** khoang sau khá hẹp, chỉ vừa vài vali nhỏ.
            - **Xe 7 chỗ, gập hàng ghế thứ ba:** rất rộng, hợp với chuyến đi sân bay hoặc về quê.
            Mỗi dòng xe một khác, nên bạn hãy báo số vali và kích cỡ khi đặt. Đi 6 người kèm nhiều vali lớn thì một xe 7 chỗ có thể không đủ.

            ### Khi nào nên chọn xe 4 chỗ?
            - Đi công tác, đi khám bệnh hoặc đi gặp khách hàng.
            - Cặp đôi hoặc nhóm 3 người đi chơi trong ngày.
            - Đi sân bay với ít hành lý.

            ### Khi nào nên chọn xe 7 chỗ?
            - Gia đình có ông bà và trẻ nhỏ, cần chỗ duỗi chân và để xe đẩy.
            - Đi du lịch nhiều ngày, hành hương hoặc về quê.
            - Nhóm 4 đến 6 người, chia tiền ra thường lợi hơn thuê hai xe nhỏ.

            ### Ba câu hỏi để chọn nhanh
            - Có bao nhiêu người, tính cả trẻ em?
            - Có bao nhiêu vali lớn?
            - Chuyến đi dài hơn 2 giờ không?
            Nếu còn phân vân và đường đi xa, hãy chọn xe 7 chỗ. Ngồi rộng rãi vài tiếng sẽ đỡ mệt hơn nhiều.

            ### Đi có trẻ nhỏ cần lưu ý gì?
            Bạn nên báo trước tuổi của bé và hỏi nhà xe có ghế trẻ em không. Nếu không có, hãy mang ghế của nhà theo và nhờ tài xế lắp trước giờ đi.

            Nhà xe Thanh Nhân có xe 4 chỗ và xe 7 chỗ Toyota Innova, kèm tài xế, đón tận nơi tại Tây Ninh. Bạn gọi 0903 383 234, cho biết số người và hành lý, chúng tôi sẽ gợi ý xe phù hợp. Trước khi đặt, bạn có thể đọc thêm [7 điều nên hỏi khi thuê xe hợp đồng](/blog/xe-hop-dong-du-lich-la-gi).
        `,
    },
    {
        subtitle: "Đi sân bay",
        title: "Xe Tây Ninh đi sân bay Tân Sơn Nhất: nên xuất phát lúc mấy giờ?",
        image: "/images/di-san-bay.svg",
        slug: "xe-tay-ninh-di-san-bay-tan-son-nhat",
        description: "Từ Tây Ninh đi sân bay Tân Sơn Nhất mất bao lâu, nên đi trước giờ bay mấy tiếng, cách phân biệt ga T1, T2, T3 và lưu ý khi đặt xe riêng.",
        date: "2027-01-02",
        content: `
            Từ trung tâm Tây Ninh đến sân bay Tân Sơn Nhất khoảng 98 đến 110 km, thường mất 2 đến 3 giờ. Để yên tâm, bạn nên rời nhà trước giờ bay khoảng 5 tiếng rưỡi với chuyến nội địa và 6 tiếng rưỡi với chuyến quốc tế.

            ### Cách tính giờ xuất phát
            - **Thời gian chạy xe:** tính 3 giờ cho chắc.
            - **Dự phòng kẹt xe:** thêm 30 phút.
            - **Có mặt ở sân bay:** trước 2 giờ với chuyến nội địa, trước 3 giờ với chuyến quốc tế.
            Ví dụ, chuyến nội địa lúc 10:00 thì nên đi lúc 4:30. Chuyến quốc tế lúc 14:00 thì nên đi lúc 7:30. Dịp lễ Tết hoặc chiều Chủ nhật, bạn nên đi sớm hơn nữa.

            ### Xem đúng nhà ga trước khi đi
            Tân Sơn Nhất hiện có ba nhà ga:
            - **Ga T1:** chuyến bay nội địa.
            - **Ga T2:** chuyến bay quốc tế.
            - **Ga T3:** chuyến bay nội địa, mở từ tháng 4/2025. Nhiều hãng đã chuyển sang đây.
            Ga T3 nằm tách riêng, hướng ra đường nối Trần Quốc Hoàn – Cộng Hòa. Đến nhầm ga sẽ mất thêm thời gian vòng lại, nên bạn hãy xem nhà ga trên vé hoặc ứng dụng của hãng bay, rồi báo cho tài xế trước khi khởi hành.

            ### Đi xe riêng hay xe khách?
            Xe khách rẻ hơn nếu bạn đi một mình và giờ bay linh hoạt. Xe riêng hợp hơn khi bay sáng sớm hoặc đêm khuya, đi cùng gia đình, hoặc mang nhiều vali. Xe đón tại nhà và chạy thẳng đến đúng nhà ga.

            ### Chọn xe 4 chỗ hay 7 chỗ?
            - **1 đến 3 người, khoảng 2 vali:** xe 4 chỗ.
            - **4 người trở lên hoặc nhiều vali:** xe 7 chỗ.
            Người nhà đi tiễn cũng cần tính vào số ghế. Xem thêm [cách chọn xe theo số người và hành lý](/blog/nen-thue-xe-4-cho-hay-7-cho).

            ### Đón người thân từ sân bay về Tây Ninh
            - Gửi cho nhà xe mã chuyến bay, để tài xế theo dõi nếu máy bay trễ.
            - Hẹn rõ nhà ga, cửa ra và số điện thoại liên lạc.
            - Hỏi trước về phí chờ khi chuyến bay trễ hoặc hành lý ra chậm.
            - Với chuyến quốc tế, nên tính thêm thời gian nhập cảnh và lấy hành lý.

            ### Danh sách kiểm tra trước khi lên xe
            - Giấy tờ tùy thân, hộ chiếu và vé.
            - Điện thoại đã sạc đầy, có số của tài xế.
            - Hành lý đã cân theo quy định của hãng.
            - Nhà ga và giờ bay đã xem lại lần cuối.

            Nhà xe Thanh Nhân nhận đưa đón sân bay Tân Sơn Nhất bằng xe 4 và 7 chỗ, đón tận nhà ở Tây Ninh. Gọi 0903 383 234 hoặc nhắn Zalo giờ bay, chúng tôi sẽ hẹn giờ đón phù hợp.
        `,
    },
    {
        subtitle: "Lịch trình",
        title: "Lịch trình du lịch Tây Ninh 1 ngày bằng ô tô từ TP.HCM",
        image: "/images/lich-trinh-tay-ninh.svg",
        slug: "lich-trinh-du-lich-tay-ninh-1-ngay",
        description: "Gợi ý lịch trình du lịch Tây Ninh 1 ngày từ TP.HCM bằng ô tô: Núi Bà Đen, Tòa Thánh, hồ Dầu Tiếng, món nên ăn và lưu ý để không bị vội.",
        date: "2027-01-02",
        content: `
            Tây Ninh cách TP.HCM khoảng 100 km nên rất hợp cho chuyến đi một ngày. Lịch dưới đây dành cho nhóm đi ô tô, đi sáng về tối, đủ ba điểm chính: Núi Bà Đen, Tòa Thánh và hồ Dầu Tiếng.

            ### Lịch trình gợi ý
            - **6:00:** khởi hành từ TP.HCM.
            - **8:30:** đến Núi Bà Đen, đi cáp treo.
            - **11:15:** xuống núi, đi sang Tòa Thánh.
            - **12:00:** xem lễ cúng trưa ở Tòa Thánh Tây Ninh.
            - **13:00:** ăn trưa, nghỉ ngơi.
            - **14:45:** đến hồ Dầu Tiếng dạo mát, chụp ảnh.
            - **16:30:** lên xe về, đến TP.HCM khoảng 19:00.

            ### Núi Bà Đen
            Núi cách trung tâm Tây Ninh khoảng 11 km, cao 986 m và được gọi là nóc nhà Nam Bộ. Nên đi buổi sáng để tránh nắng gắt. Giờ cáp treo và giá vé tham khảo có trong bài [thuê xe đi Núi Bà Đen](/blog/thue-xe-di-nui-ba-den-co-tai-xe).

            ### Tòa Thánh Tây Ninh
            Đây là công trình tôn giáo quan trọng nhất của đạo Cao Đài, cách trung tâm khoảng 5 km và vào cổng miễn phí. Mỗi ngày có bốn buổi lễ vào 0 giờ, 6 giờ, 12 giờ và 18 giờ. Lễ 12 giờ trưa tiện nhất cho khách đi trong ngày.
            - Mặc áo có tay, quần hoặc váy dài qua gối.
            - Cởi giày dép trước khi vào và đi theo hướng dẫn.
            - Giữ yên lặng, hỏi trước khi chụp ảnh người đang hành lễ.

            ### Hồ Dầu Tiếng
            Hồ cách trung tâm khoảng 25 km, không gian thoáng và ít đông hơn hai điểm trên. Ở đây ít bóng mát, nên bạn mang theo nón và nước. Nếu đi cùng trẻ nhỏ hoặc người lớn tuổi, bạn có thể bỏ điểm này để về sớm và đỡ mệt.

            ### Ăn gì và mua gì?
            - **Bánh canh Trảng Bàng:** tiện ghé vì nằm trên đường về TP.HCM.
            - **Bánh tráng phơi sương:** cuốn với thịt luộc và nhiều loại rau rừng.
            - **Muối tôm Tây Ninh:** gọn nhẹ, dễ mua làm quà.
            - **Món chay:** có nhiều quán quanh khu Tòa Thánh.

            ### Nên đi vào lúc nào?
            Mùa khô từ tháng 12 đến tháng 4 dễ đi nhất. Tháng Giêng có hội xuân Núi Bà Đen nên rất đông, hãy đi ngày thường nếu muốn thong thả. Mùa mưa vẫn đi được, chỉ cần xem dự báo và ưu tiên lên núi buổi sáng.

            ### Đi bằng xe gì cho tiện?
            Ba điểm trên cách xa nhau và ít phương tiện công cộng nối trực tiếp. Thuê xe riêng có tài xế giúp bạn đi đúng lịch và không phải gửi xe nhiều lần. Bạn có thể xem [nên thuê xe 4 chỗ hay 7 chỗ](/blog/nen-thue-xe-4-cho-hay-7-cho) trước khi đặt.

            Nhà xe Thanh Nhân ở Tây Ninh nhận chở khách theo lịch trình riêng bằng xe 4 và 7 chỗ. Gọi 0903 383 234 để được tư vấn lộ trình và báo giá.
        `,
    },
    {
        subtitle: "Miếu Bà Chúa Xứ",
        title: "Hành hương Miếu Bà Chúa Xứ núi Sam: điểm viếng và lưu ý",
        image: "/images/chau-doc.svg",
        slug: "mien-ba-chua-xu-ban-da-that-su-hieu-hanh-huong",
        description: "Hành hương Miếu Bà Chúa Xứ núi Sam, Châu Đốc: ý nghĩa, những điểm viếng, trải nghiệm và lưu ý cho chuyến đi.",
        date: "2025-03-22",
        content: `
            Hành hương đến Miếu Bà Chúa Xứ không chỉ là một chuyến đi tâm linh mà còn là hành trình khám phá văn hóa và lịch sử đặc sắc của vùng đất này. Dưới đây là những điều bạn cần biết:

            ### 1. Ý nghĩa của hành hương
            Hành hương là một truyền thống lâu đời của người dân miền Tây, đặc biệt tại Miếu Bà Chúa Xứ núi Sam (Châu Đốc). Đây là dịp để cầu bình an, may mắn và bày tỏ lòng thành kính.

            ### 2. Những điểm viếng quanh núi Sam
            - **Miếu Bà Chúa Xứ**: còn được gọi là Chùa Bà Châu Đốc, nằm dưới chân núi Sam và là nơi đông khách hành hương nhất.
            - **Chùa Tây An**: ngôi chùa cổ ở chân núi Sam, gần Miếu Bà.
            - **Chùa Hang (Phước Điền Tự)**: nằm trên sườn núi Sam, không khí yên tĩnh.

            ### 3. Trải nghiệm hành hương
            - Dự Lễ hội Vía Bà Chúa Xứ núi Sam, diễn ra từ ngày 22 đến 27 tháng 4 âm lịch hằng năm. Từ tháng Giêng đến tháng 4 âm lịch là mùa đông khách nhất.
            - Thưởng thức các món chay đặc trưng tại các quán ăn gần chùa.
            - Tìm hiểu về lịch sử và ý nghĩa của từng ngôi chùa qua các câu chuyện kể của người dân địa phương.

            ### 4. Lưu ý khi hành hương
            - Mặc trang phục lịch sự, kín đáo khi vào miếu và các ngôi chùa.
            - Giữ gìn sự yên tĩnh và tôn nghiêm tại các khu vực tâm linh.
            - Chuẩn bị sức khỏe tốt vì một số ngôi chùa nằm ở vị trí cao hoặc khó di chuyển.

            Hành hương đến Miếu Bà Chúa Xứ sẽ mang lại cho bạn những phút giây thanh tịnh và ý nghĩa. Hãy chuẩn bị tâm thế để trải nghiệm hành trình đặc biệt này!
        `,
    },
];
