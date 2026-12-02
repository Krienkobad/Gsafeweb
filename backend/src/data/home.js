const STORAGE = 'https://admin.gsafe.com.vn/storage/';
const COVERS = `${STORAGE}blogs/cover_images/`;
const LOGOS = `${STORAGE}partners/logos/`;

const packages = [
  {
    image: '/images/img-07-71b3fab3bd.jpg',
    name: 'Gói cước DVTT báo cháy GSafe An Sinh',
    price: '200,000',
    features: ['1 lần bảo trì thiết bị/năm', '5 tài khoản truy cập ứng dụng trên điện thoại', '5 số điện thoại nhận tin nhắn cảnh báo cháy'],
  },
  {
    image: '/images/img-08-e3751de021.jpg',
    name: 'Gói cước DVTT báo cháy GSafe G300',
    price: '300,000',
    features: ['1 lần bảo trì thiết bị/năm', '3 tài khoản truy cập ứng dụng trên điện thoại', '3 số điện thoại nhận tin nhắn cảnh báo cháy'],
  },
  {
    image: '/images/img-09-1918664e6d.jpg',
    name: 'Gói cước DVTT báo cháy GSafe G400',
    price: '400,000',
    features: ['1 lần bảo trì thiết bị/năm', '5 tài khoản truy cập ứng dụng trên điện thoại', '5 số điện thoại nhận tin nhắn cảnh báo cháy'],
  },
  {
    image: '/images/img-10-3dce862bb0.jpg',
    name: 'Gói cước DVTT báo cháy GSafe G500',
    price: '500,000',
    features: ['2 lần bảo trì thiết bị/năm', '10 tài khoản truy cập ứng dụng trên điện thoại', '10 số điện thoại nhận tin nhắn cảnh báo cháy'],
  },
];

const press = [
  ['01KBYCSQ9TVXH1CVZ07NZYPK86.jpg', '01KBYCSQ9W0P79AKREYZRVWW9P.png', 'Ứng dụng khoa học công nghệ vào phòng cháy, chữa cháy'],
  ['01KBC0WJXKCWMMAK7D6MVVR5T7.webp', '01KBC0WJXMJ69K7MFCWNP1GR4X.webp', 'Hoàn thiện hành lang pháp lý cho hệ thống truyền tin báo cháy quốc gia'],
  ['01K9TX36HJ5N46ZFKE0N8T8JMR.webp', '01K9TX36HK62QJR3J1V3WBP987.png', 'Hà Nội lắp đặt hệ thống truyền tin báo cháy tự động'],
  ['01KBC1FTNHPVWBSJ327Q9VM24P.webp', '01KBC1FTNJGZ6YZS70RY08RM48.png', 'Dập tắt vụ cháy ở công ty từ thiết bị truyền tin báo cháy'],
  ['01KBC18CGJA6TMSJ0WNY8DE0SA.png', '01KBC19W1H5HSHPYVKJCWQEBCF.jpg', 'Giảm thiệt hại do hỏa hoạn nhờ thiết bị truyền tin báo cháy'],
  ['01KBC11STW7EBQX7850994ZYMM.webp', '01KBC11STXCVESS0VR0DD57TM3.png', 'Hiệu quả từ hệ thống truyền tin báo cháy tại các cơ sở kinh doanh có điều kiện'],
].map(([cover, source, title]) => ({ cover: COVERS + cover, source: COVERS + source, title }));

const partners = [
  ['01K6D8B13MSMPWS32ZG6GRMPQ8.png', 'Viglacera', 'Vật liệu xây dựng'],
  ['01K6D4QSF2AR8Q5H3M0XVG5M4W.png', 'Thiên Khôi', 'Bất động sản'],
  ['01KCK09F3AMJF31N7H0KAWD1M1.svg', 'Tập đoàn Gelex', 'SX Công nghiệp - Hạ tầng'],
  ['01KCK0D5DAE8QZKB3JRD51AB2H.webp', 'Tập đoàn FPT', 'Công Nghệ thông tin'],
  ['01K6DP83EYZZEXC2BM0NXVFFC1.png', 'VinGroup', 'Đa Ngành Nghề'],
  ['01KCK0SH4GMHQNDRTKTW8XYP63.webp', 'Perolimex', 'Dầu khí Việt Nam'],
].map(([logo, name, field]) => ({ logo: LOGOS + logo, name, field }));

module.exports = { packages, press, partners };
