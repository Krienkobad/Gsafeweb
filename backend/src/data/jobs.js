const jobDetails = require('./job-details');

const jobs = [
  {
    id: 'nhan-vien-dieu-phoi-ho-tro-ha-noi',
    title: 'Nhân Viên Điều Phối, Hỗ Trợ',
    href: '/tuyen-dung/nhan-vien-dieu-phoi-ho-tro-ha-noi',
    location: 'Hà Nội',
    experience: '',
    salary: '',
    deadline: '',
  },
  {
    id: 'chuyen-vien-ki-thuat-van-hanh',
    title: 'Chuyên Viên Kĩ Thuật Vận Hành',
    href: '/tuyen-dung/chuyen-vien-ki-thuat-van-hanh-ha-noi',
    location: 'Hà Nội',
    experience: '',
    salary: '',
    deadline: '',
  },
  {
    id: 'chuyen-vien-quan-ly-du-an',
    title: 'Chuyên Viên Quản Lý Dự Án (PM)',
    href: '/tuyen-dung/chuyen-vien-quan-ly-du-an-pm-ha-noi',
    location: 'Hà Nội',
    experience: '',
    salary: '',
    deadline: '',
  },
  {
    id: 'ky-su-lap-trinh-linux-embedded',
    title: 'Kỹ Sư Lập Trình Linux Embedded',
    href: '/tuyen-dung/ky-su-lap-trinh-linux-embedded',
    location: 'Hà Nội',
    experience: '',
    salary: '',
    deadline: '',
  },
  {
    id: 'pho-phong-tai-chinh-ke-toan',
    title: 'Tuyển gấp: Phó Phòng Tài Chính – Kế Toán',
    href: '/tuyen-dung/pho-phong-tai-chinh-ke-toan-ha-noi',
    location: 'Hà Nội',
    experience: '',
    salary: '',
    deadline: '',
  },
  {
    id: 'nhan-vien-truc-van-hanh-he-thong',
    title: 'Nhân Viên Trực Vận Hành Hệ Thống',
    href: '/tuyen-dung/nhan-vien-truc-van-hanh-he-thong',
    location: '',
    experience: '',
    salary: '',
    deadline: '',
  },
  {
    id: 'tuyen-dung-chuyen-vien-ki-thuat-van-hanh',
    title: 'Tuyển dụng Chuyên Viên Kĩ Thuật Vận Hành',
    href: '/tuyen-dung/tuyen-dung-chuyen-vien-ki-thuat-van-hanh',
    location: '',
    experience: '',
    salary: '',
    deadline: '',
  },
  {
    id: 'truong-nhom-kinh-doanh-ha-noi',
    title: 'Trưởng Nhóm Kinh Doanh (Khu vực Hà Nội)',
    href: '/tuyen-dung/truong-nhom-kinh-doanh-khu-vuc-ha-noi',
    location: '',
    experience: '',
    salary: '',
    deadline: '',
  },
];

module.exports = jobs.map((job) => {
  const details = jobDetails[job.id];
  if (!details) throw new Error(`Chưa có nội dung chi tiết cho tin tuyển dụng: ${job.id}`);
  return { ...job, ...details };
});
