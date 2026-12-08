# Bản đồ keyword SEO — Zero Reviews

Cập nhật: 2026-11-17. Mỗi URL nhắm **1 keyword chính** (một ý định tìm kiếm), không để 2 trang tranh cùng keyword. Keyword en cho bản gốc (`/`), cột vi cho `/vi`.

> Chưa có số liệu lượt tìm thật (chưa nối Google Search Console / Keyword Planner). Mức "Cạnh tranh" là ước lượng theo loại kết quả đang xếp hạng (site lớn như RTINGS, Tom's Hardware, PCMag hay chỉ có Reddit/YouTube/shop). Sau 4–8 tuần có dữ liệu GSC → xem mục 6 để điều chỉnh.

## 1. Chiến lược tổng

- **Thế mạnh của site:** sản phẩm giá rẻ, hãng nhỏ/châu Á (Moondrop, Redmi, Xiaomi, WALI, VSDinside) — site review lớn ít viết, kết quả Google thường chỉ có Reddit/YouTube/Amazon → **long-tail "<sản phẩm> review" dễ lên top nhất**.
- **Tránh đối đầu trực diện** keyword đầu (VD "best gaming mouse", "best monitor") — để sau khi site có uy tín.
- **Cụm chủ đề (topic cluster):** mỗi danh mục = 1 trang danh mục (pillar) + guide (ý định "cách chọn") + review (ý định "<sản phẩm> review") + bài so sánh "A vs B" (ý định gần mua). Liên kết qua lại trong cụm.
- Brand "Zero Reviews" chỉ cần ở trang chủ; trang con đặt keyword lên đầu title.
- Với nội dung nhắm độc giả Amazon US, xác minh listing và đúng model tại amazon.com trước khi ưu tiên bài để kiếm affiliate. Không có listing thì vẫn có thể giữ bài hữu ích cho SEO, nhưng không gắn Amazon link; ưu tiên sản phẩm có sẵn ở thị trường mục tiêu.
- Bài roundup phải nêu phương pháp tổng hợp và nguồn; không dùng điểm số hay câu khuyên mua khiến người đọc tưởng sản phẩm đã được test. Chỉ gọi là hands-on khi đã trải nghiệm trực tiếp. Tác giả hiển thị là bút danh tiếng Anh của desk biên tập, không tạo nhân thân giả.

## 2. Trang chủ & danh mục

| URL                       | Keyword chính (en)                    | Keyword phụ (en)                                                        | Keyword chính (vi)               | Cạnh tranh          |
| ------------------------- | ------------------------------------- | ----------------------------------------------------------------------- | -------------------------------- | ------------------- |
| `/`                       | budget tech reviews                   | honest tech reviews, desk setup gear reviews, budget gaming gear        | đánh giá đồ công nghệ giá rẻ     | Cao (chỉ cần brand) |
| `/categories/gaming-gear` | budget gaming gear reviews            | budget gaming mouse, budget mechanical keyboard, budget gaming headset  | review gaming gear giá rẻ        | Trung bình          |
| `/categories/pc-laptop`   | budget pc, laptop and monitor reviews | budget gaming monitor, 240hz ips monitor, budget laptop for programming | review pc laptop màn hình giá rẻ | Trung bình          |
| `/categories/audio-video` | budget audio reviews                  | budget earbuds, budget PC speakers, budget studio monitors              | review tai nghe, loa giá rẻ      | Trung bình          |
| `/categories/desk-setup`  | desk setup accessories reviews        | monitor arm, monitor light bar, desk pegboard                           | phụ kiện setup bàn làm việc      | Thấp–TB             |

Title danh mục đã đổi theo bảng này (khoá `Categories.<slug>.metaTitle` trong `messages/*.json`).

## 3. Bài review (23 bài)

Keyword chính nên nằm ở đầu `seo_title` + H1 + câu đầu bài. Keyword phụ dùng trong H2/FAQ (đã có sẵn phần lớn).

| URL `/reviews/…`                        | Keyword chính (en)                 | Keyword phụ / câu hỏi (en)                                                                                                                                    | Keyword chính (vi)                   | Cạnh tranh     |
| --------------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ | -------------- |
| `logitech-g305-lightspeed`              | logitech g305 lightspeed review    | logitech g304, g305 vs g305 x superlight, g305 battery life                                                                                                   | đánh giá logitech g304               | Trung bình     |
| `logitech-g502-x-lightspeed`            | logitech g502 x lightspeed review  | g502 x lightspeed vs g502 x plus, g502 x lightspeed vs g502 lightspeed, g502 x lightspeed battery life, hero 44k update                                       | đánh giá logitech g502 x lightspeed  | Trung bình–Cao |
| `razer-basilisk-v3`                     | razer basilisk v3 review           | basilisk v3 vs basilisk v3 35k, basilisk v3 vs g502 x, basilisk v3 weight, basilisk v3 scroll wheel                                                           | đánh giá razer basilisk v3           | Trung bình–Cao |
| `razer-blackwidow-v4-75`                | razer blackwidow v4 75 review      | blackwidow v4 75 vs v4 pro 75, blackwidow v4 75 barebones, blackwidow v4 75 switches                                                                          | đánh giá razer blackwidow v4 75%     | Trung bình–Cao |
| `hyperx-cloud-iii`                      | hyperx cloud iii review            | hyperx cloud iii vs cloud ii, cloud iii vs cloud iii wireless, cloud iii mic, cloud iii ps5/xbox                                                              | đánh giá hyperx cloud iii            | Trung bình–Cao |
| `hyperx-cloud-stinger-2-core`           | hyperx cloud stinger 2 core review | cloud stinger 2 core vs blackshark v2 x, cloud stinger 2 core mic, cloud stinger 2 core vs cloud stinger 2, cheap gaming headset under 40                     | đánh giá hyperx cloud stinger 2 core | Thấp–TB        |
| `razer-blackshark-v2-x`                 | razer blackshark v2 x review       | blackshark v2 x vs hyperx cloud iii, blackshark v2 x 7.1 surround, blackshark v2 x vs blackshark v2, blackshark v2 x ps5, budget wired gaming headset         | đánh giá razer blackshark v2 x       | Trung bình–Cao |
| `logitech-g432`                         | logitech g432 review               | g432 vs blackshark v2 x, g432 vs cloud iii, logitech g432 dts, g432 mic, g432 ps5                                                                             | đánh giá logitech g432               | Trung bình     |
| `royal-kludge-r75`                      | royal kludge r75 review            | rk r75 wired vs wireless, rk r75 switches (silver vs cream), rk r75 via, rk r75 vs womier sk80                                                                | đánh giá royal kludge r75            | **Thấp**       |
| `womier-sk80`                           | womier sk80 review                 | womier s-k80, sk80 vs sk80 pro, womier sk80 screen gif, womier sk80 software mac, sk80 vs rk r75                                                              | đánh giá womier sk80                 | **Thấp**       |
| `moondrop-space-travel-2`               | moondrop space travel 2 review     | moondrop space travel 2 anc, space travel 2 eq, space travel 2 vs redmi buds 8 lite, space travel 2 vs space travel                                           | đánh giá moondrop space travel 2     | Thấp–TB        |
| `redmi-buds-8-lite`                     | redmi buds 8 lite review           | redmi buds 8 lite anc, redmi buds 8 lite multipoint, redmi buds 8 lite vs moondrop space travel 2, redmi buds 8 lite vs buds 6 play                           | đánh giá redmi buds 8 lite           | Thấp–TB        |
| `edifier-mr3`                           | edifier mr3 review                 | edifier mr3 vs mr4, mr3 vs mr5, edifier mr3 bluetooth                                                                                                         | đánh giá loa edifier mr3             | Trung bình     |
| `logitech-z533`                         | logitech z533 review               | logitech z533 vs z537, logitech z533 bass, 2.1 pc speakers with subwoofer, z533 vs edifier mr3                                                                | đánh giá loa logitech z533           | Trung bình     |
| `asus-tuf-gaming-vg259qm5a`             | asus vg259qm5a review              | vg259qm5a vs vg259qm, vg259qm5a height adjustable, 240hz ips monitor 1080p                                                                                    | đánh giá asus vg259qm5a              | Thấp–TB        |
| `aoc-q27g41ze`                          | aoc q27g41ze review                | 27 inch 1440p 240hz monitor, budget 1440p gaming monitor, aoc q27g41ze 260hz overclock, q27g41ze vs vg259qm5a, 1440p monitor for coding                       | đánh giá aoc q27g41ze                | Thấp–TB        |
| `sceptre-e275w-fw100t`                  | sceptre 27 inch monitor review     | sceptre e275w-fw100t, sceptre 100hz monitor, cheap 27 inch monitor, monitor for work from home, sceptre vs aoc q27g41ze                                       | đánh giá màn hình sceptre 27 inch    | Thấp–TB        |
| `wali-gsmp001n-monitor-arm`             | wali monitor arm review            | wali gsmp001n, wali single monitor mount, budget gas spring monitor arm, monitor arm 34 inch                                                                  | đánh giá arm màn hình wali           | Thấp           |
| `nb-smoovex-a5-monitor-arm`             | nb smoovex a5 review               | north bayou a5 monitor arm, mechanical spring monitor arm, smoovex vs gas spring, nb a5 vs wali                                                               | đánh giá arm màn hình nb smoovex a5  | Thấp           |
| `quntis-screenlinear-monitor-light-bar` | quntis monitor light bar           | quntis screenlinear pro, auto dimming monitor light bar, monitor light bar with remote                                                                        | đèn treo màn hình quntis             | Trung bình     |
| `kdd-clamp-on-desk-pegboard`            | clamp on desk pegboard             | kdd 7 in 1 pegboard, desk pegboard no drilling, gaming pegboard headset controller holder, kdd vs mount-it pegboard                                           | pegboard kẹp bàn                     | Thấp           |
| `vsdinside-k1-pro`                      | vsdinside k1 pro review            | vsd k1 pro, keyboard with built in stream deck, keyboard with lcd keys and knobs, vsdinside k1 pro vs stream deck neo, k1 pro vs womier sk80                  | đánh giá vsdinside k1 pro            | **Thấp**       |
| `beats-studio-buds-plus`                | beats studio buds plus review      | beats studio buds+ anc, studio buds plus battery life, studio buds plus vs airpods pro, studio buds plus android, studio buds plus vs moondrop space travel 2 | đánh giá beats studio buds plus      | Trung bình–Cao |

Ghi chú:

- **G305 LIGHTSPEED:** ở Việt Nam/châu Á bán tên "G304 LIGHTSPEED" → keyword vi dùng G304, bài nhắc cả hai tên ngay đoạn đầu. (Bài G305 X SUPERLIGHT đã gỡ 12/2026, URL cũ 301 sang G305 LIGHTSPEED.)
- **Pegboard:** người đọc quốc tế không tìm theo tên hãng → nhắm keyword loại sản phẩm, KDD 7-in-1 làm keyword phụ. (Bài pegboard không thương hiệu đã thay bằng KDD 7-in-1 12/2026, URL cũ 301 sang bài KDD.) (Bài Sidohome SG301 đã thay bằng Quntis ScreenLinear Pro 12/2026, URL cũ 301 sang bài Quntis.)
- **SoundPEATS T3 Pro:** bài đã thay bằng Moondrop Space Travel 2 12/2026 (T3 Pro không có listing Amazon US); URL cũ 301 sang bài mới.
- **VXE R1 SE:** bài đã gỡ 12/2026; URL cũ 301 sang bài Razer Basilisk V3.
- **Redmi Buds:** bài Redmi Buds 6 Play đã thay bằng Redmi Buds 8 Lite 12/2026 (có ANC, có listing Amazon US); URL cũ 301 sang bài mới.
- **Microlab M105:** bài đã thay bằng Logitech Z533 12/2026 (có listing Amazon US); URL cũ 301 sang bài mới.
- **Màn hình:** toàn bộ review và guide màn hình (Xiaomi G24i, ASUS VG249QE5A, VSP IP2705F, guide 24/27 inch) đã gỡ 12/2026; URL cũ 301 về `/categories/pc-laptop` (`lib/removed-content.json`).
- **Amazon US availability:** Với các model khác, availability cần kiểm tra lại trực tiếp trước khi tạo offer; đừng kết luận theo tên hãng.

## 4. Bài hướng dẫn (guides)

| Guide (slug hiện tại)                             | Keyword chính (en)                        | Keyword chính (vi)                      | Review liên kết tới                                                          |
| ------------------------------------------------- | ----------------------------------------- | --------------------------------------- | ---------------------------------------------------------------------------- |
| `is-a-monitor-arm-worth-it`                       | is a monitor arm worth it                 | có nên mua giá treo màn hình            | WALI GSMP001N                                                                |
| `best-mouse-for-programmers`                      | best mouse for programmers                | chuột cho lập trình viên                | G305 LIGHTSPEED, G502 X LIGHTSPEED, Basilisk V3                              |
| `quiet-mechanical-keyboard-for-office`            | quiet mechanical keyboard for office      | bàn phím cơ yên tĩnh văn phòng          | RK R75, Razer BlackWidow V4 75%                                              |
| `mid-range-laptop-for-programming`                | mid-range laptop for programming          | laptop lập trình tầm trung              | (chưa có review laptop)                                                      |
| `gaming-gifts`                                    | gaming gifts under $80                    | quà tặng gaming                         | G305 X SUPERLIGHT                                                            |
| `cyber-monday-budget-desk-gear`                   | cyber monday budget desk gear             | đồ setup bàn giá rẻ cyber monday        | RK R75, Cloud III, WALI GSMP001N                                             |
| `how-to-choose-a-gaming-mouse`                    | how to choose a gaming mouse              | cách chọn chuột gaming                  | G305 LIGHTSPEED, G502 X LIGHTSPEED, Basilisk V3                              |
| `palm-vs-claw-vs-fingertip-grip`                  | palm vs claw vs fingertip grip            | kiểu cầm chuột palm claw fingertip      | G305 LIGHTSPEED, G502 X LIGHTSPEED, Basilisk V3                              |
| `best-75-percent-keyboards-for-coding-and-gaming` | best 75% keyboard for coding and gaming   | bàn phím 75% cho lập trình và chơi game | RK R75, Razer BlackWidow V4 75%, Womier S-K80                                |
| `what-is-mouse-dpi`                               | what is mouse dpi                         | dpi chuột là gì                         | G502 X LIGHTSPEED, Razer Basilisk V3                                         |
| `small-desk-setup-for-gaming-and-coding`          | small desk setup for gaming and coding    | setup bàn nhỏ chơi game và lập trình    | WALI GSMP001N, Quntis ScreenLinear Pro, KDD 7-in-1, NB SmooVex A5            |
| `budget-vs-midrange-anc-earbuds`                  | budget vs midrange anc earbuds            | tai nghe chống ồn giá rẻ hay tầm trung  | Moondrop Space Travel 2, Redmi Buds 8 Lite, Beats Studio Buds+               |
| `2-0-vs-2-1-computer-speakers`                    | 2.0 vs 2.1 computer speakers              | loa vi tính 2.0 hay 2.1                 | Edifier MR3, Logitech Z533                                                   |
| `75-vs-tkl-keyboard-for-coding-and-gaming`        | 75% vs tkl keyboard for coding and gaming | bàn phím 75% hay TKL                    | RK R75, VSDinside K1 Pro                                                     |
| `1080p-240hz-vs-1440p-240hz-monitor`              | 1080p 240hz vs 1440p 240hz                | màn hình 1080p 240hz hay 1440p 240hz    | ASUS VG259QM5A, AOC Q27G41ZE, Sceptre E275W-FW100T                           |
| `best-budget-monitor-for-work-from-home`          | best budget monitor for work from home    | màn hình giá rẻ cho làm việc tại nhà    | Sceptre E275W-FW100T, AOC Q27G41ZE, ASUS VG259QM5A                           |
| `wired-gaming-headset-under-100`                  | wired gaming headset under 100            | tai nghe gaming có dây dưới 100 USD     | Razer BlackShark V2 X, HyperX Cloud III, Logitech G432, Cloud Stinger 2 Core |

Tránh tranh keyword: guide nhắm "how to choose / is it worth it", review nhắm "<sản phẩm> review" — không đặt tên sản phẩm cụ thể lên title guide.

## 5. Bài nên viết thêm (khoảng trống keyword)

Ưu tiên theo mức dễ + gần ý định mua, tận dụng review đã có:

| #   | Keyword                                      | Loại bài   | Dùng lại review                        |
| --- | -------------------------------------------- | ---------- | -------------------------------------- |
| 1   | razer basilisk v3 vs logitech g502 x         | So sánh    | Basilisk V3, G502 X LIGHTSPEED         |
| 3   | moondrop space travel 2 vs redmi buds 8 lite | So sánh    | Moondrop, Redmi                        |
| 4   | edifier mr3 vs logitech z533                 | So sánh    | Edifier, Logitech Z533                 |
| 5   | best budget gaming mouse under $30           | `/best/…`  | G305 LIGHTSPEED (+ cần 1–2 review nữa) |
| 7   | best budget wireless earbuds with anc        | `/best/…`  | Moondrop, Redmi (+ 1 review nữa)       |
| 8   | budget desk setup ideas                      | Guide      | WALI GSMP001N, Quntis, pegboard        |
| 10  | gasket mount keyboard explained              | Giải thích | RK R75                                 |

Trang `/best/…` chỉ nên làm khi có ≥ 3 review cùng loại (xem todo.md).

## 6. Việc tiếp theo

- [ ] Nối Google Search Console (đã nộp `/sitemap.xml`) → sau 4–8 tuần xem truy vấn thật, chỉnh lại bảng (keyword có hiển thị nhưng CTR thấp → sửa title/description).
- [x] Đổi slug guide sang tiếng Anh theo keyword en ở mục 4 và thêm 301 từ slug cũ (`lib/guide-slug-redirects.json`).
- [ ] Thêm link từ guide chuột → Razer Basilisk V3, guide bàn phím → RK R75.
- [ ] Viết bài so sánh #1–#4 trước (dễ nhất, dùng lại nội dung đã có).
- [ ] Khi viết bài mới: chọn keyword chính trước, thêm dòng vào bảng mục 3.
