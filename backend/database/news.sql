CREATE DATABASE IF NOT EXISTS gsafe_news
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_0900_ai_ci;

USE gsafe_news;

CREATE TABLE IF NOT EXISTS news_categories (
  slug VARCHAR(80) NOT NULL,
  name VARCHAR(120) NOT NULL,
  display_order INT NOT NULL DEFAULT 0,
  PRIMARY KEY (slug)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS news_articles (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug VARCHAR(180) NOT NULL,
  category_slug VARCHAR(80) NOT NULL,
  title VARCHAR(300) NOT NULL,
  excerpt TEXT NOT NULL,
  content_html LONGTEXT NULL,
  cover_image_url VARCHAR(1000) NOT NULL,
  source_url VARCHAR(1000) NULL,
  status ENUM('draft', 'published') NOT NULL DEFAULT 'draft',
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  display_order INT NOT NULL DEFAULT 0,
  published_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_news_articles_slug (slug),
  KEY idx_news_status_published (status, published_at),
  KEY idx_news_category_status (category_slug, status),
  KEY idx_news_featured (is_featured, status, display_order),
  CONSTRAINT fk_news_articles_category
    FOREIGN KEY (category_slug) REFERENCES news_categories (slug)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
) ENGINE=InnoDB
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_0900_ai_ci;

SET @source_url_exists = (
  SELECT COUNT(*)
  FROM INFORMATION_SCHEMA.COLUMNS
  WHERE TABLE_SCHEMA = DATABASE()
    AND TABLE_NAME = 'news_articles'
    AND COLUMN_NAME = 'source_url'
);
SET @source_url_migration = IF(
  @source_url_exists = 0,
  'ALTER TABLE news_articles ADD COLUMN source_url VARCHAR(1000) NULL AFTER cover_image_url',
  'SELECT 1'
);
PREPARE source_url_statement FROM @source_url_migration;
EXECUTE source_url_statement;
DEALLOCATE PREPARE source_url_statement;

INSERT INTO news_categories (slug, name, display_order)
VALUES
  ('pccc', 'Tin PCCC', 1),
  ('atgt', 'Tin ATGT', 2),
  ('su-kien', 'Sự kiện', 3),
  ('bao-chi', 'Báo chí về CA nói về chúng tôi', 4)
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  display_order = VALUES(display_order);

INSERT INTO news_articles
  (slug, category_slug, title, excerpt, content_html, cover_image_url, source_url, status, is_featured, display_order, published_at)
VALUES
  (
    'thong-bao-thay-doi-nhan-dien-thuong-hieu-geic-va-gsafe',
    'su-kien',
    'Thông báo thay đổi nhận diện thương hiệu GEIC và Gsafe',
    'Kể từ ngày 13/10/2026, Công ty Cổ phần Thiết bị Công nghiệp GEIC chính thức áp dụng hệ thống nhận diện thương hiệu mới đối với GEIC và GSafe, đồng bộ với hệ thống nhận diện của Tổng công ty Công nghệ Công nghiệp Toàn cầu (GTINX), phù hợp với định hướng phát triển trong giai đoạn mới.',
    NULL,
    'https://admin.gsafe.com.vn/storage/blogs/cover_images/01M597ADSQEG4K7C0PY5YMAM7Z.jpg',
    NULL,
    'published',
    TRUE,
    6,
    NULL
  ),
  (
    'vi-sao-con-nguoi-thuong-phan-ung-cham-khi-nghe-chuong-bao-chay',
    'pccc',
    'Vì sao con người thường phản ứng chậm khi nghe chuông báo cháy?',
    'Chuông báo cháy vang lên, nhưng thay vì lập tức tìm lối thoát, một số người vẫn tiếp tục công việc, quan sát xung quanh hoặc chờ thông báo xác nhận. Đáng chú ý, sự chậm trễ này có thể xảy ra ngay cả ở những người biết rõ cháy nguy hiểm như thế nào.',
    NULL,
    'https://admin.gsafe.com.vn/storage/blogs/cover_images/01M4YQSC76D3Q21M4J8DRAREP2.png',
    NULL,
    'published',
    TRUE,
    7,
    NULL
  ),
  (
    'quan-an-nho-can-nhung-thiet-bi-pccc-nao',
    'pccc',
    'Quán ăn nhỏ cần những thiết bị PCCC nào?',
    'Một quán ăn chỉ có vài bộ bàn ghế, một khu bếp và vài nhân viên vẫn có thể đối mặt với nguy cơ cháy đáng kể. Dầu mỡ tích tụ, bếp gas, bình gas, ổ cắm điện và các thiết bị hoạt động liên tục đều có thể trở thành nguồn gây cháy nếu xảy ra sự cố.',
    '<h2>1. Bình chữa cháy phù hợp với khu vực kinh doanh</h2><p>Bình chữa cháy là một trong những thiết bị cần được ưu tiên tại quán ăn. Tuy nhiên, không nên chọn bình chỉ dựa trên giá thành hoặc kích thước. Loại bình cần phù hợp với nguy cơ cháy tại từng khu vực.</p><p>Ở khu vực có thiết bị điện, cần lựa chọn phương tiện chữa cháy phù hợp với đám cháy liên quan đến điện và tuân thủ hướng dẫn sử dụng. Đối với khu vực bếp có dầu mỡ đang cháy, cần đặc biệt lưu ý: tuyệt đối không đổ nước vào chảo dầu mỡ đang cháy, vì có thể khiến dầu nóng bắn tung tóe và làm lửa lan rộng. Quán nên được tư vấn về phương tiện chữa cháy phù hợp với nguy cơ cháy dầu mỡ, đồng thời hướng dẫn nhân viên cách xử lý an toàn.</p><p>Bình chữa cháy cần được đặt ở vị trí dễ nhận biết, dễ tiếp cận nhưng không nằm ngay tại nơi có nguy cơ cháy cao khiến người sử dụng khó lấy khi xảy ra sự cố. Nhân viên cũng cần biết vị trí đặt bình và cách sử dụng cơ bản.</p><img src="https://admin.gsafe.com.vn/storage/blogs/61117ba2-4a01-4231-bde4-212691a1449d.png" alt=""><h2>2. Thiết bị báo cháy để phát hiện sự cố sớm</h2><p>Trong quán ăn, đám cháy có thể bắt đầu ở khu vực bếp, nơi để bình gas, kho chứa nguyên liệu hoặc khu vực có nhiều thiết bị điện. Nếu nhân viên đang phục vụ khách hoặc quán đã đóng cửa, sự cố có thể không được phát hiện ngay lập tức.</p><p>Đầu báo khói hoặc đầu báo nhiệt có thể hỗ trợ phát hiện dấu hiệu cháy tại những khu vực phù hợp. Việc lựa chọn loại đầu báo cần căn cứ vào đặc điểm môi trường: khu vực nấu nướng có khói, hơi nước và nhiệt độ cao có thể khiến đầu báo khói thông thường phát sinh cảnh báo không mong muốn nếu lắp sai vị trí. Vì vậy, không nên lắp đầu báo theo kiểu có chỗ trống là đặt, mà cần lựa chọn thiết bị và vị trí phù hợp với từng khu vực.</p><p>Với quán có nhiều phòng hoặc khu bếp nằm tách biệt với khu vực phục vụ, hệ thống báo cháy không dây là một phương án đáng cân nhắc khi việc đi dây gặp khó khăn. Bộ báo cháy không dây GSafe sử dụng công nghệ LoRa để kết nối các đầu báo và nút nhấn khẩn cấp với chuông đèn cảnh báo tích hợp nhận tín hiệu. Khi được bố trí phù hợp, hệ thống giúp người trong quán nhận biết cảnh báo khi có sự cố tại khu vực được giám sát.</p><img src="https://admin.gsafe.com.vn/storage/blogs/90492c43-9869-4b77-8929-0ca3fa7cbe24.png" alt=""><h2>3. Chuông đèn cảnh báo và nút nhấn khẩn cấp</h2><p>Phát hiện được đám cháy mới chỉ là bước đầu. Nếu người ở khu vực khác không biết đang có sự cố, họ có thể tiếp tục làm việc hoặc chậm sơ tán. Vì vậy, thiết bị cảnh báo bằng âm thanh và ánh sáng có vai trò quan trọng, nhất là tại những quán có nhiều phòng, khu vực bếp khuất tầm nhìn hoặc có tiếng ồn khi đông khách.</p><p>Nút nhấn khẩn cấp cũng hữu ích khi nhân viên nhìn thấy khói, lửa hoặc dấu hiệu bất thường trước khi đầu báo kích hoạt. Thiết bị cần được bố trí tại vị trí dễ tiếp cận, không bị hàng hóa che khuất và được hướng dẫn sử dụng rõ ràng.</p><p>Với hệ thống GSafe, người dùng có thể theo dõi cảnh báo sự cố và tình trạng hoạt động của các thiết bị thông qua ứng dụng GSafe Pro. Nếu cần truyền thông tin đến Trung tâm Thông tin chỉ huy, hệ thống phải được kết nối với thiết bị truyền tin báo cháy và có đường truyền phù hợp.</p><img src="https://admin.gsafe.com.vn/storage/blogs/4812944b-2fff-4274-8276-a13f7b2370be.png" alt=""><h2>4. Đèn chiếu sáng sự cố và biển chỉ dẫn thoát nạn</h2><p>Khi mất điện do sự cố cháy, khu vực bên trong quán có thể trở nên tối, đặc biệt nếu quán nằm trong nhà ống hoặc có hành lang hẹp. Trong lúc khách và nhân viên hoảng loạn tìm đường ra, việc không nhìn rõ lối đi có thể làm tăng nguy cơ vấp ngã, chen lấn hoặc mắc kẹt.</p><p>Vì vậy, cần xem xét trang bị đèn chiếu sáng sự cố và biển chỉ dẫn thoát nạn phù hợp với mặt bằng, số tầng và yêu cầu áp dụng cho cơ sở. Lối ra phải dễ nhận biết, không bị bàn ghế, thùng hàng hoặc vật dụng chắn ngang. Với quán có gác lửng hoặc tầng trên, cần đặc biệt chú ý phương án thoát nạn cho người đang ở những khu vực này.</p><p>Thiết bị chỉ phát huy hiệu quả khi được lắp đặt đúng vị trí, duy trì hoạt động và kết hợp với lối thoát nạn thực tế có thể sử dụng.</p><img src="https://admin.gsafe.com.vn/storage/blogs/c80990ce-d5d4-47dc-9ae3-dace13fc9f64.png" alt=""><h2>5. Ngoài thiết bị, quán ăn cần kiểm tra những gì?</h2><p>Không có thiết bị nào thay thế được việc kiểm soát nguồn gây cháy. Chủ quán cần thường xuyên kiểm tra dây dẫn, ổ cắm, thiết bị điện công suất lớn và tình trạng hệ thống gas. Bình gas, dây dẫn và van phải được lắp đặt, sử dụng đúng hướng dẫn; khu vực để gas cần thông thoáng, tránh nguồn nhiệt và không bị che khuất bởi hàng hóa.</p><p>Cuối mỗi ca làm việc, nhân viên nên kiểm tra việc tắt bếp, khóa van gas và ngắt các thiết bị điện không cần thiết theo quy trình an toàn. Dầu mỡ bám lâu ngày ở khu vực nấu nướng cũng cần được vệ sinh định kỳ. Quan trọng không kém, nhân viên phải biết cách báo động, gọi 114 và sơ tán khi đám cháy vượt quá khả năng xử lý an toàn.</p><img src="https://admin.gsafe.com.vn/storage/blogs/706f2a73-d92d-4331-8ca3-ff6d62b68132.png" alt=""><h2>Quán ăn nhỏ có bắt buộc phải lắp đầy đủ các thiết bị trên không?</h2><p>Không thể áp dụng một danh sách giống nhau cho mọi quán. Yêu cầu về PCCC phụ thuộc vào quy mô, diện tích phục vụ kinh doanh, số tầng, đặc điểm công trình và loại hình hoạt động. Nghị định 105/2025/NĐ-CP quy định danh mục cơ sở thuộc diện quản lý về PCCC cũng như các yêu cầu liên quan; trong đó có cơ sở kinh doanh dịch vụ ăn uống. Chủ quán cần đối chiếu trường hợp thực tế với quy định hiện hành để xác định chính xác trách nhiệm trang bị.</p><p>Dù quy mô nhỏ, quán vẫn nên ưu tiên các hạng mục thiết yếu: phương tiện chữa cháy phù hợp, khả năng phát hiện và cảnh báo sớm, lối thoát nạn thông thoáng và quy trình xử lý sự cố cho nhân viên. Với những quán có khu bếp tách biệt, nhiều phòng hoặc thường xuyên đóng cửa khi không có người, việc bổ sung hệ thống báo cháy phù hợp càng đáng được cân nhắc.</p><p>Một quán ăn an toàn không chỉ là nơi có bình chữa cháy đặt ở góc tường. Đó là nơi nguy cơ được kiểm soát, sự cố có thể được phát hiện sớm, mọi người nhận được cảnh báo và biết cách thoát nạn. Chủ động rà soát các hạng mục này ngay từ đầu sẽ giúp chủ quán bảo vệ nhân viên, khách hàng và tài sản tốt hơn.</p><img src="https://admin.gsafe.com.vn/storage/blogs/8671272d-974c-4add-9a60-7c1b2ecfdf6e.png" alt="">',
    'https://admin.gsafe.com.vn/storage/blogs/cover_images/01M4WPWDDW5HQPD6BEV8Y9PAZ0.png',
    NULL,
    'published',
    TRUE,
    8,
    '2026-10-15 00:00:00'
  ),
  (
    'cong-nghe-lora-trong-bao-chay-khong-day-la-gi',
    'pccc',
    'Công nghệ LoRa trong báo cháy không dây là gì? Vì sao LoRa phù hợp với hệ thống báo cháy không dây?',
    'Trong các hệ thống báo cháy không dây, công nghệ truyền tín hiệu đóng vai trò quan trọng trong việc kết nối các thiết bị và phát cảnh báo khi phát hiện nguy cơ cháy. Một trong những công nghệ được ứng dụng trong lĩnh vực này là LoRa – giải pháp truyền dữ liệu không dây có khả năng truyền xa, tiêu thụ ít năng lượng và phù hợp với các thiết bị hoạt động bằng pin.',
    NULL,
    'https://admin.gsafe.com.vn/storage/blogs/cover_images/01M4WV66SX25RQNPGENYQ357YQ.png',
    NULL,
    'published',
    FALSE,
    9,
    NULL
  ),
  (
    'gtinx-va-thales-chia-se-giai-phap-cong-nghe-luong-dung-tai-vrtcon-2026',
    'su-kien',
    'GTINX và Thales chia sẻ giải pháp công nghệ lưỡng dụng, bảo vệ hạ tầng đường sắt trọng yếu tại VRT&CON’2026',
    'Ngày 08/10/2026, tại Trung tâm Triển lãm Việt Nam (VEC), Hà Nội, Tổng công ty Công nghệ Công nghiệp Toàn cầu (GTINX) và Tập đoàn Thales (Pháp) đã trình bày các tham luận chuyên sâu tại tọa đàm “Hạ tầng kết nối thế hệ mới: Mạng chuyên dùng, thông tin chỉ huy và năng lực ứng phó thông minh”',
    NULL,
    'https://admin.gsafe.com.vn/storage/blogs/cover_images/01M4F8T3BCK2NH9G31PHWTPRJN.jpg',
    NULL,
    'published',
    FALSE,
    10,
    NULL
  ),
  (
    'bao-chay-khong-day-co-bi-nhieu-tin-hieu-khong',
    'pccc',
    'Báo cháy không dây có bị nhiễu tín hiệu không? Những điều cần biết trước khi lắp đặt',
    'Khi tìm hiểu về hệ thống báo cháy không dây, một trong những băn khoăn phổ biến nhất là: Không sử dụng dây dẫn thì tín hiệu có ổn định không? Có bị nhiễu khiến cảnh báo không được truyền đi?',
    NULL,
    'https://admin.gsafe.com.vn/storage/blogs/cover_images/01M4YRKM14YQNRS82F60V4MVY1.png',
    NULL,
    'published',
    FALSE,
    11,
    NULL
  ),
  (
    'khuyen-cao-an-toan-pccc-khi-su-dung-gas',
    'pccc',
    'Khuyến cáo an toàn PCCC khi sử dụng gas trong gia đình và cơ sở kinh doanh',
    'Cục Cảnh sát PCCC và CNCH lưu ý kiểm tra bình, van và dây dẫn gas, giữ khu vực thông thoáng. Nếu nghi rò rỉ, cảnh báo mọi người, tránh bật/tắt thiết bị điện và gọi trợ giúp từ nơi an toàn.',
    '<p>Cục Cảnh sát PCCC và CNCH đăng khuyến cáo về an toàn khi sử dụng gas ngày 24/11/2026. Việc kiểm tra thiết bị định kỳ và sử dụng bình gas đúng cách giúp giảm nguy cơ rò rỉ, cháy nổ.</p><h2>Phòng ngừa khi sử dụng</h2><p>Chọn bình gas có nguồn gốc rõ ràng, đặt bình đứng tại nơi thông thoáng, tránh nguồn nhiệt và kiểm tra tình trạng van, dây dẫn, bộ điều áp. Sau khi sử dụng, khóa van bình theo hướng dẫn của nhà cung cấp; thay thiết bị khi có dấu hiệu hư hỏng.</p><h2>Khi nghi có rò rỉ gas</h2><p>Đưa mọi người ra khỏi khu vực, không bật hoặc tắt công tắc điện, không sử dụng lửa. Chỉ khóa van nếu có thể tiếp cận an toàn; không quay lại khu vực có mùi gas đậm đặc. Từ vị trí an toàn, liên hệ đơn vị cung cấp gas hoặc gọi 114 khi có nguy cơ cháy nổ.</p><p>Nội dung này tóm lược khuyến cáo an toàn của <a href="https://canhsatpccc.gov.vn/vi/news/tin-tuc-pccc-va-cnch/an-toan-pccc-trong-su-dung-gas-6200" rel="noopener noreferrer">Cục Cảnh sát PCCC và CNCH</a> ngày 24/11/2026.</p>',
    'https://admin.gsafe.com.vn/storage/blogs/cover_images/01M4WPWDDW5HQPD6BEV8Y9PAZ0.png',
    'https://canhsatpccc.gov.vn/vi/news/tin-tuc-pccc-va-cnch/an-toan-pccc-trong-su-dung-gas-6200',
    'published',
    TRUE,
    1,
    '2026-11-24 15:59:00'
  ),
  (
    'quoc-hoi-thong-qua-sua-doi-luat-pccc-hieu-luc-2027',
    'pccc',
    'Quốc hội thông qua sửa đổi Luật PCCC, hiệu lực từ tháng 3/2027',
    'Ngày 20/11/2026, Quốc hội thông qua luật sửa đổi một số điều liên quan đến PCCC và CNCH. Luật có hiệu lực từ ngày 1/3/2027, là mốc cần lưu ý khi cập nhật quy trình tuân thủ.',
    '<p>Theo thông tin của Cục Cảnh sát PCCC và CNCH, ngày 20/11/2026 Quốc hội thông qua Luật sửa đổi, bổ sung một số điều của các luật liên quan đến quản lý vũ khí, vật liệu nổ, công cụ hỗ trợ và phòng cháy, chữa cháy, cứu nạn, cứu hộ.</p><h2>Mốc hiệu lực</h2><p>Luật được thông qua có hiệu lực từ ngày 1/3/2027. Các tổ chức, cá nhân nên đối chiếu văn bản chính thức và hướng dẫn thi hành trước khi điều chỉnh quy trình nội bộ.</p><h2>Nội dung về nghiệm thu PCCC</h2><p>Bài thông tin của Cục nêu một số thay đổi về trách nhiệm tổ chức nghiệm thu và thủ tục liên quan đến công trình. Do quy định chỉ bắt đầu có hiệu lực vào năm 2027, không nên áp dụng các nội dung sửa đổi thay cho quy định đang có hiệu lực trước thời điểm đó.</p><p><a href="https://canhsatpccc.gov.vn/vi/news/tin-tuc-pccc-va-cnch/quoc-hoi-thong-qua-luat-sua-doi-bo-sung-mot-so-dieu-cua-luat-quan-ly-su-dung-vu-khi-vat-lieu-no-va-cong-cu-ho-tro-luat-phong-chay-chua-chay-va-cuu-nan-cuu-ho-6198" rel="noopener noreferrer">Xem thông tin tại Cục Cảnh sát PCCC và CNCH</a> (20/11/2026).</p>',
    'https://admin.gsafe.com.vn/storage/blogs/cover_images/01M4YQSC76D3Q21M4J8DRAREP2.png',
    'https://canhsatpccc.gov.vn/vi/news/tin-tuc-pccc-va-cnch/quoc-hoi-thong-qua-luat-sua-doi-bo-sung-mot-so-dieu-cua-luat-quan-ly-su-dung-vu-khi-vat-lieu-no-va-cong-cu-ho-tro-luat-phong-chay-chua-chay-va-cuu-nan-cuu-ho-6198',
    'published',
    TRUE,
    2,
    '2026-11-20 20:59:58'
  ),
  (
    'thong-ke-chay-no-thang-5-2026',
    'pccc',
    'Tháng 5/2026 ghi nhận 238 vụ cháy, sự cố điện chiếm tỷ trọng lớn',
    'Theo thông cáo của Cục Cảnh sát PCCC và CNCH ngày 9/6, cả nước xảy ra 238 vụ cháy trong tháng 5/2026, làm 9 người tử vong và 5 người bị thương. Trong nhóm vụ đã xác định nguyên nhân, sự cố điện chiếm phần lớn.',
    '<p>Cục Cảnh sát PCCC và CNCH công bố số liệu tình hình cháy, nổ và cứu nạn, cứu hộ tháng 5/2026. Thông cáo ghi nhận 238 vụ cháy trên cả nước, làm 9 người tử vong, 5 người bị thương; thiệt hại tài sản ước tính khoảng 67,18 tỷ đồng.</p><h2>Sự cố điện là nguyên nhân nổi bật</h2><p>Trong 135 vụ được làm rõ nguyên nhân theo thông cáo, 110 vụ liên quan đến sự cố hệ thống hoặc thiết bị điện. Số liệu này nhấn mạnh tầm quan trọng của việc kiểm tra dây dẫn, ổ cắm và thiết bị điện, đồng thời tránh sử dụng quá tải.</p><p>Đây là số liệu thống kê trong tháng 5/2026, không đại diện cho tình hình của các tháng sau. <a href="https://canhsatpccc.gov.vn/vi/news/thong-cao-bao-chi/thong-cao-bao-chi-ve-tinh-hinh-chay-no-va-cuu-nan-cuu-ho-thang-52026-5812" rel="noopener noreferrer">Xem thông cáo gốc của Cục Cảnh sát PCCC và CNCH</a> (09/06/2026).</p>',
    'https://admin.gsafe.com.vn/storage/blogs/cover_images/01M4WV66SX25RQNPGENYQ357YQ.png',
    'https://canhsatpccc.gov.vn/vi/news/thong-cao-bao-chi/thong-cao-bao-chi-ve-tinh-hinh-chay-no-va-cuu-nan-cuu-ho-thang-52026-5812',
    'published',
    FALSE,
    3,
    '2026-06-09 08:10:47'
  )
ON DUPLICATE KEY UPDATE
  category_slug = VALUES(category_slug),
  title = VALUES(title),
  excerpt = VALUES(excerpt),
  content_html = COALESCE(VALUES(content_html), content_html),
  cover_image_url = VALUES(cover_image_url),
  source_url = COALESCE(VALUES(source_url), source_url),
  status = VALUES(status),
  is_featured = VALUES(is_featured),
  display_order = VALUES(display_order),
  published_at = VALUES(published_at);
