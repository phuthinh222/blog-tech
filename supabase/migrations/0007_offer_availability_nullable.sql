-- product_offers.availability: bỏ NOT NULL và default 'IN_STOCK'.
-- Điều khoản Amazon Associates không cho lưu/hiển thị availability Amazon gõ
-- tay — chỉ được lấy qua Creators API/PA API. Giá trị cũ 'IN_STOCK' chỉ là
-- default của cột, không phải dữ liệu thật, nên xoá về NULL cho offer Amazon.
-- lib/content.ts coi NULL là "không rõ" (pickBestOffer chỉ ưu tiên IN_STOCK
-- khi có dữ liệu thật).
--
-- An toàn để chạy lại.

alter table product_offers
  alter column availability drop not null,
  alter column availability drop default;

update product_offers
set availability = null
where merchant = 'Amazon';
