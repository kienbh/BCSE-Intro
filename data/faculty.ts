export interface FacultyMember {
  id: string;
  name: string;
  title: string;
  position: string;
  positionEN: string;
  specialization: string[];
  email: string;
  isJapanese?: boolean;
  affiliation?: string;
  founderRole?: 'founder' | 'cofounder';
}

// === GIẢNG VIÊN CƠ HỮU BCSE ===
export const coreFaculty: FacultyMember[] = [
  {
    id: 'dr-oanh',
    name: 'Nguyễn Hoàng Oanh',
    title: 'TS.',
    position: 'Hiệu trưởng VJU · Founder BCSE, Giảng viên',
    positionEN: 'Rector of VJU · Founder BCSE Program, Lecturer',
    specialization: ['Data Science', 'Cloud Computing', 'Statistics'],
    email: 'nguyenoh@vju.ac.vn',
    founderRole: 'founder',
  },
  {
    id: 'dr-kien',
    name: 'Bùi Huy Kiên',
    title: 'TS.',
    position: 'Giám đốc chương trình, Giảng viên, Cố vấn học tập',
    positionEN: 'Program Director, Lecturer, Academic Advisor',
    specialization: ['Computer Vision', 'AI/ML', 'IoT', 'Robotics'],
    email: 'bh.kien@vju.ac.vn',
  },
  {
    id: 'dr-thanh',
    name: 'Phạm Tiến Thành',
    title: 'TS.',
    position: 'Phó khoa FATE phụ trách đào tạo · Co-founder BCSE, Giảng viên',
    positionEN: 'Vice Dean of FATE (Education) · Co-founder BCSE Program, Lecturer',
    specialization: ['Electrical', 'Electronic Engineering'],
    email: 'pt.thanh@vju.ac.vn',
    founderRole: 'cofounder',
  },
  {
    id: 'dr-tho',
    name: 'Phạm Đức Thọ',
    title: 'TS.',
    position: 'Phó phòng nhân sự phụ trách chuyển đổi số, Giảng viên',
    positionEN: 'Vice Head of HR (Digital Transformation), Lecturer',
    specialization: ['AI in Education', 'E-Learning', 'AR/VR'],
    email: 'pd.tho@vju.ac.vn',
  },
  {
    id: 'dr-ngoc',
    name: 'Tạ Quang Ngọc',
    title: 'TS.',
    position: 'Giảng viên',
    positionEN: 'Lecturer',
    specialization: ['Cloud Computing', 'Microservices', 'LLMOps'],
    email: 'tq.ngoc@vju.ac.vn',
  },
  {
    id: 'dr-quy',
    name: 'Lê Kim Quy',
    title: 'TS.',
    position: 'Giảng viên',
    positionEN: 'Lecturer',
    specialization: ['Image Processing', 'Computer Vision', 'Flow Analysis'],
    email: 'lk.quy@vju.ac.vn',
  },
  {
    id: 'prof-honda',
    name: 'Honda Satoshi',
    title: 'GS.',
    position: 'Chuyên gia JICA, Giảng viên',
    positionEN: 'JICA Expert, Lecturer',
    specialization: ['Signal Processing', 'EEG/BCI', 'ML', '3D Printing'],
    email: 'honda.s@vju.ac.vn',
    isJapanese: true,
    affiliation: 'Keio University',
  },
  {
    id: 'msc-dat',
    name: 'Nguyễn Tiến Đạt',
    title: 'ThS.',
    position: 'Trợ giảng, Quản lý thiết bị Lab',
    positionEN: 'TA, Lab Equipment Manager',
    specialization: ['Lab Management', 'IC Design'],
    email: 'nt.dat@vju.ac.vn',
  },
];

// === GIẢNG VIÊN NHẬT BẢN & CỐ VẤN (không thuộc cơ hữu) ===
export const japaneseFaculty: FacultyMember[] = [
  {
    id: 'prof-ishikawa',
    name: 'Ishikawa Masatoshi',
    title: 'GS.TS.',
    position: 'Cố vấn chương trình',
    positionEN: 'Program Advisor',
    specialization: ['Computer Science'],
    email: '',
    isJapanese: true,
    affiliation: 'University of Tokyo',
  },
  {
    id: 'prof-tamai',
    name: 'Tetsuo Tamai',
    title: 'GS.',
    position: 'Cố vấn chương trình',
    positionEN: 'Program Advisor',
    specialization: ['Software Engineering'],
    email: '',
    isJapanese: true,
  },
  {
    id: 'prof-kasai',
    name: 'Kasai Hideki',
    title: 'GS.TS.',
    position: 'Giảng viên',
    positionEN: 'Lecturer',
    specialization: ['Computer Science'],
    email: '',
    isJapanese: true,
    affiliation: 'Osaka University',
  },
  {
    id: 'prof-ochimizu',
    name: 'Koichiro Ochimizu',
    title: 'GS.',
    position: 'Giảng viên',
    positionEN: 'Lecturer',
    specialization: ['Software Engineering'],
    email: '',
    isJapanese: true,
  },
  {
    id: 'dr-nakamaru',
    name: 'Tomoki Nakamaru',
    title: 'TS.',
    position: 'Giảng viên',
    positionEN: 'Lecturer',
    specialization: ['Computer Science'],
    email: '',
    isJapanese: true,
  },
  {
    id: 'dr-hino',
    name: 'Hino Yoshifumi',
    title: 'TS.',
    position: 'Giảng viên',
    positionEN: 'Lecturer',
    specialization: ['Business Administration'],
    email: '',
    isJapanese: true,
  },
  {
    id: 'dr-tamura',
    name: 'Tamura Makoto',
    title: 'TS.',
    position: 'Giảng viên',
    positionEN: 'Lecturer',
    specialization: ['Climate Change'],
    email: '',
    isJapanese: true,
    affiliation: 'Ibaraki University',
  },
];

// === GIẢNG VIÊN THỈNH GIẢNG ===
// 2026-11-18: theo yêu cầu GĐ chương trình, KHÔNG công bố tên/email từng thầy cô thỉnh giảng
// trên website; trang /faculty chỉ hiển thị tiêu đề mục, không số lượng, không mô tả.

export const faculty = [...coreFaculty, ...japaneseFaculty];
