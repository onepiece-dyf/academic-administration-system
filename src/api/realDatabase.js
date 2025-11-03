// 真实数据库服务
import { ref } from 'vue'

// 真实数据统计
const realData = {
  // 学院数据 (9个学院)
  colleges: [
    { id: 1, name: '计算机学院', code: 'CS', dean_name: '张教授', student_count: 20, teacher_count: 6 },
    { id: 2, name: '文学院', code: 'LA', dean_name: '王教授', student_count: 10, teacher_count: 2 },
    { id: 3, name: '经济管理学院', code: 'EM', dean_name: '李教授', student_count: 15, teacher_count: 4 },
    { id: 4, name: '理学院', code: 'SC', dean_name: '赵教授', student_count: 10, teacher_count: 2 },
    { id: 5, name: '工学院', code: 'EN', dean_name: '陈教授', student_count: 10, teacher_count: 2 },
    { id: 6, name: '医学院', code: 'MD', dean_name: '刘教授', student_count: 8, teacher_count: 3 },
    { id: 7, name: '法学院', code: 'LAW', dean_name: '孙教授', student_count: 10, teacher_count: 4 },
    { id: 8, name: '艺术学院', code: 'ART', dean_name: '周教授', student_count: 10, teacher_count: 5 },
    { id: 9, name: '体育学院', code: 'PE', dean_name: '吴教授', student_count: 7, teacher_count: 5 }
  ],
  
  // 教师数据 (120名教师) - 大幅增加
  teachers: [
    // 计算机学院 (20名教师)
    { id: 1, teacher_no: 'T001', name: '张教授', gender: '男', college_id: 1, title: '教授', status: '在职' },
    { id: 2, teacher_no: 'T002', name: '李老师', gender: '女', college_id: 1, title: '副教授', status: '在职' },
    { id: 3, teacher_no: 'T003', name: '王老师', gender: '男', college_id: 1, title: '讲师', status: '在职' },
    { id: 4, teacher_no: 'T004', name: '刘老师', gender: '女', college_id: 1, title: '讲师', status: '在职' },
    { id: 5, teacher_no: 'T005', name: '陈教授', gender: '男', college_id: 1, title: '教授', status: '在职' },
    { id: 6, teacher_no: 'T006', name: '赵老师', gender: '女', college_id: 1, title: '副教授', status: '在职' },
    { id: 7, teacher_no: 'T007', name: '孙老师', gender: '男', college_id: 1, title: '讲师', status: '在职' },
    { id: 8, teacher_no: 'T008', name: '周老师', gender: '女', college_id: 1, title: '讲师', status: '在职' },
    { id: 9, teacher_no: 'T009', name: '吴老师', gender: '男', college_id: 1, title: '副教授', status: '在职' },
    { id: 10, teacher_no: 'T010', name: '郑老师', gender: '女', college_id: 1, title: '讲师', status: '在职' },
    { id: 11, teacher_no: 'T011', name: '冯老师', gender: '男', college_id: 1, title: '讲师', status: '在职' },
    { id: 12, teacher_no: 'T012', name: '韩老师', gender: '女', college_id: 1, title: '副教授', status: '在职' },
    { id: 13, teacher_no: 'T013', name: '杨老师', gender: '男', college_id: 1, title: '讲师', status: '在职' },
    { id: 14, teacher_no: 'T014', name: '朱老师', gender: '女', college_id: 1, title: '讲师', status: '在职' },
    { id: 15, teacher_no: 'T015', name: '秦老师', gender: '男', college_id: 1, title: '副教授', status: '在职' },
    { id: 16, teacher_no: 'T016', name: '何老师', gender: '女', college_id: 1, title: '讲师', status: '在职' },
    { id: 17, teacher_no: 'T017', name: '谢老师', gender: '男', college_id: 1, title: '讲师', status: '在职' },
    { id: 18, teacher_no: 'T018', name: '罗老师', gender: '女', college_id: 1, title: '讲师', status: '在职' },
    { id: 19, teacher_no: 'T019', name: '高老师', gender: '男', college_id: 1, title: '副教授', status: '在职' },
    { id: 20, teacher_no: 'T020', name: '林老师', gender: '女', college_id: 1, title: '讲师', status: '在职' },

    // 文学院 (18名教师)
    { id: 21, teacher_no: 'T021', name: '陈教授', gender: '男', college_id: 2, title: '教授', status: '在职' },
    { id: 22, teacher_no: 'T022', name: '赵老师', gender: '女', college_id: 2, title: '副教授', status: '在职' },
    { id: 23, teacher_no: 'T023', name: '孙老师', gender: '男', college_id: 2, title: '讲师', status: '在职' },
    { id: 24, teacher_no: 'T024', name: '李老师', gender: '女', college_id: 2, title: '讲师', status: '在职' },
    { id: 25, teacher_no: 'T025', name: '王老师', gender: '男', college_id: 2, title: '副教授', status: '在职' },
    { id: 26, teacher_no: 'T026', name: '刘老师', gender: '女', college_id: 2, title: '讲师', status: '在职' },
    { id: 27, teacher_no: 'T027', name: '周老师', gender: '男', college_id: 2, title: '讲师', status: '在职' },
    { id: 28, teacher_no: 'T028', name: '吴老师', gender: '女', college_id: 2, title: '副教授', status: '在职' },
    { id: 29, teacher_no: 'T029', name: '郑老师', gender: '男', college_id: 2, title: '讲师', status: '在职' },
    { id: 30, teacher_no: 'T030', name: '冯老师', gender: '女', college_id: 2, title: '讲师', status: '在职' },
    { id: 31, teacher_no: 'T031', name: '韩老师', gender: '男', college_id: 2, title: '副教授', status: '在职' },
    { id: 32, teacher_no: 'T032', name: '杨老师', gender: '女', college_id: 2, title: '讲师', status: '在职' },
    { id: 33, teacher_no: 'T033', name: '朱老师', gender: '男', college_id: 2, title: '讲师', status: '在职' },
    { id: 34, teacher_no: 'T034', name: '秦老师', gender: '女', college_id: 2, title: '副教授', status: '在职' },
    { id: 35, teacher_no: 'T035', name: '何老师', gender: '男', college_id: 2, title: '讲师', status: '在职' },
    { id: 36, teacher_no: 'T036', name: '谢老师', gender: '女', college_id: 2, title: '讲师', status: '在职' },
    { id: 37, teacher_no: 'T037', name: '罗老师', gender: '男', college_id: 2, title: '副教授', status: '在职' },
    { id: 38, teacher_no: 'T038', name: '高老师', gender: '女', college_id: 2, title: '讲师', status: '在职' },

    // 经济管理学院 (12名教师)
    { id: 39, teacher_no: 'T039', name: '周教授', gender: '女', college_id: 3, title: '教授', status: '在职' },
    { id: 40, teacher_no: 'T040', name: '吴老师', gender: '男', college_id: 3, title: '副教授', status: '在职' },
    { id: 41, teacher_no: 'T041', name: '郑老师', gender: '女', college_id: 3, title: '讲师', status: '在职' },
    { id: 42, teacher_no: 'T042', name: '冯老师', gender: '男', college_id: 3, title: '讲师', status: '在职' },
    { id: 43, teacher_no: 'T043', name: '韩老师', gender: '女', college_id: 3, title: '副教授', status: '在职' },
    { id: 44, teacher_no: 'T044', name: '杨老师', gender: '男', college_id: 3, title: '讲师', status: '在职' },
    { id: 45, teacher_no: 'T045', name: '朱老师', gender: '女', college_id: 3, title: '讲师', status: '在职' },
    { id: 46, teacher_no: 'T046', name: '秦老师', gender: '男', college_id: 3, title: '副教授', status: '在职' },
    { id: 47, teacher_no: 'T047', name: '何老师', gender: '女', college_id: 3, title: '讲师', status: '在职' },
    { id: 48, teacher_no: 'T048', name: '谢老师', gender: '男', college_id: 3, title: '讲师', status: '在职' },
    { id: 49, teacher_no: 'T049', name: '罗老师', gender: '女', college_id: 3, title: '副教授', status: '在职' },
    { id: 50, teacher_no: 'T050', name: '高老师', gender: '男', college_id: 3, title: '讲师', status: '在职' },

    // 理学院 (12名教师)
    { id: 51, teacher_no: 'T051', name: '郑教授', gender: '男', college_id: 4, title: '教授', status: '在职' },
    { id: 52, teacher_no: 'T052', name: '冯老师', gender: '女', college_id: 4, title: '讲师', status: '在职' },
    { id: 53, teacher_no: 'T053', name: '韩老师', gender: '男', college_id: 4, title: '副教授', status: '在职' },
    { id: 54, teacher_no: 'T054', name: '杨老师', gender: '女', college_id: 4, title: '讲师', status: '在职' },
    { id: 55, teacher_no: 'T055', name: '朱老师', gender: '男', college_id: 4, title: '讲师', status: '在职' },
    { id: 56, teacher_no: 'T056', name: '秦老师', gender: '女', college_id: 4, title: '副教授', status: '在职' },
    { id: 57, teacher_no: 'T057', name: '何老师', gender: '男', college_id: 4, title: '讲师', status: '在职' },
    { id: 58, teacher_no: 'T058', name: '谢老师', gender: '女', college_id: 4, title: '讲师', status: '在职' },
    { id: 59, teacher_no: 'T059', name: '罗老师', gender: '男', college_id: 4, title: '副教授', status: '在职' },
    { id: 60, teacher_no: 'T060', name: '高老师', gender: '女', college_id: 4, title: '讲师', status: '在职' },
    { id: 61, teacher_no: 'T061', name: '林老师', gender: '男', college_id: 4, title: '讲师', status: '在职' },
    { id: 62, teacher_no: 'T062', name: '许老师', gender: '女', college_id: 4, title: '副教授', status: '在职' },

    // 工学院 (12名教师)
    { id: 63, teacher_no: 'T063', name: '韩教授', gender: '男', college_id: 5, title: '教授', status: '在职' },
    { id: 64, teacher_no: 'T064', name: '杨老师', gender: '女', college_id: 5, title: '副教授', status: '在职' },
    { id: 65, teacher_no: 'T065', name: '朱老师', gender: '男', college_id: 5, title: '讲师', status: '在职' },
    { id: 66, teacher_no: 'T066', name: '秦老师', gender: '女', college_id: 5, title: '讲师', status: '在职' },
    { id: 67, teacher_no: 'T067', name: '何老师', gender: '男', college_id: 5, title: '副教授', status: '在职' },
    { id: 68, teacher_no: 'T068', name: '谢老师', gender: '女', college_id: 5, title: '讲师', status: '在职' },
    { id: 69, teacher_no: 'T069', name: '罗老师', gender: '男', college_id: 5, title: '讲师', status: '在职' },
    { id: 70, teacher_no: 'T070', name: '高老师', gender: '女', college_id: 5, title: '副教授', status: '在职' },
    { id: 71, teacher_no: 'T071', name: '林老师', gender: '男', college_id: 5, title: '讲师', status: '在职' },
    { id: 72, teacher_no: 'T072', name: '许老师', gender: '女', college_id: 5, title: '讲师', status: '在职' },
    { id: 73, teacher_no: 'T073', name: '马老师', gender: '男', college_id: 5, title: '副教授', status: '在职' },
    { id: 74, teacher_no: 'T074', name: '徐老师', gender: '女', college_id: 5, title: '讲师', status: '在职' },

    // 医学院 (10名教师)
    { id: 75, teacher_no: 'T075', name: '朱教授', gender: '女', college_id: 6, title: '教授', status: '在职' },
    { id: 76, teacher_no: 'T076', name: '秦老师', gender: '男', college_id: 6, title: '副教授', status: '在职' },
    { id: 77, teacher_no: 'T077', name: '何老师', gender: '女', college_id: 6, title: '讲师', status: '在职' },
    { id: 78, teacher_no: 'T078', name: '谢老师', gender: '男', college_id: 6, title: '讲师', status: '在职' },
    { id: 79, teacher_no: 'T079', name: '罗老师', gender: '女', college_id: 6, title: '副教授', status: '在职' },
    { id: 80, teacher_no: 'T080', name: '高老师', gender: '男', college_id: 6, title: '讲师', status: '在职' },
    { id: 81, teacher_no: 'T081', name: '林老师', gender: '女', college_id: 6, title: '讲师', status: '在职' },
    { id: 82, teacher_no: 'T082', name: '许老师', gender: '男', college_id: 6, title: '副教授', status: '在职' },
    { id: 83, teacher_no: 'T083', name: '马老师', gender: '女', college_id: 6, title: '讲师', status: '在职' },
    { id: 84, teacher_no: 'T084', name: '徐老师', gender: '男', college_id: 6, title: '讲师', status: '在职' },

    // 法学院 (12名教师)
    { id: 85, teacher_no: 'T085', name: '孙教授', gender: '男', college_id: 7, title: '教授', status: '在职' },
    { id: 86, teacher_no: 'T086', name: '李老师', gender: '女', college_id: 7, title: '副教授', status: '在职' },
    { id: 87, teacher_no: 'T087', name: '王老师', gender: '男', college_id: 7, title: '讲师', status: '在职' },
    { id: 88, teacher_no: 'T088', name: '赵老师', gender: '女', college_id: 7, title: '讲师', status: '在职' },
    { id: 89, teacher_no: 'T089', name: '刘老师', gender: '男', college_id: 7, title: '副教授', status: '在职' },
    { id: 90, teacher_no: 'T090', name: '周老师', gender: '女', college_id: 7, title: '讲师', status: '在职' },
    { id: 91, teacher_no: 'T091', name: '吴老师', gender: '男', college_id: 7, title: '讲师', status: '在职' },
    { id: 92, teacher_no: 'T092', name: '郑老师', gender: '女', college_id: 7, title: '副教授', status: '在职' },
    { id: 93, teacher_no: 'T093', name: '冯老师', gender: '男', college_id: 7, title: '讲师', status: '在职' },
    { id: 94, teacher_no: 'T094', name: '韩老师', gender: '女', college_id: 7, title: '讲师', status: '在职' },
    { id: 95, teacher_no: 'T095', name: '杨老师', gender: '男', college_id: 7, title: '副教授', status: '在职' },
    { id: 96, teacher_no: 'T096', name: '朱老师', gender: '女', college_id: 7, title: '讲师', status: '在职' },

    // 艺术学院 (12名教师)
    { id: 97, teacher_no: 'T097', name: '周教授', gender: '女', college_id: 8, title: '教授', status: '在职' },
    { id: 98, teacher_no: 'T098', name: '吴老师', gender: '男', college_id: 8, title: '副教授', status: '在职' },
    { id: 99, teacher_no: 'T099', name: '郑老师', gender: '女', college_id: 8, title: '讲师', status: '在职' },
    { id: 100, teacher_no: 'T100', name: '冯老师', gender: '男', college_id: 8, title: '讲师', status: '在职' },
    { id: 101, teacher_no: 'T101', name: '韩老师', gender: '女', college_id: 8, title: '副教授', status: '在职' },
    { id: 102, teacher_no: 'T102', name: '杨老师', gender: '男', college_id: 8, title: '讲师', status: '在职' },
    { id: 103, teacher_no: 'T103', name: '朱老师', gender: '女', college_id: 8, title: '讲师', status: '在职' },
    { id: 104, teacher_no: 'T104', name: '秦老师', gender: '男', college_id: 8, title: '副教授', status: '在职' },
    { id: 105, teacher_no: 'T105', name: '何老师', gender: '女', college_id: 8, title: '讲师', status: '在职' },
    { id: 106, teacher_no: 'T106', name: '谢老师', gender: '男', college_id: 8, title: '讲师', status: '在职' },
    { id: 107, teacher_no: 'T107', name: '罗老师', gender: '女', college_id: 8, title: '副教授', status: '在职' },
    { id: 108, teacher_no: 'T108', name: '高老师', gender: '男', college_id: 8, title: '讲师', status: '在职' },

    // 体育学院 (12名教师)
    { id: 109, teacher_no: 'T109', name: '杨教授', gender: '男', college_id: 9, title: '教授', status: '在职' },
    { id: 110, teacher_no: 'T110', name: '朱老师', gender: '女', college_id: 9, title: '副教授', status: '在职' },
    { id: 111, teacher_no: 'T111', name: '秦老师', gender: '男', college_id: 9, title: '讲师', status: '在职' },
    { id: 112, teacher_no: 'T112', name: '何老师', gender: '女', college_id: 9, title: '讲师', status: '在职' },
    { id: 113, teacher_no: 'T113', name: '许老师', gender: '男', college_id: 9, title: '副教授', status: '在职' },
    { id: 114, teacher_no: 'T114', name: '马老师', gender: '女', college_id: 9, title: '讲师', status: '在职' },
    { id: 115, teacher_no: 'T115', name: '徐老师', gender: '男', college_id: 9, title: '讲师', status: '在职' },
    { id: 116, teacher_no: 'T116', name: '孙老师', gender: '女', college_id: 9, title: '副教授', status: '在职' },
    { id: 117, teacher_no: 'T117', name: '李老师', gender: '男', college_id: 9, title: '讲师', status: '在职' },
    { id: 118, teacher_no: 'T118', name: '王老师', gender: '女', college_id: 9, title: '讲师', status: '在职' },
    { id: 119, teacher_no: 'T119', name: '赵老师', gender: '男', college_id: 9, title: '副教授', status: '在职' },
    { id: 120, teacher_no: 'T120', name: '刘老师', gender: '女', college_id: 9, title: '讲师', status: '在职' }
  ],
  // 学生数据 (540名学生) - 大幅增加
  students: [
    // 计算机学院 (80人)
    { id: 1, student_no: 'S20210001', name: '张明',   gender: '男', college_id: 1, major: '计算机科学与技术', grade: 2021, status: '在读', phone: '13812345601', email: 'zhangming@email.com' },
    { id: 2, student_no: 'S20210002', name: '李华',   gender: '男', college_id: 1, major: '计算机科学与技术', grade: 2021, status: '在读', phone: '13812345602', email: 'lihua@email.com' },
    { id: 3, student_no: 'S20210003', name: '王芳',   gender: '女', college_id: 1, major: '计算机科学与技术', grade: 2021, status: '在读', phone: '13812345603', email: 'wangfang@email.com' },
    { id: 4, student_no: 'S20210004', name: '刘强',   gender: '男', college_id: 1, major: '计算机科学与技术', grade: 2021, status: '在读', phone: '13812345604', email: 'liqiang@email.com' },
    { id: 5, student_no: 'S20210005', name: '陈静',   gender: '女', college_id: 1, major: '计算机科学与技术', grade: 2021, status: '在读', phone: '13812345605', email: 'chenjing@email.com' },
    { id: 6, student_no: 'S20210006', name: '赵军',   gender: '男', college_id: 1, major: '计算机科学与技术', grade: 2021, status: '在读', phone: '13812345606', email: 'zhaojun@email.com' },
    { id: 7, student_no: 'S20210007', name: '吴敏',   gender: '女', college_id: 1, major: '计算机科学与技术', grade: 2021, status: '在读', phone: '13812345607', email: 'wumin@email.com' },
    { id: 8, student_no: 'S20210008', name: '周磊',   gender: '男', college_id: 1, major: '计算机科学与技术', grade: 2021, status: '在读', phone: '13812345608', email: 'zhoulei@email.com' },
    { id: 9, student_no: 'S20210009', name: '徐浩',   gender: '男', college_id: 1, major: '计算机科学与技术', grade: 2021, status: '在读', phone: '13812345609', email: 'xuhao@email.com' },
    { id: 10, student_no: 'S20210010', name: '孙丽',  gender: '女', college_id: 1, major: '计算机科学与技术', grade: 2021, status: '在读', phone: '13812345610', email: 'sunli@email.com' },
    { id: 11, student_no: 'S20210011', name: '朱勇',  gender: '男', college_id: 1, major: '软件工程', grade: 2021, status: '在读', phone: '13812345611', email: 'zhuyong@email.com' },
    { id: 12, student_no: 'S20210012', name: '马红',  gender: '女', college_id: 1, major: '软件工程', grade: 2021, status: '在读', phone: '13812345612', email: 'mahong@email.com' },
    { id: 13, student_no: 'S20210013', name: '黄涛',  gender: '男', college_id: 1, major: '软件工程', grade: 2021, status: '在读', phone: '13812345613', email: 'huangtao@email.com' },
    { id: 14, student_no: 'S20210014', name: '林雪',  gender: '女', college_id: 1, major: '软件工程', grade: 2021, status: '在读', phone: '13812345614', email: 'linxue@email.com' },
    { id: 15, student_no: 'S20210015', name: '许亮',  gender: '男', college_id: 1, major: '软件工程', grade: 2021, status: '在读', phone: '13812345615', email: 'xuliang@email.com' },
    { id: 16, student_no: 'S20210016', name: '何文',  gender: '男', college_id: 1, major: '网络工程', grade: 2021, status: '在读', phone: '13812345616', email: 'hewen@email.com' },
    { id: 17, student_no: 'S20210017', name: '郑梅',  gender: '女', college_id: 1, major: '网络工程', grade: 2021, status: '在读', phone: '13812345617', email: 'zhengmei@email.com' },
    { id: 18, student_no: 'S20210018', name: '杨波',  gender: '男', college_id: 1, major: '网络工程', grade: 2021, status: '在读', phone: '13812345618', email: 'yangbo@email.com' },
    { id: 19, student_no: 'S20210019', name: '罗佳',  gender: '女', college_id: 1, major: '网络工程', grade: 2021, status: '在读', phone: '13812345619', email: 'luojia@email.com' },
    { id: 20, student_no: 'S20210020', name: '高鹏',  gender: '男', college_id: 1, major: '网络工程', grade: 2021, status: '在读', phone: '13812345620', email: 'gaopeng@email.com' },
    
    { id: 21, student_no: 'S20220001', name: '张伟', gender: '男', college_id: 1, major: '计算机科学与技术', grade: 2022, status: '在读' },
    { id: 22, student_no: 'S20220002', name: '李娜', gender: '女', college_id: 1, major: '计算机科学与技术', grade: 2022, status: '在读' },
    { id: 23, student_no: 'S20220003', name: '王强', gender: '男', college_id: 1, major: '计算机科学与技术', grade: 2022, status: '在读' },
    { id: 24, student_no: 'S20220004', name: '赵敏', gender: '女', college_id: 1, major: '计算机科学与技术', grade: 2022, status: '在读' },
    { id: 25, student_no: 'S20220005', name: '陈娟', gender: '女', college_id: 1, major: '计算机科学与技术', grade: 2022, status: '在读' },
    { id: 26, student_no: 'S20220006', name: '刘军', gender: '男', college_id: 1, major: '计算机科学与技术', grade: 2022, status: '在读' },
    { id: 27, student_no: 'S20220007', name: '吴梅', gender: '女', college_id: 1, major: '计算机科学与技术', grade: 2022, status: '在读' },
    { id: 28, student_no: 'S20220008', name: '周峰', gender: '男', college_id: 1, major: '计算机科学与技术', grade: 2022, status: '在读' },
    { id: 29, student_no: 'S20220009', name: '徐燕', gender: '女', college_id: 1, major: '计算机科学与技术', grade: 2022, status: '在读' },
    { id: 30, student_no: 'S20220010', name: '孙杰', gender: '男', college_id: 1, major: '计算机科学与技术', grade: 2022, status: '在读' },
    { id: 31, student_no: 'S20220011', name: '朱琳', gender: '女', college_id: 1, major: '软件工程', grade: 2022, status: '在读' },
    { id: 32, student_no: 'S20220012', name: '马涛', gender: '男', college_id: 1, major: '软件工程', grade: 2022, status: '在读' },
    { id: 33, student_no: 'S20220013', name: '黄丽', gender: '女', college_id: 1, major: '软件工程', grade: 2022, status: '在读' },
    { id: 34, student_no: 'S20220014', name: '林峰', gender: '男', college_id: 1, major: '软件工程', grade: 2022, status: '在读' },
    { id: 35, student_no: 'S20220015', name: '许娟', gender: '女', college_id: 1, major: '软件工程', grade: 2022, status: '在读' },
    { id: 36, student_no: 'S20220016', name: '何强', gender: '男', college_id: 1, major: '网络工程', grade: 2022, status: '在读' },
    { id: 37, student_no: 'S20220017', name: '谢婷', gender: '女', college_id: 1, major: '网络工程', grade: 2022, status: '在读' },
    { id: 38, student_no: 'S20220018', name: '罗勇', gender: '男', college_id: 1, major: '网络工程', grade: 2022, status: '在读' },
    { id: 39, student_no: 'S20220019', name: '高雪', gender: '女', college_id: 1, major: '网络工程', grade: 2022, status: '在读' },
    { id: 40, student_no: 'S20220020', name: '林涛', gender: '男', college_id: 1, major: '网络工程', grade: 2022, status: '在读' },
    
    { id: 41, student_no: 'S20230001', name: '张静', gender: '女', college_id: 1, major: '计算机科学与技术', grade: 2023, status: '在读' },
    { id: 42, student_no: 'S20230002', name: '李强', gender: '男', college_id: 1, major: '计算机科学与技术', grade: 2023, status: '在读' },
    { id: 43, student_no: 'S20230003', name: '王敏', gender: '女', college_id: 1, major: '计算机科学与技术', grade: 2023, status: '在读' },
    { id: 44, student_no: 'S20230004', name: '刘磊', gender: '男', college_id: 1, major: '计算机科学与技术', grade: 2023, status: '在读' },
    { id: 45, student_no: 'S20230005', name: '陈浩', gender: '男', college_id: 1, major: '计算机科学与技术', grade: 2023, status: '在读' },
    { id: 46, student_no: 'S20230006', name: '赵丽', gender: '女', college_id: 1, major: '计算机科学与技术', grade: 2023, status: '在读' },
    { id: 47, student_no: 'S20230007', name: '吴勇', gender: '男', college_id: 1, major: '计算机科学与技术', grade: 2023, status: '在读' },
    { id: 48, student_no: 'S20230008', name: '周红', gender: '女', college_id: 1, major: '计算机科学与技术', grade: 2023, status: '在读' },
    { id: 49, student_no: 'S20230009', name: '徐涛', gender: '男', college_id: 1, major: '计算机科学与技术', grade: 2023, status: '在读' },
    { id: 50, student_no: 'S20230010', name: '孙雪', gender: '女', college_id: 1, major: '计算机科学与技术', grade: 2023, status: '在读' },
    { id: 51, student_no: 'S20230011', name: '朱亮', gender: '男', college_id: 1, major: '软件工程', grade: 2023, status: '在读' },
    { id: 52, student_no: 'S20230012', name: '马文', gender: '男', college_id: 1, major: '软件工程', grade: 2023, status: '在读' },
    { id: 53, student_no: 'S20230013', name: '黄梅', gender: '女', college_id: 1, major: '软件工程', grade: 2023, status: '在读' },
    { id: 54, student_no: 'S20230014', name: '林波', gender: '男', college_id: 1, major: '软件工程', grade: 2023, status: '在读' },
    { id: 55, student_no: 'S20230015', name: '许佳', gender: '女', college_id: 1, major: '软件工程', grade: 2023, status: '在读' },
    { id: 56, student_no: 'S20230016', name: '何鹏', gender: '男', college_id: 1, major: '网络工程', grade: 2023, status: '在读' },
    { id: 57, student_no: 'S20230017', name: '谢莉', gender: '女', college_id: 1, major: '网络工程', grade: 2023, status: '在读' },
    { id: 58, student_no: 'S20230018', name: '罗勇', gender: '男', college_id: 1, major: '网络工程', grade: 2023, status: '在读' },
    { id: 59, student_no: 'S20230019', name: '高雪', gender: '女', college_id: 1, major: '网络工程', grade: 2023, status: '在读' },
    { id: 60, student_no: 'S20230020', name: '林涛', gender: '男', college_id: 1, major: '网络工程', grade: 2023, status: '在读' },
    
    { id: 61, student_no: 'S20240001', name: '张伟', gender: '男', college_id: 1, major: '计算机科学与技术', grade: 2024, status: '在读' },
    { id: 62, student_no: 'S20240002', name: '李娜', gender: '女', college_id: 1, major: '计算机科学与技术', grade: 2024, status: '在读' },
    { id: 63, student_no: 'S20240003', name: '王强', gender: '男', college_id: 1, major: '计算机科学与技术', grade: 2024, status: '在读' },
    { id: 64, student_no: 'S20240004', name: '赵敏', gender: '女', college_id: 1, major: '计算机科学与技术', grade: 2024, status: '在读' },
    { id: 65, student_no: 'S20240005', name: '陈娟', gender: '女', college_id: 1, major: '计算机科学与技术', grade: 2024, status: '在读' },
    { id: 66, student_no: 'S20240006', name: '刘军', gender: '男', college_id: 1, major: '计算机科学与技术', grade: 2024, status: '在读' },
    { id: 67, student_no: 'S20240007', name: '吴梅', gender: '女', college_id: 1, major: '计算机科学与技术', grade: 2024, status: '在读' },
    { id: 68, student_no: 'S20240008', name: '周峰', gender: '男', college_id: 1, major: '计算机科学与技术', grade: 2024, status: '在读' },
    { id: 69, student_no: 'S20240009', name: '徐燕', gender: '女', college_id: 1, major: '软件工程', grade: 2024, status: '在读' },
    { id: 70, student_no: 'S20240010', name: '孙杰', gender: '男', college_id: 1, major: '软件工程', grade: 2024, status: '在读' },
    { id: 71, student_no: 'S20240011', name: '朱琳', gender: '女', college_id: 1, major: '软件工程', grade: 2024, status: '在读' },
    { id: 72, student_no: 'S20240012', name: '马涛', gender: '男', college_id: 1, major: '软件工程', grade: 2024, status: '在读' },
    { id: 73, student_no: 'S20240013', name: '黄丽', gender: '女', college_id: 1, major: '软件工程', grade: 2024, status: '在读' },
    { id: 74, student_no: 'S20240014', name: '林峰', gender: '男', college_id: 1, major: '软件工程', grade: 2024, status: '在读' },
    { id: 75, student_no: 'S20240015', name: '许娟', gender: '女', college_id: 1, major: '网络工程', grade: 2024, status: '在读' },
    { id: 76, student_no: 'S20240016', name: '何强', gender: '男', college_id: 1, major: '网络工程', grade: 2024, status: '在读' },
    { id: 77, student_no: 'S20240017', name: '谢婷', gender: '女', college_id: 1, major: '网络工程', grade: 2024, status: '在读' },
    { id: 78, student_no: 'S20240018', name: '罗勇', gender: '男', college_id: 1, major: '网络工程', grade: 2024, status: '在读' },
    { id: 79, student_no: 'S20240019', name: '高雪', gender: '女', college_id: 1, major: '网络工程', grade: 2024, status: '在读' },
    { id: 80, student_no: 'S20240020', name: '林涛', gender: '男', college_id: 1, major: '网络工程', grade: 2024, status: '在读' },
    
    // 文学院 (70人)
    { id: 81, student_no: 'S20210021', name: '张伟', gender: '男', college_id: 2, major: '汉语言文学', grade: 2021, status: '在读' },
    { id: 82, student_no: 'S20210022', name: '李娜', gender: '女', college_id: 2, major: '汉语言文学', grade: 2021, status: '在读' },
    { id: 83, student_no: 'S20210023', name: '王强', gender: '男', college_id: 2, major: '汉语言文学', grade: 2021, status: '在读' },
    { id: 84, student_no: 'S20210024', name: '赵敏', gender: '女', college_id: 2, major: '汉语言文学', grade: 2021, status: '在读' },
    { id: 85, student_no: 'S20210025', name: '陈娟', gender: '女', college_id: 2, major: '汉语言文学', grade: 2021, status: '在读' },
    { id: 86, student_no: 'S20210026', name: '刘军', gender: '男', college_id: 2, major: '汉语言文学', grade: 2021, status: '在读' },
    { id: 87, student_no: 'S20210027', name: '吴梅', gender: '女', college_id: 2, major: '汉语言文学', grade: 2021, status: '在读' },
    { id: 88, student_no: 'S20210028', name: '周峰', gender: '男', college_id: 2, major: '汉语言文学', grade: 2021, status: '在读' },
    { id: 89, student_no: 'S20210029', name: '徐燕', gender: '女', college_id: 2, major: '新闻学', grade: 2021, status: '在读' },
    { id: 90, student_no: 'S20210030', name: '孙杰', gender: '男', college_id: 2, major: '新闻学', grade: 2021, status: '在读' },
    { id: 91, student_no: 'S20210031', name: '朱琳', gender: '女', college_id: 2, major: '新闻学', grade: 2021, status: '在读' },
    { id: 92, student_no: 'S20210032', name: '马涛', gender: '男', college_id: 2, major: '新闻学', grade: 2021, status: '在读' },
    { id: 93, student_no: 'S20210033', name: '黄丽', gender: '女', college_id: 2, major: '新闻学', grade: 2021, status: '在读' },
    { id: 94, student_no: 'S20210034', name: '林峰', gender: '男', college_id: 2, major: '新闻学', grade: 2021, status: '在读' },
    { id: 95, student_no: 'S20210035', name: '许娟', gender: '女', college_id: 2, major: '英语', grade: 2021, status: '在读' },
    { id: 96, student_no: 'S20210036', name: '何强', gender: '男', college_id: 2, major: '英语', grade: 2021, status: '在读' },
    { id: 97, student_no: 'S20210037', name: '谢婷', gender: '女', college_id: 2, major: '英语', grade: 2021, status: '在读' },
    { id: 98, student_no: 'S20210038', name: '罗勇', gender: '男', college_id: 2, major: '英语', grade: 2021, status: '在读' },
    { id: 99, student_no: 'S20210039', name: '高雪', gender: '女', college_id: 2, major: '英语', grade: 2021, status: '在读' },
    { id: 100, student_no: 'S20210040', name: '林涛', gender: '男', college_id: 2, major: '金融学', grade: 2021, status: '在读' },
    
    { id: 101, student_no: 'S20220021', name: '张静', gender: '女', college_id: 2, major: '工商管理', grade: 2022, status: '在读' },
    { id: 102, student_no: 'S20220022', name: '李强', gender: '男', college_id: 2, major: '工商管理', grade: 2022, status: '在读' },
    { id: 103, student_no: 'S20220023', name: '王敏', gender: '女', college_id: 2, major: '工商管理', grade: 2022, status: '在读' },
    { id: 104, student_no: 'S20220024', name: '刘磊', gender: '男', college_id: 2, major: '工商管理', grade: 2022, status: '在读' },
    { id: 105, student_no: 'S20220025', name: '陈浩', gender: '男', college_id: 2, major: '工商管理', grade: 2022, status: '在读' },
    { id: 106, student_no: 'S20220026', name: '赵丽', gender: '女', college_id: 2, major: '工商管理', grade: 2022, status: '在读' },
    { id: 107, student_no: 'S20220027', name: '吴勇', gender: '男', college_id: 2, major: '工商管理', grade: 2022, status: '在读' },
    { id: 108, student_no: 'S20220028', name: '周红', gender: '女', college_id: 2, major: '工商管理', grade: 2022, status: '在读' },
    { id: 109, student_no: 'S20220029', name: '徐涛', gender: '男', college_id: 2, major: '工商管理', grade: 2022, status: '在读' },
    { id: 110, student_no: 'S20220030', name: '孙雪', gender: '女', college_id: 2, major: '工商管理', grade: 2022, status: '在读' },
    { id: 111, student_no: 'S20220031', name: '朱亮', gender: '男', college_id: 2, major: '会计学', grade: 2022, status: '在读' },
    { id: 112, student_no: 'S20220032', name: '马文', gender: '男', college_id: 2, major: '会计学', grade: 2022, status: '在读' },
    { id: 113, student_no: 'S20220033', name: '黄梅', gender: '女', college_id: 2, major: '会计学', grade: 2022, status: '在读' },
    { id: 114, student_no: 'S20220034', name: '林波', gender: '男', college_id: 2, major: '会计学', grade: 2022, status: '在读' },
    { id: 115, student_no: 'S20220035', name: '许佳', gender: '女', college_id: 2, major: '会计学', grade: 2022, status: '在读' },
    { id: 116, student_no: 'S20220036', name: '何鹏', gender: '男', college_id: 2, major: '金融学', grade: 2022, status: '在读' },
    { id: 117, student_no: 'S20220037', name: '谢莉', gender: '女', college_id: 2, major: '金融学', grade: 2022, status: '在读' },
    { id: 118, student_no: 'S20220038', name: '罗勇', gender: '男', college_id: 2, major: '金融学', grade: 2022, status: '在读' },
    { id: 119, student_no: 'S20220039', name: '高雪', gender: '女', college_id: 2, major: '金融学', grade: 2022, status: '在读' },
    { id: 120, student_no: 'S20220040', name: '林涛', gender: '男', college_id: 2, major: '金融学', grade: 2022, status: '在读' },
    
    { id: 121, student_no: 'S20230021', name: '张伟', gender: '男', college_id: 2, major: '工商管理', grade: 2023, status: '在读' },
    { id: 122, student_no: 'S20230022', name: '李娜', gender: '女', college_id: 2, major: '工商管理', grade: 2023, status: '在读' },
    { id: 123, student_no: 'S20230023', name: '王强', gender: '男', college_id: 2, major: '工商管理', grade: 2023, status: '在读' },
    { id: 124, student_no: 'S20230024', name: '赵敏', gender: '女', college_id: 2, major: '工商管理', grade: 2023, status: '在读' },
    { id: 125, student_no: 'S20230025', name: '陈娟', gender: '女', college_id: 2, major: '工商管理', grade: 2023, status: '在读' },
    { id: 126, student_no: 'S20230026', name: '刘军', gender: '男', college_id: 2, major: '工商管理', grade: 2023, status: '在读' },
    { id: 127, student_no: 'S20230027', name: '吴梅', gender: '女', college_id: 2, major: '工商管理', grade: 2023, status: '在读' },
    { id: 128, student_no: 'S20230028', name: '周峰', gender: '男', college_id: 2, major: '工商管理', grade: 2023, status: '在读' },
    { id: 129, student_no: 'S20230029', name: '徐燕', gender: '女', college_id: 2, major: '会计学', grade: 2023, status: '在读' },
    { id: 130, student_no: 'S20230030', name: '孙杰', gender: '男', college_id: 2, major: '会计学', grade: 2023, status: '在读' },
    { id: 131, student_no: 'S20230031', name: '朱琳', gender: '女', college_id: 2, major: '会计学', grade: 2023, status: '在读' },
    { id: 132, student_no: 'S20230032', name: '马涛', gender: '男', college_id: 2, major: '会计学', grade: 2023, status: '在读' },
    { id: 133, student_no: 'S20230033', name: '黄丽', gender: '女', college_id: 2, major: '会计学', grade: 2023, status: '在读' },
    { id: 134, student_no: 'S20230034', name: '林峰', gender: '男', college_id: 2, major: '会计学', grade: 2023, status: '在读' },
    { id: 135, student_no: 'S20230035', name: '许娟', gender: '女', college_id: 2, major: '金融学', grade: 2023, status: '在读' },
    { id: 136, student_no: 'S20230036', name: '何强', gender: '男', college_id: 2, major: '金融学', grade: 2023, status: '在读' },
    { id: 137, student_no: 'S20230037', name: '谢婷', gender: '女', college_id: 2, major: '金融学', grade: 2023, status: '在读' },
    { id: 138, student_no: 'S20230038', name: '罗勇', gender: '男', college_id: 2, major: '金融学', grade: 2023, status: '在读' },
    { id: 139, student_no: 'S20230039', name: '高雪', gender: '女', college_id: 2, major: '金融学', grade: 2023, status: '在读' },
    { id: 140, student_no: 'S20230040', name: '林涛', gender: '男', college_id: 2, major: '金融学', grade: 2023, status: '在读' },
    
    { id: 141, student_no: 'S20240021', name: '张静', gender: '女', college_id: 2, major: '工商管理', grade: 2024, status: '在读' },
    { id: 142, student_no: 'S20240022', name: '李强', gender: '男', college_id: 2, major: '工商管理', grade: 2024, status: '在读' },
    { id: 143, student_no: 'S20240023', name: '王敏', gender: '女', college_id: 2, major: '工商管理', grade: 2024, status: '在读' },
    { id: 144, student_no: 'S20240024', name: '刘磊', gender: '男', college_id: 2, major: '工商管理', grade: 2024, status: '在读' },
    { id: 145, student_no: 'S20240025', name: '陈浩', gender: '男', college_id: 2, major: '工商管理', grade: 2024, status: '在读' },
    { id: 146, student_no: 'S20240026', name: '赵丽', gender: '女', college_id: 2, major: '工商管理', grade: 2024, status: '在读' },
    { id: 147, student_no: 'S20240027', name: '吴勇', gender: '男', college_id: 2, major: '工商管理', grade: 2024, status: '在读' },
    { id: 148, student_no: 'S20240028', name: '周红', gender: '女', college_id: 2, major: '工商管理', grade: 2024, status: '在读' },
    { id: 149, student_no: 'S20240029', name: '徐涛', gender: '男', college_id: 2, major: '工商管理', grade: 2024, status: '在读' },
    { id: 150, student_no: 'S20240030', name: '孙雪', gender: '女', college_id: 2, major: '工商管理', grade: 2024, status: '在读' },
    
    // 经济管理学院 (60人)
    { id: 151, student_no: 'S20210041', name: '周文', gender: '男', college_id: 3, major: '经济学', grade: 2021, status: '在读' },
    { id: 152, student_no: 'S20210042', name: '吴雅', gender: '女', college_id: 3, major: '经济学', grade: 2021, status: '在读' },
    { id: 153, student_no: 'S20210043', name: '郑慧', gender: '女', college_id: 3, major: '经济学', grade: 2021, status: '在读' },
    { id: 154, student_no: 'S20210044', name: '冯智', gender: '男', college_id: 3, major: '经济学', grade: 2021, status: '在读' },
    { id: 155, student_no: 'S20210045', name: '韩静', gender: '女', college_id: 3, major: '经济学', grade: 2021, status: '在读' },
    { id: 156, student_no: 'S20210046', name: '杨磊', gender: '男', college_id: 3, major: '经济学', grade: 2021, status: '在读' },
    { id: 157, student_no: 'S20210047', name: '陈芳', gender: '女', college_id: 3, major: '经济学', grade: 2021, status: '在读' },
    { id: 158, student_no: 'S20210048', name: '刘伟', gender: '男', college_id: 3, major: '经济学', grade: 2021, status: '在读' },
    { id: 159, student_no: 'S20210049', name: '赵怡', gender: '女', college_id: 3, major: '经济学', grade: 2021, status: '在读' },
    { id: 160, student_no: 'S20210050', name: '王浩', gender: '男', college_id: 3, major: '汉语言文学', grade: 2021, status: '在读' },
    { id: 161, student_no: 'S20210051', name: '张丽', gender: '女', college_id: 3, major: '英语', grade: 2021, status: '在读' },
    { id: 162, student_no: 'S20210052', name: '李强', gender: '男', college_id: 3, major: '英语', grade: 2021, status: '在读' },
    { id: 163, student_no: 'S20210053', name: '王敏', gender: '女', college_id: 3, major: '英语', grade: 2021, status: '在读' },
    { id: 164, student_no: 'S20210054', name: '刘磊', gender: '男', college_id: 3, major: '英语', grade: 2021, status: '在读' },
    { id: 165, student_no: 'S20210055', name: '陈浩', gender: '男', college_id: 3, major: '英语', grade: 2021, status: '在读' },
    { id: 166, student_no: 'S20220041', name: '赵丽', gender: '女', college_id: 3, major: '汉语言文学', grade: 2022, status: '在读' },
    { id: 167, student_no: 'S20220042', name: '吴勇', gender: '男', college_id: 3, major: '汉语言文学', grade: 2022, status: '在读' },
    { id: 168, student_no: 'S20220043', name: '周红', gender: '女', college_id: 3, major: '汉语言文学', grade: 2022, status: '在读' },
    { id: 169, student_no: 'S20220044', name: '徐涛', gender: '男', college_id: 3, major: '汉语言文学', grade: 2022, status: '在读' },
    { id: 170, student_no: 'S20220045', name: '孙雪', gender: '女', college_id: 3, major: '汉语言文学', grade: 2022, status: '在读' },
    { id: 171, student_no: 'S20220046', name: '朱亮', gender: '男', college_id: 3, major: '汉语言文学', grade: 2022, status: '在读' },
    { id: 172, student_no: 'S20220047', name: '马文', gender: '男', college_id: 3, major: '汉语言文学', grade: 2022, status: '在读' },
    { id: 173, student_no: 'S20220048', name: '黄梅', gender: '女', college_id: 3, major: '汉语言文学', grade: 2022, status: '在读' },
    { id: 174, student_no: 'S20220049', name: '林波', gender: '男', college_id: 3, major: '汉语言文学', grade: 2022, status: '在读' },
    { id: 175, student_no: 'S20220050', name: '许佳', gender: '女', college_id: 3, major: '汉语言文学', grade: 2022, status: '在读' },
    { id: 176, student_no: 'S20220051', name: '何鹏', gender: '男', college_id: 3, major: '英语', grade: 2022, status: '在读' },
    { id: 177, student_no: 'S20220052', name: '谢莉', gender: '女', college_id: 3, major: '英语', grade: 2022, status: '在读' },
    { id: 178, student_no: 'S20220053', name: '罗勇', gender: '男', college_id: 3, major: '英语', grade: 2022, status: '在读' },
    { id: 179, student_no: 'S20220054', name: '高雪', gender: '女', college_id: 3, major: '英语', grade: 2022, status: '在读' },
    { id: 180, student_no: 'S20220055', name: '林涛', gender: '男', college_id: 3, major: '英语', grade: 2022, status: '在读' },
    { id: 181, student_no: 'S20230041', name: '张伟', gender: '男', college_id: 3, major: '汉语言文学', grade: 2023, status: '在读' },
    { id: 182, student_no: 'S20230042', name: '李娜', gender: '女', college_id: 3, major: '汉语言文学', grade: 2023, status: '在读' },
    { id: 183, student_no: 'S20230043', name: '王强', gender: '男', college_id: 3, major: '汉语言文学', grade: 2023, status: '在读' },
    { id: 184, student_no: 'S20230044', name: '赵敏', gender: '女', college_id: 3, major: '汉语言文学', grade: 2023, status: '在读' },
    { id: 185, student_no: 'S20230045', name: '陈娟', gender: '女', college_id: 3, major: '汉语言文学', grade: 2023, status: '在读' },
    { id: 186, student_no: 'S20230046', name: '刘军', gender: '男', college_id: 3, major: '汉语言文学', grade: 2023, status: '在读' },
    { id: 187, student_no: 'S20230047', name: '吴梅', gender: '女', college_id: 3, major: '汉语言文学', grade: 2023, status: '在读' },
    { id: 188, student_no: 'S20230048', name: '周峰', gender: '男', college_id: 3, major: '汉语言文学', grade: 2023, status: '在读' },
    { id: 189, student_no: 'S20230049', name: '徐燕', gender: '女', college_id: 3, major: '汉语言文学', grade: 2023, status: '在读' },
    { id: 190, student_no: 'S20230050', name: '孙杰', gender: '男', college_id: 3, major: '汉语言文学', grade: 2023, status: '在读' },
    { id: 191, student_no: 'S20230051', name: '朱琳', gender: '女', college_id: 3, major: '英语', grade: 2023, status: '在读' },
    { id: 192, student_no: 'S20230052', name: '马涛', gender: '男', college_id: 3, major: '英语', grade: 2023, status: '在读' },
    { id: 193, student_no: 'S20230053', name: '黄丽', gender: '女', college_id: 3, major: '英语', grade: 2023, status: '在读' },
    { id: 194, student_no: 'S20230054', name: '林峰', gender: '男', college_id: 3, major: '英语', grade: 2023, status: '在读' },
    { id: 195, student_no: 'S20230055', name: '许娟', gender: '女', college_id: 3, major: '英语', grade: 2023, status: '在读' },
    
    { id: 196, student_no: 'S20240031', name: '何强', gender: '男', college_id: 3, major: '汉语言文学', grade: 2024, status: '在读' },
    { id: 197, student_no: 'S20240032', name: '谢婷', gender: '女', college_id: 3, major: '汉语言文学', grade: 2024, status: '在读' },
    { id: 198, student_no: 'S20240033', name: '罗勇', gender: '男', college_id: 3, major: '汉语言文学', grade: 2024, status: '在读' },
    { id: 199, student_no: 'S20240034', name: '高雪', gender: '女', college_id: 3, major: '汉语言文学', grade: 2024, status: '在读' },
    { id: 200, student_no: 'S20240035', name: '林涛', gender: '男', college_id: 3, major: '汉语言文学', grade: 2024, status: '在读' },
    { id: 201, student_no: 'S20240036', name: '张静', gender: '女', college_id: 3, major: '汉语言文学', grade: 2024, status: '在读' },
    { id: 202, student_no: 'S20240037', name: '李强', gender: '男', college_id: 3, major: '汉语言文学', grade: 2024, status: '在读' },
    { id: 203, student_no: 'S20240038', name: '王敏', gender: '女', college_id: 3, major: '汉语言文学', grade: 2024, status: '在读' },
    { id: 204, student_no: 'S20240039', name: '刘磊', gender: '男', college_id: 3, major: '汉语言文学', grade: 2024, status: '在读' },
    { id: 205, student_no: 'S20240040', name: '陈浩', gender: '男', college_id: 3, major: '汉语言文学', grade: 2024, status: '在读' },
    { id: 206, student_no: 'S20240041', name: '赵丽', gender: '女', college_id: 3, major: '英语', grade: 2024, status: '在读' },
    { id: 207, student_no: 'S20240042', name: '吴勇', gender: '男', college_id: 3, major: '英语', grade: 2024, status: '在读' },
    { id: 208, student_no: 'S20240043', name: '周红', gender: '女', college_id: 3, major: '英语', grade: 2024, status: '在读' },
    { id: 209, student_no: 'S20240044', name: '徐涛', gender: '男', college_id: 3, major: '英语', grade: 2024, status: '在读' },
    { id: 210, student_no: 'S20240045', name: '孙雪', gender: '女', college_id: 3, major: '英语', grade: 2024, status: '在读' },
    
    // 理学院 (60人)
    { id: 211, student_no: 'S20210056', name: '韩数', gender: '男', college_id: 4, major: '数学与应用数学', grade: 2021, status: '在读' },
    { id: 212, student_no: 'S20210057', name: '杨理', gender: '女', college_id: 4, major: '数学与应用数学', grade: 2021, status: '在读' },
    { id: 213, student_no: 'S20210058', name: '朱物', gender: '男', college_id: 4, major: '数学与应用数学', grade: 2021, status: '在读' },
    { id: 214, student_no: 'S20210059', name: '秦化', gender: '女', college_id: 4, major: '数学与应用数学', grade: 2021, status: '在读' },
    { id: 215, student_no: 'S20210060', name: '何力', gender: '男', college_id: 4, major: '数学与应用数学', grade: 2021, status: '在读' },
    { id: 216, student_no: 'S20210061', name: '许雪', gender: '女', college_id: 4, major: '数学与应用数学', grade: 2021, status: '在读' },
    { id: 217, student_no: 'S20210062', name: '谢强', gender: '男', college_id: 4, major: '数学与应用数学', grade: 2021, status: '在读' },
    { id: 218, student_no: 'S20210063', name: '罗莉', gender: '女', college_id: 4, major: '数学与应用数学', grade: 2021, status: '在读' },
    { id: 219, student_no: 'S20210064', name: '高亮', gender: '男', college_id: 4, major: '数学与应用数学', grade: 2021, status: '在读' },
    { id: 220, student_no: 'S20210065', name: '林红', gender: '女', college_id: 4, major: '数学与应用数学', grade: 2021, status: '在读' },
    { id: 221, student_no: 'S20210066', name: '张伟', gender: '男', college_id: 4, major: '物理学', grade: 2021, status: '在读' },
    { id: 222, student_no: 'S20210067', name: '李娜', gender: '女', college_id: 4, major: '物理学', grade: 2021, status: '在读' },
    { id: 223, student_no: 'S20210068', name: '王强', gender: '男', college_id: 4, major: '物理学', grade: 2021, status: '在读' },
    { id: 224, student_no: 'S20210069', name: '赵敏', gender: '女', college_id: 4, major: '物理学', grade: 2021, status: '在读' },
    { id: 225, student_no: 'S20210070', name: '陈娟', gender: '女', college_id: 4, major: '物理学', grade: 2021, status: '在读' },
    
    { id: 226, student_no: 'S20220056', name: '刘军', gender: '男', college_id: 4, major: '数学与应用数学', grade: 2022, status: '在读' },
    { id: 227, student_no: 'S20220057', name: '吴梅', gender: '女', college_id: 4, major: '数学与应用数学', grade: 2022, status: '在读' },
    { id: 228, student_no: 'S20220058', name: '周峰', gender: '男', college_id: 4, major: '数学与应用数学', grade: 2022, status: '在读' },
    { id: 229, student_no: 'S20220059', name: '徐燕', gender: '女', college_id: 4, major: '数学与应用数学', grade: 2022, status: '在读' },
    { id: 230, student_no: 'S20220060', name: '孙杰', gender: '男', college_id: 4, major: '数学与应用数学', grade: 2022, status: '在读' },
    { id: 231, student_no: 'S20220061', name: '朱琳', gender: '女', college_id: 4, major: '数学与应用数学', grade: 2022, status: '在读' },
    { id: 232, student_no: 'S20220062', name: '马涛', gender: '男', college_id: 4, major: '数学与应用数学', grade: 2022, status: '在读' },
    { id: 233, student_no: 'S20220063', name: '黄丽', gender: '女', college_id: 4, major: '数学与应用数学', grade: 2022, status: '在读' },
    { id: 234, student_no: 'S20220064', name: '林峰', gender: '男', college_id: 4, major: '数学与应用数学', grade: 2022, status: '在读' },
    { id: 235, student_no: 'S20220065', name: '许娟', gender: '女', college_id: 4, major: '数学与应用数学', grade: 2022, status: '在读' },
    { id: 236, student_no: 'S20220066', name: '何强', gender: '男', college_id: 4, major: '物理学', grade: 2022, status: '在读' },
    { id: 237, student_no: 'S20220067', name: '谢婷', gender: '女', college_id: 4, major: '物理学', grade: 2022, status: '在读' },
    { id: 238, student_no: 'S20220068', name: '罗勇', gender: '男', college_id: 4, major: '物理学', grade: 2022, status: '在读' },
    { id: 239, student_no: 'S20220069', name: '高雪', gender: '女', college_id: 4, major: '物理学', grade: 2022, status: '在读' },
    { id: 240, student_no: 'S20220070', name: '林涛', gender: '男', college_id: 4, major: '物理学', grade: 2022, status: '在读' },
    
    { id: 241, student_no: 'S20230056', name: '张静', gender: '女', college_id: 4, major: '数学与应用数学', grade: 2023, status: '在读' },
    { id: 242, student_no: 'S20230057', name: '李强', gender: '男', college_id: 4, major: '数学与应用数学', grade: 2023, status: '在读' },
    { id: 243, student_no: 'S20230058', name: '王敏', gender: '女', college_id: 4, major: '数学与应用数学', grade: 2023, status: '在读' },
    { id: 244, student_no: 'S20230059', name: '刘磊', gender: '男', college_id: 4, major: '数学与应用数学', grade: 2023, status: '在读' },
    { id: 245, student_no: 'S20230060', name: '陈浩', gender: '男', college_id: 4, major: '数学与应用数学', grade: 2023, status: '在读' },
    { id: 246, student_no: 'S20230061', name: '赵丽', gender: '女', college_id: 4, major: '数学与应用数学', grade: 2023, status: '在读' },
    { id: 247, student_no: 'S20230062', name: '吴勇', gender: '男', college_id: 4, major: '数学与应用数学', grade: 2023, status: '在读' },
    { id: 248, student_no: 'S20230063', name: '周红', gender: '女', college_id: 4, major: '数学与应用数学', grade: 2023, status: '在读' },
    { id: 249, student_no: 'S20230064', name: '徐涛', gender: '男', college_id: 4, major: '数学与应用数学', grade: 2023, status: '在读' },
    { id: 250, student_no: 'S20230065', name: '孙雪', gender: '女', college_id: 4, major: '数学与应用数学', grade: 2023, status: '在读' },
    { id: 251, student_no: 'S20230066', name: '朱亮', gender: '男', college_id: 4, major: '物理学', grade: 2023, status: '在读' },
    { id: 252, student_no: 'S20230067', name: '马文', gender: '男', college_id: 4, major: '物理学', grade: 2023, status: '在读' },
    { id: 253, student_no: 'S20230068', name: '黄梅', gender: '女', college_id: 4, major: '物理学', grade: 2023, status: '在读' },
    { id: 254, student_no: 'S20230069', name: '林波', gender: '男', college_id: 4, major: '物理学', grade: 2023, status: '在读' },
    { id: 255, student_no: 'S20230070', name: '许佳', gender: '女', college_id: 4, major: '物理学', grade: 2023, status: '在读' },
    
    { id: 256, student_no: 'S20240046', name: '何鹏', gender: '男', college_id: 4, major: '数学与应用数学', grade: 2024, status: '在读' },
    { id: 257, student_no: 'S20240047', name: '谢莉', gender: '女', college_id: 4, major: '数学与应用数学', grade: 2024, status: '在读' },
    { id: 258, student_no: 'S20240048', name: '罗勇', gender: '男', college_id: 4, major: '数学与应用数学', grade: 2024, status: '在读' },
    { id: 259, student_no: 'S20240049', name: '高雪', gender: '女', college_id: 4, major: '数学与应用数学', grade: 2024, status: '在读' },
    { id: 260, student_no: 'S20240050', name: '林涛', gender: '男', college_id: 4, major: '数学与应用数学', grade: 2024, status: '在读' },
    { id: 261, student_no: 'S20240051', name: '张静', gender: '女', college_id: 4, major: '数学与应用数学', grade: 2024, status: '在读' },
    { id: 262, student_no: 'S20240052', name: '李强', gender: '男', college_id: 4, major: '数学与应用数学', grade: 2024, status: '在读' },
    { id: 263, student_no: 'S20240053', name: '王敏', gender: '女', college_id: 4, major: '数学与应用数学', grade: 2024, status: '在读' },
    { id: 264, student_no: 'S20240054', name: '刘磊', gender: '男', college_id: 4, major: '数学与应用数学', grade: 2024, status: '在读' },
    { id: 265, student_no: 'S20240055', name: '陈浩', gender: '男', college_id: 4, major: '数学与应用数学', grade: 2024, status: '在读' },
    { id: 266, student_no: 'S20240056', name: '赵丽', gender: '女', college_id: 4, major: '物理学', grade: 2024, status: '在读' },
    { id: 267, student_no: 'S20240057', name: '吴勇', gender: '男', college_id: 4, major: '物理学', grade: 2024, status: '在读' },
    { id: 268, student_no: 'S20240058', name: '周红', gender: '女', college_id: 4, major: '物理学', grade: 2024, status: '在读' },
    { id: 269, student_no: 'S20240059', name: '徐涛', gender: '男', college_id: 4, major: '物理学', grade: 2024, status: '在读' },
    { id: 270, student_no: 'S20240060', name: '孙雪', gender: '女', college_id: 4, major: '物理学', grade: 2024, status: '在读' },
    
    // 工学院 (60人)
    { id: 271, student_no: 'S20210071', name: '何机', gender: '男', college_id: 5, major: '机械工程', grade: 2021, status: '在读' },
    { id: 272, student_no: 'S20210072', name: '许电', gender: '女', college_id: 5, major: '机械工程', grade: 2021, status: '在读' },
    { id: 273, student_no: 'S20210073', name: '谢土', gender: '男', college_id: 5, major: '机械工程', grade: 2021, status: '在读' },
    { id: 274, student_no: 'S20210074', name: '罗木', gender: '女', college_id: 5, major: '机械工程', grade: 2021, status: '在读' },
    { id: 275, student_no: 'S20210075', name: '韩军', gender: '男', college_id: 5, major: '机械工程', grade: 2021, status: '在读' },
    { id: 276, student_no: 'S20210076', name: '杨娜', gender: '女', college_id: 5, major: '机械工程', grade: 2021, status: '在读' },
    { id: 277, student_no: 'S20210077', name: '朱涛', gender: '男', college_id: 5, major: '机械工程', grade: 2021, status: '在读' },
    { id: 278, student_no: 'S20210078', name: '秦丽', gender: '女', college_id: 5, major: '机械工程', grade: 2021, status: '在读' },
    { id: 279, student_no: 'S20210079', name: '何强', gender: '男', college_id: 5, major: '机械工程', grade: 2021, status: '在读' },
    { id: 280, student_no: 'S20210080', name: '许娟', gender: '女', college_id: 5, major: '机械工程', grade: 2021, status: '在读' },
    { id: 281, student_no: 'S20210081', name: '张伟', gender: '男', college_id: 5, major: '电气工程', grade: 2021, status: '在读' },
    { id: 282, student_no: 'S20210082', name: '李娜', gender: '女', college_id: 5, major: '电气工程', grade: 2021, status: '在读' },
    { id: 283, student_no: 'S20210083', name: '王强', gender: '男', college_id: 5, major: '电气工程', grade: 2021, status: '在读' },
    { id: 284, student_no: 'S20210084', name: '赵敏', gender: '女', college_id: 5, major: '电气工程', grade: 2021, status: '在读' },
    { id: 285, student_no: 'S20210085', name: '陈娟', gender: '女', college_id: 5, major: '电气工程', grade: 2021, status: '在读' },
    
    { id: 286, student_no: 'S20220071', name: '刘军', gender: '男', college_id: 5, major: '机械工程', grade: 2022, status: '在读' },
    { id: 287, student_no: 'S20220072', name: '吴梅', gender: '女', college_id: 5, major: '机械工程', grade: 2022, status: '在读' },
    { id: 288, student_no: 'S20220073', name: '周峰', gender: '男', college_id: 5, major: '机械工程', grade: 2022, status: '在读' },
    { id: 289, student_no: 'S20220074', name: '徐燕', gender: '女', college_id: 5, major: '机械工程', grade: 2022, status: '在读' },
    { id: 290, student_no: 'S20220075', name: '孙杰', gender: '男', college_id: 5, major: '机械工程', grade: 2022, status: '在读' },
    { id: 291, student_no: 'S20220076', name: '朱琳', gender: '女', college_id: 5, major: '机械工程', grade: 2022, status: '在读' },
    { id: 292, student_no: 'S20220077', name: '马涛', gender: '男', college_id: 5, major: '机械工程', grade: 2022, status: '在读' },
    { id: 293, student_no: 'S20220078', name: '黄丽', gender: '女', college_id: 5, major: '机械工程', grade: 2022, status: '在读' },
    { id: 294, student_no: 'S20220079', name: '林峰', gender: '男', college_id: 5, major: '机械工程', grade: 2022, status: '在读' },
    { id: 295, student_no: 'S20220080', name: '许娟', gender: '女', college_id: 5, major: '机械工程', grade: 2022, status: '在读' },
    { id: 296, student_no: 'S20220081', name: '何强', gender: '男', college_id: 5, major: '电气工程', grade: 2022, status: '在读' },
    { id: 297, student_no: 'S20220082', name: '谢婷', gender: '女', college_id: 5, major: '电气工程', grade: 2022, status: '在读' },
    { id: 298, student_no: 'S20220083', name: '罗勇', gender: '男', college_id: 5, major: '电气工程', grade: 2022, status: '在读' },
    { id: 299, student_no: 'S20220084', name: '高雪', gender: '女', college_id: 5, major: '电气工程', grade: 2022, status: '在读' },
    { id: 300, student_no: 'S20220085', name: '林涛', gender: '男', college_id: 5, major: '电气工程', grade: 2022, status: '在读' },
    
    { id: 301, student_no: 'S20230071', name: '张静', gender: '女', college_id: 5, major: '机械工程', grade: 2023, status: '在读' },
    { id: 302, student_no: 'S20230072', name: '李强', gender: '男', college_id: 5, major: '机械工程', grade: 2023, status: '在读' },
    { id: 303, student_no: 'S20230073', name: '王敏', gender: '女', college_id: 5, major: '机械工程', grade: 2023, status: '在读' },
    { id: 304, student_no: 'S20230074', name: '刘磊', gender: '男', college_id: 5, major: '机械工程', grade: 2023, status: '在读' },
    { id: 305, student_no: 'S20230075', name: '陈浩', gender: '男', college_id: 5, major: '机械工程', grade: 2023, status: '在读' },
    { id: 306, student_no: 'S20230076', name: '赵丽', gender: '女', college_id: 5, major: '机械工程', grade: 2023, status: '在读' },
    { id: 307, student_no: 'S20230077', name: '吴勇', gender: '男', college_id: 5, major: '机械工程', grade: 2023, status: '在读' },
    { id: 308, student_no: 'S20230078', name: '周红', gender: '女', college_id: 5, major: '机械工程', grade: 2023, status: '在读' },
    { id: 309, student_no: 'S20230079', name: '徐涛', gender: '男', college_id: 5, major: '机械工程', grade: 2023, status: '在读' },
    { id: 310, student_no: 'S20230080', name: '孙雪', gender: '女', college_id: 5, major: '机械工程', grade: 2023, status: '在读' },
    { id: 311, student_no: 'S20230081', name: '朱亮', gender: '男', college_id: 5, major: '电气工程', grade: 2023, status: '在读' },
    { id: 312, student_no: 'S20230082', name: '马文', gender: '男', college_id: 5, major: '电气工程', grade: 2023, status: '在读' },
    { id: 313, student_no: 'S20230083', name: '黄梅', gender: '女', college_id: 5, major: '电气工程', grade: 2023, status: '在读' },
    { id: 314, student_no: 'S20230084', name: '林波', gender: '男', college_id: 5, major: '电气工程', grade: 2023, status: '在读' },
    { id: 315, student_no: 'S20230085', name: '许佳', gender: '女', college_id: 5, major: '电气工程', grade: 2023, status: '在读' },
    
    { id: 316, student_no: 'S20240061', name: '何鹏', gender: '男', college_id: 5, major: '机械工程', grade: 2024, status: '在读' },
    { id: 317, student_no: 'S20240062', name: '谢莉', gender: '女', college_id: 5, major: '机械工程', grade: 2024, status: '在读' },
    { id: 318, student_no: 'S20240063', name: '罗勇', gender: '男', college_id: 5, major: '机械工程', grade: 2024, status: '在读' },
    { id: 319, student_no: 'S20240064', name: '高雪', gender: '女', college_id: 5, major: '机械工程', grade: 2024, status: '在读' },
    { id: 320, student_no: 'S20240065', name: '林涛', gender: '男', college_id: 5, major: '机械工程', grade: 2024, status: '在读' },
    { id: 321, student_no: 'S20240066', name: '张静', gender: '女', college_id: 5, major: '机械工程', grade: 2024, status: '在读' },
    { id: 322, student_no: 'S20240067', name: '李强', gender: '男', college_id: 5, major: '机械工程', grade: 2024, status: '在读' },
    { id: 323, student_no: 'S20240068', name: '王敏', gender: '女', college_id: 5, major: '机械工程', grade: 2024, status: '在读' },
    { id: 324, student_no: 'S20240069', name: '刘磊', gender: '男', college_id: 5, major: '机械工程', grade: 2024, status: '在读' },
    { id: 325, student_no: 'S20240070', name: '陈浩', gender: '男', college_id: 5, major: '机械工程', grade: 2024, status: '在读' },
    { id: 326, student_no: 'S20240071', name: '赵丽', gender: '女', college_id: 5, major: '电气工程', grade: 2024, status: '在读' },
    { id: 327, student_no: 'S20240072', name: '吴勇', gender: '男', college_id: 5, major: '电气工程', grade: 2024, status: '在读' },
    { id: 328, student_no: 'S20240073', name: '周红', gender: '女', college_id: 5, major: '电气工程', grade: 2024, status: '在读' },
    { id: 329, student_no: 'S20240074', name: '徐涛', gender: '男', college_id: 5, major: '电气工程', grade: 2024, status: '在读' },
    { id: 330, student_no: 'S20240075', name: '孙雪', gender: '女', college_id: 5, major: '电气工程', grade: 2024, status: '在读' },
    
    // 医学院 (50人)
    { id: 331, student_no: 'S20210086', name: '高临', gender: '男', college_id: 6, major: '临床医学', grade: 2021, status: '在读' },
    { id: 332, student_no: 'S20210087', name: '林护', gender: '女', college_id: 6, major: '临床医学', grade: 2021, status: '在读' },
    { id: 333, student_no: 'S20210088', name: '黄药', gender: '男', college_id: 6, major: '临床医学', grade: 2021, status: '在读' },
    { id: 334, student_no: 'S20210089', name: '徐影', gender: '女', college_id: 6, major: '临床医学', grade: 2021, status: '在读' },
    { id: 335, student_no: 'S20210090', name: '马涛', gender: '男', college_id: 6, major: '临床医学', grade: 2021, status: '在读' },
    { id: 336, student_no: 'S20210091', name: '孙丽', gender: '女', college_id: 6, major: '临床医学', grade: 2021, status: '在读' },
    { id: 337, student_no: 'S20210092', name: '赵明', gender: '男', college_id: 6, major: '临床医学', grade: 2021, status: '在读' },
    { id: 338, student_no: 'S20210093', name: '陈静', gender: '女', college_id: 6, major: '临床医学', grade: 2021, status: '在读' },
    { id: 339, student_no: 'S20210094', name: '刘伟', gender: '男', college_id: 6, major: '临床医学', grade: 2021, status: '在读' },
    { id: 340, student_no: 'S20210095', name: '吴敏', gender: '女', college_id: 6, major: '临床医学', grade: 2021, status: '在读' },
    { id: 341, student_no: 'S20210096', name: '周磊', gender: '男', college_id: 6, major: '护理学', grade: 2021, status: '在读' },
    { id: 342, student_no: 'S20210097', name: '徐浩', gender: '男', college_id: 6, major: '护理学', grade: 2021, status: '在读' },
    { id: 343, student_no: 'S20210098', name: '孙丽', gender: '女', college_id: 6, major: '护理学', grade: 2021, status: '在读' },
    { id: 344, student_no: 'S20210099', name: '朱勇', gender: '男', college_id: 6, major: '护理学', grade: 2021, status: '在读' },
    { id: 345, student_no: 'S20210100', name: '马红', gender: '女', college_id: 6, major: '护理学', grade: 2021, status: '在读' },
    { id: 346, student_no: 'S20220086', name: '黄涛', gender: '男', college_id: 6, major: '临床医学', grade: 2022, status: '在读' },
    { id: 347, student_no: 'S20220087', name: '林雪', gender: '女', college_id: 6, major: '临床医学', grade: 2022, status: '在读' },
    { id: 348, student_no: 'S20220088', name: '许亮', gender: '男', college_id: 6, major: '临床医学', grade: 2022, status: '在读' },
    { id: 349, student_no: 'S20220089', name: '何文', gender: '男', college_id: 6, major: '临床医学', grade: 2022, status: '在读' },
    { id: 350, student_no: 'S20220090', name: '郑梅', gender: '女', college_id: 6, major: '临床医学', grade: 2022, status: '在读' },
    { id: 351, student_no: 'S20220091', name: '杨波', gender: '男', college_id: 6, major: '临床医学', grade: 2022, status: '在读' },
    { id: 352, student_no: 'S20220092', name: '罗佳', gender: '女', college_id: 6, major: '临床医学', grade: 2022, status: '在读' },
    { id: 353, student_no: 'S20220093', name: '高鹏', gender: '男', college_id: 6, major: '临床医学', grade: 2022, status: '在读' },
    { id: 354, student_no: 'S20220094', name: '张伟', gender: '男', college_id: 6, major: '临床医学', grade: 2022, status: '在读' },
    { id: 355, student_no: 'S20220095', name: '李娜', gender: '女', college_id: 6, major: '临床医学', grade: 2022, status: '在读' },
    { id: 356, student_no: 'S20220096', name: '王强', gender: '男', college_id: 6, major: '护理学', grade: 2022, status: '在读' },
    { id: 357, student_no: 'S20220097', name: '赵敏', gender: '女', college_id: 6, major: '护理学', grade: 2022, status: '在读' },
    { id: 358, student_no: 'S20220098', name: '陈娟', gender: '女', college_id: 6, major: '护理学', grade: 2022, status: '在读' },
    { id: 359, student_no: 'S20220099', name: '刘军', gender: '男', college_id: 6, major: '护理学', grade: 2022, status: '在读' },
    { id: 360, student_no: 'S20220100', name: '吴梅', gender: '女', college_id: 6, major: '护理学', grade: 2022, status: '在读' },
    { id: 364, student_no: 'S20230089', name: '朱琳', gender: '女', college_id: 6, major: '临床医学', grade: 2023, status: '在读' },
    { id: 365, student_no: 'S20230090', name: '马涛', gender: '男', college_id: 6, major: '临床医学', grade: 2023, status: '在读' },
    { id: 366, student_no: 'S20230091', name: '黄丽', gender: '女', college_id: 6, major: '临床医学', grade: 2023, status: '在读' },
    { id: 367, student_no: 'S20230092', name: '林峰', gender: '男', college_id: 6, major: '临床医学', grade: 2023, status: '在读' },
    { id: 368, student_no: 'S20230093', name: '许娟', gender: '女', college_id: 6, major: '临床医学', grade: 2023, status: '在读' },
    { id: 369, student_no: 'S20230094', name: '何强', gender: '男', college_id: 6, major: '临床医学', grade: 2023, status: '在读' },
    { id: 370, student_no: 'S20230095', name: '谢婷', gender: '女', college_id: 6, major: '临床医学', grade: 2023, status: '在读' },
    { id: 371, student_no: 'S20230096', name: '罗勇', gender: '男', college_id: 6, major: '护理学', grade: 2023, status: '在读' },
    { id: 372, student_no: 'S20230097', name: '高雪', gender: '女', college_id: 6, major: '护理学', grade: 2023, status: '在读' },
    { id: 373, student_no: 'S20230098', name: '林涛', gender: '男', college_id: 6, major: '护理学', grade: 2023, status: '在读' },
    { id: 374, student_no: 'S20230099', name: '张静', gender: '女', college_id: 6, major: '护理学', grade: 2023, status: '在读' },
    { id: 375, student_no: 'S20230100', name: '李强', gender: '男', college_id: 6, major: '护理学', grade: 2023, status: '在读' },
    
    { id: 376, student_no: 'S20240076', name: '王敏', gender: '女', college_id: 6, major: '临床医学', grade: 2024, status: '在读' },
    { id: 377, student_no: 'S20240077', name: '刘磊', gender: '男', college_id: 6, major: '临床医学', grade: 2024, status: '在读' },
    { id: 378, student_no: 'S20240078', name: '陈浩', gender: '男', college_id: 6, major: '临床医学', grade: 2024, status: '在读' },
    { id: 379, student_no: 'S20240079', name: '赵丽', gender: '女', college_id: 6, major: '临床医学', grade: 2024, status: '在读' },
    { id: 380, student_no: 'S20240080', name: '吴勇', gender: '男', college_id: 6, major: '临床医学', grade: 2024, status: '在读' },
    { id: 381, student_no: 'S20240081', name: '周红', gender: '女', college_id: 6, major: '临床医学', grade: 2024, status: '在读' },
    { id: 382, student_no: 'S20240082', name: '徐涛', gender: '男', college_id: 6, major: '临床医学', grade: 2024, status: '在读' },
    { id: 383, student_no: 'S20240083', name: '孙雪', gender: '女', college_id: 6, major: '临床医学', grade: 2024, status: '在读' },
    { id: 384, student_no: 'S20240084', name: '朱亮', gender: '男', college_id: 6, major: '临床医学', grade: 2024, status: '在读' },
    { id: 385, student_no: 'S20240085', name: '马文', gender: '男', college_id: 6, major: '临床医学', grade: 2024, status: '在读' },
    { id: 386, student_no: 'S20240086', name: '黄梅', gender: '女', college_id: 6, major: '护理学', grade: 2024, status: '在读' },
    { id: 387, student_no: 'S20240087', name: '林波', gender: '男', college_id: 6, major: '护理学', grade: 2024, status: '在读' },
    { id: 388, student_no: 'S20240088', name: '许佳', gender: '女', college_id: 6, major: '护理学', grade: 2024, status: '在读' },
    { id: 389, student_no: 'S20240089', name: '何鹏', gender: '男', college_id: 6, major: '护理学', grade: 2024, status: '在读' },
    { id: 390, student_no: 'S20240090', name: '谢莉', gender: '女', college_id: 6, major: '护理学', grade: 2024, status: '在读' },
    
    // 法学院 (40人)
    { id: 391, student_no: 'S20210101', name: '马法', gender: '男', college_id: 7, major: '法学', grade: 2021, status: '在读' },
    { id: 392, student_no: 'S20210102', name: '陈社', gender: '女', college_id: 7, major: '法学', grade: 2021, status: '在读' },
    { id: 393, student_no: 'S20210103', name: '刘政', gender: '男', college_id: 7, major: '法学', grade: 2021, status: '在读' },
    { id: 394, student_no: 'S20210104', name: '王治', gender: '女', college_id: 7, major: '法学', grade: 2021, status: '在读' },
    { id: 395, student_no: 'S20210105', name: '赵法', gender: '男', college_id: 7, major: '法学', grade: 2021, status: '在读' },
    { id: 396, student_no: 'S20210106', name: '吴社', gender: '女', college_id: 7, major: '法学', grade: 2021, status: '在读' },
    { id: 397, student_no: 'S20210107', name: '周政', gender: '男', college_id: 7, major: '法学', grade: 2021, status: '在读' },
    { id: 398, student_no: 'S20210108', name: '徐治', gender: '女', college_id: 7, major: '法学', grade: 2021, status: '在读' },
    { id: 399, student_no: 'S20210109', name: '孙法', gender: '男', college_id: 7, major: '法学', grade: 2021, status: '在读' },
    { id: 400, student_no: 'S20210110', name: '朱社', gender: '女', college_id: 7, major: '法学', grade: 2021, status: '在读' },
    { id: 401, student_no: 'S20210111', name: '马文', gender: '男', college_id: 7, major: '社会工作', grade: 2021, status: '在读' },
    { id: 402, student_no: 'S20210112', name: '黄梅', gender: '女', college_id: 7, major: '社会工作', grade: 2021, status: '在读' },
    { id: 403, student_no: 'S20210113', name: '林波', gender: '男', college_id: 7, major: '社会工作', grade: 2021, status: '在读' },
    { id: 404, student_no: 'S20210114', name: '许佳', gender: '女', college_id: 7, major: '社会工作', grade: 2021, status: '在读' },
    { id: 405, student_no: 'S20210115', name: '何鹏', gender: '男', college_id: 7, major: '社会工作', grade: 2021, status: '在读' },
    
    { id: 406, student_no: 'S20220101', name: '谢莉', gender: '女', college_id: 7, major: '法学', grade: 2022, status: '在读' },
    { id: 407, student_no: 'S20220102', name: '罗勇', gender: '男', college_id: 7, major: '法学', grade: 2022, status: '在读' },
    { id: 408, student_no: 'S20220103', name: '高雪', gender: '女', college_id: 7, major: '法学', grade: 2022, status: '在读' },
    { id: 409, student_no: 'S20220104', name: '林涛', gender: '男', college_id: 7, major: '法学', grade: 2022, status: '在读' },
    { id: 410, student_no: 'S20220105', name: '张静', gender: '女', college_id: 7, major: '法学', grade: 2022, status: '在读' },
    { id: 411, student_no: 'S20220106', name: '李强', gender: '男', college_id: 7, major: '法学', grade: 2022, status: '在读' },
    { id: 412, student_no: 'S20220107', name: '王敏', gender: '女', college_id: 7, major: '法学', grade: 2022, status: '在读' },
    { id: 413, student_no: 'S20220108', name: '刘磊', gender: '男', college_id: 7, major: '法学', grade: 2022, status: '在读' },
    { id: 414, student_no: 'S20220109', name: '陈浩', gender: '男', college_id: 7, major: '法学', grade: 2022, status: '在读' },
    { id: 415, student_no: 'S20220110', name: '赵丽', gender: '女', college_id: 7, major: '法学', grade: 2022, status: '在读' },
    { id: 416, student_no: 'S20220111', name: '吴勇', gender: '男', college_id: 7, major: '社会工作', grade: 2022, status: '在读' },
    { id: 417, student_no: 'S20220112', name: '周红', gender: '女', college_id: 7, major: '社会工作', grade: 2022, status: '在读' },
    { id: 418, student_no: 'S20220113', name: '徐涛', gender: '男', college_id: 7, major: '社会工作', grade: 2022, status: '在读' },
    { id: 419, student_no: 'S20220114', name: '孙雪', gender: '女', college_id: 7, major: '社会工作', grade: 2022, status: '在读' },
    { id: 420, student_no: 'S20220115', name: '朱亮', gender: '男', college_id: 7, major: '社会工作', grade: 2022, status: '在读' },
    
    { id: 421, student_no: 'S20230101', name: '马文', gender: '男', college_id: 7, major: '法学', grade: 2023, status: '在读' },
    { id: 422, student_no: 'S20230102', name: '黄梅', gender: '女', college_id: 7, major: '法学', grade: 2023, status: '在读' },
    { id: 423, student_no: 'S20230103', name: '林波', gender: '男', college_id: 7, major: '法学', grade: 2023, status: '在读' },
    { id: 424, student_no: 'S20230104', name: '许佳', gender: '女', college_id: 7, major: '法学', grade: 2023, status: '在读' },
    { id: 425, student_no: 'S20230105', name: '何鹏', gender: '男', college_id: 7, major: '法学', grade: 2023, status: '在读' },
    { id: 426, student_no: 'S20230106', name: '谢莉', gender: '女', college_id: 7, major: '法学', grade: 2023, status: '在读' },
    { id: 427, student_no: 'S20230107', name: '罗勇', gender: '男', college_id: 7, major: '法学', grade: 2023, status: '在读' },
    { id: 428, student_no: 'S20230108', name: '高雪', gender: '女', college_id: 7, major: '法学', grade: 2023, status: '在读' },
    { id: 429, student_no: 'S20230109', name: '林涛', gender: '男', college_id: 7, major: '法学', grade: 2023, status: '在读' },
    { id: 430, student_no: 'S20230110', name: '张静', gender: '女', college_id: 7, major: '法学', grade: 2023, status: '在读' },
    { id: 431, student_no: 'S20230111', name: '李强', gender: '男', college_id: 7, major: '社会工作', grade: 2023, status: '在读' },
    { id: 432, student_no: 'S20230112', name: '王敏', gender: '女', college_id: 7, major: '社会工作', grade: 2023, status: '在读' },
    { id: 433, student_no: 'S20230113', name: '刘磊', gender: '男', college_id: 7, major: '社会工作', grade: 2023, status: '在读' },
    { id: 434, student_no: 'S20230114', name: '陈浩', gender: '男', college_id: 7, major: '社会工作', grade: 2023, status: '在读' },
    { id: 435, student_no: 'S20230115', name: '赵丽', gender: '女', college_id: 7, major: '社会工作', grade: 2023, status: '在读' },
    
    { id: 436, student_no: 'S20240091', name: '吴勇', gender: '男', college_id: 7, major: '法学', grade: 2024, status: '在读' },
    { id: 437, student_no: 'S20240092', name: '周红', gender: '女', college_id: 7, major: '法学', grade: 2024, status: '在读' },
    { id: 438, student_no: 'S20240093', name: '徐涛', gender: '男', college_id: 7, major: '法学', grade: 2024, status: '在读' },
    { id: 439, student_no: 'S20240094', name: '孙雪', gender: '女', college_id: 7, major: '法学', grade: 2024, status: '在读' },
    { id: 440, student_no: 'S20240095', name: '朱亮', gender: '男', college_id: 7, major: '法学', grade: 2024, status: '在读' },
    
    // 艺术学院 (40人)
    { id: 441, student_no: 'S20210116', name: '郑音', gender: '男', college_id: 8, major: '音乐学', grade: 2021, status: '在读' },
    { id: 442, student_no: 'S20210117', name: '冯美', gender: '女', college_id: 8, major: '音乐学', grade: 2021, status: '在读' },
    { id: 443, student_no: 'S20210118', name: '韩设', gender: '男', college_id: 8, major: '音乐学', grade: 2021, status: '在读' },
    { id: 444, student_no: 'S20210119', name: '杨舞', gender: '女', college_id: 8, major: '音乐学', grade: 2021, status: '在读' },
    { id: 445, student_no: 'S20210120', name: '朱涛', gender: '男', college_id: 8, major: '音乐学', grade: 2021, status: '在读' },
    { id: 446, student_no: 'S20210121', name: '秦丽', gender: '女', college_id: 8, major: '音乐学', grade: 2021, status: '在读' },
    { id: 447, student_no: 'S20210122', name: '何勇', gender: '男', college_id: 8, major: '音乐学', grade: 2021, status: '在读' },
    { id: 448, student_no: 'S20210123', name: '许婷', gender: '女', college_id: 8, major: '音乐学', grade: 2021, status: '在读' },
    { id: 449, student_no: 'S20210124', name: '谢强', gender: '男', college_id: 8, major: '音乐学', grade: 2021, status: '在读' },
    { id: 450, student_no: 'S20210125', name: '罗莉', gender: '女', college_id: 8, major: '音乐学', grade: 2021, status: '在读' },
    { id: 451, student_no: 'S20210126', name: '张伟', gender: '男', college_id: 8, major: '美术学', grade: 2021, status: '在读' },
    { id: 452, student_no: 'S20210127', name: '李娜', gender: '女', college_id: 8, major: '美术学', grade: 2021, status: '在读' },
    { id: 453, student_no: 'S20210128', name: '王强', gender: '男', college_id: 8, major: '美术学', grade: 2021, status: '在读' },
    { id: 454, student_no: 'S20210129', name: '赵敏', gender: '女', college_id: 8, major: '美术学', grade: 2021, status: '在读' },
    { id: 455, student_no: 'S20210130', name: '陈娟', gender: '女', college_id: 8, major: '美术学', grade: 2021, status: '在读' },
    
    { id: 456, student_no: 'S20220116', name: '刘军', gender: '男', college_id: 8, major: '音乐学', grade: 2022, status: '在读' },
    { id: 457, student_no: 'S20220117', name: '吴梅', gender: '女', college_id: 8, major: '音乐学', grade: 2022, status: '在读' },
    { id: 458, student_no: 'S20220118', name: '周峰', gender: '男', college_id: 8, major: '音乐学', grade: 2022, status: '在读' },
    { id: 459, student_no: 'S20220119', name: '徐燕', gender: '女', college_id: 8, major: '音乐学', grade: 2022, status: '在读' },
    { id: 460, student_no: 'S20220120', name: '孙杰', gender: '男', college_id: 8, major: '音乐学', grade: 2022, status: '在读' },
    { id: 461, student_no: 'S20220121', name: '朱琳', gender: '女', college_id: 8, major: '音乐学', grade: 2022, status: '在读' },
    { id: 462, student_no: 'S20220122', name: '马涛', gender: '男', college_id: 8, major: '音乐学', grade: 2022, status: '在读' },
    { id: 463, student_no: 'S20220123', name: '黄丽', gender: '女', college_id: 8, major: '音乐学', grade: 2022, status: '在读' },
    { id: 464, student_no: 'S20220124', name: '林峰', gender: '男', college_id: 8, major: '音乐学', grade: 2022, status: '在读' },
    { id: 465, student_no: 'S20220125', name: '许娟', gender: '女', college_id: 8, major: '音乐学', grade: 2022, status: '在读' },
    { id: 466, student_no: 'S20220126', name: '何强', gender: '男', college_id: 8, major: '美术学', grade: 2022, status: '在读' },
    { id: 467, student_no: 'S20220127', name: '谢婷', gender: '女', college_id: 8, major: '美术学', grade: 2022, status: '在读' },
    { id: 468, student_no: 'S20220128', name: '罗勇', gender: '男', college_id: 8, major: '美术学', grade: 2022, status: '在读' },
    { id: 469, student_no: 'S20220129', name: '高雪', gender: '女', college_id: 8, major: '美术学', grade: 2022, status: '在读' },
    { id: 470, student_no: 'S20220130', name: '林涛', gender: '男', college_id: 8, major: '美术学', grade: 2022, status: '在读' },
    
    { id: 471, student_no: 'S20230116', name: '张静', gender: '女', college_id: 8, major: '音乐学', grade: 2023, status: '在读' },
    { id: 472, student_no: 'S20230117', name: '李强', gender: '男', college_id: 8, major: '音乐学', grade: 2023, status: '在读' },
    { id: 473, student_no: 'S20230118', name: '王敏', gender: '女', college_id: 8, major: '音乐学', grade: 2023, status: '在读' },
    { id: 474, student_no: 'S20230119', name: '刘磊', gender: '男', college_id: 8, major: '音乐学', grade: 2023, status: '在读' },
    { id: 475, student_no: 'S20230120', name: '陈浩', gender: '男', college_id: 8, major: '音乐学', grade: 2023, status: '在读' },
    { id: 476, student_no: 'S20230121', name: '赵丽', gender: '女', college_id: 8, major: '音乐学', grade: 2023, status: '在读' },
    { id: 477, student_no: 'S20230122', name: '吴勇', gender: '男', college_id: 8, major: '音乐学', grade: 2023, status: '在读' },
    { id: 478, student_no: 'S20230123', name: '周红', gender: '女', college_id: 8, major: '音乐学', grade: 2023, status: '在读' },
    { id: 479, student_no: 'S20230124', name: '徐涛', gender: '男', college_id: 8, major: '音乐学', grade: 2023, status: '在读' },
    { id: 480, student_no: 'S20230125', name: '孙雪', gender: '女', college_id: 8, major: '音乐学', grade: 2023, status: '在读' },
    { id: 481, student_no: 'S20230126', name: '朱亮', gender: '男', college_id: 8, major: '美术学', grade: 2023, status: '在读' },
    { id: 482, student_no: 'S20230127', name: '马文', gender: '男', college_id: 8, major: '美术学', grade: 2023, status: '在读' },
    { id: 483, student_no: 'S20230128', name: '黄梅', gender: '女', college_id: 8, major: '美术学', grade: 2023, status: '在读' },
    { id: 484, student_no: 'S20230129', name: '林波', gender: '男', college_id: 8, major: '美术学', grade: 2023, status: '在读' },
    { id: 485, student_no: 'S20230130', name: '许佳', gender: '女', college_id: 8, major: '美术学', grade: 2023, status: '在读' },
    
    { id: 486, student_no: 'S20240096', name: '何鹏', gender: '男', college_id: 8, major: '音乐学', grade: 2024, status: '在读' },
    { id: 487, student_no: 'S20240097', name: '谢莉', gender: '女', college_id: 8, major: '音乐学', grade: 2024, status: '在读' },
    { id: 488, student_no: 'S20240098', name: '罗勇', gender: '男', college_id: 8, major: '音乐学', grade: 2024, status: '在读' },
    { id: 489, student_no: 'S20240099', name: '高雪', gender: '女', college_id: 8, major: '音乐学', grade: 2024, status: '在读' },
    { id: 490, student_no: 'S20240100', name: '林涛', gender: '男', college_id: 8, major: '音乐学', grade: 2024, status: '在读' },
    
    // 体育学院 (30人)
    { id: 491, student_no: 'S20210131', name: '朱体', gender: '男', college_id: 9, major: '体育教育', grade: 2021, status: '在读' },
    { id: 492, student_no: 'S20210132', name: '秦运', gender: '女', college_id: 9, major: '体育教育', grade: 2021, status: '在读' },
    { id: 493, student_no: 'S20210133', name: '何社', gender: '男', college_id: 9, major: '体育教育', grade: 2021, status: '在读' },
    { id: 494, student_no: 'S20210134', name: '许体', gender: '女', college_id: 9, major: '体育教育', grade: 2021, status: '在读' },
    { id: 495, student_no: 'S20210135', name: '韩勇', gender: '男', college_id: 9, major: '体育教育', grade: 2021, status: '在读' },
    { id: 496, student_no: 'S20210136', name: '杨雪', gender: '女', college_id: 9, major: '体育教育', grade: 2021, status: '在读' },
    { id: 497, student_no: 'S20210137', name: '刘涛', gender: '男', college_id: 9, major: '体育教育', grade: 2021, status: '在读' },
    { id: 498, student_no: 'S20210138', name: '林涛', gender: '男', college_id: 9, major: '体育教育', grade: 2021, status: '在读' },
    { id: 499, student_no: 'S20210139', name: '张静', gender: '女', college_id: 9, major: '体育教育', grade: 2021, status: '在读' },
    { id: 500, student_no: 'S20210140', name: '李强', gender: '男', college_id: 9, major: '体育教育', grade: 2021, status: '在读' },
    { id: 501, student_no: 'S20210141', name: '王敏', gender: '女', college_id: 9, major: '运动训练', grade: 2021, status: '在读' },
    { id: 502, student_no: 'S20210142', name: '刘磊', gender: '男', college_id: 9, major: '运动训练', grade: 2021, status: '在读' },
    { id: 503, student_no: 'S20210143', name: '陈浩', gender: '男', college_id: 9, major: '运动训练', grade: 2021, status: '在读' },
    { id: 504, student_no: 'S20210144', name: '赵丽', gender: '女', college_id: 9, major: '运动训练', grade: 2021, status: '在读' },
    { id: 505, student_no: 'S20210145', name: '吴勇', gender: '男', college_id: 9, major: '运动训练', grade: 2021, status: '在读' },
    
    { id: 506, student_no: 'S20220131', name: '周红', gender: '女', college_id: 9, major: '体育教育', grade: 2022, status: '在读' },
    { id: 507, student_no: 'S20220132', name: '徐涛', gender: '男', college_id: 9, major: '体育教育', grade: 2022, status: '在读' },
    { id: 508, student_no: 'S20220133', name: '孙雪', gender: '女', college_id: 9, major: '体育教育', grade: 2022, status: '在读' },
    { id: 509, student_no: 'S20220134', name: '朱亮', gender: '男', college_id: 9, major: '体育教育', grade: 2022, status: '在读' },
    { id: 510, student_no: 'S20220135', name: '马文', gender: '男', college_id: 9, major: '体育教育', grade: 2022, status: '在读' },
    { id: 511, student_no: 'S20220136', name: '黄梅', gender: '女', college_id: 9, major: '体育教育', grade: 2022, status: '在读' },
    { id: 512, student_no: 'S20220137', name: '林波', gender: '男', college_id: 9, major: '体育教育', grade: 2022, status: '在读' },
    { id: 513, student_no: 'S20220138', name: '许佳', gender: '女', college_id: 9, major: '体育教育', grade: 2022, status: '在读' },
    { id: 514, student_no: 'S20220139', name: '何鹏', gender: '男', college_id: 9, major: '体育教育', grade: 2022, status: '在读' },
    { id: 515, student_no: 'S20220140', name: '谢莉', gender: '女', college_id: 9, major: '体育教育', grade: 2022, status: '在读' },
    { id: 516, student_no: 'S20220141', name: '罗勇', gender: '男', college_id: 9, major: '运动训练', grade: 2022, status: '在读' },
    { id: 517, student_no: 'S20220142', name: '高雪', gender: '女', college_id: 9, major: '运动训练', grade: 2022, status: '在读' },
    { id: 518, student_no: 'S20220143', name: '林涛', gender: '男', college_id: 9, major: '运动训练', grade: 2022, status: '在读' },
    { id: 519, student_no: 'S20220144', name: '张静', gender: '女', college_id: 9, major: '运动训练', grade: 2022, status: '在读' },
    { id: 520, student_no: 'S20220145', name: '李强', gender: '男', college_id: 9, major: '运动训练', grade: 2022, status: '在读' },
    { id: 521, student_no: 'S20230131', name: '王敏', gender: '女', college_id: 9, major: '体育教育', grade: 2023, status: '在读' },
    { id: 522, student_no: 'S20230132', name: '刘磊', gender: '男', college_id: 9, major: '体育教育', grade: 2023, status: '在读' },
    { id: 523, student_no: 'S20230133', name: '陈浩', gender: '男', college_id: 9, major: '体育教育', grade: 2023, status: '在读' },
    { id: 524, student_no: 'S20230134', name: '赵丽', gender: '女', college_id: 9, major: '体育教育', grade: 2023, status: '在读' },
    { id: 525, student_no: 'S20230135', name: '吴勇', gender: '男', college_id: 9, major: '体育教育', grade: 2023, status: '在读' },
    { id: 526, student_no: 'S20230136', name: '周红', gender: '女', college_id: 9, major: '体育教育', grade: 2023, status: '在读' },
    { id: 527, student_no: 'S20230137', name: '徐涛', gender: '男', college_id: 9, major: '体育教育', grade: 2023, status: '在读' },
    { id: 528, student_no: 'S20230138', name: '孙雪', gender: '女', college_id: 9, major: '体育教育', grade: 2023, status: '在读' },
    { id: 529, student_no: 'S20230139', name: '朱亮', gender: '男', college_id: 9, major: '体育教育', grade: 2023, status: '在读' },
    { id: 530, student_no: 'S20230140', name: '马文', gender: '男', college_id: 9, major: '体育教育', grade: 2023, status: '在读' },
    { id: 531, student_no: 'S20230141', name: '黄梅', gender: '女', college_id: 9, major: '运动训练', grade: 2023, status: '在读' },
    { id: 532, student_no: 'S20230142', name: '林波', gender: '男', college_id: 9, major: '运动训练', grade: 2023, status: '在读' },
    { id: 533, student_no: 'S20230143', name: '许佳', gender: '女', college_id: 9, major: '运动训练', grade: 2023, status: '在读' },
    { id: 534, student_no: 'S20230144', name: '何鹏', gender: '男', college_id: 9, major: '运动训练', grade: 2023, status: '在读' },
    { id: 535, student_no: 'S20230145', name: '谢莉', gender: '女', college_id: 9, major: '运动训练', grade: 2023, status: '在读' },
    
    { id: 536, student_no: 'S20240101', name: '罗勇', gender: '男', college_id: 9, major: '体育教育', grade: 2024, status: '在读' },
    { id: 537, student_no: 'S20240102', name: '高雪', gender: '女', college_id: 9, major: '体育教育', grade: 2024, status: '在读' },
    { id: 538, student_no: 'S20240103', name: '林涛', gender: '男', college_id: 9, major: '体育教育', grade: 2024, status: '在读' },
    { id: 539, student_no: 'S20240104', name: '张静', gender: '女', college_id: 9, major: '体育教育', grade: 2024, status: '在读' },
    { id: 540, student_no: 'S20240105', name: '李强', gender: '男', college_id: 9, major: '体育教育', grade: 2024, status: '在读' },
    // 2025级学生数据 - 第一批（计算机学院和文学院）
    { id: 541, student_no: 'S20250001', name: '张明', gender: '男', college_id: 1, major: '计算机科学与技术', grade: 2025, status: '在读' },
    { id: 542, student_no: 'S20250002', name: '李娜', gender: '女', college_id: 1, major: '计算机科学与技术', grade: 2025, status: '在读' },
    { id: 543, student_no: 'S20250003', name: '王强', gender: '男', college_id: 1, major: '计算机科学与技术', grade: 2025, status: '在读' },
    { id: 544, student_no: 'S20250004', name: '刘丽', gender: '女', college_id: 1, major: '计算机科学与技术', grade: 2025, status: '在读' },
    { id: 545, student_no: 'S20250005', name: '陈浩', gender: '男', college_id: 1, major: '计算机科学与技术', grade: 2025, status: '在读' },
    { id: 546, student_no: 'S20250006', name: '赵雪', gender: '女', college_id: 1, major: '软件工程', grade: 2025, status: '在读' },
    { id: 547, student_no: 'S20250007', name: '吴勇', gender: '男', college_id: 1, major: '软件工程', grade: 2025, status: '在读' },
    { id: 548, student_no: 'S20250008', name: '周红', gender: '女', college_id: 1, major: '软件工程', grade: 2025, status: '在读' },
    { id: 549, student_no: 'S20250009', name: '徐涛', gender: '男', college_id: 1, major: '软件工程', grade: 2025, status: '在读' },
    { id: 550, student_no: 'S20250010', name: '孙静', gender: '女', college_id: 1, major: '软件工程', grade: 2025, status: '在读' },
    { id: 551, student_no: 'S20250011', name: '马超', gender: '男', college_id: 1, major: '网络工程', grade: 2025, status: '在读' },
    { id: 552, student_no: 'S20250012', name: '朱琳', gender: '女', college_id: 1, major: '网络工程', grade: 2025, status: '在读' },
    { id: 553, student_no: 'S20250013', name: '胡军', gender: '男', college_id: 1, major: '网络工程', grade: 2025, status: '在读' },
    { id: 554, student_no: 'S20250014', name: '郭敏', gender: '女', college_id: 1, major: '网络工程', grade: 2025, status: '在读' },
    { id: 555, student_no: 'S20250015', name: '何伟', gender: '男', college_id: 1, major: '网络工程', grade: 2025, status: '在读' },
    { id: 556, student_no: 'S20250016', name: '罗芳', gender: '女', college_id: 2, major: '汉语言文学', grade: 2025, status: '在读' },
    { id: 557, student_no: 'S20250017', name: '高强', gender: '男', college_id: 2, major: '汉语言文学', grade: 2025, status: '在读' },
    { id: 558, student_no: 'S20250018', name: '林雪', gender: '女', college_id: 2, major: '汉语言文学', grade: 2025, status: '在读' },
    { id: 559, student_no: 'S20250019', name: '张涛', gender: '男', college_id: 2, major: '汉语言文学', grade: 2025, status: '在读' },
    { id: 560, student_no: 'S20250020', name: '李静', gender: '女', college_id: 2, major: '汉语言文学', grade: 2025, status: '在读' },
    { id: 561, student_no: 'S20250021', name: '王磊', gender: '男', college_id: 2, major: '新闻学', grade: 2025, status: '在读' },
    { id: 562, student_no: 'S20250022', name: '刘丽', gender: '女', college_id: 2, major: '新闻学', grade: 2025, status: '在读' },
    { id: 563, student_no: 'S20250023', name: '陈浩', gender: '男', college_id: 2, major: '新闻学', grade: 2025, status: '在读' },
    { id: 564, student_no: 'S20250024', name: '赵雪', gender: '女', college_id: 2, major: '新闻学', grade: 2025, status: '在读' },
    { id: 565, student_no: 'S20250025', name: '吴勇', gender: '男', college_id: 2, major: '新闻学', grade: 2025, status: '在读' },
    
    // 2025级学生数据 - 第二批（经济学院和理学院）
    { id: 566, student_no: 'S20250026', name: '周涛', gender: '男', college_id: 3, major: '经济学', grade: 2025, status: '在读' },
    { id: 567, student_no: 'S20250027', name: '徐静', gender: '女', college_id: 3, major: '经济学', grade: 2025, status: '在读' },
    { id: 568, student_no: 'S20250028', name: '孙伟', gender: '男', college_id: 3, major: '经济学', grade: 2025, status: '在读' },
    { id: 569, student_no: 'S20250029', name: '马丽', gender: '女', college_id: 3, major: '经济学', grade: 2025, status: '在读' },
    { id: 570, student_no: 'S20250030', name: '朱军', gender: '男', college_id: 3, major: '经济学', grade: 2025, status: '在读' },
    { id: 571, student_no: 'S20250031', name: '胡敏', gender: '女', college_id: 3, major: '金融学', grade: 2025, status: '在读' },
    { id: 572, student_no: 'S20250032', name: '郭强', gender: '男', college_id: 3, major: '金融学', grade: 2025, status: '在读' },
    { id: 573, student_no: 'S20250033', name: '何雪', gender: '女', college_id: 3, major: '金融学', grade: 2025, status: '在读' },
    { id: 574, student_no: 'S20250034', name: '罗勇', gender: '男', college_id: 3, major: '金融学', grade: 2025, status: '在读' },
    { id: 575, student_no: 'S20250035', name: '高丽', gender: '女', college_id: 3, major: '金融学', grade: 2025, status: '在读' },
    { id: 576, student_no: 'S20250036', name: '林涛', gender: '男', college_id: 3, major: '国际经济与贸易', grade: 2025, status: '在读' },
    { id: 577, student_no: 'S20250037', name: '张雪', gender: '女', college_id: 3, major: '国际经济与贸易', grade: 2025, status: '在读' },
    { id: 578, student_no: 'S20250038', name: '李军', gender: '男', college_id: 3, major: '国际经济与贸易', grade: 2025, status: '在读' },
    { id: 579, student_no: 'S20250039', name: '王敏', gender: '女', college_id: 3, major: '国际经济与贸易', grade: 2025, status: '在读' },
    { id: 580, student_no: 'S20250040', name: '刘强', gender: '男', college_id: 3, major: '国际经济与贸易', grade: 2025, status: '在读' },
    { id: 581, student_no: 'S20250041', name: '陈丽', gender: '女', college_id: 4, major: '数学与应用数学', grade: 2025, status: '在读' },
    { id: 582, student_no: 'S20250042', name: '赵军', gender: '男', college_id: 4, major: '数学与应用数学', grade: 2025, status: '在读' },
    { id: 583, student_no: 'S20250043', name: '吴雪', gender: '女', college_id: 4, major: '数学与应用数学', grade: 2025, status: '在读' },
    { id: 584, student_no: 'S20250044', name: '周涛', gender: '男', college_id: 4, major: '数学与应用数学', grade: 2025, status: '在读' },
    { id: 585, student_no: 'S20250045', name: '徐静', gender: '女', college_id: 4, major: '数学与应用数学', grade: 2025, status: '在读' },
    { id: 586, student_no: 'S20250046', name: '孙伟', gender: '男', college_id: 4, major: '物理学', grade: 2025, status: '在读' },
    { id: 587, student_no: 'S20250047', name: '马丽', gender: '女', college_id: 4, major: '物理学', grade: 2025, status: '在读' },
    { id: 588, student_no: 'S20250048', name: '朱军', gender: '男', college_id: 4, major: '物理学', grade: 2025, status: '在读' },
    { id: 589, student_no: 'S20250049', name: '胡敏', gender: '女', college_id: 4, major: '物理学', grade: 2025, status: '在读' },
    { id: 590, student_no: 'S20250050', name: '郭强', gender: '男', college_id: 4, major: '物理学', grade: 2025, status: '在读' },
    
    // 2025级学生数据 - 第三批（工学院和医学院）
    { id: 591, student_no: 'S20250051', name: '何丽', gender: '女', college_id: 5, major: '机械工程', grade: 2025, status: '在读' },
    { id: 592, student_no: 'S20250052', name: '罗军', gender: '男', college_id: 5, major: '机械工程', grade: 2025, status: '在读' },
    { id: 593, student_no: 'S20250053', name: '高雪', gender: '女', college_id: 5, major: '机械工程', grade: 2025, status: '在读' },
    { id: 594, student_no: 'S20250054', name: '林涛', gender: '男', college_id: 5, major: '机械工程', grade: 2025, status: '在读' },
    { id: 595, student_no: 'S20250055', name: '张静', gender: '女', college_id: 5, major: '机械工程', grade: 2025, status: '在读' },
    { id: 596, student_no: 'S20250056', name: '李强', gender: '男', college_id: 5, major: '电气工程', grade: 2025, status: '在读' },
    { id: 597, student_no: 'S20250057', name: '王敏', gender: '女', college_id: 5, major: '电气工程', grade: 2025, status: '在读' },
    { id: 598, student_no: 'S20250058', name: '刘磊', gender: '男', college_id: 5, major: '电气工程', grade: 2025, status: '在读' },
    { id: 599, student_no: 'S20250059', name: '陈浩', gender: '男', college_id: 5, major: '电气工程', grade: 2025, status: '在读' },
    { id: 600, student_no: 'S20250060', name: '赵丽', gender: '女', college_id: 5, major: '电气工程', grade: 2025, status: '在读' },
    { id: 601, student_no: 'S20250061', name: '吴勇', gender: '男', college_id: 5, major: '土木工程', grade: 2025, status: '在读' },
    { id: 602, student_no: 'S20250062', name: '周红', gender: '女', college_id: 5, major: '土木工程', grade: 2025, status: '在读' },
    { id: 603, student_no: 'S20250063', name: '徐涛', gender: '男', college_id: 5, major: '土木工程', grade: 2025, status: '在读' },
    { id: 604, student_no: 'S20250064', name: '孙静', gender: '女', college_id: 5, major: '土木工程', grade: 2025, status: '在读' },
    { id: 605, student_no: 'S20250065', name: '马超', gender: '男', college_id: 5, major: '土木工程', grade: 2025, status: '在读' },
    { id: 606, student_no: 'S20250066', name: '朱琳', gender: '女', college_id: 6, major: '临床医学', grade: 2025, status: '在读' },
    { id: 607, student_no: 'S20250067', name: '胡军', gender: '男', college_id: 6, major: '临床医学', grade: 2025, status: '在读' },
    { id: 608, student_no: 'S20250068', name: '郭敏', gender: '女', college_id: 6, major: '临床医学', grade: 2025, status: '在读' },
    { id: 609, student_no: 'S20250069', name: '何伟', gender: '男', college_id: 6, major: '临床医学', grade: 2025, status: '在读' },
    { id: 610, student_no: 'S20250070', name: '罗芳', gender: '女', college_id: 6, major: '临床医学', grade: 2025, status: '在读' },
    { id: 611, student_no: 'S20250071', name: '高强', gender: '男', college_id: 6, major: '口腔医学', grade: 2025, status: '在读' },
    { id: 612, student_no: 'S20250072', name: '林雪', gender: '女', college_id: 6, major: '口腔医学', grade: 2025, status: '在读' },
    { id: 613, student_no: 'S20250073', name: '张涛', gender: '男', college_id: 6, major: '口腔医学', grade: 2025, status: '在读' },
    { id: 614, student_no: 'S20250074', name: '李静', gender: '女', college_id: 6, major: '口腔医学', grade: 2025, status: '在读' },
    { id: 615, student_no: 'S20250075', name: '王磊', gender: '男', college_id: 6, major: '口腔医学', grade: 2025, status: '在读' },
    
    // 2025级学生数据 - 第四批（法学院、艺术学院、体育学院）
    { id: 616, student_no: 'S20250076', name: '刘丽', gender: '女', college_id: 7, major: '法学', grade: 2025, status: '在读' },
    { id: 617, student_no: 'S20250077', name: '陈浩', gender: '男', college_id: 7, major: '法学', grade: 2025, status: '在读' },
    { id: 618, student_no: 'S20250078', name: '赵雪', gender: '女', college_id: 7, major: '法学', grade: 2025, status: '在读' },
    { id: 619, student_no: 'S20250079', name: '吴勇', gender: '男', college_id: 7, major: '法学', grade: 2025, status: '在读' },
    { id: 620, student_no: 'S20250080', name: '周红', gender: '女', college_id: 7, major: '法学', grade: 2025, status: '在读' },
    { id: 621, student_no: 'S20250081', name: '徐涛', gender: '男', college_id: 7, major: '政治学与行政学', grade: 2025, status: '在读' },
    { id: 622, student_no: 'S20250082', name: '孙静', gender: '女', college_id: 7, major: '政治学与行政学', grade: 2025, status: '在读' },
    { id: 623, student_no: 'S20250083', name: '马超', gender: '男', college_id: 7, major: '政治学与行政学', grade: 2025, status: '在读' },
    { id: 624, student_no: 'S20250084', name: '朱琳', gender: '女', college_id: 7, major: '政治学与行政学', grade: 2025, status: '在读' },
    { id: 625, student_no: 'S20250085', name: '胡军', gender: '男', college_id: 7, major: '政治学与行政学', grade: 2025, status: '在读' },
    { id: 626, student_no: 'S20250086', name: '郭敏', gender: '女', college_id: 8, major: '音乐学', grade: 2025, status: '在读' },
    { id: 627, student_no: 'S20250087', name: '何伟', gender: '男', college_id: 8, major: '音乐学', grade: 2025, status: '在读' },
    { id: 628, student_no: 'S20250088', name: '罗芳', gender: '女', college_id: 8, major: '音乐学', grade: 2025, status: '在读' },
    { id: 629, student_no: 'S20250089', name: '高强', gender: '男', college_id: 8, major: '音乐学', grade: 2025, status: '在读' },
    { id: 630, student_no: 'S20250090', name: '林雪', gender: '女', college_id: 8, major: '音乐学', grade: 2025, status: '在读' },
    { id: 631, student_no: 'S20250091', name: '张涛', gender: '男', college_id: 8, major: '美术学', grade: 2025, status: '在读' },
    { id: 632, student_no: 'S20250092', name: '李静', gender: '女', college_id: 8, major: '美术学', grade: 2025, status: '在读' },
    { id: 633, student_no: 'S20250093', name: '王磊', gender: '男', college_id: 8, major: '美术学', grade: 2025, status: '在读' },
    { id: 634, student_no: 'S20250094', name: '刘丽', gender: '女', college_id: 8, major: '美术学', grade: 2025, status: '在读' },
    { id: 635, student_no: 'S20250095', name: '陈浩', gender: '男', college_id: 8, major: '美术学', grade: 2025, status: '在读' },
    { id: 636, student_no: 'S20250096', name: '赵雪', gender: '女', college_id: 9, major: '体育教育', grade: 2025, status: '在读' },
    { id: 637, student_no: 'S20250097', name: '吴勇', gender: '男', college_id: 9, major: '体育教育', grade: 2025, status: '在读' },
    { id: 638, student_no: 'S20250098', name: '周红', gender: '女', college_id: 9, major: '体育教育', grade: 2025, status: '在读' },
    { id: 639, student_no: 'S20250099', name: '徐涛', gender: '男', college_id: 9, major: '体育教育', grade: 2025, status: '在读' },
    { id: 640, student_no: 'S20250100', name: '孙静', gender: '女', college_id: 9, major: '体育教育', grade: 2025, status: '在读' },
    { id: 641, student_no: 'S20250101', name: '马超', gender: '男', college_id: 9, major: '运动训练', grade: 2025, status: '在读' },
    { id: 642, student_no: 'S20250102', name: '朱琳', gender: '女', college_id: 9, major: '运动训练', grade: 2025, status: '在读' },
    { id: 643, student_no: 'S20250103', name: '胡军', gender: '男', college_id: 9, major: '运动训练', grade: 2025, status: '在读' },
    { id: 644, student_no: 'S20250104', name: '郭敏', gender: '女', college_id: 9, major: '运动训练', grade: 2025, status: '在读' },
    { id: 645, student_no: 'S20250105', name: '何伟', gender: '男', college_id: 9, major: '运动训练', grade: 2025, status: '在读' }
  ],
  
  // 课程数据 (34门课程)
  courses: [
    // 计算机学院课程 - 与教师关联
    { id: 1, course_code: 'CS001', course_name: '数据结构', college_id: 1, credits: 4.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 1, semester: '2025-2' },
    { id: 2, course_code: 'CS002', course_name: '操作系统', college_id: 1, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 2, semester: '2025-2' },
    { id: 3, course_code: 'CS003', course_name: '数据库原理', college_id: 1, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 3, semester: '2025-2' },
    { id: 4, course_code: 'CS004', course_name: '计算机网络', college_id: 1, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 4, semester: '2025-2' },
    { id: 5, course_code: 'CS005', course_name: '软件工程', college_id: 1, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 5, semester: '2025-2' },
    { id: 6, course_code: 'CS006', course_name: '人工智能导论', college_id: 1, credits: 2.0, course_type: 'elective', delivery_mode: '线上课', teacher_id: 6, semester: '2025-2' },
    { id: 7, course_code: 'CS007', course_name: '机器学习', college_id: 1, credits: 3.0, course_type: 'elective', delivery_mode: '线上课', teacher_id: 7, semester: '2025-2' },
    { id: 8, course_code: 'CS008', course_name: '算法设计与分析', college_id: 1, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 8, semester: '2025-2' },
    { id: 9, course_code: 'CS009', course_name: '计算机组成原理', college_id: 1, credits: 4.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 9, semester: '2025-2' },
    { id: 10, course_code: 'CS010', course_name: '编译原理', college_id: 1, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 10, semester: '2025-2' },
    
    // 为T001教师添加更多课程（teacher_id: 1）
    { id: 43, course_code: 'CS011', course_name: '算法导论', college_id: 1, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 1, semester: '2025-2' },
    { id: 44, course_code: 'CS012', course_name: '程序设计基础', college_id: 1, credits: 4.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 1, semester: '2025-2' },
    { id: 45, course_code: 'CS013', course_name: '高级数据结构', college_id: 1, credits: 3.0, course_type: 'elective', delivery_mode: '线下课', teacher_id: 1, semester: '2025-2' },
    { id: 46, course_code: 'CS014', course_name: '算法竞赛', college_id: 1, credits: 2.0, course_type: 'elective', delivery_mode: '线下课', teacher_id: 1, semester: '2025-2' },
    { id: 47, course_code: 'CS015', course_name: '数据结构实验', college_id: 1, credits: 1.0, course_type: 'practical', delivery_mode: '线下课', teacher_id: 1, semester: '2025-2' },
    
    // 经济管理学院课程
    { id: 11, course_code: 'EM001', course_name: '微观经济学', college_id: 3, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 39, semester: '2025-2' },
    { id: 12, course_code: 'EM002', course_name: '宏观经济学', college_id: 3, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 40, semester: '2025-2' },
    { id: 13, course_code: 'EM003', course_name: '管理学原理', college_id: 3, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 41, semester: '2025-2' },
    { id: 14, course_code: 'EM004', course_name: '会计学原理', college_id: 3, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 42, semester: '2025-2' },
    { id: 15, course_code: 'EM005', course_name: '市场营销学', college_id: 3, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 43, semester: '2025-2' },
    { id: 16, course_code: 'EM006', course_name: '金融学', college_id: 3, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 44, semester: '2025-2' },
    
    // 文学院课程
    { id: 17, course_code: 'LA001', course_name: '中国古代文学', college_id: 2, credits: 4.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 21, semester: '2025-2' },
    { id: 18, course_code: 'LA002', course_name: '中国现代文学', college_id: 2, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 22, semester: '2025-2' },
    { id: 19, course_code: 'LA003', course_name: '外国文学', college_id: 2, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 23, semester: '2025-2' },
    { id: 20, course_code: 'LA004', course_name: '文学理论', college_id: 2, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 24, semester: '2025-2' },
    { id: 21, course_code: 'LA005', course_name: '英语精读', college_id: 2, credits: 4.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 25, semester: '2025-2' },
    
    // 理学院课程
    { id: 22, course_code: 'SC001', course_name: '高等数学', college_id: 4, credits: 5.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 51, semester: '2025-2' },
    { id: 23, course_code: 'SC002', course_name: '线性代数', college_id: 4, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 52, semester: '2025-2' },
    { id: 24, course_code: 'SC003', course_name: '概率论与数理统计', college_id: 4, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 53, semester: '2025-2' },
    { id: 25, course_code: 'SC004', course_name: '离散数学', college_id: 4, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 54, semester: '2025-2' },
    
    // 工学院课程
    { id: 26, course_code: 'EN001', course_name: '机械设计基础', college_id: 5, credits: 4.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 63, semester: '2025-2' },
    { id: 27, course_code: 'EN002', course_name: '电路分析', college_id: 5, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 64, semester: '2025-2' },
    { id: 28, course_code: 'EN003', course_name: '材料力学', college_id: 5, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 65, semester: '2025-2' },
    { id: 29, course_code: 'EN004', course_name: '工程制图', college_id: 5, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 66, semester: '2025-2' },
    { id: 30, course_code: 'EN005', course_name: '热力学', college_id: 5, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 67, semester: '2025-2' },
    // 医学院课程
    { id: 31, course_code: 'MD001', course_name: '人体解剖学', college_id: 6, credits: 4.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 75, semester: '2025-2' },
    { id: 32, course_code: 'MD002', course_name: '生理学', college_id: 6, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 76, semester: '2025-2' },
    { id: 33, course_code: 'MD003', course_name: '病理学', college_id: 6, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 77, semester: '2025-2' },
    
    // 法学院课程
    { id: 34, course_code: 'LAW001', course_name: '法理学', college_id: 7, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 87, semester: '2025-2' },
    { id: 35, course_code: 'LAW002', course_name: '宪法学', college_id: 7, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 88, semester: '2025-2' },
    { id: 36, course_code: 'LAW003', course_name: '民法学', college_id: 7, credits: 4.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 89, semester: '2025-2' },
    
    // 艺术学院课程
    { id: 37, course_code: 'ART001', course_name: '素描基础', college_id: 8, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 99, semester: '2025-2' },
    { id: 38, course_code: 'ART002', course_name: '色彩学', college_id: 8, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 100, semester: '2025-2' },
    { id: 39, course_code: 'ART003', course_name: '艺术史', college_id: 8, credits: 2.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 101, semester: '2025-2' },
    
    // 体育学院课程
    { id: 40, course_code: 'PE001', course_name: '体育概论', college_id: 9, credits: 2.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 111, semester: '2025-2' },
    { id: 41, course_code: 'PE002', course_name: '运动生理学', college_id: 9, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 112, semester: '2025-2' },
    { id: 42, course_code: 'PE003', course_name: '运动训练学', college_id: 9, credits: 3.0, course_type: 'required', delivery_mode: '线下课', teacher_id: 113, semester: '2025-2' }
  ],
  // 用户账号数据 (为每个学生和老师创建登录账号)
  users: [
    // 管理员账号
    { id: 1, username: 'admin', password: 'admin123', role: 'admin', name: '系统管理员' },
    
    // 教师账号 (基于教师数据生成)
    { id: 2, username: 'T001', password: '123456', role: 'teacher', name: '张教授', teacher_id: 1 },
    { id: 3, username: 'T002', password: '123456', role: 'teacher', name: '李老师', teacher_id: 2 },
    { id: 4, username: 'T003', password: '123456', role: 'teacher', name: '王老师', teacher_id: 3 },
    
    // 简单测试账号
    { id: 1001, username: '2021001', password: '123456', role: 'student', name: '测试学生1' },
    { id: 1002, username: '2021002', password: '123456', role: 'student', name: '测试学生2' },
    { id: 1003, username: '2021003', password: '123456', role: 'student', name: '测试学生3' },
    { id: 5, username: 'T004', password: '123456', role: 'teacher', name: '刘老师', teacher_id: 4 },
    { id: 6, username: 'T005', password: '123456', role: 'teacher', name: '陈教授', teacher_id: 5 },
    { id: 7, username: 'T006', password: '123456', role: 'teacher', name: '赵老师', teacher_id: 6 },
    { id: 8, username: 'T007', password: '123456', role: 'teacher', name: '孙老师', teacher_id: 7 },
    { id: 9, username: 'T008', password: '123456', role: 'teacher', name: '周老师', teacher_id: 8 },
    { id: 10, username: 'T009', password: '123456', role: 'teacher', name: '吴老师', teacher_id: 9 },
    { id: 11, username: 'T010', password: '123456', role: 'teacher', name: '郑老师', teacher_id: 10 },
    { id: 12, username: 'T011', password: '123456', role: 'teacher', name: '冯老师', teacher_id: 11 },
    { id: 13, username: 'T012', password: '123456', role: 'teacher', name: '韩老师', teacher_id: 12 },
    { id: 14, username: 'T013', password: '123456', role: 'teacher', name: '杨老师', teacher_id: 13 },
    { id: 15, username: 'T014', password: '123456', role: 'teacher', name: '朱老师', teacher_id: 14 },
    { id: 16, username: 'T015', password: '123456', role: 'teacher', name: '秦老师', teacher_id: 15 },
    { id: 17, username: 'T016', password: '123456', role: 'teacher', name: '何老师', teacher_id: 16 },
    { id: 18, username: 'T017', password: '123456', role: 'teacher', name: '谢老师', teacher_id: 17 },
    { id: 19, username: 'T018', password: '123456', role: 'teacher', name: '罗老师', teacher_id: 18 },
    { id: 20, username: 'T019', password: '123456', role: 'teacher', name: '高老师', teacher_id: 19 },
    { id: 21, username: 'T020', password: '123456', role: 'teacher', name: '林老师', teacher_id: 20 },
    { id: 22, username: 'T021', password: '123456', role: 'teacher', name: '陈教授', teacher_id: 21 },
    { id: 23, username: 'T022', password: '123456', role: 'teacher', name: '赵老师', teacher_id: 22 },
    { id: 24, username: 'T023', password: '123456', role: 'teacher', name: '孙老师', teacher_id: 23 },
    { id: 25, username: 'T024', password: '123456', role: 'teacher', name: '李老师', teacher_id: 24 },
    { id: 26, username: 'T025', password: '123456', role: 'teacher', name: '王老师', teacher_id: 25 },
    { id: 27, username: 'T026', password: '123456', role: 'teacher', name: '刘老师', teacher_id: 26 },
    { id: 28, username: 'T027', password: '123456', role: 'teacher', name: '周老师', teacher_id: 27 },
    { id: 29, username: 'T028', password: '123456', role: 'teacher', name: '吴老师', teacher_id: 28 },
    { id: 30, username: 'T029', password: '123456', role: 'teacher', name: '郑老师', teacher_id: 29 },
    { id: 31, username: 'T030', password: '123456', role: 'teacher', name: '冯老师', teacher_id: 30 },
    { id: 32, username: 'T031', password: '123456', role: 'teacher', name: '韩老师', teacher_id: 31 },
    { id: 33, username: 'T032', password: '123456', role: 'teacher', name: '杨老师', teacher_id: 32 },
    { id: 34, username: 'T033', password: '123456', role: 'teacher', name: '朱老师', teacher_id: 33 },
    { id: 35, username: 'T034', password: '123456', role: 'teacher', name: '秦老师', teacher_id: 34 },
    { id: 36, username: 'T035', password: '123456', role: 'teacher', name: '何老师', teacher_id: 35 },
    { id: 37, username: 'T036', password: '123456', role: 'teacher', name: '谢老师', teacher_id: 36 },
    { id: 38, username: 'T037', password: '123456', role: 'teacher', name: '罗老师', teacher_id: 37 },
    { id: 39, username: 'T038', password: '123456', role: 'teacher', name: '高老师', teacher_id: 38 },
    { id: 40, username: 'T039', password: '123456', role: 'teacher', name: '林老师', teacher_id: 39 },
    { id: 41, username: 'T040', password: '123456', role: 'teacher', name: '陈老师', teacher_id: 40 },
    { id: 42, username: 'T041', password: '123456', role: 'teacher', name: '赵老师', teacher_id: 41 },
    { id: 43, username: 'T042', password: '123456', role: 'teacher', name: '孙老师', teacher_id: 42 },
    { id: 44, username: 'T043', password: '123456', role: 'teacher', name: '李老师', teacher_id: 43 },
    { id: 45, username: 'T044', password: '123456', role: 'teacher', name: '王老师', teacher_id: 44 },
    { id: 46, username: 'T045', password: '123456', role: 'teacher', name: '刘老师', teacher_id: 45 },
    { id: 47, username: 'T046', password: '123456', role: 'teacher', name: '周老师', teacher_id: 46 },
    { id: 48, username: 'T047', password: '123456', role: 'teacher', name: '吴老师', teacher_id: 47 },
    { id: 49, username: 'T048', password: '123456', role: 'teacher', name: '郑老师', teacher_id: 48 },
    { id: 50, username: 'T049', password: '123456', role: 'teacher', name: '冯老师', teacher_id: 49 },
    { id: 51, username: 'T050', password: '123456', role: 'teacher', name: '韩老师', teacher_id: 50 },
    { id: 52, username: 'T051', password: '123456', role: 'teacher', name: '杨老师', teacher_id: 51 },
    { id: 53, username: 'T052', password: '123456', role: 'teacher', name: '朱老师', teacher_id: 52 },
    { id: 54, username: 'T053', password: '123456', role: 'teacher', name: '秦老师', teacher_id: 53 },
    { id: 55, username: 'T054', password: '123456', role: 'teacher', name: '何老师', teacher_id: 54 },
    { id: 56, username: 'T055', password: '123456', role: 'teacher', name: '谢老师', teacher_id: 55 },
    { id: 57, username: 'T056', password: '123456', role: 'teacher', name: '罗老师', teacher_id: 56 },
    { id: 58, username: 'T057', password: '123456', role: 'teacher', name: '高老师', teacher_id: 57 },
    { id: 59, username: 'T058', password: '123456', role: 'teacher', name: '林老师', teacher_id: 58 },
    { id: 60, username: 'T059', password: '123456', role: 'teacher', name: '陈老师', teacher_id: 59 },
    { id: 61, username: 'T060', password: '123456', role: 'teacher', name: '赵老师', teacher_id: 60 },
    { id: 62, username: 'T061', password: '123456', role: 'teacher', name: '孙老师', teacher_id: 61 },
    { id: 63, username: 'T062', password: '123456', role: 'teacher', name: '李老师', teacher_id: 62 },
    { id: 64, username: 'T063', password: '123456', role: 'teacher', name: '王老师', teacher_id: 63 },
    { id: 65, username: 'T064', password: '123456', role: 'teacher', name: '刘老师', teacher_id: 64 },
    { id: 66, username: 'T065', password: '123456', role: 'teacher', name: '周老师', teacher_id: 65 },
    { id: 67, username: 'T066', password: '123456', role: 'teacher', name: '吴老师', teacher_id: 66 },
    { id: 68, username: 'T067', password: '123456', role: 'teacher', name: '郑老师', teacher_id: 67 },
    { id: 69, username: 'T068', password: '123456', role: 'teacher', name: '冯老师', teacher_id: 68 },
    { id: 70, username: 'T069', password: '123456', role: 'teacher', name: '韩老师', teacher_id: 69 },
    { id: 71, username: 'T070', password: '123456', role: 'teacher', name: '杨老师', teacher_id: 70 },
    { id: 72, username: 'T071', password: '123456', role: 'teacher', name: '朱老师', teacher_id: 71 },
    { id: 73, username: 'T072', password: '123456', role: 'teacher', name: '秦老师', teacher_id: 72 },
    { id: 74, username: 'T073', password: '123456', role: 'teacher', name: '何老师', teacher_id: 73 },
    { id: 75, username: 'T074', password: '123456', role: 'teacher', name: '谢老师', teacher_id: 74 },
    { id: 76, username: 'T075', password: '123456', role: 'teacher', name: '罗老师', teacher_id: 75 },
    { id: 77, username: 'T076', password: '123456', role: 'teacher', name: '高老师', teacher_id: 76 },
    { id: 78, username: 'T077', password: '123456', role: 'teacher', name: '林老师', teacher_id: 77 },
    { id: 79, username: 'T078', password: '123456', role: 'teacher', name: '陈老师', teacher_id: 78 },
    { id: 80, username: 'T079', password: '123456', role: 'teacher', name: '赵老师', teacher_id: 79 },
    { id: 81, username: 'T080', password: '123456', role: 'teacher', name: '孙老师', teacher_id: 80 },
    { id: 82, username: 'T081', password: '123456', role: 'teacher', name: '李老师', teacher_id: 81 },
    { id: 83, username: 'T082', password: '123456', role: 'teacher', name: '王老师', teacher_id: 82 },
    { id: 84, username: 'T083', password: '123456', role: 'teacher', name: '刘老师', teacher_id: 83 },
    { id: 85, username: 'T084', password: '123456', role: 'teacher', name: '周老师', teacher_id: 84 },
    { id: 86, username: 'T085', password: '123456', role: 'teacher', name: '吴老师', teacher_id: 85 },
    { id: 87, username: 'T086', password: '123456', role: 'teacher', name: '郑老师', teacher_id: 86 },
    { id: 88, username: 'T087', password: '123456', role: 'teacher', name: '冯老师', teacher_id: 87 },
    { id: 89, username: 'T088', password: '123456', role: 'teacher', name: '韩老师', teacher_id: 88 },
    { id: 90, username: 'T089', password: '123456', role: 'teacher', name: '杨老师', teacher_id: 89 },
    { id: 91, username: 'T090', password: '123456', role: 'teacher', name: '朱老师', teacher_id: 90 },
    { id: 92, username: 'T091', password: '123456', role: 'teacher', name: '秦老师', teacher_id: 91 },
    { id: 93, username: 'T092', password: '123456', role: 'teacher', name: '何老师', teacher_id: 92 },
    { id: 94, username: 'T093', password: '123456', role: 'teacher', name: '谢老师', teacher_id: 93 },
    { id: 95, username: 'T094', password: '123456', role: 'teacher', name: '罗老师', teacher_id: 94 },
    { id: 96, username: 'T095', password: '123456', role: 'teacher', name: '高老师', teacher_id: 95 },
    { id: 97, username: 'T096', password: '123456', role: 'teacher', name: '林老师', teacher_id: 96 },
    { id: 98, username: 'T097', password: '123456', role: 'teacher', name: '陈老师', teacher_id: 97 },
    { id: 99, username: 'T098', password: '123456', role: 'teacher', name: '赵老师', teacher_id: 98 },
    { id: 100, username: 'T099', password: '123456', role: 'teacher', name: '孙老师', teacher_id: 99 },
    { id: 101, username: 'T100', password: '123456', role: 'teacher', name: '李老师', teacher_id: 100 },
    { id: 102, username: 'T101', password: '123456', role: 'teacher', name: '王老师', teacher_id: 101 },
    { id: 103, username: 'T102', password: '123456', role: 'teacher', name: '刘老师', teacher_id: 102 },
    { id: 104, username: 'T103', password: '123456', role: 'teacher', name: '周老师', teacher_id: 103 },
    { id: 105, username: 'T104', password: '123456', role: 'teacher', name: '吴老师', teacher_id: 104 },
    { id: 106, username: 'T105', password: '123456', role: 'teacher', name: '郑老师', teacher_id: 105 },
    { id: 107, username: 'T106', password: '123456', role: 'teacher', name: '冯老师', teacher_id: 106 },
    { id: 108, username: 'T107', password: '123456', role: 'teacher', name: '韩老师', teacher_id: 107 },
    { id: 109, username: 'T108', password: '123456', role: 'teacher', name: '杨老师', teacher_id: 108 },
    { id: 110, username: 'T109', password: '123456', role: 'teacher', name: '朱老师', teacher_id: 109 },
    { id: 111, username: 'T110', password: '123456', role: 'teacher', name: '秦老师', teacher_id: 110 },
    { id: 112, username: 'T111', password: '123456', role: 'teacher', name: '何老师', teacher_id: 111 },
    { id: 113, username: 'T112', password: '123456', role: 'teacher', name: '谢老师', teacher_id: 112 },
    { id: 114, username: 'T113', password: '123456', role: 'teacher', name: '罗老师', teacher_id: 113 },
    { id: 115, username: 'T114', password: '123456', role: 'teacher', name: '高老师', teacher_id: 114 },
    { id: 116, username: 'T115', password: '123456', role: 'teacher', name: '林老师', teacher_id: 115 },
    { id: 117, username: 'T116', password: '123456', role: 'teacher', name: '陈老师', teacher_id: 116 },
    { id: 118, username: 'T117', password: '123456', role: 'teacher', name: '赵老师', teacher_id: 117 },
    { id: 119, username: 'T118', password: '123456', role: 'teacher', name: '孙老师', teacher_id: 118 },
    { id: 120, username: 'T119', password: '123456', role: 'teacher', name: '李老师', teacher_id: 119 },
    { id: 121, username: 'T120', password: '123456', role: 'teacher', name: '刘老师', teacher_id: 120 },
    
    // 学生账号 (基于学生数据生成) - 这里只显示前50个，实际有540个
    { id: 122, username: 'S20210001', password: '123456', role: 'student', name: '张明', student_id: 1 },
    { id: 123, username: 'S20210002', password: '123456', role: 'student', name: '李华', student_id: 2 },
    { id: 124, username: 'S20210003', password: '123456', role: 'student', name: '王强', student_id: 3 },
    { id: 125, username: 'S20210004', password: '123456', role: 'student', name: '刘洋', student_id: 4 },
    { id: 126, username: 'S20210005', password: '123456', role: 'student', name: '陈静', student_id: 5 },
    { id: 127, username: 'S20210006', password: '123456', role: 'student', name: '赵磊', student_id: 6 },
    { id: 128, username: 'S20210007', password: '123456', role: 'student', name: '孙丽', student_id: 7 },
    { id: 129, username: 'S20210008', password: '123456', role: 'student', name: '周涛', student_id: 8 },
    { id: 130, username: 'S20210009', password: '123456', role: 'student', name: '吴敏', student_id: 9 },
    { id: 131, username: 'S20210010', password: '123456', role: 'student', name: '郑浩', student_id: 10 },
    { id: 132, username: 'S20210011', password: '123456', role: 'student', name: '冯雪', student_id: 11 },
    { id: 133, username: 'S20210012', password: '123456', role: 'student', name: '韩峰', student_id: 12 },
    { id: 134, username: 'S20210013', password: '123456', role: 'student', name: '杨琳', student_id: 13 },
    { id: 135, username: 'S20210014', password: '123456', role: 'student', name: '朱斌', student_id: 14 },
    { id: 136, username: 'S20210015', password: '123456', role: 'student', name: '秦芳', student_id: 15 },
    { id: 137, username: 'S20210016', password: '123456', role: 'student', name: '何军', student_id: 16 },
    { id: 138, username: 'S20210017', password: '123456', role: 'student', name: '谢红', student_id: 17 },
    { id: 139, username: 'S20210018', password: '123456', role: 'student', name: '罗刚', student_id: 18 },
    { id: 140, username: 'S20210019', password: '123456', role: 'student', name: '高霞', student_id: 19 },
    { id: 141, username: 'S20210020', password: '123456', role: 'student', name: '林伟', student_id: 20 },
    { id: 142, username: 'S20210021', password: '123456', role: 'student', name: '张伟', student_id: 21 },
    { id: 143, username: 'S20210022', password: '123456', role: 'student', name: '李娜', student_id: 22 },
    { id: 144, username: 'S20210023', password: '123456', role: 'student', name: '王磊', student_id: 23 },
    { id: 145, username: 'S20210024', password: '123456', role: 'student', name: '刘芳', student_id: 24 },
    { id: 146, username: 'S20210025', password: '123456', role: 'student', name: '陈军', student_id: 25 },
    { id: 147, username: 'S20210026', password: '123456', role: 'student', name: '赵丽', student_id: 26 },
    { id: 148, username: 'S20210027', password: '123456', role: 'student', name: '孙强', student_id: 27 },
    { id: 149, username: 'S20210028', password: '123456', role: 'student', name: '周敏', student_id: 28 },
    { id: 150, username: 'S20210029', password: '123456', role: 'student', name: '吴涛', student_id: 29 },
    { id: 151, username: 'S20210030', password: '123456', role: 'student', name: '郑雪', student_id: 30 },
    { id: 152, username: 'S20210031', password: '123456', role: 'student', name: '冯峰', student_id: 31 },
    { id: 153, username: 'S20210032', password: '123456', role: 'student', name: '韩琳', student_id: 32 },
    { id: 154, username: 'S20210033', password: '123456', role: 'student', name: '杨斌', student_id: 33 },
    { id: 155, username: 'S20210034', password: '123456', role: 'student', name: '朱芳', student_id: 34 },
    { id: 156, username: 'S20210035', password: '123456', role: 'student', name: '秦军', student_id: 35 },
    { id: 157, username: 'S20210036', password: '123456', role: 'student', name: '何红', student_id: 36 },
    { id: 158, username: 'S20210037', password: '123456', role: 'student', name: '谢刚', student_id: 37 },
    { id: 159, username: 'S20210038', password: '123456', role: 'student', name: '罗霞', student_id: 38 },
    { id: 160, username: 'S20210039', password: '123456', role: 'student', name: '高伟', student_id: 39 },
    { id: 161, username: 'S20210040', password: '123456', role: 'student', name: '林娜', student_id: 40 },
    { id: 162, username: 'S20210041', password: '123456', role: 'student', name: '张磊', student_id: 41 },
    { id: 163, username: 'S20210042', password: '123456', role: 'student', name: '李芳', student_id: 42 },
    { id: 164, username: 'S20210043', password: '123456', role: 'student', name: '王军', student_id: 43 },
    { id: 165, username: 'S20210044', password: '123456', role: 'student', name: '刘红', student_id: 44 },
    { id: 166, username: 'S20210045', password: '123456', role: 'student', name: '陈刚', student_id: 45 },
    { id: 167, username: 'S20210046', password: '123456', role: 'student', name: '赵霞', student_id: 46 },
    { id: 168, username: 'S20210047', password: '123456', role: 'student', name: '孙伟', student_id: 47 },
    { id: 169, username: 'S20210048', password: '123456', role: 'student', name: '周娜', student_id: 48 },
    { id: 170, username: 'S20210049', password: '123456', role: 'student', name: '吴磊', student_id: 49 },
    { id: 171, username: 'S20210050', password: '123456', role: 'student', name: '郑芳', student_id: 50 },
    { id: 172, username: 'S20230011', password: '123456', role: 'student', name: '朱亮', student_id: 51 },
    { id: 173, username: 'S20230012', password: '123456', role: 'student', name: '马文', student_id: 52 },
    { id: 174, username: 'S20230013', password: '123456', role: 'student', name: '黄梅', student_id: 53 },
    { id: 175, username: 'S20230014', password: '123456', role: 'student', name: '林波', student_id: 54 },
    { id: 176, username: 'S20230015', password: '123456', role: 'student', name: '许佳', student_id: 55 },
    { id: 177, username: 'S20230016', password: '123456', role: 'student', name: '何鹏', student_id: 56 },
    { id: 178, username: 'S20230017', password: '123456', role: 'student', name: '谢莉', student_id: 57 },
    { id: 179, username: 'S20230018', password: '123456', role: 'student', name: '罗勇', student_id: 58 },
    { id: 180, username: 'S20230019', password: '123456', role: 'student', name: '高雪', student_id: 59 },
    { id: 181, username: 'S20230020', password: '123456', role: 'student', name: '林涛', student_id: 60 },
    { id: 182, username: 'S20240001', password: '123456', role: 'student', name: '张伟', student_id: 61 },
    { id: 183, username: 'S20240002', password: '123456', role: 'student', name: '李娜', student_id: 62 },
    { id: 184, username: 'S20240003', password: '123456', role: 'student', name: '王强', student_id: 63 },
    { id: 185, username: 'S20240004', password: '123456', role: 'student', name: '赵敏', student_id: 64 },
    { id: 186, username: 'S20240005', password: '123456', role: 'student', name: '陈娟', student_id: 65 },
    { id: 187, username: 'S20240006', password: '123456', role: 'student', name: '刘军', student_id: 66 },
    { id: 188, username: 'S20240007', password: '123456', role: 'student', name: '吴梅', student_id: 67 },
    { id: 189, username: 'S20240008', password: '123456', role: 'student', name: '周峰', student_id: 68 },
    { id: 190, username: 'S20240009', password: '123456', role: 'student', name: '徐燕', student_id: 69 },
    { id: 191, username: 'S20240010', password: '123456', role: 'student', name: '孙杰', student_id: 70 },
    { id: 192, username: 'S20240011', password: '123456', role: 'student', name: '朱琳', student_id: 71 },
    { id: 193, username: 'S20240012', password: '123456', role: 'student', name: '马涛', student_id: 72 },
    { id: 194, username: 'S20240013', password: '123456', role: 'student', name: '黄丽', student_id: 73 },
    { id: 195, username: 'S20240014', password: '123456', role: 'student', name: '林峰', student_id: 74 },
    { id: 196, username: 'S20240015', password: '123456', role: 'student', name: '许娟', student_id: 75 },
    { id: 197, username: 'S20240016', password: '123456', role: 'student', name: '何强', student_id: 76 },
    { id: 198, username: 'S20240017', password: '123456', role: 'student', name: '谢婷', student_id: 77 },
    { id: 199, username: 'S20240018', password: '123456', role: 'student', name: '罗勇', student_id: 78 },
    { id: 200, username: 'S20240019', password: '123456', role: 'student', name: '高雪', student_id: 79 },
    { id: 201, username: 'S20240020', password: '123456', role: 'student', name: '林涛', student_id: 80 },
    { id: 202, username: 'S20210021', password: '123456', role: 'student', name: '张伟', student_id: 81 },
    { id: 203, username: 'S20210022', password: '123456', role: 'student', name: '李娜', student_id: 82 },
    { id: 204, username: 'S20210023', password: '123456', role: 'student', name: '王强', student_id: 83 },
    { id: 205, username: 'S20210024', password: '123456', role: 'student', name: '赵敏', student_id: 84 },
    { id: 206, username: 'S20210025', password: '123456', role: 'student', name: '陈娟', student_id: 85 },
    { id: 207, username: 'S20210026', password: '123456', role: 'student', name: '刘军', student_id: 86 },
    { id: 208, username: 'S20210027', password: '123456', role: 'student', name: '吴梅', student_id: 87 },
    { id: 209, username: 'S20210028', password: '123456', role: 'student', name: '周峰', student_id: 88 },
    { id: 210, username: 'S20210029', password: '123456', role: 'student', name: '徐燕', student_id: 89 },
    { id: 211, username: 'S20210030', password: '123456', role: 'student', name: '孙杰', student_id: 90 },
    { id: 212, username: 'S20210031', password: '123456', role: 'student', name: '朱琳', student_id: 91 },
    { id: 213, username: 'S20210032', password: '123456', role: 'student', name: '马涛', student_id: 92 },
    { id: 214, username: 'S20210033', password: '123456', role: 'student', name: '黄丽', student_id: 93 },
    { id: 215, username: 'S20210034', password: '123456', role: 'student', name: '林峰', student_id: 94 },
    { id: 216, username: 'S20210035', password: '123456', role: 'student', name: '许娟', student_id: 95 },
    { id: 217, username: 'S20210036', password: '123456', role: 'student', name: '何强', student_id: 96 },
    { id: 218, username: 'S20210037', password: '123456', role: 'student', name: '谢婷', student_id: 97 },
    { id: 219, username: 'S20210038', password: '123456', role: 'student', name: '罗勇', student_id: 98 },
    { id: 220, username: 'S20210039', password: '123456', role: 'student', name: '高雪', student_id: 99 },
    { id: 221, username: 'S20210040', password: '123456', role: 'student', name: '林涛', student_id: 100 },
    { id: 222, username: 'S20220021', password: '123456', role: 'student', name: '张静', student_id: 101 },
{ id: 223, username: 'S20220022', password: '123456', role: 'student', name: '李强', student_id: 102 },
{ id: 224, username: 'S20220023', password: '123456', role: 'student', name: '王敏', student_id: 103 },
{ id: 225, username: 'S20220024', password: '123456', role: 'student', name: '刘磊', student_id: 104 },
{ id: 226, username: 'S20220025', password: '123456', role: 'student', name: '陈浩', student_id: 105 },
{ id: 227, username: 'S20220026', password: '123456', role: 'student', name: '赵丽', student_id: 106 },
{ id: 228, username: 'S20220027', password: '123456', role: 'student', name: '吴勇', student_id: 107 },
{ id: 229, username: 'S20220028', password: '123456', role: 'student', name: '周红', student_id: 108 },
{ id: 230, username: 'S20220029', password: '123456', role: 'student', name: '徐涛', student_id: 109 },
{ id: 231, username: 'S20220030', password: '123456', role: 'student', name: '孙雪', student_id: 110 },
{ id: 232, username: 'S20220031', password: '123456', role: 'student', name: '朱亮', student_id: 111 },
{ id: 233, username: 'S20220032', password: '123456', role: 'student', name: '马文', student_id: 112 },
{ id: 234, username: 'S20220033', password: '123456', role: 'student', name: '黄梅', student_id: 113 },
{ id: 235, username: 'S20220034', password: '123456', role: 'student', name: '林波', student_id: 114 },
{ id: 236, username: 'S20220035', password: '123456', role: 'student', name: '许佳', student_id: 115 },
{ id: 237, username: 'S20220036', password: '123456', role: 'student', name: '何鹏', student_id: 116 },
{ id: 238, username: 'S20220037', password: '123456', role: 'student', name: '谢莉', student_id: 117 },
{ id: 239, username: 'S20220038', password: '123456', role: 'student', name: '罗勇', student_id: 118 },
{ id: 240, username: 'S20220039', password: '123456', role: 'student', name: '高雪', student_id: 119 },
{ id: 241, username: 'S20220040', password: '123456', role: 'student', name: '林涛', student_id: 120 },
{ id: 242, username: 'S20230021', password: '123456', role: 'student', name: '张伟', student_id: 121 },
{ id: 243, username: 'S20230022', password: '123456', role: 'student', name: '李娜', student_id: 122 },
{ id: 244, username: 'S20230023', password: '123456', role: 'student', name: '王强', student_id: 123 },
{ id: 245, username: 'S20230024', password: '123456', role: 'student', name: '赵敏', student_id: 124 },
{ id: 246, username: 'S20230025', password: '123456', role: 'student', name: '陈娟', student_id: 125 },
{ id: 247, username: 'S20230026', password: '123456', role: 'student', name: '刘军', student_id: 126 },
{ id: 248, username: 'S20230027', password: '123456', role: 'student', name: '吴梅', student_id: 127 },
{ id: 249, username: 'S20230028', password: '123456', role: 'student', name: '周峰', student_id: 128 },
{ id: 250, username: 'S20230029', password: '123456', role: 'student', name: '徐燕', student_id: 129 },
{ id: 251, username: 'S20230030', password: '123456', role: 'student', name: '孙杰', student_id: 130 },
{ id: 252, username: 'S20230031', password: '123456', role: 'student', name: '朱琳', student_id: 131 },
{ id: 253, username: 'S20230032', password: '123456', role: 'student', name: '马涛', student_id: 132 },
{ id: 254, username: 'S20230033', password: '123456', role: 'student', name: '黄丽', student_id: 133 },
{ id: 255, username: 'S20230034', password: '123456', role: 'student', name: '林峰', student_id: 134 },
{ id: 256, username: 'S20230035', password: '123456', role: 'student', name: '许娟', student_id: 135 },
{ id: 257, username: 'S20230036', password: '123456', role: 'student', name: '何强', student_id: 136 },
{ id: 258, username: 'S20230037', password: '123456', role: 'student', name: '谢婷', student_id: 137 },
{ id: 259, username: 'S20230038', password: '123456', role: 'student', name: '罗勇', student_id: 138 },
{ id: 260, username: 'S20230039', password: '123456', role: 'student', name: '高雪', student_id: 139 },
{ id: 261, username: 'S20230040', password: '123456', role: 'student', name: '林涛', student_id: 140 },
{ id: 262, username: 'S20240021', password: '123456', role: 'student', name: '张静', student_id: 141 },
{ id: 263, username: 'S20240022', password: '123456', role: 'student', name: '李强', student_id: 142 },
{ id: 264, username: 'S20240023', password: '123456', role: 'student', name: '王敏', student_id: 143 },
{ id: 265, username: 'S20240024', password: '123456', role: 'student', name: '刘磊', student_id: 144 },
{ id: 266, username: 'S20240025', password: '123456', role: 'student', name: '陈浩', student_id: 145 },
{ id: 267, username: 'S20240026', password: '123456', role: 'student', name: '赵丽', student_id: 146 },
{ id: 268, username: 'S20240027', password: '123456', role: 'student', name: '吴勇', student_id: 147 },
{ id: 269, username: 'S20240028', password: '123456', role: 'student', name: '周红', student_id: 148 },
{ id: 270, username: 'S20240029', password: '123456', role: 'student', name: '徐涛', student_id: 149 },
{ id: 271, username: 'S20240030', password: '123456', role: 'student', name: '孙雪', student_id: 150 },
{ id: 272, username: 'S20210041', password: '123456', role: 'student', name: '周文', student_id: 151 },
{ id: 273, username: 'S20210042', password: '123456', role: 'student', name: '吴雅', student_id: 152 },
{ id: 274, username: 'S20210043', password: '123456', role: 'student', name: '郑慧', student_id: 153 },
{ id: 275, username: 'S20210044', password: '123456', role: 'student', name: '冯智', student_id: 154 },
{ id: 276, username: 'S20210045', password: '123456', role: 'student', name: '韩静', student_id: 155 },
{ id: 277, username: 'S20210046', password: '123456', role: 'student', name: '杨磊', student_id: 156 },
{ id: 278, username: 'S20210047', password: '123456', role: 'student', name: '陈芳', student_id: 157 },
{ id: 279, username: 'S20210048', password: '123456', role: 'student', name: '刘伟', student_id: 158 },
{ id: 280, username: 'S20210049', password: '123456', role: 'student', name: '赵怡', student_id: 159 },
{ id: 281, username: 'S20210050', password: '123456', role: 'student', name: '王浩', student_id: 160 },
{ id: 282, username: 'S20210051', password: '123456', role: 'student', name: '张丽', student_id: 161 },
{ id: 283, username: 'S20210052', password: '123456', role: 'student', name: '李强', student_id: 162 },
{ id: 284, username: 'S20210053', password: '123456', role: 'student', name: '王敏', student_id: 163 },
{ id: 285, username: 'S20210054', password: '123456', role: 'student', name: '刘磊', student_id: 164 },
{ id: 286, username: 'S20210055', password: '123456', role: 'student', name: '陈浩', student_id: 165 },
{ id: 287, username: 'S20220041', password: '123456', role: 'student', name: '赵丽', student_id: 166 },
{ id: 288, username: 'S20220042', password: '123456', role: 'student', name: '吴勇', student_id: 167 },
{ id: 289, username: 'S20220043', password: '123456', role: 'student', name: '周红', student_id: 168 },
{ id: 290, username: 'S20220044', password: '123456', role: 'student', name: '徐涛', student_id: 169 },
{ id: 291, username: 'S20220045', password: '123456', role: 'student', name: '孙雪', student_id: 170 },
{ id: 292, username: 'S20220046', password: '123456', role: 'student', name: '朱亮', student_id: 171 },
{ id: 293, username: 'S20220047', password: '123456', role: 'student', name: '马文', student_id: 172 },
{ id: 294, username: 'S20220048', password: '123456', role: 'student', name: '黄梅', student_id: 173 },
{ id: 295, username: 'S20220049', password: '123456', role: 'student', name: '林波', student_id: 174 },
{ id: 296, username: 'S20220050', password: '123456', role: 'student', name: '许佳', student_id: 175 },
{ id: 297, username: 'S20220051', password: '123456', role: 'student', name: '何鹏', student_id: 176 },
{ id: 298, username: 'S20220052', password: '123456', role: 'student', name: '谢莉', student_id: 177 },
{ id: 299, username: 'S20220053', password: '123456', role: 'student', name: '罗勇', student_id: 178 },
{ id: 300, username: 'S20220054', password: '123456', role: 'student', name: '高雪', student_id: 179 },
{ id: 301, username: 'S20220055', password: '123456', role: 'student', name: '林涛', student_id: 180 },
{ id: 302, username: 'S20230041', password: '123456', role: 'student', name: '张伟', student_id: 181 },
{ id: 303, username: 'S20230042', password: '123456', role: 'student', name: '李娜', student_id: 182 },
{ id: 304, username: 'S20230043', password: '123456', role: 'student', name: '王强', student_id: 183 },
{ id: 305, username: 'S20230044', password: '123456', role: 'student', name: '赵敏', student_id: 184 },
{ id: 306, username: 'S20230045', password: '123456', role: 'student', name: '陈娟', student_id: 185 },
{ id: 307, username: 'S20230046', password: '123456', role: 'student', name: '刘军', student_id: 186 },
{ id: 308, username: 'S20230047', password: '123456', role: 'student', name: '吴梅', student_id: 187 },
{ id: 309, username: 'S20230048', password: '123456', role: 'student', name: '周峰', student_id: 188 },
{ id: 310, username: 'S20230049', password: '123456', role: 'student', name: '徐燕', student_id: 189 },
{ id: 311, username: 'S20230050', password: '123456', role: 'student', name: '孙杰', student_id: 190 },
{ id: 312, username: 'S20230051', password: '123456', role: 'student', name: '朱琳', student_id: 191 },
{ id: 313, username: 'S20230052', password: '123456', role: 'student', name: '马涛', student_id: 192 },
{ id: 314, username: 'S20230053', password: '123456', role: 'student', name: '黄丽', student_id: 193 },
{ id: 315, username: 'S20230054', password: '123456', role: 'student', name: '林峰', student_id: 194 },
{ id: 316, username: 'S20230055', password: '123456', role: 'student', name: '许娟', student_id: 195 },
{ id: 317, username: 'S20240031', password: '123456', role: 'student', name: '何强', student_id: 196 },
{ id: 318, username: 'S20240032', password: '123456', role: 'student', name: '谢婷', student_id: 197 },
{ id: 319, username: 'S20240033', password: '123456', role: 'student', name: '罗勇', student_id: 198 },
{ id: 320, username: 'S20240034', password: '123456', role: 'student', name: '高雪', student_id: 199 },
{ id: 321, username: 'S20240035', password: '123456', role: 'student', name: '林涛', student_id: 200 },
{ id: 322, username: 'S20240036', password: '123456', role: 'student', name: '张静', student_id: 201 },
{ id: 323, username: 'S20240037', password: '123456', role: 'student', name: '李强', student_id: 202 },
{ id: 324, username: 'S20240038', password: '123456', role: 'student', name: '王敏', student_id: 203 },
{ id: 325, username: 'S20240039', password: '123456', role: 'student', name: '刘磊', student_id: 204 },
{ id: 326, username: 'S20240040', password: '123456', role: 'student', name: '陈浩', student_id: 205 },
{ id: 327, username: 'S20240041', password: '123456', role: 'student', name: '赵丽', student_id: 206 },
{ id: 328, username: 'S20240042', password: '123456', role: 'student', name: '吴勇', student_id: 207 },
{ id: 329, username: 'S20240043', password: '123456', role: 'student', name: '周红', student_id: 208 },
{ id: 330, username: 'S20240044', password: '123456', role: 'student', name: '徐涛', student_id: 209 },
{ id: 331, username: 'S20240045', password: '123456', role: 'student', name: '孙雪', student_id: 210 },
{ id: 332, username: 'S20210056', password: '123456', role: 'student', name: '韩数', student_id: 211 },
{ id: 333, username: 'S20210057', password: '123456', role: 'student', name: '杨理', student_id: 212 },
{ id: 334, username: 'S20210058', password: '123456', role: 'student', name: '朱物', student_id: 213 },
{ id: 335, username: 'S20210059', password: '123456', role: 'student', name: '秦化', student_id: 214 },
{ id: 336, username: 'S20210060', password: '123456', role: 'student', name: '何力', student_id: 215 },
{ id: 337, username: 'S20210061', password: '123456', role: 'student', name: '许雪', student_id: 216 },
{ id: 338, username: 'S20210062', password: '123456', role: 'student', name: '谢强', student_id: 217 },
{ id: 339, username: 'S20210063', password: '123456', role: 'student', name: '罗莉', student_id: 218 },
{ id: 340, username: 'S20210064', password: '123456', role: 'student', name: '高亮', student_id: 219 },
{ id: 341, username: 'S20210065', password: '123456', role: 'student', name: '林红', student_id: 220 },
{ id: 342, username: 'S20210066', password: '123456', role: 'student', name: '张伟', student_id: 221 },
{ id: 343, username: 'S20210067', password: '123456', role: 'student', name: '李娜', student_id: 222 },
{ id: 344, username: 'S20210068', password: '123456', role: 'student', name: '王强', student_id: 223 },
{ id: 345, username: 'S20210069', password: '123456', role: 'student', name: '赵敏', student_id: 224 },
{ id: 346, username: 'S20210070', password: '123456', role: 'student', name: '陈娟', student_id: 225 },
{ id: 347, username: 'S20220056', password: '123456', role: 'student', name: '刘军', student_id: 226 },
{ id: 348, username: 'S20220057', password: '123456', role: 'student', name: '吴梅', student_id: 227 },
{ id: 349, username: 'S20220058', password: '123456', role: 'student', name: '周峰', student_id: 228 },
{ id: 350, username: 'S20220059', password: '123456', role: 'student', name: '徐燕', student_id: 229 },
{ id: 351, username: 'S20220060', password: '123456', role: 'student', name: '孙杰', student_id: 230 },
{ id: 352, username: 'S20220061', password: '123456', role: 'student', name: '朱琳', student_id: 231 },
{ id: 353, username: 'S20220062', password: '123456', role: 'student', name: '马涛', student_id: 232 },
{ id: 354, username: 'S20220063', password: '123456', role: 'student', name: '黄丽', student_id: 233 },
{ id: 355, username: 'S20220064', password: '123456', role: 'student', name: '林峰', student_id: 234 },
{ id: 356, username: 'S20220065', password: '123456', role: 'student', name: '许娟', student_id: 235 },
{ id: 357, username: 'S20220066', password: '123456', role: 'student', name: '何强', student_id: 236 },
{ id: 358, username: 'S20220067', password: '123456', role: 'student', name: '谢婷', student_id: 237 },
{ id: 359, username: 'S20220068', password: '123456', role: 'student', name: '罗勇', student_id: 238 },
{ id: 360, username: 'S20220069', password: '123456', role: 'student', name: '高雪', student_id: 239 },
{ id: 361, username: 'S20220070', password: '123456', role: 'student', name: '林涛', student_id: 240 },
{ id: 362, username: 'S20230056', password: '123456', role: 'student', name: '张静', student_id: 241 },
{ id: 363, username: 'S20230057', password: '123456', role: 'student', name: '李强', student_id: 242 },
{ id: 364, username: 'S20230058', password: '123456', role: 'student', name: '王敏', student_id: 243 },
{ id: 365, username: 'S20230059', password: '123456', role: 'student', name: '刘磊', student_id: 244 },
{ id: 366, username: 'S20230060', password: '123456', role: 'student', name: '陈浩', student_id: 245 },
{ id: 367, username: 'S20230061', password: '123456', role: 'student', name: '赵丽', student_id: 246 },
{ id: 368, username: 'S20230062', password: '123456', role: 'student', name: '吴勇', student_id: 247 },
{ id: 369, username: 'S20230063', password: '123456', role: 'student', name: '周红', student_id: 248 },
{ id: 370, username: 'S20230064', password: '123456', role: 'student', name: '徐涛', student_id: 249 },
{ id: 371, username: 'S20230065', password: '123456', role: 'student', name: '孙雪', student_id: 250 },
{ id: 372, username: 'S20230066', password: '123456', role: 'student', name: '朱亮', student_id: 251 },
{ id: 373, username: 'S20230067', password: '123456', role: 'student', name: '马文', student_id: 252 },
{ id: 374, username: 'S20230068', password: '123456', role: 'student', name: '黄梅', student_id: 253 },
{ id: 375, username: 'S20230069', password: '123456', role: 'student', name: '林波', student_id: 254 },
{ id: 376, username: 'S20230070', password: '123456', role: 'student', name: '许佳', student_id: 255 },
{ id: 377, username: 'S20240046', password: '123456', role: 'student', name: '何鹏', student_id: 256 },
{ id: 378, username: 'S20240047', password: '123456', role: 'student', name: '谢莉', student_id: 257 },
{ id: 379, username: 'S20240048', password: '123456', role: 'student', name: '罗勇', student_id: 258 },
{ id: 380, username: 'S20240049', password: '123456', role: 'student', name: '高雪', student_id: 259 },
{ id: 381, username: 'S20240050', password: '123456', role: 'student', name: '林涛', student_id: 260 },
{ id: 382, username: 'S20240051', password: '123456', role: 'student', name: '张静', student_id: 261 },
{ id: 383, username: 'S20240052', password: '123456', role: 'student', name: '李强', student_id: 262 },
{ id: 384, username: 'S20240053', password: '123456', role: 'student', name: '王敏', student_id: 263 },
{ id: 385, username: 'S20240054', password: '123456', role: 'student', name: '刘磊', student_id: 264 },
{ id: 386, username: 'S20240055', password: '123456', role: 'student', name: '陈浩', student_id: 265 },
{ id: 387, username: 'S20240056', password: '123456', role: 'student', name: '赵丽', student_id: 266 },
{ id: 388, username: 'S20240057', password: '123456', role: 'student', name: '吴勇', student_id: 267 },
{ id: 389, username: 'S20240058', password: '123456', role: 'student', name: '周红', student_id: 268 },
{ id: 390, username: 'S20240059', password: '123456', role: 'student', name: '徐涛', student_id: 269 },
{ id: 391, username: 'S20240060', password: '123456', role: 'student', name: '孙雪', student_id: 270 },
{ id: 392, username: 'S20210071', password: '123456', role: 'student', name: '何机', student_id: 271 },
{ id: 393, username: 'S20210072', password: '123456', role: 'student', name: '许电', student_id: 272 },
{ id: 394, username: 'S20210073', password: '123456', role: 'student', name: '谢土', student_id: 273 },
{ id: 395, username: 'S20210074', password: '123456', role: 'student', name: '罗木', student_id: 274 },
{ id: 396, username: 'S20210075', password: '123456', role: 'student', name: '韩军', student_id: 275 },
{ id: 397, username: 'S20210076', password: '123456', role: 'student', name: '杨娜', student_id: 276 },
{ id: 398, username: 'S20210077', password: '123456', role: 'student', name: '朱涛', student_id: 277 },
{ id: 399, username: 'S20210078', password: '123456', role: 'student', name: '秦丽', student_id: 278 },
{ id: 400, username: 'S20210079', password: '123456', role: 'student', name: '何强', student_id: 279 },
{ id: 401, username: 'S20210080', password: '123456', role: 'student', name: '许娟', student_id: 280 },
{ id: 402, username: 'S20210081', password: '123456', role: 'student', name: '张伟', student_id: 281 },
{ id: 403, username: 'S20210082', password: '123456', role: 'student', name: '李娜', student_id: 282 },
{ id: 404, username: 'S20210083', password: '123456', role: 'student', name: '王强', student_id: 283 },
{ id: 405, username: 'S20210084', password: '123456', role: 'student', name: '赵敏', student_id: 284 },
{ id: 406, username: 'S20210085', password: '123456', role: 'student', name: '陈娟', student_id: 285 },
{ id: 407, username: 'S20220071', password: '123456', role: 'student', name: '刘军', student_id: 286 },
{ id: 408, username: 'S20220072', password: '123456', role: 'student', name: '吴梅', student_id: 287 },
{ id: 409, username: 'S20220073', password: '123456', role: 'student', name: '周峰', student_id: 288 },
{ id: 410, username: 'S20220074', password: '123456', role: 'student', name: '徐燕', student_id: 289 },
{ id: 411, username: 'S20220075', password: '123456', role: 'student', name: '孙杰', student_id: 290 },
{ id: 412, username: 'S20220076', password: '123456', role: 'student', name: '朱琳', student_id: 291 },
{ id: 413, username: 'S20220077', password: '123456', role: 'student', name: '马涛', student_id: 292 },
{ id: 414, username: 'S20220078', password: '123456', role: 'student', name: '黄丽', student_id: 293 },
{ id: 415, username: 'S20220079', password: '123456', role: 'student', name: '林峰', student_id: 294 },
{ id: 416, username: 'S20220080', password: '123456', role: 'student', name: '许娟', student_id: 295 },
{ id: 417, username: 'S20220081', password: '123456', role: 'student', name: '何强', student_id: 296 },
{ id: 418, username: 'S20220082', password: '123456', role: 'student', name: '谢婷', student_id: 297 },
{ id: 419, username: 'S20220083', password: '123456', role: 'student', name: '罗勇', student_id: 298 },
{ id: 420, username: 'S20220084', password: '123456', role: 'student', name: '高雪', student_id: 299 },
{ id: 421, username: 'S20220085', password: '123456', role: 'student', name: '林涛', student_id: 300 },
{ id: 422, username: 'S20230071', password: '123456', role: 'student', name: '张静', student_id: 301 },
{ id: 423, username: 'S20230072', password: '123456', role: 'student', name: '李强', student_id: 302 },
{ id: 424, username: 'S20230073', password: '123456', role: 'student', name: '王敏', student_id: 303 },
{ id: 425, username: 'S20230074', password: '123456', role: 'student', name: '刘磊', student_id: 304 },
{ id: 426, username: 'S20230075', password: '123456', role: 'student', name: '陈浩', student_id: 305 },
{ id: 427, username: 'S20230076', password: '123456', role: 'student', name: '赵丽', student_id: 306 },
{ id: 428, username: 'S20230077', password: '123456', role: 'student', name: '吴勇', student_id: 307 },
{ id: 429, username: 'S20230078', password: '123456', role: 'student', name: '周红', student_id: 308 },
{ id: 430, username: 'S20230079', password: '123456', role: 'student', name: '徐涛', student_id: 309 },
{ id: 431, username: 'S20230080', password: '123456', role: 'student', name: '孙雪', student_id: 310 },
{ id: 432, username: 'S20230081', password: '123456', role: 'student', name: '朱亮', student_id: 311 },
{ id: 433, username: 'S20230082', password: '123456', role: 'student', name: '马文', student_id: 312 },
{ id: 434, username: 'S20230083', password: '123456', role: 'student', name: '黄梅', student_id: 313 },
{ id: 435, username: 'S20230084', password: '123456', role: 'student', name: '林波', student_id: 314 },
{ id: 436, username: 'S20230085', password: '123456', role: 'student', name: '许佳', student_id: 315 },
{ id: 437, username: 'S20240061', password: '123456', role: 'student', name: '何鹏', student_id: 316 },
{ id: 438, username: 'S20240062', password: '123456', role: 'student', name: '谢莉', student_id: 317 },
{ id: 439, username: 'S20240063', password: '123456', role: 'student', name: '罗勇', student_id: 318 },
{ id: 440, username: 'S20240064', password: '123456', role: 'student', name: '高雪', student_id: 319 },
{ id: 441, username: 'S20240065', password: '123456', role: 'student', name: '林涛', student_id: 320 },
{ id: 442, username: 'S20240066', password: '123456', role: 'student', name: '张静', student_id: 321 },
{ id: 443, username: 'S20240067', password: '123456', role: 'student', name: '李强', student_id: 322 },
{ id: 444, username: 'S20240068', password: '123456', role: 'student', name: '王敏', student_id: 323 },
{ id: 445, username: 'S20240069', password: '123456', role: 'student', name: '刘磊', student_id: 324 },
{ id: 446, username: 'S20240070', password: '123456', role: 'student', name: '陈浩', student_id: 325 },
{ id: 447, username: 'S20240071', password: '123456', role: 'student', name: '赵丽', student_id: 326 },
{ id: 448, username: 'S20240072', password: '123456', role: 'student', name: '吴勇', student_id: 327 },
{ id: 449, username: 'S20240073', password: '123456', role: 'student', name: '周红', student_id: 328 },
{ id: 450, username: 'S20240074', password: '123456', role: 'student', name: '徐涛', student_id: 329 },
{ id: 451, username: 'S20240075', password: '123456', role: 'student', name: '孙雪', student_id: 330 },
{ id: 452, username: 'S20210086', password: '123456', role: 'student', name: '高临', student_id: 331 },
{ id: 453, username: 'S20210087', password: '123456', role: 'student', name: '林护', student_id: 332 },
{ id: 454, username: 'S20210088', password: '123456', role: 'student', name: '黄药', student_id: 333 },
{ id: 455, username: 'S20210089', password: '123456', role: 'student', name: '徐影', student_id: 334 },
{ id: 456, username: 'S20210090', password: '123456', role: 'student', name: '马涛', student_id: 335 },
{ id: 457, username: 'S20210091', password: '123456', role: 'student', name: '孙丽', student_id: 336 },
{ id: 458, username: 'S20210092', password: '123456', role: 'student', name: '赵明', student_id: 337 },
{ id: 459, username: 'S20210093', password: '123456', role: 'student', name: '陈静', student_id: 338 },
{ id: 460, username: 'S20210094', password: '123456', role: 'student', name: '刘伟', student_id: 339 },
{ id: 461, username: 'S20210095', password: '123456', role: 'student', name: '吴敏', student_id: 340 },
{ id: 462, username: 'S20210096', password: '123456', role: 'student', name: '周磊', student_id: 341 },
{ id: 463, username: 'S20210097', password: '123456', role: 'student', name: '徐浩', student_id: 342 },
{ id: 464, username: 'S20210098', password: '123456', role: 'student', name: '孙丽', student_id: 343 },
{ id: 465, username: 'S20210099', password: '123456', role: 'student', name: '朱勇', student_id: 344 },
{ id: 466, username: 'S20210100', password: '123456', role: 'student', name: '马红', student_id: 345 },
{ id: 467, username: 'S20220086', password: '123456', role: 'student', name: '黄涛', student_id: 346 },
{ id: 468, username: 'S20220087', password: '123456', role: 'student', name: '林雪', student_id: 347 },
{ id: 469, username: 'S20220088', password: '123456', role: 'student', name: '许亮', student_id: 348 },
{ id: 470, username: 'S20220089', password: '123456', role: 'student', name: '何文', student_id: 349 },
{ id: 471, username: 'S20220090', password: '123456', role: 'student', name: '郑梅', student_id: 350 },
{ id: 472, username: 'S20220091', password: '123456', role: 'student', name: '杨波', student_id: 351 },
{ id: 473, username: 'S20220092', password: '123456', role: 'student', name: '罗佳', student_id: 352 },
{ id: 474, username: 'S20220093', password: '123456', role: 'student', name: '高鹏', student_id: 353 },
// student_id=354：文档id=354，S20220094，张伟
{ id: 475, username: 'S20220094', password: '123456', role: 'student', name: '张伟', student_id: 354 },
// student_id=355：文档id=355，S20220095，李娜
{ id: 476, username: 'S20220095', password: '123456', role: 'student', name: '李娜', student_id: 355 },
// student_id=356：文档id=356，S20220096，王强
{ id: 477, username: 'S20220096', password: '123456', role: 'student', name: '王强', student_id: 356 },
// student_id=357：文档id=357，S20220097，赵敏
{ id: 478, username: 'S20220097', password: '123456', role: 'student', name: '赵敏', student_id: 357 },
// student_id=358：文档id=358，S20220098，陈娟
{ id: 479, username: 'S20220098', password: '123456', role: 'student', name: '陈娟', student_id: 358 },
// student_id=359：文档id=359，S20220099，刘军
{ id: 480, username: 'S20220099', password: '123456', role: 'student', name: '刘军', student_id: 359 },
// student_id=360：文档id=360，S20220100，吴梅
{ id: 481, username: 'S20220100', password: '123456', role: 'student', name: '吴梅', student_id: 360 },
// student_id=361：文档id=361，S20230086，周峰
{ id: 482, username: 'S20230086', password: '123456', role: 'student', name: '周峰', student_id: 361 },
// student_id=362：文档id=362，S20230087，徐燕
{ id: 483, username: 'S20230087', password: '123456', role: 'student', name: '徐燕', student_id: 362 },
// student_id=363：文档id=363，S20230088，孙杰
{ id: 484, username: 'S20230088', password: '123456', role: 'student', name: '孙杰', student_id: 363 },
// student_id=364：文档id=364，S20230089，朱琳
{ id: 485, username: 'S20230089', password: '123456', role: 'student', name: '朱琳', student_id: 364 },
// student_id=365：文档id=365，S20230090，马涛
{ id: 486, username: 'S20230090', password: '123456', role: 'student', name: '马涛', student_id: 365 },
// student_id=366：文档id=366，S20230091，黄丽
{ id: 487, username: 'S20230091', password: '123456', role: 'student', name: '黄丽', student_id: 366 },
// student_id=367：文档id=367，S20230092，林峰
{ id: 488, username: 'S20230092', password: '123456', role: 'student', name: '林峰', student_id: 367 },
// student_id=368：文档id=368，S20230093，许娟
{ id: 489, username: 'S20230093', password: '123456', role: 'student', name: '许娟', student_id: 368 },
// student_id=369：文档id=369，S20230094，何强
{ id: 490, username: 'S20230094', password: '123456', role: 'student', name: '何强', student_id: 369 },
// student_id=370：文档id=370，S20230095，谢婷
{ id: 491, username: 'S20230095', password: '123456', role: 'student', name: '谢婷', student_id: 370 },
// student_id=371：文档id=371，S20230096，罗勇
{ id: 492, username: 'S20230096', password: '123456', role: 'student', name: '罗勇', student_id: 371 },
// student_id=372：文档id=372，S20230097，高雪
{ id: 493, username: 'S20230097', password: '123456', role: 'student', name: '高雪', student_id: 372 },
// student_id=373：文档id=373，S20230098，林涛
{ id: 494, username: 'S20230098', password: '123456', role: 'student', name: '林涛', student_id: 373 },
// student_id=374：文档id=374，S20230099，张静
{ id: 495, username: 'S20230099', password: '123456', role: 'student', name: '张静', student_id: 374 },
// student_id=375：文档id=375，S20230100，李强
{ id: 496, username: 'S20230100', password: '123456', role: 'student', name: '李强', student_id: 375 },
// student_id=376：文档id=376，S20240076，王敏
{ id: 497, username: 'S20240076', password: '123456', role: 'student', name: '王敏', student_id: 376 },
// student_id=377：文档id=377，S20240077，刘磊
{ id: 498, username: 'S20240077', password: '123456', role: 'student', name: '刘磊', student_id: 377 },
// student_id=378：文档id=378，S20240078，陈浩
{ id: 499, username: 'S20240078', password: '123456', role: 'student', name: '陈浩', student_id: 378 },
// student_id=379：文档id=379，S20240079，赵丽
{ id: 500, username: 'S20240079', password: '123456', role: 'student', name: '赵丽', student_id: 379 },
// student_id=380：文档id=380，S20240080，吴勇
{ id: 501, username: 'S20240080', password: '123456', role: 'student', name: '吴勇', student_id: 380 },
// student_id=381：文档id=381，S20240081，周红
{ id: 502, username: 'S20240081', password: '123456', role: 'student', name: '周红', student_id: 381 },
// student_id=382：文档id=382，S20240082，徐涛
{ id: 503, username: 'S20240082', password: '123456', role: 'student', name: '徐涛', student_id: 382 },
// student_id=383：文档id=383，S20240083，孙雪
{ id: 504, username: 'S20240083', password: '123456', role: 'student', name: '孙雪', student_id: 383 },
// student_id=384：文档id=384，S20240084，朱亮
{ id: 505, username: 'S20240084', password: '123456', role: 'student', name: '朱亮', student_id: 384 },
// student_id=385：文档id=385，S20240085，马文
{ id: 506, username: 'S20240085', password: '123456', role: 'student', name: '马文', student_id: 385 },
// student_id=386：文档id=386，S20240086，黄梅
{ id: 507, username: 'S20240086', password: '123456', role: 'student', name: '黄梅', student_id: 386 },
// student_id=387：文档id=387，S20240087，林波
{ id: 508, username: 'S20240087', password: '123456', role: 'student', name: '林波', student_id: 387 },
// student_id=388：文档id=388，S20240088，许佳
{ id: 509, username: 'S20240088', password: '123456', role: 'student', name: '许佳', student_id: 388 },
// student_id=389：文档id=389，S20240089，何鹏
{ id: 510, username: 'S20240089', password: '123456', role: 'student', name: '何鹏', student_id: 389 },
// student_id=390：文档id=390，S20240090，谢莉
{ id: 511, username: 'S20240090', password: '123456', role: 'student', name: '谢莉', student_id: 390 },
// student_id=391：文档id=391，S20210101，马法
{ id: 512, username: 'S20210101', password: '123456', role: 'student', name: '马法', student_id: 391 },
// student_id=392：文档id=392，S20210102，陈社
{ id: 513, username: 'S20210102', password: '123456', role: 'student', name: '陈社', student_id: 392 },
// student_id=393：文档id=393，S20210103，刘政
{ id: 514, username: 'S20210103', password: '123456', role: 'student', name: '刘政', student_id: 393 },
// student_id=394：文档id=394，S20210104，王治
{ id: 515, username: 'S20210104', password: '123456', role: 'student', name: '王治', student_id: 394 },
// student_id=395：文档id=395，S20210105，赵法
{ id: 516, username: 'S20210105', password: '123456', role: 'student', name: '赵法', student_id: 395 },
// student_id=396：文档id=396，S20210106，吴社
{ id: 517, username: 'S20210106', password: '123456', role: 'student', name: '吴社', student_id: 396 },
// student_id=397：文档id=397，S20210107，周政
{ id: 518, username: 'S20210107', password: '123456', role: 'student', name: '周政', student_id: 397 },
// student_id=398：文档id=398，S20210108，徐治
{ id: 519, username: 'S20210108', password: '123456', role: 'student', name: '徐治', student_id: 398 },
// student_id=399：文档id=399，S20210109，孙法
{ id: 520, username: 'S20210109', password: '123456', role: 'student', name: '孙法', student_id: 399 },
// student_id=400：文档id=400，S20210110，朱社
{ id: 521, username: 'S20210110', password: '123456', role: 'student', name: '朱社', student_id: 400 },
// student_id=401：文档id=401，S20210111，马文
{ id: 522, username: 'S20210111', password: '123456', role: 'student', name: '马文', student_id: 401 },
// student_id=402：文档id=402，S20210112，黄梅
{ id: 523, username: 'S20210112', password: '123456', role: 'student', name: '黄梅', student_id: 402 },
// student_id=403：文档id=403，S20210113，林波
{ id: 524, username: 'S20210113', password: '123456', role: 'student', name: '林波', student_id: 403 },
// student_id=404：文档id=404，S20210114，许佳
{ id: 525, username: 'S20210114', password: '123456', role: 'student', name: '许佳', student_id: 404 },
// student_id=405：文档id=405，S20210115，何鹏
{ id: 526, username: 'S20210115', password: '123456', role: 'student', name: '何鹏', student_id: 405 },
// student_id=406：文档id=406，S20220101，谢莉
{ id: 527, username: 'S20220101', password: '123456', role: 'student', name: '谢莉', student_id: 406 },
// student_id=407：文档id=407，S20220102，罗勇
{ id: 528, username: 'S20220102', password: '123456', role: 'student', name: '罗勇', student_id: 407 },
// student_id=408：文档id=408，S20220103，高雪
{ id: 529, username: 'S20220103', password: '123456', role: 'student', name: '高雪', student_id: 408 },
// student_id=409：文档id=409，S20220104，林涛
{ id: 530, username: 'S20220104', password: '123456', role: 'student', name: '林涛', student_id: 409 },
// student_id=410：文档id=410，S20220105，张静
{ id: 531, username: 'S20220105', password: '123456', role: 'student', name: '张静', student_id: 410 },
// student_id=411：文档id=411，S20220106，李强
{ id: 532, username: 'S20220106', password: '123456', role: 'student', name: '李强', student_id: 411 },
// student_id=412：文档id=412，S20220107，王敏
{ id: 533, username: 'S20220107', password: '123456', role: 'student', name: '王敏', student_id: 412 },
// student_id=413：文档id=413，S20220108，刘磊
{ id: 534, username: 'S20220108', password: '123456', role: 'student', name: '刘磊', student_id: 413 },
// student_id=414：文档id=414，S20220109，陈浩
{ id: 535, username: 'S20220109', password: '123456', role: 'student', name: '陈浩', student_id: 414 },
// student_id=415：文档id=415，S20220110，赵丽
{ id: 536, username: 'S20220110', password: '123456', role: 'student', name: '赵丽', student_id: 415 },
// student_id=416：文档id=416，S20220111，吴勇
{ id: 537, username: 'S20220111', password: '123456', role: 'student', name: '吴勇', student_id: 416 },
// student_id=417：文档id=417，S20220112，周红
{ id: 538, username: 'S20220112', password: '123456', role: 'student', name: '周红', student_id: 417 },
// student_id=418：文档id=418，S20220113，徐涛
{ id: 539, username: 'S20220113', password: '123456', role: 'student', name: '徐涛', student_id: 418 },
// student_id=419：文档id=419，S20220114，孙雪
{ id: 540, username: 'S20220114', password: '123456', role: 'student', name: '孙雪', student_id: 419 },
// student_id=420：文档id=420，S20220115，朱亮
{ id: 541, username: 'S20220115', password: '123456', role: 'student', name: '朱亮', student_id: 420 },
// student_id=421：文档id=421，S20230101，马文
{ id: 542, username: 'S20230101', password: '123456', role: 'student', name: '马文', student_id: 421 },
// student_id=422：文档id=422，S20230102，黄梅
{ id: 543, username: 'S20230102', password: '123456', role: 'student', name: '黄梅', student_id: 422 },
// student_id=423：文档id=423，S20230103，林波
{ id: 544, username: 'S20230103', password: '123456', role: 'student', name: '林波', student_id: 423 },
// student_id=424：文档id=424，S20230104，许佳
{ id: 545, username: 'S20230104', password: '123456', role: 'student', name: '许佳', student_id: 424 },
// student_id=425：文档id=425，S20230105，何鹏
{ id: 546, username: 'S20230105', password: '123456', role: 'student', name: '何鹏', student_id: 425 },
// student_id=426：文档id=426，S20230106，谢莉
{ id: 547, username: 'S20230106', password: '123456', role: 'student', name: '谢莉', student_id: 426 },
// student_id=427：文档id=427，S20230107，罗勇
{ id: 548, username: 'S20230107', password: '123456', role: 'student', name: '罗勇', student_id: 427 },
// student_id=428：文档id=428，S20230108，高雪
{ id: 549, username: 'S20230108', password: '123456', role: 'student', name: '高雪', student_id: 428 },
// student_id=429：文档id=429，S20230109，林涛
{ id: 550, username: 'S20230109', password: '123456', role: 'student', name: '林涛', student_id: 429 },
// student_id=430：文档id=430，S20230110，张静
{ id: 551, username: 'S20230110', password: '123456', role: 'student', name: '张静', student_id: 430 },
// student_id=431：文档id=431，S20230111，李强
{ id: 552, username: 'S20230111', password: '123456', role: 'student', name: '李强', student_id: 431 },
// student_id=432：文档id=432，S20230112，王敏
{ id: 553, username: 'S20230112', password: '123456', role: 'student', name: '王敏', student_id: 432 },
// student_id=433：文档id=433，S20230113，刘磊
{ id: 554, username: 'S20230113', password: '123456', role: 'student', name: '刘磊', student_id: 433 },
// student_id=434：文档id=434，S20230114，陈浩
{ id: 555, username: 'S20230114', password: '123456', role: 'student', name: '陈浩', student_id: 434 },
// student_id=435：文档id=435，S20230115，赵丽
{ id: 556, username: 'S20230115', password: '123456', role: 'student', name: '赵丽', student_id: 435 },
// student_id=436：文档id=436，S20240091，吴勇
{ id: 557, username: 'S20240091', password: '123456', role: 'student', name: '吴勇', student_id: 436 },
// student_id=437：文档id=437，S20240092，周红
{ id: 558, username: 'S20240092', password: '123456', role: 'student', name: '周红', student_id: 437 },
// student_id=438：文档id=438，S20240093，徐涛
{ id: 559, username: 'S20240093', password: '123456', role: 'student', name: '徐涛', student_id: 438 },
// student_id=439：文档id=439，S20240094，孙雪
{ id: 560, username: 'S20240094', password: '123456', role: 'student', name: '孙雪', student_id: 439 },
// student_id=440：文档id=440，S20240095，朱亮
{ id: 561, username: 'S20240095', password: '123456', role: 'student', name: '朱亮', student_id: 440 },
// student_id=441：文档id=441，S20210116，郑音
{ id: 562, username: 'S20210116', password: '123456', role: 'student', name: '郑音', student_id: 441 },
// student_id=442：文档id=442，S20210117，冯美
{ id: 563, username: 'S20210117', password: '123456', role: 'student', name: '冯美', student_id: 442 },
// student_id=443：文档id=443，S20210118，韩设
{ id: 564, username: 'S20210118', password: '123456', role: 'student', name: '韩设', student_id: 443 },
// student_id=444：文档id=444，S20210119，杨舞
{ id: 565, username: 'S20210119', password: '123456', role: 'student', name: '杨舞', student_id: 444 },
// student_id=445：文档id=445，S20210120，朱涛
{ id: 566, username: 'S20210120', password: '123456', role: 'student', name: '朱涛', student_id: 445 },
// student_id=446：文档id=446，S20210121，秦丽
{ id: 567, username: 'S20210121', password: '123456', role: 'student', name: '秦丽', student_id: 446 },
// student_id=447：文档id=447，S20210122，何勇
{ id: 568, username: 'S20210122', password: '123456', role: 'student', name: '何勇', student_id: 447 },
// student_id=448：文档id=448，S20210123，许婷
{ id: 569, username: 'S20210123', password: '123456', role: 'student', name: '许婷', student_id: 448 },
// student_id=449：文档id=449，S20210124，谢强
{ id: 570, username: 'S20210124', password: '123456', role: 'student', name: '谢强', student_id: 449 },
// student_id=450：文档id=450，S20210125，罗莉
{ id: 571, username: 'S20210125', password: '123456', role: 'student', name: '罗莉', student_id: 450 },
// student_id=451：文档id=451，S20210126，张伟
{ id: 572, username: 'S20210126', password: '123456', role: 'student', name: '张伟', student_id: 451 },
// student_id=452：文档id=452，S20210127，李娜
{ id: 573, username: 'S20210127', password: '123456', role: 'student', name: '李娜', student_id: 452 },
// student_id=453：文档id=453，S20210128，王强
{ id: 574, username: 'S20210128', password: '123456', role: 'student', name: '王强', student_id: 453 },
// student_id=454：文档id=454，S20210129，赵敏
{ id: 575, username: 'S20210129', password: '123456', role: 'student', name: '赵敏', student_id: 454 },
// student_id=455：文档id=455，S20210130，陈娟
{ id: 576, username: 'S20210130', password: '123456', role: 'student', name: '陈娟', student_id: 455 },
// student_id=456：文档id=456，S20220116，刘军
{ id: 577, username: 'S20220116', password: '123456', role: 'student', name: '刘军', student_id: 456 },
// student_id=457：文档id=457，S20220117，吴梅
{ id: 578, username: 'S20220117', password: '123456', role: 'student', name: '吴梅', student_id: 457 },
// student_id=458：文档id=458，S20220118，周峰
{ id: 579, username: 'S20220118', password: '123456', role: 'student', name: '周峰', student_id: 458 },
// student_id=459：文档id=459，S20220119，徐燕
{ id: 580, username: 'S20220119', password: '123456', role: 'student', name: '徐燕', student_id: 459 },
// student_id=460：文档id=460，S20220120，孙杰
{ id: 581, username: 'S20220120', password: '123456', role: 'student', name: '孙杰', student_id: 460 },
// student_id=461：文档id=461，S20220121，朱琳
{ id: 582, username: 'S20220121', password: '123456', role: 'student', name: '朱琳', student_id: 461 },
// student_id=462：文档id=462，S20220122，马涛
{ id: 583, username: 'S20220122', password: '123456', role: 'student', name: '马涛', student_id: 462 },
// student_id=463：文档id=463，S20220123，黄丽
{ id: 584, username: 'S20220123', password: '123456', role: 'student', name: '黄丽', student_id: 463 },
// student_id=464：文档id=464，S20220124，林峰
{ id: 585, username: 'S20220124', password: '123456', role: 'student', name: '林峰', student_id: 464 },
// student_id=465：文档id=465，S20220125，许娟
{ id: 586, username: 'S20220125', password: '123456', role: 'student', name: '许娟', student_id: 465 },
// student_id=466：文档id=466，S20220126，何强
{ id: 587, username: 'S20220126', password: '123456', role: 'student', name: '何强', student_id: 466 },
// student_id=467：文档id=467，S20220127，谢婷
{ id: 588, username: 'S20220127', password: '123456', role: 'student', name: '谢婷', student_id: 467 },
// student_id=468：文档id=468，S20220128，罗勇
{ id: 589, username: 'S20220128', password: '123456', role: 'student', name: '罗勇', student_id: 468 },
// student_id=469：文档id=469，S20220129，高雪
{ id: 590, username: 'S20220129', password: '123456', role: 'student', name: '高雪', student_id: 469 },
// student_id=470：文档id=470，S20220130，林涛
{ id: 591, username: 'S20220130', password: '123456', role: 'student', name: '林涛', student_id: 470 },
// student_id=471：文档id=471，S20230116，张静
{ id: 592, username: 'S20230116', password: '123456', role: 'student', name: '张静', student_id: 471 },
// student_id=472：文档id=472，S20230117，李强
{ id: 593, username: 'S20230117', password: '123456', role: 'student', name: '李强', student_id: 472 },
// student_id=473：文档id=473，S20230118，王敏
{ id: 594, username: 'S20230118', password: '123456', role: 'student', name: '王敏', student_id: 473 },
// student_id=474：文档id=474，S20230119，刘磊
{ id: 595, username: 'S20230119', password: '123456', role: 'student', name: '刘磊', student_id: 474 },
// student_id=475：文档id=475，S20230120，陈浩
{ id: 596, username: 'S20230120', password: '123456', role: 'student', name: '陈浩', student_id: 475 },
// student_id=476：文档id=476，S20230121，赵丽
{ id: 597, username: 'S20230121', password: '123456', role: 'student', name: '赵丽', student_id: 476 },
// student_id=477：文档id=477，S20230122，吴勇
{ id: 598, username: 'S20230122', password: '123456', role: 'student', name: '吴勇', student_id: 477 },
// student_id=478：文档id=478，S20230123，周红
{ id: 599, username: 'S20230123', password: '123456', role: 'student', name: '周红', student_id: 478 },
// student_id=479：文档id=479，S20230124，徐涛
{ id: 600, username: 'S20230124', password: '123456', role: 'student', name: '徐涛', student_id: 479 },
// student_id=480：文档id=480，S20230125，孙雪
{ id: 601, username: 'S20230125', password: '123456', role: 'student', name: '孙雪', student_id: 480 },
// student_id=481：文档id=481，S20230126，朱亮
{ id: 602, username: 'S20230126', password: '123456', role: 'student', name: '朱亮', student_id: 481 },
// student_id=482：文档id=482，S20230127，马文
{ id: 603, username: 'S20230127', password: '123456', role: 'student', name: '马文', student_id: 482 },
// student_id=483：文档id=483，S20230128，黄梅
{ id: 604, username: 'S20230128', password: '123456', role: 'student', name: '黄梅', student_id: 483 },
// student_id=484：文档id=484，S20230129，林波
{ id: 605, username: 'S20230129', password: '123456', role: 'student', name: '林波', student_id: 484 },
// student_id=485：文档id=485，S20230130，许佳
{ id: 606, username: 'S20230130', password: '123456', role: 'student', name: '许佳', student_id: 485 },
// student_id=486：文档id=486，S20240096，何鹏
{ id: 607, username: 'S20240096', password: '123456', role: 'student', name: '何鹏', student_id: 486 },
// student_id=487：文档id=487，S20240097，谢莉
{ id: 608, username: 'S20240097', password: '123456', role: 'student', name: '谢莉', student_id: 487 },
// student_id=488：文档id=488，S20240098，罗勇
{ id: 609, username: 'S20240098', password: '123456', role: 'student', name: '罗勇', student_id: 488 },
// student_id=489：文档id=489，S20240099，高雪
{ id: 610, username: 'S20240099', password: '123456', role: 'student', name: '高雪', student_id: 489 },
// student_id=490：文档id=490，S20240100，林涛
{ id: 611, username: 'S20240100', password: '123456', role: 'student', name: '林涛', student_id: 490 },
// student_id=491：文档id=491，S20210131，朱体
{ id: 612, username: 'S20210131', password: '123456', role: 'student', name: '朱体', student_id: 491 },
// student_id=492：文档id=492，S20210132，秦运
{ id: 613, username: 'S20210132', password: '123456', role: 'student', name: '秦运', student_id: 492 },
// student_id=493：文档id=493，S20210133，何社
{ id: 614, username: 'S20210133', password: '123456', role: 'student', name: '何社', student_id: 493 },
// student_id=494：文档id=494，S20210134，许体
{ id: 615, username: 'S20210134', password: '123456', role: 'student', name: '许体', student_id: 494 },
// student_id=495：文档id=495，S20210135，韩勇
{ id: 616, username: 'S20210135', password: '123456', role: 'student', name: '韩勇', student_id: 495 },
// student_id=496：文档id=496，S20210136，杨雪
{ id: 617, username: 'S20210136', password: '123456', role: 'student', name: '杨雪', student_id: 496 },
// student_id=497：文档id=497，S20210137，刘涛
{ id: 618, username: 'S20210137', password: '123456', role: 'student', name: '刘涛', student_id: 497 },
// student_id=498：文档id=498，S20210138，林涛
{ id: 619, username: 'S20210138', password: '123456', role: 'student', name: '林涛', student_id: 498 },
// student_id=499：文档id=499，S20210139，张静
{ id: 620, username: 'S20210139', password: '123456', role: 'student', name: '张静', student_id: 499 },
// student_id=500：文档id=500，S20210140，李强
{ id: 621, username: 'S20210140', password: '123456', role: 'student', name: '李强', student_id: 500 },
// student_id=503：文档id=503，S20210143，陈浩
{ id: 624, username: 'S20210143', password: '123456', role: 'student', name: '陈浩', student_id: 503 },
// student_id=504：文档id=504，S20210144，赵丽
{ id: 625, username: 'S20210144', password: '123456', role: 'student', name: '赵丽', student_id: 504 },
// student_id=505：文档id=505，S20210145，吴勇
{ id: 626, username: 'S20210145', password: '123456', role: 'student', name: '吴勇', student_id: 505 },
// student_id=506：文档id=506，S20220131，周红
{ id: 627, username: 'S20220131', password: '123456', role: 'student', name: '周红', student_id: 506 },
// student_id=507：文档id=507，S20220132，徐涛
{ id: 628, username: 'S20220132', password: '123456', role: 'student', name: '徐涛', student_id: 507 },
// student_id=508：文档id=508，S20220133，孙雪
{ id: 629, username: 'S20220133', password: '123456', role: 'student', name: '孙雪', student_id: 508 },
// student_id=509：文档id=509，S20220134，朱亮
{ id: 630, username: 'S20220134', password: '123456', role: 'student', name: '朱亮', student_id: 509 },
// student_id=510：文档id=510，S20220135，马文
{ id: 631, username: 'S20220135', password: '123456', role: 'student', name: '马文', student_id: 510 },
// student_id=511：文档id=511，S20220136，黄梅
{ id: 632, username: 'S20220136', password: '123456', role: 'student', name: '黄梅', student_id: 511 },
// student_id=512：文档id=512，S20220137，林波
{ id: 633, username: 'S20220137', password: '123456', role: 'student', name: '林波', student_id: 512 },
// student_id=513：文档id=513，S20220138，许佳
{ id: 634, username: 'S20220138', password: '123456', role: 'student', name: '许佳', student_id: 513 },
// student_id=514：文档id=514，S20220139，何鹏
{ id: 635, username: 'S20220139', password: '123456', role: 'student', name: '何鹏', student_id: 514 },
// student_id=515：文档id=515，S20220140，谢莉
{ id: 636, username: 'S20220140', password: '123456', role: 'student', name: '谢莉', student_id: 515 },
// student_id=516：文档id=516，S20220141，罗勇
{ id: 637, username: 'S20220141', password: '123456', role: 'student', name: '罗勇', student_id: 516 },
// student_id=517：文档id=517，S20220142，高雪
{ id: 638, username: 'S20220142', password: '123456', role: 'student', name: '高雪', student_id: 517 },
// student_id=518：文档id=518，S20220143，林涛
{ id: 639, username: 'S20220143', password: '123456', role: 'student', name: '林涛', student_id: 518 },
// student_id=519：文档id=519，S20220144，张静
{ id: 640, username: 'S20220144', password: '123456', role: 'student', name: '张静', student_id: 519 },
// student_id=520：文档id=520，S20220145，李强
{ id: 641, username: 'S20220145', password: '123456', role: 'student', name: '李强', student_id: 520 },
// student_id=521：文档id=521，S20230131，王敏
{ id: 642, username: 'S20230131', password: '123456', role: 'student', name: '王敏', student_id: 521 },
// student_id=522：文档id=522，S20230132，刘磊
{ id: 643, username: 'S20230132', password: '123456', role: 'student', name: '刘磊', student_id: 522 },
// student_id=523：文档id=523，S20230133，陈浩
{ id: 644, username: 'S20230133', password: '123456', role: 'student', name: '陈浩', student_id: 523 },
// student_id=524：文档id=524，S20230134，赵丽
{ id: 645, username: 'S20230134', password: '123456', role: 'student', name: '赵丽', student_id: 524 },
// student_id=525：文档id=525，S20230135，吴勇
{ id: 646, username: 'S20230135', password: '123456', role: 'student', name: '吴勇', student_id: 525 },
// student_id=526：文档id=526，S20230136，周红
{ id: 647, username: 'S20230136', password: '123456', role: 'student', name: '周红', student_id: 526 },
// student_id=527：文档id=527，S20230137，徐涛
{ id: 648, username: 'S20230137', password: '123456', role: 'student', name: '徐涛', student_id: 527 },
// student_id=528：文档id=528，S20230138，孙雪
{ id: 649, username: 'S20230138', password: '123456', role: 'student', name: '孙雪', student_id: 528 },
// student_id=529：文档id=529，S20230139，朱亮
{ id: 650, username: 'S20230139', password: '123456', role: 'student', name: '朱亮', student_id: 529 },
// student_id=530：文档id=530，S20230140，马文
{ id: 651, username: 'S20230140', password: '123456', role: 'student', name: '马文', student_id: 530 },
// student_id=531：文档id=531，S20230141，黄梅
{ id: 652, username: 'S20230141', password: '123456', role: 'student', name: '黄梅', student_id: 531 },
// student_id=532：文档id=532，S20230142，林波
{ id: 653, username: 'S20230142', password: '123456', role: 'student', name: '林波', student_id: 532 },
// student_id=533：文档id=533，S20230143，许佳
{ id: 654, username: 'S20230143', password: '123456', role: 'student', name: '许佳', student_id: 533 },
// student_id=534：文档id=534，S20230144，何鹏
{ id: 655, username: 'S20230144', password: '123456', role: 'student', name: '何鹏', student_id: 534 },
// student_id=535：文档id=535，S20230145，谢莉
{ id: 656, username: 'S20230145', password: '123456', role: 'student', name: '谢莉', student_id: 535 },
// student_id=536：文档id=536，S20240101，罗勇
{ id: 657, username: 'S20240101', password: '123456', role: 'student', name: '罗勇', student_id: 536 },
// student_id=537：文档id=537，S20240102，高雪
{ id: 658, username: 'S20240102', password: '123456', role: 'student', name: '高雪', student_id: 537 },
// student_id=538：文档id=538，S20240103，林涛
{ id: 659, username: 'S20240103', password: '123456', role: 'student', name: '林涛', student_id: 538 },
// student_id=539：文档id=539，S20240104，张静
{ id: 660, username: 'S20240104', password: '123456', role: 'student', name: '张静', student_id: 539 },
// student_id=540：文档id=540，S20240105，李强（文档明确id=540为李强）
{ id: 661, username: 'S20240105', password: '123456', role: 'student', name: '李强', student_id: 540 },
    
    // 2025级学生账号数据
    { id: 662, username: 'S20250001', password: '123456', role: 'student', name: '张明', student_id: 541 },
    { id: 663, username: 'S20250002', password: '123456', role: 'student', name: '李娜', student_id: 542 },
    { id: 664, username: 'S20250003', password: '123456', role: 'student', name: '王强', student_id: 543 },
    { id: 665, username: 'S20250004', password: '123456', role: 'student', name: '刘丽', student_id: 544 },
    { id: 666, username: 'S20250005', password: '123456', role: 'student', name: '陈浩', student_id: 545 },
    { id: 667, username: 'S20250006', password: '123456', role: 'student', name: '赵雪', student_id: 546 },
    { id: 668, username: 'S20250007', password: '123456', role: 'student', name: '吴勇', student_id: 547 },
    { id: 669, username: 'S20250008', password: '123456', role: 'student', name: '周红', student_id: 548 },
    { id: 670, username: 'S20250009', password: '123456', role: 'student', name: '徐涛', student_id: 549 },
    { id: 671, username: 'S20250010', password: '123456', role: 'student', name: '孙静', student_id: 550 },
    { id: 672, username: 'S20250011', password: '123456', role: 'student', name: '马超', student_id: 551 },
    { id: 673, username: 'S20250012', password: '123456', role: 'student', name: '朱琳', student_id: 552 },
    { id: 674, username: 'S20250013', password: '123456', role: 'student', name: '胡军', student_id: 553 },
    { id: 675, username: 'S20250014', password: '123456', role: 'student', name: '郭敏', student_id: 554 },
    { id: 676, username: 'S20250015', password: '123456', role: 'student', name: '何伟', student_id: 555 },
    { id: 677, username: 'S20250016', password: '123456', role: 'student', name: '罗芳', student_id: 556 },
    { id: 678, username: 'S20250017', password: '123456', role: 'student', name: '高强', student_id: 557 },
    { id: 679, username: 'S20250018', password: '123456', role: 'student', name: '林雪', student_id: 558 },
    { id: 680, username: 'S20250019', password: '123456', role: 'student', name: '张涛', student_id: 559 },
    { id: 681, username: 'S20250020', password: '123456', role: 'student', name: '李静', student_id: 560 },
    { id: 682, username: 'S20250021', password: '123456', role: 'student', name: '王磊', student_id: 561 },
    { id: 683, username: 'S20250022', password: '123456', role: 'student', name: '刘丽', student_id: 562 },
    { id: 684, username: 'S20250023', password: '123456', role: 'student', name: '陈浩', student_id: 563 },
    { id: 685, username: 'S20250024', password: '123456', role: 'student', name: '赵雪', student_id: 564 },
    { id: 686, username: 'S20250025', password: '123456', role: 'student', name: '吴勇', student_id: 565 },
    { id: 687, username: 'S20250026', password: '123456', role: 'student', name: '周涛', student_id: 566 },
    { id: 688, username: 'S20250027', password: '123456', role: 'student', name: '徐静', student_id: 567 },
    { id: 689, username: 'S20250028', password: '123456', role: 'student', name: '孙伟', student_id: 568 },
    { id: 690, username: 'S20250029', password: '123456', role: 'student', name: '马丽', student_id: 569 },
    { id: 691, username: 'S20250030', password: '123456', role: 'student', name: '朱军', student_id: 570 },
    { id: 692, username: 'S20250031', password: '123456', role: 'student', name: '胡敏', student_id: 571 },
    { id: 693, username: 'S20250032', password: '123456', role: 'student', name: '郭强', student_id: 572 },
    { id: 694, username: 'S20250033', password: '123456', role: 'student', name: '何雪', student_id: 573 },
    { id: 695, username: 'S20250034', password: '123456', role: 'student', name: '罗勇', student_id: 574 },
    { id: 696, username: 'S20250035', password: '123456', role: 'student', name: '高丽', student_id: 575 },
    { id: 697, username: 'S20250036', password: '123456', role: 'student', name: '林涛', student_id: 576 },
    { id: 698, username: 'S20250037', password: '123456', role: 'student', name: '张雪', student_id: 577 },
    { id: 699, username: 'S20250038', password: '123456', role: 'student', name: '李军', student_id: 578 },
    { id: 700, username: 'S20250039', password: '123456', role: 'student', name: '王敏', student_id: 579 },
    { id: 701, username: 'S20250040', password: '123456', role: 'student', name: '刘强', student_id: 580 },
    { id: 702, username: 'S20250041', password: '123456', role: 'student', name: '陈丽', student_id: 581 },
    { id: 703, username: 'S20250042', password: '123456', role: 'student', name: '赵军', student_id: 582 },
    { id: 704, username: 'S20250043', password: '123456', role: 'student', name: '吴雪', student_id: 583 },
    { id: 705, username: 'S20250044', password: '123456', role: 'student', name: '周涛', student_id: 584 },
    { id: 706, username: 'S20250045', password: '123456', role: 'student', name: '徐静', student_id: 585 },
    { id: 707, username: 'S20250046', password: '123456', role: 'student', name: '孙伟', student_id: 586 },
    { id: 708, username: 'S20250047', password: '123456', role: 'student', name: '马丽', student_id: 587 },
    { id: 709, username: 'S20250048', password: '123456', role: 'student', name: '朱军', student_id: 588 },
    { id: 710, username: 'S20250049', password: '123456', role: 'student', name: '胡敏', student_id: 589 },
    { id: 711, username: 'S20250050', password: '123456', role: 'student', name: '郭强', student_id: 590 },
    { id: 712, username: 'S20250051', password: '123456', role: 'student', name: '何丽', student_id: 591 },
    { id: 713, username: 'S20250052', password: '123456', role: 'student', name: '罗军', student_id: 592 },
    { id: 714, username: 'S20250053', password: '123456', role: 'student', name: '高雪', student_id: 593 },
    { id: 715, username: 'S20250054', password: '123456', role: 'student', name: '林涛', student_id: 594 },
    { id: 716, username: 'S20250055', password: '123456', role: 'student', name: '张静', student_id: 595 },
    { id: 717, username: 'S20250056', password: '123456', role: 'student', name: '李强', student_id: 596 },
    { id: 718, username: 'S20250057', password: '123456', role: 'student', name: '王敏', student_id: 597 },
    { id: 719, username: 'S20250058', password: '123456', role: 'student', name: '刘磊', student_id: 598 },
    { id: 720, username: 'S20250059', password: '123456', role: 'student', name: '陈浩', student_id: 599 },
    { id: 721, username: 'S20250060', password: '123456', role: 'student', name: '赵丽', student_id: 600 },
    { id: 722, username: 'S20250061', password: '123456', role: 'student', name: '吴勇', student_id: 601 },
    { id: 723, username: 'S20250062', password: '123456', role: 'student', name: '周红', student_id: 602 },
    { id: 724, username: 'S20250063', password: '123456', role: 'student', name: '徐涛', student_id: 603 },
    { id: 725, username: 'S20250064', password: '123456', role: 'student', name: '孙静', student_id: 604 },
    { id: 726, username: 'S20250065', password: '123456', role: 'student', name: '马超', student_id: 605 },
    { id: 727, username: 'S20250066', password: '123456', role: 'student', name: '朱琳', student_id: 606 },
    { id: 728, username: 'S20250067', password: '123456', role: 'student', name: '胡军', student_id: 607 },
    { id: 729, username: 'S20250068', password: '123456', role: 'student', name: '郭敏', student_id: 608 },
    { id: 730, username: 'S20250069', password: '123456', role: 'student', name: '何伟', student_id: 609 },
    { id: 731, username: 'S20250070', password: '123456', role: 'student', name: '罗芳', student_id: 610 },
    { id: 732, username: 'S20250071', password: '123456', role: 'student', name: '高强', student_id: 611 },
    { id: 733, username: 'S20250072', password: '123456', role: 'student', name: '林雪', student_id: 612 },
    { id: 734, username: 'S20250073', password: '123456', role: 'student', name: '张涛', student_id: 613 },
    { id: 735, username: 'S20250074', password: '123456', role: 'student', name: '李静', student_id: 614 },
    { id: 736, username: 'S20250075', password: '123456', role: 'student', name: '王磊', student_id: 615 },
    { id: 737, username: 'S20250076', password: '123456', role: 'student', name: '刘丽', student_id: 616 },
    { id: 738, username: 'S20250077', password: '123456', role: 'student', name: '陈浩', student_id: 617 },
    { id: 739, username: 'S20250078', password: '123456', role: 'student', name: '赵雪', student_id: 618 },
    { id: 740, username: 'S20250079', password: '123456', role: 'student', name: '吴勇', student_id: 619 },
    { id: 741, username: 'S20250080', password: '123456', role: 'student', name: '周红', student_id: 620 },
    { id: 742, username: 'S20250081', password: '123456', role: 'student', name: '徐涛', student_id: 621 },
    { id: 743, username: 'S20250082', password: '123456', role: 'student', name: '孙静', student_id: 622 },
    { id: 744, username: 'S20250083', password: '123456', role: 'student', name: '马超', student_id: 623 },
    { id: 745, username: 'S20250084', password: '123456', role: 'student', name: '朱琳', student_id: 624 },
    { id: 746, username: 'S20250085', password: '123456', role: 'student', name: '胡军', student_id: 625 },
    { id: 747, username: 'S20250086', password: '123456', role: 'student', name: '郭敏', student_id: 626 },
    { id: 748, username: 'S20250087', password: '123456', role: 'student', name: '何伟', student_id: 627 },
    { id: 749, username: 'S20250088', password: '123456', role: 'student', name: '罗芳', student_id: 628 },
    { id: 750, username: 'S20250089', password: '123456', role: 'student', name: '高强', student_id: 629 },
    { id: 751, username: 'S20250090', password: '123456', role: 'student', name: '林雪', student_id: 630 },
    { id: 752, username: 'S20250091', password: '123456', role: 'student', name: '张涛', student_id: 631 },
    { id: 753, username: 'S20250092', password: '123456', role: 'student', name: '李静', student_id: 632 },
    { id: 754, username: 'S20250093', password: '123456', role: 'student', name: '王磊', student_id: 633 },
    { id: 755, username: 'S20250094', password: '123456', role: 'student', name: '刘丽', student_id: 634 },
    { id: 756, username: 'S20250095', password: '123456', role: 'student', name: '陈浩', student_id: 635 },
    { id: 757, username: 'S20250096', password: '123456', role: 'student', name: '赵雪', student_id: 636 },
    { id: 758, username: 'S20250097', password: '123456', role: 'student', name: '吴勇', student_id: 637 },
    { id: 759, username: 'S20250098', password: '123456', role: 'student', name: '周红', student_id: 638 },
    { id: 760, username: 'S20250099', password: '123456', role: 'student', name: '徐涛', student_id: 639 },
    { id: 761, username: 'S20250100', password: '123456', role: 'student', name: '孙静', student_id: 640 },
    { id: 762, username: 'S20250101', password: '123456', role: 'student', name: '马超', student_id: 641 },
    { id: 763, username: 'S20250102', password: '123456', role: 'student', name: '朱琳', student_id: 642 },
    { id: 764, username: 'S20250103', password: '123456', role: 'student', name: '胡军', student_id: 643 },
    { id: 765, username: 'S20250104', password: '123456', role: 'student', name: '郭敏', student_id: 644 },
    { id: 766, username: 'S20250105', password: '123456', role: 'student', name: '何伟', student_id: 645 }
  ],
  // 报修数据
  repairs: [
    { id: 1, student_id: 1, student_name: '张明', student_no: 'S20210001', room: 'A101', equipment: '空调', problem: '空调不制冷', description: '宿舍空调无法制冷，温度一直很高', status: 'pending', priority: 'high', created_at: '2024-01-15 09:30:00', updated_at: '2024-01-15 09:30:00' },
    { id: 2, student_id: 2, student_name: '李华', student_no: 'S20210002', room: 'A102', equipment: '热水器', problem: '热水器故障', description: '热水器无法加热，没有热水供应', status: 'in_progress', priority: 'medium', created_at: '2024-01-14 14:20:00', updated_at: '2024-01-15 10:15:00' },
    { id: 3, student_id: 3, student_name: '王芳', student_no: 'S20210003', room: 'A103', equipment: '门锁', problem: '门锁损坏', description: '宿舍门锁无法正常开关，需要更换', status: 'completed', priority: 'high', created_at: '2024-01-13 16:45:00', updated_at: '2024-01-14 11:30:00' },
    { id: 4, student_id: 4, student_name: '刘强', student_no: 'S20210004', room: 'A201', equipment: '网络', problem: '网络连接问题', description: '宿舍网络经常断线，影响学习', status: 'pending', priority: 'medium', created_at: '2024-01-16 08:15:00', updated_at: '2024-01-16 08:15:00' },
    { id: 5, student_id: 5, student_name: '陈静', student_no: 'S20210005', room: 'A202', equipment: '电灯', problem: '电灯不亮', description: '宿舍电灯无法正常点亮', status: 'in_progress', priority: 'low', created_at: '2024-01-15 19:30:00', updated_at: '2024-01-16 09:00:00' },
    { id: 6, student_id: 6, student_name: '赵军', student_no: 'S20210006', room: 'A203', equipment: '水龙头', problem: '水龙头漏水', description: '洗手间水龙头一直滴水，浪费水资源', status: 'completed', priority: 'medium', created_at: '2024-01-12 10:20:00', updated_at: '2024-01-13 15:45:00' },
    { id: 7, student_id: 7, student_name: '吴敏', student_no: 'S20210007', room: 'A301', equipment: '床铺', problem: '床铺损坏', description: '床铺木板断裂，影响睡眠质量', status: 'pending', priority: 'high', created_at: '2024-01-16 12:00:00', updated_at: '2024-01-16 12:00:00' },
    { id: 8, student_id: 8, student_name: '周磊', student_no: 'S20210008', room: 'A302', equipment: '插座', problem: '插座无电', description: '宿舍插座没有电，无法充电', status: 'in_progress', priority: 'high', created_at: '2024-01-15 20:30:00', updated_at: '2024-01-16 08:45:00' },
    { id: 9, student_id: 9, student_name: '徐浩', student_no: 'S20210009', room: 'A303', equipment: '窗户', problem: '窗户无法关闭', description: '宿舍窗户卡住无法正常关闭', status: 'completed', priority: 'medium', created_at: '2024-01-11 15:10:00', updated_at: '2024-01-12 10:30:00' },
    { id: 10, student_id: 10, student_name: '孙丽', student_no: 'S20210010', room: 'A401', equipment: '洗衣机', problem: '洗衣机故障', description: '公共洗衣机无法正常运转', status: 'pending', priority: 'medium', created_at: '2024-01-16 07:45:00', updated_at: '2024-01-16 07:45:00' }
  ],
  // 班级数据 (基于现有学生数据生成)
  classes: [
    // 计算机学院班级
    { id: 1, name: '计算机学院2021级1班', college_id: 1, grade: 2021, major: '计算机科学与技术', class_teacher: '张教授', student_count: 4, status: '在读' },
    { id: 2, name: '计算机学院2022级1班', college_id: 1, grade: 2022, major: '计算机科学与技术', class_teacher: '李老师', student_count: 4, status: '在读' },
    { id: 3, name: '计算机学院2022级2班', college_id: 1, grade: 2022, major: '软件工程', class_teacher: '王老师', student_count: 1, status: '在读' },
    { id: 4, name: '计算机学院2023级1班', college_id: 1, grade: 2023, major: '软件工程', class_teacher: '刘老师', student_count: 2, status: '在读' },
    { id: 5, name: '计算机学院2023级2班', college_id: 1, grade: 2023, major: '网络工程', class_teacher: '谢老师', student_count: 2, status: '在读' },
    { id: 6, name: '计算机学院2024级1班', college_id: 1, grade: 2024, major: '网络工程', class_teacher: '罗老师', student_count: 2, status: '在读' },
    { id: 7, name: '计算机学院2024级2班', college_id: 1, grade: 2024, major: '计算机科学与技术', class_teacher: '张教授', student_count: 3, status: '在读' },
    
    // 经济管理学院班级
    { id: 8, name: '经济管理学院2021级1班', college_id: 2, grade: 2021, major: '工商管理', class_teacher: '陈教授', student_count: 2, status: '在读' },
    { id: 9, name: '经济管理学院2021级2班', college_id: 2, grade: 2021, major: '会计学', class_teacher: '赵老师', student_count: 1, status: '在读' },
    { id: 10, name: '经济管理学院2022级1班', college_id: 2, grade: 2022, major: '工商管理', class_teacher: '孙老师', student_count: 1, status: '在读' },
    { id: 11, name: '经济管理学院2022级2班', college_id: 2, grade: 2022, major: '会计学', class_teacher: '高老师', student_count: 1, status: '在读' },
    { id: 12, name: '经济管理学院2023级1班', college_id: 2, grade: 2023, major: '会计学', class_teacher: '林老师', student_count: 1, status: '在读' },
    { id: 13, name: '经济管理学院2023级2班', college_id: 2, grade: 2023, major: '金融学', class_teacher: '陈教授', student_count: 1, status: '在读' },
    { id: 14, name: '经济管理学院2024级1班', college_id: 2, grade: 2024, major: '金融学', class_teacher: '赵老师', student_count: 1, status: '在读' },
    { id: 15, name: '经济管理学院2024级2班', college_id: 2, grade: 2024, major: '工商管理', class_teacher: '孙老师', student_count: 1, status: '在读' },
    { id: 16, name: '经济管理学院2021级3班', college_id: 2, grade: 2021, major: '金融学', class_teacher: '高老师', student_count: 1, status: '在读' },
    { id: 17, name: '经济管理学院2022级3班', college_id: 2, grade: 2022, major: '金融学', class_teacher: '林老师', student_count: 1, status: '在读' },
    { id: 18, name: '经济管理学院2023级3班', college_id: 2, grade: 2023, major: '工商管理', class_teacher: '陈教授', student_count: 1, status: '在读' },
    { id: 19, name: '经济管理学院2023级4班', college_id: 2, grade: 2023, major: '金融学', class_teacher: '赵老师', student_count: 1, status: '在读' },
    
    // 文学院班级
    { id: 20, name: '文学院2021级1班', college_id: 3, grade: 2021, major: '汉语言文学', class_teacher: '周教授', student_count: 2, status: '在读' },
    { id: 21, name: '文学院2022级1班', college_id: 3, grade: 2022, major: '英语', class_teacher: '吴老师', student_count: 2, status: '在读' },
    { id: 22, name: '文学院2023级1班', college_id: 3, grade: 2023, major: '汉语言文学', class_teacher: '周教授', student_count: 1, status: '在读' },
    { id: 23, name: '文学院2023级2班', college_id: 3, grade: 2023, major: '英语', class_teacher: '吴老师', student_count: 1, status: '在读' },
    { id: 24, name: '文学院2024级1班', college_id: 3, grade: 2024, major: '汉语言文学', class_teacher: '周教授', student_count: 1, status: '在读' },
    { id: 25, name: '文学院2024级2班', college_id: 3, grade: 2024, major: '英语', class_teacher: '吴老师', student_count: 1, status: '在读' },
    { id: 26, name: '文学院2021级2班', college_id: 3, grade: 2021, major: '汉语言文学', class_teacher: '周教授', student_count: 1, status: '在读' },
    { id: 27, name: '文学院2022级2班', college_id: 3, grade: 2022, major: '英语', class_teacher: '吴老师', student_count: 1, status: '在读' },
    
    // 理学院班级
    { id: 28, name: '理学院2021级1班', college_id: 4, grade: 2021, major: '数学与应用数学', class_teacher: '郑教授', student_count: 2, status: '在读' },
    { id: 29, name: '理学院2022级1班', college_id: 4, grade: 2022, major: '物理学', class_teacher: '冯老师', student_count: 2, status: '在读' },
    { id: 30, name: '理学院2023级1班', college_id: 4, grade: 2023, major: '数学与应用数学', class_teacher: '郑教授', student_count: 1, status: '在读' },
    { id: 31, name: '理学院2023级2班', college_id: 4, grade: 2023, major: '物理学', class_teacher: '冯老师', student_count: 1, status: '在读' },
    { id: 32, name: '理学院2024级1班', college_id: 4, grade: 2024, major: '数学与应用数学', class_teacher: '郑教授', student_count: 1, status: '在读' },
    { id: 33, name: '理学院2024级2班', college_id: 4, grade: 2024, major: '物理学', class_teacher: '冯老师', student_count: 1, status: '在读' },
    { id: 34, name: '理学院2021级2班', college_id: 4, grade: 2021, major: '数学与应用数学', class_teacher: '郑教授', student_count: 1, status: '在读' },
    { id: 35, name: '理学院2022级2班', college_id: 4, grade: 2022, major: '物理学', class_teacher: '冯老师', student_count: 1, status: '在读' },
    
    // 工学院班级
    { id: 36, name: '工学院2021级1班', college_id: 5, grade: 2021, major: '机械工程', class_teacher: '韩教授', student_count: 2, status: '在读' },
    { id: 37, name: '工学院2022级1班', college_id: 5, grade: 2022, major: '电气工程', class_teacher: '杨老师', student_count: 2, status: '在读' },
    { id: 38, name: '工学院2023级1班', college_id: 5, grade: 2023, major: '机械工程', class_teacher: '韩教授', student_count: 1, status: '在读' },
    { id: 39, name: '工学院2023级2班', college_id: 5, grade: 2023, major: '电气工程', class_teacher: '杨老师', student_count: 1, status: '在读' },
    { id: 40, name: '工学院2024级1班', college_id: 5, grade: 2024, major: '机械工程', class_teacher: '韩教授', student_count: 1, status: '在读' },
    { id: 41, name: '工学院2024级2班', college_id: 5, grade: 2024, major: '电气工程', class_teacher: '杨老师', student_count: 1, status: '在读' },
    { id: 42, name: '工学院2021级2班', college_id: 5, grade: 2021, major: '机械工程', class_teacher: '韩教授', student_count: 1, status: '在读' },
    { id: 43, name: '工学院2022级2班', college_id: 5, grade: 2022, major: '电气工程', class_teacher: '杨老师', student_count: 1, status: '在读' },
    
    // 医学院班级
    { id: 44, name: '医学院2021级1班', college_id: 6, grade: 2021, major: '临床医学', class_teacher: '朱教授', student_count: 2, status: '在读' },
    { id: 45, name: '医学院2022级1班', college_id: 6, grade: 2022, major: '护理学', class_teacher: '秦老师', student_count: 2, status: '在读' },
    { id: 46, name: '医学院2023级1班', college_id: 6, grade: 2023, major: '临床医学', class_teacher: '何老师', student_count: 1, status: '在读' },
    { id: 47, name: '医学院2023级2班', college_id: 6, grade: 2023, major: '护理学', class_teacher: '朱教授', student_count: 1, status: '在读' },
    { id: 48, name: '医学院2024级1班', college_id: 6, grade: 2024, major: '临床医学', class_teacher: '秦老师', student_count: 1, status: '在读' },
    { id: 49, name: '医学院2024级2班', college_id: 6, grade: 2024, major: '护理学', class_teacher: '何老师', student_count: 1, status: '在读' },
    
    // 法学院班级
    { id: 50, name: '法学院2021级1班', college_id: 7, grade: 2021, major: '法学', class_teacher: '孙教授', student_count: 2, status: '在读' },
    { id: 51, name: '法学院2022级1班', college_id: 7, grade: 2022, major: '社会工作', class_teacher: '李老师', student_count: 2, status: '在读' },
    { id: 52, name: '法学院2023级1班', college_id: 7, grade: 2023, major: '法学', class_teacher: '王老师', student_count: 1, status: '在读' },
    { id: 53, name: '法学院2023级2班', college_id: 7, grade: 2023, major: '社会工作', class_teacher: '赵老师', student_count: 1, status: '在读' },
    { id: 54, name: '法学院2024级1班', college_id: 7, grade: 2024, major: '法学', class_teacher: '孙教授', student_count: 1, status: '在读' },
    { id: 55, name: '法学院2024级2班', college_id: 7, grade: 2024, major: '社会工作', class_teacher: '李老师', student_count: 1, status: '在读' },
    { id: 56, name: '法学院2021级2班', college_id: 7, grade: 2021, major: '法学', class_teacher: '王老师', student_count: 1, status: '在读' },
    { id: 57, name: '法学院2022级2班', college_id: 7, grade: 2022, major: '社会工作', class_teacher: '赵老师', student_count: 1, status: '在读' },
    
    // 艺术学院班级
    { id: 58, name: '艺术学院2021级1班', college_id: 8, grade: 2021, major: '音乐学', class_teacher: '周教授', student_count: 2, status: '在读' },
    { id: 59, name: '艺术学院2022级1班', college_id: 8, grade: 2022, major: '美术学', class_teacher: '吴老师', student_count: 2, status: '在读' },
    { id: 60, name: '艺术学院2023级1班', college_id: 8, grade: 2023, major: '音乐学', class_teacher: '郑老师', student_count: 1, status: '在读' },
    { id: 61, name: '艺术学院2023级2班', college_id: 8, grade: 2023, major: '美术学', class_teacher: '冯老师', student_count: 1, status: '在读' },
    { id: 62, name: '艺术学院2024级1班', college_id: 8, grade: 2024, major: '音乐学', class_teacher: '韩老师', student_count: 1, status: '在读' },
    { id: 63, name: '艺术学院2024级2班', college_id: 8, grade: 2024, major: '美术学', class_teacher: '周教授', student_count: 1, status: '在读' },
    { id: 64, name: '艺术学院2021级2班', college_id: 8, grade: 2021, major: '音乐学', class_teacher: '吴老师', student_count: 1, status: '在读' },
    { id: 65, name: '艺术学院2022级2班', college_id: 8, grade: 2022, major: '美术学', class_teacher: '郑老师', student_count: 1, status: '在读' },
    
    // 体育学院班级
    { id: 66, name: '体育学院2021级1班', college_id: 9, grade: 2021, major: '体育教育', class_teacher: '杨教授', student_count: 2, status: '在读' },
    { id: 67, name: '体育学院2022级1班', college_id: 9, grade: 2022, major: '运动训练', class_teacher: '朱老师', student_count: 2, status: '在读' },
    { id: 68, name: '体育学院2023级1班', college_id: 9, grade: 2023, major: '体育教育', class_teacher: '秦老师', student_count: 1, status: '在读' },
    { id: 69, name: '体育学院2023级2班', college_id: 9, grade: 2023, major: '运动训练', class_teacher: '何老师', student_count: 1, status: '在读' },
    { id: 70, name: '体育学院2024级1班', college_id: 9, grade: 2024, major: '体育教育', class_teacher: '许老师', student_count: 1, status: '在读' },
    
    // 新增班级 - 为未分配学生创建
    // 计算机学院
    { id: 71, name: '计算机学院2021级3班', college_id: 1, grade: 2021, major: '软件工程', class_teacher: '王老师', student_count: 0, status: '在读' },
    { id: 72, name: '计算机学院2021级4班', college_id: 1, grade: 2021, major: '网络工程', class_teacher: '刘老师', student_count: 0, status: '在读' },
    { id: 73, name: '计算机学院2022级3班', college_id: 1, grade: 2022, major: '网络工程', class_teacher: '陈老师', student_count: 0, status: '在读' },
    { id: 74, name: '计算机学院2023级3班', college_id: 1, grade: 2023, major: '计算机科学与技术', class_teacher: '赵老师', student_count: 0, status: '在读' },
    { id: 75, name: '计算机学院2024级3班', college_id: 1, grade: 2024, major: '软件工程', class_teacher: '孙老师', student_count: 0, status: '在读' },
    
    // 文学院
    { id: 76, name: '文学院2021级3班', college_id: 3, grade: 2021, major: '英语', class_teacher: '周老师', student_count: 0, status: '在读' },
    { id: 77, name: '文学院2022级3班', college_id: 3, grade: 2022, major: '汉语言文学', class_teacher: '吴老师', student_count: 0, status: '在读' },
    
    // 理学院
    { id: 78, name: '理学院2021级3班', college_id: 4, grade: 2021, major: '物理学', class_teacher: '郑老师', student_count: 0, status: '在读' },
    { id: 79, name: '理学院2022级3班', college_id: 4, grade: 2022, major: '数学与应用数学', class_teacher: '冯老师', student_count: 0, status: '在读' },
    
    // 工学院
    { id: 80, name: '工学院2021级3班', college_id: 5, grade: 2021, major: '电气工程', class_teacher: '韩老师', student_count: 0, status: '在读' },
    { id: 81, name: '工学院2022级3班', college_id: 5, grade: 2022, major: '机械工程', class_teacher: '杨老师', student_count: 0, status: '在读' },
    
    // 医学院
    { id: 82, name: '医学院2021级3班', college_id: 6, grade: 2021, major: '护理学', class_teacher: '黄老师', student_count: 0, status: '在读' },
    { id: 83, name: '医学院2022级3班', college_id: 6, grade: 2022, major: '临床医学', class_teacher: '徐老师', student_count: 0, status: '在读' },
    
    // 法学院
    { id: 84, name: '法学院2021级3班', college_id: 7, grade: 2021, major: '社会工作', class_teacher: '马老师', student_count: 0, status: '在读' },
    { id: 85, name: '法学院2022级3班', college_id: 7, grade: 2022, major: '法学', class_teacher: '孙老师', student_count: 0, status: '在读' },
    
    // 艺术学院
    { id: 86, name: '艺术学院2021级3班', college_id: 8, grade: 2021, major: '美术学', class_teacher: '朱老师', student_count: 0, status: '在读' },
    { id: 87, name: '艺术学院2022级3班', college_id: 8, grade: 2022, major: '音乐学', class_teacher: '秦老师', student_count: 0, status: '在读' },
    
    // 体育学院
    { id: 88, name: '体育学院2021级2班', college_id: 9, grade: 2021, major: '运动训练', class_teacher: '何老师', student_count: 0, status: '在读' },
    { id: 89, name: '体育学院2022级2班', college_id: 9, grade: 2022, major: '体育教育', class_teacher: '谢老师', student_count: 0, status: '在读' },
    
    // 2025级班级数据
    // 计算机学院2025级班级
    { id: 90, name: '计算机学院2025级1班', college_id: 1, grade: 2025, major: '计算机科学与技术', class_teacher: '张老师', student_count: 5, status: '在读' },
    { id: 91, name: '计算机学院2025级2班', college_id: 1, grade: 2025, major: '软件工程', class_teacher: '李老师', student_count: 5, status: '在读' },
    { id: 92, name: '计算机学院2025级3班', college_id: 1, grade: 2025, major: '网络工程', class_teacher: '王老师', student_count: 5, status: '在读' },
    
    // 文学院2025级班级
    { id: 93, name: '文学院2025级1班', college_id: 2, grade: 2025, major: '汉语言文学', class_teacher: '刘老师', student_count: 5, status: '在读' },
    { id: 94, name: '文学院2025级2班', college_id: 2, grade: 2025, major: '新闻学', class_teacher: '陈老师', student_count: 5, status: '在读' },
    
    // 经济学院2025级班级
    { id: 95, name: '经济学院2025级1班', college_id: 3, grade: 2025, major: '经济学', class_teacher: '赵老师', student_count: 5, status: '在读' },
    { id: 96, name: '经济学院2025级2班', college_id: 3, grade: 2025, major: '金融学', class_teacher: '孙老师', student_count: 5, status: '在读' },
    { id: 97, name: '经济学院2025级3班', college_id: 3, grade: 2025, major: '国际经济与贸易', class_teacher: '周老师', student_count: 5, status: '在读' },
    
    // 理学院2025级班级
    { id: 98, name: '理学院2025级1班', college_id: 4, grade: 2025, major: '数学与应用数学', class_teacher: '吴老师', student_count: 5, status: '在读' },
    { id: 99, name: '理学院2025级2班', college_id: 4, grade: 2025, major: '物理学', class_teacher: '郑老师', student_count: 5, status: '在读' },
    
    // 工学院2025级班级
    { id: 100, name: '工学院2025级1班', college_id: 5, grade: 2025, major: '机械工程', class_teacher: '冯老师', student_count: 5, status: '在读' },
    { id: 101, name: '工学院2025级2班', college_id: 5, grade: 2025, major: '电气工程', class_teacher: '韩老师', student_count: 5, status: '在读' },
    { id: 102, name: '工学院2025级3班', college_id: 5, grade: 2025, major: '土木工程', class_teacher: '杨老师', student_count: 5, status: '在读' },
    
    // 医学院2025级班级
    { id: 103, name: '医学院2025级1班', college_id: 6, grade: 2025, major: '临床医学', class_teacher: '朱老师', student_count: 5, status: '在读' },
    { id: 104, name: '医学院2025级2班', college_id: 6, grade: 2025, major: '口腔医学', class_teacher: '秦老师', student_count: 5, status: '在读' },
    
    // 法学院2025级班级
    { id: 105, name: '法学院2025级1班', college_id: 7, grade: 2025, major: '法学', class_teacher: '尤老师', student_count: 5, status: '在读' },
    { id: 106, name: '法学院2025级2班', college_id: 7, grade: 2025, major: '政治学与行政学', class_teacher: '许老师', student_count: 5, status: '在读' },
    
    // 艺术学院2025级班级
    { id: 107, name: '艺术学院2025级1班', college_id: 8, grade: 2025, major: '音乐学', class_teacher: '何老师', student_count: 5, status: '在读' },
    { id: 108, name: '艺术学院2025级2班', college_id: 8, grade: 2025, major: '美术学', class_teacher: '谢老师', student_count: 5, status: '在读' },
    
    // 体育学院2025级班级
    { id: 109, name: '体育学院2025级1班', college_id: 9, grade: 2025, major: '体育教育', class_teacher: '吕老师', student_count: 5, status: '在读' },
    { id: 110, name: '体育学院2025级2班', college_id: 9, grade: 2025, major: '运动训练', class_teacher: '施老师', student_count: 5, status: '在读' }
  ],
  // 年级数据
  grades: [
    { 
      id: 1, 
      year: 2021, 
      name: '2021级', 
      enrollment_year: 2021, 
      graduation_year: 2025, 
      status: 'active',
      total_students: 0,
      total_classes: 0,
      description: '2021年入学年级'
    },
    { 
      id: 2, 
      year: 2022, 
      name: '2022级', 
      enrollment_year: 2022, 
      graduation_year: 2026, 
      status: 'active',
      total_students: 0,
      total_classes: 0,
      description: '2022年入学年级'
    },
    { 
      id: 3, 
      year: 2023, 
      name: '2023级', 
      enrollment_year: 2023, 
      graduation_year: 2027, 
      status: 'active',
      total_students: 0,
      total_classes: 0,
      description: '2023年入学年级'
    },
    { 
      id: 4, 
      year: 2024, 
      name: '2024级', 
      enrollment_year: 2024, 
      graduation_year: 2028, 
      status: 'active',
      total_students: 0,
      total_classes: 0,
      description: '2024年入学年级'
    },
    { 
      id: 5, 
      year: 2025, 
      name: '2025级', 
      enrollment_year: 2025, 
      graduation_year: 2029, 
      status: 'active',
      total_students: 0,
      total_classes: 0,
      description: '2025年入学年级'
    }
  ],

  // 专业数据
  majors: [
    // 计算机学院专业
    { id: 1, name: '计算机科学与技术', code: 'CS001', college_id: 1, type: '本科', degree: '学士', duration: 4, status: 'active', description: '培养计算机科学与技术领域的高级专门人才', student_count: 0, course_count: 0 },
    { id: 2, name: '软件工程', code: 'SE001', college_id: 1, type: '本科', degree: '学士', duration: 4, status: 'active', description: '培养软件工程领域的高级专门人才', student_count: 0, course_count: 0 },
    { id: 3, name: '网络工程', code: 'NE001', college_id: 1, type: '本科', degree: '学士', duration: 4, status: 'active', description: '培养网络工程领域的高级专门人才', student_count: 0, course_count: 0 },
    { id: 4, name: '计算机科学与技术', code: 'CS002', college_id: 1, type: '硕士', degree: '硕士', duration: 3, status: 'active', description: '计算机科学与技术硕士研究生专业', student_count: 0, course_count: 0 },
    
    // 文学院专业
    { id: 5, name: '汉语言文学', code: 'CL001', college_id: 2, type: '本科', degree: '学士', duration: 4, status: 'active', description: '培养汉语言文学领域的高级专门人才', student_count: 0, course_count: 0 },
    { id: 6, name: '新闻学', code: 'JN001', college_id: 2, type: '本科', degree: '学士', duration: 4, status: 'active', description: '培养新闻学领域的高级专门人才', student_count: 0, course_count: 0 },
    { id: 7, name: '英语', code: 'EN001', college_id: 2, type: '本科', degree: '学士', duration: 4, status: 'active', description: '培养英语语言文学领域的高级专门人才', student_count: 0, course_count: 0 },
    
    // 经济管理学院专业
    { id: 8, name: '经济学', code: 'EC001', college_id: 3, type: '本科', degree: '学士', duration: 4, status: 'active', description: '培养经济学领域的高级专门人才', student_count: 0, course_count: 0 },
    { id: 9, name: '金融学', code: 'FN001', college_id: 3, type: '本科', degree: '学士', duration: 4, status: 'active', description: '培养金融学领域的高级专门人才', student_count: 0, course_count: 0 },
    { id: 10, name: '国际经济与贸易', code: 'IT001', college_id: 3, type: '本科', degree: '学士', duration: 4, status: 'active', description: '培养国际经济与贸易领域的高级专门人才', student_count: 0, course_count: 0 },
    
    // 理学院专业
    { id: 11, name: '数学与应用数学', code: 'MA001', college_id: 4, type: '本科', degree: '学士', duration: 4, status: 'active', description: '培养数学与应用数学领域的高级专门人才', student_count: 0, course_count: 0 },
    { id: 12, name: '物理学', code: 'PH001', college_id: 4, type: '本科', degree: '学士', duration: 4, status: 'active', description: '培养物理学领域的高级专门人才', student_count: 0, course_count: 0 },
    { id: 13, name: '应用物理学', code: 'AP001', college_id: 4, type: '本科', degree: '学士', duration: 4, status: 'active', description: '培养应用物理学领域的高级专门人才', student_count: 0, course_count: 0 },
    
    // 工学院专业
    { id: 14, name: '机械工程', code: 'ME001', college_id: 5, type: '本科', degree: '学士', duration: 4, status: 'active', description: '培养机械工程领域的高级专门人才', student_count: 0, course_count: 0 },
    { id: 15, name: '电气工程', code: 'EE001', college_id: 5, type: '本科', degree: '学士', duration: 4, status: 'active', description: '培养电气工程领域的高级专门人才', student_count: 0, course_count: 0 },
    { id: 16, name: '土木工程', code: 'CE001', college_id: 5, type: '本科', degree: '学士', duration: 4, status: 'active', description: '培养土木工程领域的高级专门人才', student_count: 0, course_count: 0 },
    
    // 医学院专业
    { id: 17, name: '临床医学', code: 'CM001', college_id: 6, type: '本科', degree: '学士', duration: 5, status: 'active', description: '培养临床医学领域的高级专门人才', student_count: 0, course_count: 0 },
    { id: 18, name: '口腔医学', code: 'OM001', college_id: 6, type: '本科', degree: '学士', duration: 5, status: 'active', description: '培养口腔医学领域的高级专门人才', student_count: 0, course_count: 0 },
    { id: 19, name: '药学', code: 'PHM001', college_id: 6, type: '本科', degree: '学士', duration: 4, status: 'active', description: '培养药学领域的高级专门人才', student_count: 0, course_count: 0 },
    
    // 法学院专业
    { id: 20, name: '法学', code: 'LW001', college_id: 7, type: '本科', degree: '学士', duration: 4, status: 'active', description: '培养法学领域的高级专门人才', student_count: 0, course_count: 0 },
    { id: 21, name: '政治学与行政学', code: 'PS001', college_id: 7, type: '本科', degree: '学士', duration: 4, status: 'active', description: '培养政治学与行政学领域的高级专门人才', student_count: 0, course_count: 0 },
    
    // 艺术学院专业
    { id: 22, name: '音乐学', code: 'MU001', college_id: 8, type: '本科', degree: '学士', duration: 4, status: 'active', description: '培养音乐学领域的高级专门人才', student_count: 0, course_count: 0 },
    { id: 23, name: '美术学', code: 'AR001', college_id: 8, type: '本科', degree: '学士', duration: 4, status: 'active', description: '培养美术学领域的高级专门人才', student_count: 0, course_count: 0 },
    { id: 24, name: '设计学', code: 'DS001', college_id: 8, type: '本科', degree: '学士', duration: 4, status: 'active', description: '培养设计学领域的高级专门人才', student_count: 0, course_count: 0 },
    
    // 体育学院专业
    { id: 25, name: '体育教育', code: 'PE001', college_id: 9, type: '本科', degree: '学士', duration: 4, status: 'active', description: '培养体育教育领域的高级专门人才', student_count: 0, course_count: 0 },
    { id: 26, name: '运动训练', code: 'ST001', college_id: 9, type: '本科', degree: '学士', duration: 4, status: 'active', description: '培养运动训练领域的高级专门人才', student_count: 0, course_count: 0 }
  ],

  // 学生选课表
  student_courses: [
    // 学生ID 1 (张明) - 计算机科学与技术专业 - 2021级
    { id: 1, student_id: 1, course_id: 1, selected_at: '2025-02-01T08:00:00Z' },  // 数据结构
    { id: 2, student_id: 1, course_id: 2, selected_at: '2025-02-01T08:00:00Z' },  // 操作系统
    { id: 3, student_id: 1, course_id: 3, selected_at: '2025-02-01T08:00:00Z' },  // 数据库原理
    { id: 4, student_id: 1, course_id: 4, selected_at: '2025-02-01T08:00:00Z' },  // 计算机网络
    { id: 5, student_id: 1, course_id: 5, selected_at: '2025-02-01T08:00:00Z' },  // 软件工程
    { id: 6, student_id: 1, course_id: 6, selected_at: '2025-02-01T08:00:00Z' },  // 人工智能导论
    { id: 7, student_id: 1, course_id: 7, selected_at: '2025-02-01T08:00:00Z' },  // 机器学习
    { id: 8, student_id: 1, course_id: 8, selected_at: '2025-02-01T08:00:00Z' },  // 算法设计与分析
    { id: 9, student_id: 1, course_id: 9, selected_at: '2025-02-01T08:00:00Z' },  // 计算机组成原理
    { id: 10, student_id: 1, course_id: 10, selected_at: '2025-02-01T08:00:00Z' }, // 编译原理
    
    // 学生ID 2 (李华) - 计算机科学与技术专业 - 2021级
    { id: 11, student_id: 2, course_id: 1, selected_at: '2025-02-01T08:00:00Z' },  // 数据结构
    { id: 12, student_id: 2, course_id: 2, selected_at: '2025-02-01T08:00:00Z' },  // 操作系统
    { id: 13, student_id: 2, course_id: 3, selected_at: '2025-02-01T08:00:00Z' },  // 数据库原理
    { id: 14, student_id: 2, course_id: 4, selected_at: '2025-02-01T08:00:00Z' },  // 计算机网络
    { id: 15, student_id: 2, course_id: 5, selected_at: '2025-02-01T08:00:00Z' },  // 软件工程
    { id: 16, student_id: 2, course_id: 6, selected_at: '2025-02-01T08:00:00Z' },  // 人工智能导论
    { id: 17, student_id: 2, course_id: 7, selected_at: '2025-02-01T08:00:00Z' },  // 机器学习
    { id: 18, student_id: 2, course_id: 8, selected_at: '2025-02-01T08:00:00Z' },  // 算法设计与分析
    
    // 学生ID 3 (王强) - 软件工程专业 - 2021级
    { id: 19, student_id: 3, course_id: 1, selected_at: '2025-02-01T08:00:00Z' },  // 数据结构
    { id: 20, student_id: 3, course_id: 2, selected_at: '2025-02-01T08:00:00Z' },  // 操作系统
    { id: 21, student_id: 3, course_id: 3, selected_at: '2025-02-01T08:00:00Z' },  // 数据库原理
    { id: 22, student_id: 3, course_id: 4, selected_at: '2025-02-01T08:00:00Z' },  // 计算机网络
    { id: 23, student_id: 3, course_id: 5, selected_at: '2025-02-01T08:00:00Z' },  // 软件工程
    { id: 24, student_id: 3, course_id: 6, selected_at: '2025-02-01T08:00:00Z' },  // 人工智能导论
    { id: 25, student_id: 3, course_id: 7, selected_at: '2025-02-01T08:00:00Z' },  // 机器学习
    
    // 学生ID 4 (刘敏) - 网络工程专业 - 2021级
    { id: 26, student_id: 4, course_id: 1, selected_at: '2025-02-01T08:00:00Z' },  // 数据结构
    { id: 27, student_id: 4, course_id: 2, selected_at: '2025-02-01T08:00:00Z' },  // 操作系统
    { id: 28, student_id: 4, course_id: 3, selected_at: '2025-02-01T08:00:00Z' },  // 数据库原理
    { id: 29, student_id: 4, course_id: 4, selected_at: '2025-02-01T08:00:00Z' },  // 计算机网络
    { id: 30, student_id: 4, course_id: 5, selected_at: '2025-02-01T08:00:00Z' },  // 软件工程
    { id: 31, student_id: 4, course_id: 6, selected_at: '2025-02-01T08:00:00Z' },  // 人工智能导论
    
    // 学生ID 5 (陈磊) - 数据科学与大数据技术专业 - 2021级
    { id: 32, student_id: 5, course_id: 1, selected_at: '2025-02-01T08:00:00Z' },  // 数据结构
    { id: 33, student_id: 5, course_id: 2, selected_at: '2025-02-01T08:00:00Z' },  // 操作系统
    { id: 34, student_id: 5, course_id: 3, selected_at: '2025-02-01T08:00:00Z' },  // 数据库原理
    { id: 35, student_id: 5, course_id: 4, selected_at: '2025-02-01T08:00:00Z' },  // 计算机网络
    { id: 36, student_id: 5, course_id: 5, selected_at: '2025-02-01T08:00:00Z' },  // 软件工程
    { id: 37, student_id: 5, course_id: 6, selected_at: '2025-02-01T08:00:00Z' },  // 人工智能导论
    { id: 38, student_id: 5, course_id: 7, selected_at: '2025-02-01T08:00:00Z' },  // 机器学习
    
    // 更多学生的课程选择...
    { id: 39, student_id: 6, course_id: 11, selected_at: '2025-02-01T08:00:00Z' }, // 微观经济学
    { id: 40, student_id: 6, course_id: 12, selected_at: '2025-02-01T08:00:00Z' }, // 宏观经济学
    { id: 41, student_id: 6, course_id: 13, selected_at: '2025-02-01T08:00:00Z' }, // 管理学原理
    { id: 42, student_id: 6, course_id: 14, selected_at: '2025-02-01T08:00:00Z' }, // 会计学原理
    { id: 43, student_id: 6, course_id: 15, selected_at: '2025-02-01T08:00:00Z' }, // 市场营销学
    { id: 44, student_id: 6, course_id: 16, selected_at: '2025-02-01T08:00:00Z' }, // 金融学
    
    { id: 45, student_id: 7, course_id: 17, selected_at: '2025-02-01T08:00:00Z' }, // 中国古代文学
    { id: 46, student_id: 7, course_id: 18, selected_at: '2025-02-01T08:00:00Z' }, // 中国现代文学
    { id: 47, student_id: 7, course_id: 19, selected_at: '2025-02-01T08:00:00Z' }, // 外国文学
    { id: 48, student_id: 7, course_id: 20, selected_at: '2025-02-01T08:00:00Z' }, // 文学理论
    { id: 49, student_id: 7, course_id: 21, selected_at: '2025-02-01T08:00:00Z' }, // 英语精读
    
    { id: 50, student_id: 8, course_id: 22, selected_at: '2025-02-01T08:00:00Z' }, // 高等数学
    { id: 51, student_id: 8, course_id: 23, selected_at: '2025-02-01T08:00:00Z' }, // 线性代数
    { id: 52, student_id: 8, course_id: 24, selected_at: '2025-02-01T08:00:00Z' }, // 概率论与数理统计
    { id: 53, student_id: 8, course_id: 25, selected_at: '2025-02-01T08:00:00Z' }, // 离散数学
    
    // T001教师新课程的选课记录
    // 学生1-5选修算法导论（course_id: 43）
    { id: 54, student_id: 1, course_id: 43, selected_at: '2025-02-01T08:00:00Z' }, // 算法导论
    { id: 55, student_id: 2, course_id: 43, selected_at: '2025-02-01T08:00:00Z' },
    { id: 56, student_id: 3, course_id: 43, selected_at: '2025-02-01T08:00:00Z' },
    { id: 57, student_id: 4, course_id: 43, selected_at: '2025-02-01T08:00:00Z' },
    { id: 58, student_id: 5, course_id: 43, selected_at: '2025-02-01T08:00:00Z' },
    
    // 学生1-5选修程序设计基础（course_id: 44）
    { id: 59, student_id: 1, course_id: 44, selected_at: '2025-02-01T08:00:00Z' }, // 程序设计基础
    { id: 60, student_id: 2, course_id: 44, selected_at: '2025-02-01T08:00:00Z' },
    { id: 61, student_id: 3, course_id: 44, selected_at: '2025-02-01T08:00:00Z' },
    { id: 62, student_id: 4, course_id: 44, selected_at: '2025-02-01T08:00:00Z' },
    { id: 63, student_id: 5, course_id: 44, selected_at: '2025-02-01T08:00:00Z' },
    // 学生1-4选修高级数据结构（course_id: 45）
    { id: 64, student_id: 1, course_id: 45, selected_at: '2025-02-01T08:00:00Z' }, // 高级数据结构
    { id: 65, student_id: 2, course_id: 45, selected_at: '2025-02-01T08:00:00Z' },
    { id: 66, student_id: 3, course_id: 45, selected_at: '2025-02-01T08:00:00Z' },
    { id: 67, student_id: 4, course_id: 45, selected_at: '2025-02-01T08:00:00Z' },
    // 学生1-3选修算法竞赛（course_id: 46）
    { id: 68, student_id: 1, course_id: 46, selected_at: '2025-02-01T08:00:00Z' }, // 算法竞赛
    { id: 69, student_id: 2, course_id: 46, selected_at: '2025-02-01T08:00:00Z' },
    { id: 70, student_id: 3, course_id: 46, selected_at: '2025-02-01T08:00:00Z' },
    
    // 学生1-5选修数据结构实验（course_id: 47）
    { id: 71, student_id: 1, course_id: 47, selected_at: '2025-02-01T08:00:00Z' }, // 数据结构实验
    { id: 72, student_id: 2, course_id: 47, selected_at: '2025-02-01T08:00:00Z' },
    { id: 73, student_id: 3, course_id: 47, selected_at: '2025-02-01T08:00:00Z' },
    { id: 74, student_id: 4, course_id: 47, selected_at: '2025-02-01T08:00:00Z' },
    { id: 75, student_id: 5, course_id: 47, selected_at: '2025-02-01T08:00:00Z' }
  ],

  // 请假申请表
  leave_applications: [
    {
      id: 1,
      student_id: 1,
      type: '病假',
      start_date: '2024-10-15',
      end_date: '2024-10-17',
      duration: 3,
      reason: '感冒发烧，需要休息',
      contact: '13800138000',
      status: 'approved',
      apply_time: '2024-10-14T10:30:00Z',
      approver: '张老师',
      approve_time: '2024-10-14T14:20:00Z',
      approve_comment: '同意请假，注意休息'
    },
    {
      id: 2,
      student_id: 1,
      type: '事假',
      start_date: '2024-11-20',
      end_date: '2024-11-20',
      duration: 1,
      reason: '家庭事务',
      contact: '13800138000',
      status: 'pending',
      apply_time: '2024-11-19T16:00:00Z',
      approver: '',
      approve_time: '',
      approve_comment: ''
    },
    {
      id: 3,
      student_id: 2,
      type: '病假',
      start_date: '2024-12-05',
      end_date: '2024-12-07',
      duration: 3,
      reason: '肠胃不适',
      contact: '13900139000',
      status: 'approved',
      apply_time: '2024-12-04T09:15:00Z',
      approver: '李老师',
      approve_time: '2024-12-04T11:30:00Z',
      approve_comment: '同意请假，早日康复'
    }
  ],

  // 报修申请表
  repair_applications: [
    {
      id: 'R2025001',
      student_id: 'S20210001',
      student_name: '张明',
      type: 'dormitory',
      title: '宿舍空调不制冷',
      description: '宿舍空调已经使用3年，最近发现制冷效果很差，需要维修或更换。',
      location: 'A栋301',
      priority: 'urgent',
      status: 'pending',
      apply_time: '2025-02-15 10:30:00',
      approver: null,
      approve_time: null,
      approve_comment: null,
      images: []
    },
    {
      id: 'R2025002',
      student_id: 'S20210002',
      student_name: '李华',
      type: 'teaching',
      title: '教室投影仪故障',
      description: '教室投影仪无法正常显示，影响正常教学。',
      location: '教学楼A101',
      priority: 'normal',
      status: 'pending',
      apply_time: '2025-02-16 14:20:00',
      approver: null,
      approve_time: null,
      approve_comment: null,
      images: []
    },
    {
      id: 'R2025003',
      student_id: 'S20210003',
      student_name: '王强',
      type: 'network',
      title: '宿舍网络连接不稳定',
      description: '宿舍WiFi经常断线，影响学习和生活。',
      location: 'B栋205',
      priority: 'low',
      status: 'approved',
      apply_time: '2025-02-14 16:45:00',
      approve_time: '2025-02-15 09:30:00',
      approver: '李老师',
      approve_comment: '已联系网络中心处理',
      images: []
    }
  ],

  // 学生成绩表
  student_grades: [
    // 学生ID 1 (张明) 的成绩记录
    {
      id: 1,
      student_id: 1,
      course_id: 1,
      semester: '2025-1',
      score: 85,
      grade: 'B+',
      gpa: 3.0,
      exam_date: '2025-01-15',
      status: 'final',
      teacher_id: 1
    },
    {
      id: 2,
      student_id: 1,
      course_id: 2,
      semester: '2024-1',
      score: 92,
      grade: 'A-',
      gpa: 3.7,
      exam_date: '2024-01-20',
      status: 'completed',
      teacher_id: 2
    },
    {
      id: 3,
      student_id: 1,
      course_id: 3,
      semester: '2024-1',
      score: 78,
      grade: 'C+',
      gpa: 2.3,
      exam_date: '2024-01-25',
      status: 'completed',
      teacher_id: 3
    },
    {
      id: 4,
      student_id: 1,
      course_id: 4,
      semester: '2024-2',
      score: 88,
      grade: 'B+',
      gpa: 3.3,
      exam_date: '2024-06-15',
      status: 'completed',
      teacher_id: 4
    },
    {
      id: 5,
      student_id: 1,
      course_id: 5,
      semester: '2024-2',
      score: 95,
      grade: 'A',
      gpa: 4.0,
      exam_date: '2024-06-20',
      status: 'completed',
      teacher_id: 5
    },
    {
      id: 8,
      student_id: 1,
      course_id: 6,
      semester: '2024-1',
      score: 82,
      grade: 'B-',
      gpa: 2.7,
      exam_date: '2024-01-30',
      status: 'completed',
      teacher_id: 6
    },
    {
      id: 9,
      student_id: 1,
      course_id: 7,
      semester: '2024-1',
      score: 90,
      grade: 'A-',
      gpa: 3.7,
      exam_date: '2024-02-05',
      status: 'completed',
      teacher_id: 7
    },
    
    // 其他学生的成绩记录
    {
      id: 6,
      student_id: 2,
      course_id: 1,
      semester: '2024-1',
      score: 76,
      grade: 'C',
      gpa: 2.0,
      exam_date: '2024-01-15',
      status: 'completed',
      teacher_id: 1
    },
    {
      id: 7,
      student_id: 2,
      course_id: 4,
      semester: '2024-1',
      score: 82,
      grade: 'B-',
      gpa: 2.7,
      exam_date: '2024-01-20',
      status: 'completed',
      teacher_id: 4
    }
  ],

  // 考勤记录表（T001的数据）
  attendance_records: [
    // 数据结构课程（course_id: 1, teacher_id: 1）的考勤记录
    { id: 1, course_id: 1, student_id: 1, student_name: '张明', date: '2025-02-10', status: 'present', check_in_time: '08:05', check_out_time: '11:10', teacher_id: 1 },
    { id: 2, course_id: 1, student_id: 2, student_name: '李华', date: '2025-02-10', status: 'present', check_in_time: '08:00', check_out_time: '11:10', teacher_id: 1 },
    { id: 3, course_id: 1, student_id: 3, student_name: '王强', date: '2025-02-10', status: 'late', check_in_time: '08:15', check_out_time: '11:10', teacher_id: 1 },
    { id: 4, course_id: 1, student_id: 4, student_name: '刘敏', date: '2025-02-10', status: 'present', check_in_time: '08:02', check_out_time: '11:10', teacher_id: 1 },
    { id: 5, course_id: 1, student_id: 5, student_name: '陈磊', date: '2025-02-10', status: 'absent', check_in_time: null, check_out_time: null, teacher_id: 1 },
    { id: 6, course_id: 1, student_id: 1, student_name: '张明', date: '2025-02-17', status: 'present', check_in_time: '08:03', check_out_time: '11:10', teacher_id: 1 },
    { id: 7, course_id: 1, student_id: 2, student_name: '李华', date: '2025-02-17', status: 'present', check_in_time: '08:00', check_out_time: '11:10', teacher_id: 1 },
    { id: 8, course_id: 1, student_id: 3, student_name: '王强', date: '2025-02-17', status: 'present', check_in_time: '08:01', check_out_time: '11:10', teacher_id: 1 },
    { id: 9, course_id: 1, student_id: 4, student_name: '刘敏', date: '2025-02-17', status: 'leave', check_in_time: null, check_out_time: null, teacher_id: 1 },
    { id: 10, course_id: 1, student_id: 5, student_name: '陈磊', date: '2025-02-17', status: 'present', check_in_time: '08:05', check_out_time: '11:10', teacher_id: 1 }
  ],

  // 作业表（T001的数据）
  homework: [
    { id: 1, course_id: 1, course_name: '数据结构', title: '第二章作业：线性表操作', description: '完成线性表的插入、删除、查找等基本操作', deadline: '2025-02-20 23:59:59', status: 'published', teacher_id: 1, created_at: '2025-02-10 10:00:00', total_students: 5, submitted_students: 4 },
    { id: 2, course_id: 1, course_name: '数据结构', title: '第三章作业：栈和队列', description: '实现栈和队列的基本操作，并解决实际问题', deadline: '2025-02-27 23:59:59', status: 'published', teacher_id: 1, created_at: '2025-02-17 10:00:00', total_students: 5, submitted_students: 3 },
    { id: 3, course_id: 1, course_name: '数据结构', title: '第四章作业：树和二叉树', description: '实现二叉树的遍历算法，包括前序、中序、后序遍历', deadline: '2025-03-06 23:59:59', status: 'published', teacher_id: 1, created_at: '2025-02-24 10:00:00', total_students: 5, submitted_students: 2 },
    { id: 4, course_id: 1, course_name: '数据结构', title: '第五章作业：图的基本操作', description: '实现图的邻接表存储和深度优先、广度优先遍历', deadline: '2025-03-13 23:59:59', status: 'draft', teacher_id: 1, created_at: '2025-03-01 10:00:00', total_students: 5, submitted_students: 0 }
  ],

  // 作业提交记录表（T001的数据）
  homework_submissions: [
    { id: 1, homework_id: 1, student_id: 1, student_name: '张明', content: '已完成线性表的所有操作', file_url: '/files/homework/hw1_student1.pdf', submitted_at: '2025-02-18 20:30:00', score: 85, comment: '完成度较高，代码规范', status: 'graded' },
    { id: 2, homework_id: 1, student_id: 2, student_name: '李华', content: '已完成作业，请查收', file_url: '/files/homework/hw1_student2.pdf', submitted_at: '2025-02-19 15:20:00', score: 92, comment: '代码质量优秀，思路清晰', status: 'graded' },
    { id: 3, homework_id: 1, student_id: 3, student_name: '王强', content: '作业已完成', file_url: '/files/homework/hw1_student3.pdf', submitted_at: '2025-02-20 22:45:00', score: 78, comment: '基本完成，但代码注释不足', status: 'graded' },
    { id: 4, homework_id: 1, student_id: 4, student_name: '刘敏', content: '提交作业', file_url: '/files/homework/hw1_student4.pdf', submitted_at: '2025-02-20 21:10:00', score: null, comment: null, status: 'submitted' },
    { id: 5, homework_id: 2, student_id: 1, student_name: '张明', content: '栈和队列作业已完成', file_url: '/files/homework/hw2_student1.pdf', submitted_at: '2025-02-25 19:30:00', score: 88, comment: '实现正确，有创新', status: 'graded' },
    { id: 6, homework_id: 2, student_id: 2, student_name: '李华', content: '已完成', file_url: '/files/homework/hw2_student2.pdf', submitted_at: '2025-02-26 16:20:00', score: 95, comment: '优秀，代码设计合理', status: 'graded' },
    { id: 7, homework_id: 2, student_id: 3, student_name: '王强', content: '作业提交', file_url: '/files/homework/hw2_student3.pdf', submitted_at: '2025-02-27 23:50:00', score: null, comment: null, status: 'submitted' }
  ],

  // 考试表（T001的数据）
  exams: [
    { id: 1, course_id: 1, course_name: '数据结构', title: '数据结构期中考试', exam_type: 'midterm', date: '2025-03-15', start_time: '08:00', end_time: '10:00', duration: 120, location: '教学楼A101', total_students: 5, teacher_id: 1, status: 'scheduled', created_at: '2025-02-20 10:00:00' },
    { id: 2, course_id: 1, course_name: '数据结构', title: '数据结构期末考试', exam_type: 'final', date: '2025-06-20', start_time: '08:00', end_time: '10:00', duration: 120, location: '教学楼A101', total_students: 5, teacher_id: 1, status: 'scheduled', created_at: '2025-05-15 10:00:00' }
  ],

  // 考试成绩表（T001的数据）
  exam_scores: [
    { id: 1, exam_id: 1, course_id: 1, student_id: 1, student_name: '张明', score: 85, status: 'completed', exam_date: '2025-03-15' },
    { id: 2, exam_id: 1, course_id: 1, student_id: 2, student_name: '李华', score: 92, status: 'completed', exam_date: '2025-03-15' },
    { id: 3, exam_id: 1, course_id: 1, student_id: 3, student_name: '王强', score: 78, status: 'completed', exam_date: '2025-03-15' },
    { id: 4, exam_id: 1, course_id: 1, student_id: 4, student_name: '刘敏', score: 88, status: 'completed', exam_date: '2025-03-15' },
    { id: 5, exam_id: 1, course_id: 1, student_id: 5, student_name: '陈磊', score: 90, status: 'completed', exam_date: '2025-03-15' }
  ],

  // 教学资料表（T001的数据）
  teaching_materials: [
    { id: 1, course_id: 1, course_name: '数据结构', title: '第一章：绪论', type: 'ppt', file_size: '12MB', file_url: '/files/materials/chapter1.ppt', description: '数据结构的基本概念和分类', teacher_id: 1, created_at: '2025-02-01 10:00:00', download_count: 25 },
    { id: 2, course_id: 1, course_name: '数据结构', title: '第二章：线性表', type: 'doc', file_size: '9MB', file_url: '/files/materials/chapter2.pdf', description: '线性表的定义、存储结构和基本操作', teacher_id: 1, created_at: '2025-02-08 10:00:00', download_count: 22 },
    { id: 3, course_id: 1, course_name: '数据结构', title: '第三章：栈和队列', type: 'video', file_size: '68MB', file_url: '/files/materials/chapter3.mp4', description: '栈和队列的实现和应用', teacher_id: 1, created_at: '2025-02-15 10:00:00', download_count: 18 },
    { id: 4, course_id: 1, course_name: '数据结构', title: '实验指导书', type: 'doc', file_size: '17MB', file_url: '/files/materials/lab_guide.pdf', description: '数据结构实验课程指导书', teacher_id: 1, created_at: '2025-02-10 10:00:00', download_count: 30 },
    { id: 5, course_id: 1, course_name: '数据结构', title: '代码示例：线性表操作', type: 'other', file_size: '0.8MB', file_url: '/files/materials/list_example.cpp', description: '线性表操作的完整代码示例', teacher_id: 1, created_at: '2025-02-12 10:00:00', download_count: 20 }
  ]
}

class RealDatabaseService {
  constructor() {
    this.isConnected = false
    this.data = this.loadDataFromStorage()
    
    // 确保majors字段存在，如果不存在则添加
    if (!this.data.majors) {
      console.log('数据中缺少majors字段，添加默认专业数据')
      this.data.majors = realData.majors
      this.saveDataToStorage()
    }
    
    // 确保users字段存在，如果不存在则添加
    if (!this.data.users) {
      console.log('数据中缺少users字段，添加默认用户数据')
      this.data.users = realData.users
      this.saveDataToStorage()
    }
    
    // 如果是第一次加载，保存数据到localStorage
    if (!localStorage.getItem('academic_database')) {
      this.saveDataToStorage()
    } else {
      // 如果不是第一次加载，合并新数据
      this.mergeNewData()
    }
  }
  
  // 合并新数据到现有数据
  mergeNewData() {
    try {
      // 合并课程数据
      if (this.data.courses && realData.courses) {
        const existingCourseIds = new Set(this.data.courses.map(c => c.id))
        const newCourses = realData.courses.filter(c => !existingCourseIds.has(c.id))
        if (newCourses.length > 0) {
          console.log(`发现 ${newCourses.length} 门新课程，正在合并...`)
          this.data.courses = [...this.data.courses, ...newCourses]
          this.saveDataToStorage()
        }
      }
      
      // 合并学生选课数据
      if (this.data.student_courses && realData.student_courses) {
        const existingStudentCourseIds = new Set(this.data.student_courses.map(sc => sc.id))
        const newStudentCourses = realData.student_courses.filter(sc => !existingStudentCourseIds.has(sc.id))
        if (newStudentCourses.length > 0) {
          console.log(`发现 ${newStudentCourses.length} 条新选课记录，正在合并...`)
          this.data.student_courses = [...this.data.student_courses, ...newStudentCourses]
          this.saveDataToStorage()
        }
      }
    } catch (error) {
      console.error('合并新数据失败:', error)
    }
  }
  // 从本地存储加载数据
  loadDataFromStorage() {
    try {
      const storedData = localStorage.getItem('academic_database')
      if (storedData) {
        const parsedData = JSON.parse(storedData)
        console.log('从本地存储加载数据')
        
        // 确保majors字段存在，如果不存在则添加
        if (!parsedData.majors) {
          console.log('本地数据中缺少majors字段，添加默认专业数据')
          parsedData.majors = realData.majors
        }
        
        // 确保users字段存在，如果不存在则添加
        if (!parsedData.users) {
          console.log('本地数据中缺少users字段，添加默认用户数据')
          parsedData.users = realData.users
        }
        
        // 确保student_courses字段存在，如果不存在则添加
        if (!parsedData.student_courses) {
          console.log('本地数据中缺少student_courses字段，添加默认选课数据')
          parsedData.student_courses = realData.student_courses
        }
        
        // 确保student_grades字段存在，如果不存在则添加
        if (!parsedData.student_grades) {
          console.log('本地数据中缺少student_grades字段，添加默认成绩数据')
          parsedData.student_grades = realData.student_grades
        }
        
        // 确保leave_applications字段存在，如果不存在则添加
        if (!parsedData.leave_applications) {
          console.log('本地数据中缺少leave_applications字段，添加默认请假数据')
          parsedData.leave_applications = realData.leave_applications
        }
        
        // 确保repair_applications字段存在，如果不存在则添加
        if (!parsedData.repair_applications) {
          console.log('本地数据中缺少repair_applications字段，添加默认报修数据')
          parsedData.repair_applications = realData.repair_applications
        }
        
        // 确保attendance_records字段存在，如果不存在则添加
        if (!parsedData.attendance_records) {
          console.log('本地数据中缺少attendance_records字段，添加默认考勤数据')
          parsedData.attendance_records = realData.attendance_records
        }
        
        // 确保homework字段存在，如果不存在则添加
        if (!parsedData.homework) {
          console.log('本地数据中缺少homework字段，添加默认作业数据')
          parsedData.homework = realData.homework
        }
        // 确保homework_submissions字段存在，如果不存在则添加
        if (!parsedData.homework_submissions) {
          console.log('本地数据中缺少homework_submissions字段，添加默认作业提交数据')
          parsedData.homework_submissions = realData.homework_submissions
        }
        
        // 确保exams字段存在，如果不存在则添加
        if (!parsedData.exams) {
          console.log('本地数据中缺少exams字段，添加默认考试数据')
          parsedData.exams = realData.exams
        }
        
        // 确保exam_scores字段存在，如果不存在则添加
        if (!parsedData.exam_scores) {
          console.log('本地数据中缺少exam_scores字段，添加默认考试成绩数据')
          parsedData.exam_scores = realData.exam_scores
        }
        
        // 确保teaching_materials字段存在，如果不存在则添加
        if (!parsedData.teaching_materials) {
          console.log('本地数据中缺少teaching_materials字段，添加默认教学资料数据')
          parsedData.teaching_materials = realData.teaching_materials
        }
        
        // 合并课程数据，确保新添加的课程被包含
        if (parsedData.courses && realData.courses) {
          const existingCourseIds = new Set(parsedData.courses.map(c => c.id))
          const newCourses = realData.courses.filter(c => !existingCourseIds.has(c.id))
          if (newCourses.length > 0) {
            console.log(`发现 ${newCourses.length} 门新课程，正在合并...`)
            parsedData.courses = [...parsedData.courses, ...newCourses]
          }
        }
        
        // 合并学生选课数据，确保新课程的选课记录被包含
        if (parsedData.student_courses && realData.student_courses) {
          const existingStudentCourseIds = new Set(parsedData.student_courses.map(sc => sc.id))
          const newStudentCourses = realData.student_courses.filter(sc => !existingStudentCourseIds.has(sc.id))
          if (newStudentCourses.length > 0) {
            console.log(`发现 ${newStudentCourses.length} 条新选课记录，正在合并...`)
            parsedData.student_courses = [...parsedData.student_courses, ...newStudentCourses]
          }
        }
        
        return parsedData
      }
    } catch (error) {
      console.error('加载本地数据失败:', error)
    }
    
    // 如果没有本地数据，使用默认数据
    console.log('使用默认数据')
    return realData
  }

  // 保存数据到本地存储
  saveDataToStorage() {
    try {
      localStorage.setItem('academic_database', JSON.stringify(this.data))
      console.log('数据已保存到本地存储')
    } catch (error) {
      console.error('保存数据到本地存储失败:', error)
    }
  }

  // 连接数据库
  async connect() {
    try {
      await new Promise(resolve => setTimeout(resolve, 100))
      this.isConnected = true
      console.log('真实数据库连接成功')
      return true
    } catch (error) {
      console.error('数据库连接失败:', error)
      return false
    }
  }

  // 获取统计数据
  async getStatistics() {
    if (!this.isConnected) {
      await this.connect()
    }

    const colleges = this.data.colleges
    const students = this.data.students
    const teachers = this.data.teachers
    const courses = this.data.courses

    console.log('真实数据库统计数据:', {
      colleges: colleges.length,
      students: students.length,
      teachers: teachers.length,
      courses: courses.length
    })

    return {
      totalColleges: colleges.length,
      totalStudents: students.length,
      totalTeachers: teachers.length,
      totalCourses: courses.length,
      collegeStats: colleges.map(college => ({
        name: college.name,
        studentCount: students.filter(s => s.college_id === college.id).length,
        teacherCount: teachers.filter(t => t.college_id === college.id).length
      })),
      genderStats: {
        male: students.filter(s => s.gender === '男').length,
        female: students.filter(s => s.gender === '女').length
      },
      gradeStats: [
        { name: '2021级', count: students.filter(s => s.grade === 2021).length },
        { name: '2022级', count: students.filter(s => s.grade === 2022).length },
        { name: '2023级', count: students.filter(s => s.grade === 2023).length },
        { name: '2024级', count: students.filter(s => s.grade === 2024).length }
      ]
    }
  }

  // 获取所有学院
  async getColleges() {
    if (!this.isConnected) {
      await this.connect()
    }
    
    return this.data.colleges
  }

  async getStudents() {
    if (!this.isConnected) {
      await this.connect()
    }
    
    return this.data.students
  }

  async getAllStudents() {
    if (!this.isConnected) {
      await this.connect()
    }
    
    return this.data.students || []
  }
  async getTeachers() {
    if (!this.isConnected) {
      await this.connect()
    }
    
    return this.data.teachers
  }

  async getCourses() {
    if (!this.isConnected) {
      await this.connect()
    }
    
    return this.data.courses
  }

  // 报修数据管理方法
  async getRepairs() {
    if (!this.isConnected) {
      await this.connect()
    }
    
    return this.data.repairs
  }

  async addRepair(repairData) {
    if (!this.isConnected) {
      await this.connect()
    }

    const newRepair = {
      id: this.data.repairs.length + 1,
      ...repairData,
      created_at: new Date().toISOString().slice(0, 19).replace('T', ' '),
      updated_at: new Date().toISOString().slice(0, 19).replace('T', ' ')
    }

    this.data.repairs.push(newRepair)
    this.saveDataToStorage()
    console.log('添加报修记录成功:', newRepair)
    return newRepair
  }
  async updateRepair(id, repairData) {
    if (!this.isConnected) {
      await this.connect()
    }

    const index = this.data.repairs.findIndex(r => r.id === id)
    if (index === -1) {
      throw new Error('报修记录不存在')
    }

    this.data.repairs[index] = { 
      ...this.data.repairs[index], 
      ...repairData,
      updated_at: new Date().toISOString().slice(0, 19).replace('T', ' ')
    }
    this.saveDataToStorage()
    console.log('更新报修记录成功:', this.data.repairs[index])
    return this.data.repairs[index]
  }

  async deleteRepair(id) {
    if (!this.isConnected) {
      await this.connect()
    }

    const index = this.data.repairs.findIndex(r => r.id === id)
    if (index === -1) {
      throw new Error('报修记录不存在')
    }

    const deletedRepair = this.data.repairs.splice(index, 1)[0]
    this.saveDataToStorage()
    console.log('删除报修记录成功:', deletedRepair)
    return deletedRepair
  }

  async getRepairById(id) {
    if (!this.isConnected) {
      await this.connect()
    }

    const repair = this.data.repairs.find(r => r.id === id)
    if (!repair) {
      throw new Error('报修记录不存在')
    }

    return repair
  }

  // 获取学生分布数据
  async getStudentDistribution(type) {
    if (!this.isConnected) {
      await this.connect()
    }

    const students = this.data.students
    const colleges = this.data.colleges

    switch (type) {
      case 'gender':
        return {
          male: students.filter(s => s.gender === '男').length,
          female: students.filter(s => s.gender === '女').length
        }
      case 'colleges':
        return colleges.map(college => {
          const count = students.filter(s => s.college_id === college.id).length
          const percentage = students.length > 0 ? Math.round((count / students.length) * 100) : 0
          return {
            name: college.name,
            count: count,
            percentage: percentage
          }
        })
      case 'grades':
        const grades = [2021, 2022, 2023, 2024, 2025]
        return grades.map(grade => {
          const count = students.filter(s => s.grade === grade).length
          const percentage = students.length > 0 ? Math.round((count / students.length) * 100) : 0
          return {
            name: `${grade}级`,
            count: count,
            percentage: percentage
          }
        })
      default:
        return null
    }
  }

  // 获取趋势数据
  async getTrendData() {
    if (!this.isConnected) {
      await this.connect()
    }

    const students = this.data.students
    const grades = [2021, 2022, 2023, 2024, 2025]
    const totalStudents = students.length
    
    return grades.map(grade => {
      const count = students.filter(s => s.grade === grade).length
      const percentage = totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0
      return {
        year: `${grade}年`,
        count: count,
        percentage: percentage
      }
    })
  }

  // ========== CRUD 操作 ==========

  // 学院管理
  async addCollege(collegeData) {
    if (!this.isConnected) {
      await this.connect()
    }

    const newId = Math.max(...this.data.colleges.map(c => c.id)) + 1
    const newCollege = {
      id: newId,
      ...collegeData,
      student_count: 0,
      teacher_count: 0
    }
    
    this.data.colleges.push(newCollege)
    this.saveDataToStorage()
    console.log('添加学院成功:', newCollege)
    return newCollege
  }

  async updateCollege(id, collegeData) {
    if (!this.isConnected) {
      await this.connect()
    }

    const index = this.data.colleges.findIndex(c => c.id === id)
    if (index === -1) {
      throw new Error('学院不存在')
    }

    this.data.colleges[index] = { ...this.data.colleges[index], ...collegeData }
    this.saveDataToStorage()
    console.log('更新学院成功:', this.data.colleges[index])
    return this.data.colleges[index]
  }
  async deleteCollege(id) {
    if (!this.isConnected) {
      await this.connect()
    }

    // 检查是否有学生或教师关联
    const hasStudents = this.data.students.some(s => s.college_id === id)
    const hasTeachers = this.data.teachers.some(t => t.college_id === id)
    const hasCourses = this.data.courses.some(c => c.college_id === id)

    if (hasStudents || hasTeachers || hasCourses) {
      throw new Error('该学院下还有学生、教师或课程，无法删除')
    }

    const index = this.data.colleges.findIndex(c => c.id === id)
    if (index === -1) {
      throw new Error('学院不存在')
    }

    const deletedCollege = this.data.colleges.splice(index, 1)[0]
    this.saveDataToStorage()
    console.log('删除学院成功:', deletedCollege)
    return deletedCollege
  }

  // 学生管理
  async addStudent(studentData) {
    if (!this.isConnected) {
      await this.connect()
    }

    // 检查学院是否存在
    const college = this.data.colleges.find(c => c.id === studentData.college_id)
    if (!college) {
      throw new Error('学院不存在')
    }

    const newId = Math.max(...this.data.students.map(s => s.id)) + 1
    const newStudent = {
      id: newId,
      ...studentData
    }
    
    this.data.students.push(newStudent)
    
    // 更新学院学生数量
    college.student_count = this.data.students.filter(s => s.college_id === college.id).length
    
    this.saveDataToStorage()
    console.log('添加学生成功:', newStudent)
    return newStudent
  }
  async updateStudent(id, studentData) {
    if (!this.isConnected) {
      await this.connect()
    }

    const index = this.data.students.findIndex(s => s.id === id)
    if (index === -1) {
      throw new Error('学生不存在')
    }

    const oldCollegeId = this.data.students[index].college_id
    this.data.students[index] = { ...this.data.students[index], ...studentData }
    
    // 更新相关学院的学生数量
    if (oldCollegeId !== studentData.college_id) {
      const oldCollege = this.data.colleges.find(c => c.id === oldCollegeId)
      const newCollege = this.data.colleges.find(c => c.id === studentData.college_id)
      
      if (oldCollege) {
        oldCollege.student_count = this.data.students.filter(s => s.college_id === oldCollegeId).length
      }
      if (newCollege) {
        newCollege.student_count = this.data.students.filter(s => s.college_id === studentData.college_id).length
      }
    }
    
    this.saveDataToStorage()
    console.log('更新学生成功:', this.data.students[index])
    return this.data.students[index]
  }

  async deleteStudent(id) {
    if (!this.isConnected) {
      await this.connect()
    }

    const index = this.data.students.findIndex(s => s.id === id)
    if (index === -1) {
      throw new Error('学生不存在')
    }

    const deletedStudent = this.data.students.splice(index, 1)[0]
    
    // 更新学院学生数量
    const college = this.data.colleges.find(c => c.id === deletedStudent.college_id)
    if (college) {
      college.student_count = this.data.students.filter(s => s.college_id === college.id).length
    }
    
    this.saveDataToStorage()
    console.log('删除学生成功:', deletedStudent)
    return deletedStudent
  }

  // 教师管理
  async addTeacher(teacherData) {
    if (!this.isConnected) {
      await this.connect()
    }

    // 检查学院是否存在
    const college = this.data.colleges.find(c => c.id === teacherData.college_id)
    if (!college) {
      throw new Error('学院不存在')
    }

    const newId = Math.max(...this.data.teachers.map(t => t.id)) + 1
    const newTeacher = {
      id: newId,
      ...teacherData
    }
    
    this.data.teachers.push(newTeacher)
    
    // 更新学院教师数量
    college.teacher_count = this.data.teachers.filter(t => t.college_id === college.id).length
    
    this.saveDataToStorage()
    console.log('添加教师成功:', newTeacher)
    return newTeacher
  }

  async updateTeacher(id, teacherData) {
    if (!this.isConnected) {
      await this.connect()
    }

    const index = this.data.teachers.findIndex(t => t.id === id)
    if (index === -1) {
      throw new Error('教师不存在')
    }

    const oldCollegeId = this.data.teachers[index].college_id
    this.data.teachers[index] = { ...this.data.teachers[index], ...teacherData }
    
    // 更新相关学院的教师数量
    if (oldCollegeId !== teacherData.college_id) {
      const oldCollege = this.data.colleges.find(c => c.id === oldCollegeId)
      const newCollege = this.data.colleges.find(c => c.id === teacherData.college_id)
      
      if (oldCollege) {
        oldCollege.teacher_count = this.data.teachers.filter(t => t.college_id === oldCollegeId).length
      }
      if (newCollege) {
        newCollege.teacher_count = this.data.teachers.filter(t => t.college_id === teacherData.college_id).length
      }
    }
    
    this.saveDataToStorage()
    console.log('更新教师成功:', this.data.teachers[index])
    return this.data.teachers[index]
  }

  async deleteTeacher(id) {
    if (!this.isConnected) {
      await this.connect()
    }

    const index = this.data.teachers.findIndex(t => t.id === id)
    if (index === -1) {
      throw new Error('教师不存在')
    }

    const deletedTeacher = this.data.teachers.splice(index, 1)[0]
    
    // 更新学院教师数量
    const college = this.data.colleges.find(c => c.id === deletedTeacher.college_id)
    if (college) {
      college.teacher_count = this.data.teachers.filter(t => t.college_id === college.id).length
    }
    
    this.saveDataToStorage()
    console.log('删除教师成功:', deletedTeacher)
    return deletedTeacher
  }
  // 课程管理
  async addCourse(courseData) {
    if (!this.isConnected) {
      await this.connect()
    }

    // 检查学院是否存在
    const college = this.data.colleges.find(c => c.id === courseData.college_id)
    if (!college) {
      throw new Error('学院不存在')
    }

    const newId = Math.max(...this.data.courses.map(c => c.id)) + 1
    const newCourse = {
      id: newId,
      ...courseData
    }
    
    this.data.courses.push(newCourse)
    this.saveDataToStorage()
    console.log('添加课程成功:', newCourse)
    return newCourse
  }

  async updateCourse(id, courseData) {
    if (!this.isConnected) {
      await this.connect()
    }

    const index = this.data.courses.findIndex(c => c.id === id)
    if (index === -1) {
      throw new Error('课程不存在')
    }

    this.data.courses[index] = { ...this.data.courses[index], ...courseData }
    this.saveDataToStorage()
    console.log('更新课程成功:', this.data.courses[index])
    return this.data.courses[index]
  }

  async deleteCourse(id) {
    if (!this.isConnected) {
      await this.connect()
    }

    const index = this.data.courses.findIndex(c => c.id === id)
    if (index === -1) {
      throw new Error('课程不存在')
    }

    const deletedCourse = this.data.courses.splice(index, 1)[0]
    this.saveDataToStorage()
    console.log('删除课程成功:', deletedCourse)
    return deletedCourse
  }
  // 班级管理
  async getClasses() {
    if (!this.isConnected) {
      await this.connect()
    }
    
    // 初始化班级状态
    await this.initializeClassStatus()
    
    return this.data.classes
  }

  async addClass(classData) {
    if (!this.isConnected) {
      await this.connect()
    }

    // 检查学院是否存在
    const college = this.data.colleges.find(c => c.id === classData.college_id)
    if (!college) {
      throw new Error('学院不存在')
    }

    const newId = Math.max(...this.data.classes.map(c => c.id)) + 1
    const newClass = {
      id: newId,
      ...classData,
      student_count: 0
    }
    
    this.data.classes.push(newClass)
    this.saveDataToStorage()
    console.log('添加班级成功:', newClass)
    return newClass
  }

  async updateClass(id, classData) {
    if (!this.isConnected) {
      await this.connect()
    }

    const index = this.data.classes.findIndex(c => c.id === id)
    if (index === -1) {
      throw new Error('班级不存在')
    }

    this.data.classes[index] = { ...this.data.classes[index], ...classData }
    this.saveDataToStorage()
    console.log('更新班级成功:', this.data.classes[index])
    return this.data.classes[index]
  }

  async deleteClass(id) {
    if (!this.isConnected) {
      await this.connect()
    }

    // 检查是否有学生关联
    const hasStudents = this.data.students.some(s => s.class_id === id)

    if (hasStudents) {
      throw new Error('该班级下还有学生，无法删除')
    }

    const index = this.data.classes.findIndex(c => c.id === id)
    if (index === -1) {
      throw new Error('班级不存在')
    }

    const deletedClass = this.data.classes.splice(index, 1)[0]
    this.saveDataToStorage()
    console.log('删除班级成功:', deletedClass)
    return deletedClass
  }

  // 用户认证相关方法
  async authenticateUser(username, password) {
    if (!this.isConnected) {
      await this.connect()
    }

    console.log('认证用户:', { username, password })
    console.log('数据库用户列表:', this.data.users.slice(0, 5)) // 只显示前5个用户

    const user = this.data.users.find(u => u.username === username && u.password === password)
    console.log('找到的用户:', user)
    
    if (user) {
      console.log('认证成功:', user)
      return {
        success: true,
        user: {
          id: user.id,
          username: user.username,
          role: user.role,
          name: user.name
        }
      }
    } else {
      console.log('认证失败: 未找到匹配的用户')
      return {
        success: false,
        message: '用户名或密码错误'
      }
    }
  }

  // 获取所有用户账号
  async getAllUsers() {
    if (!this.isConnected) {
      await this.connect()
    }

    return this.data.users
  }

  // 获取教师账号
  async getTeacherAccounts() {
    if (!this.isConnected) {
      await this.connect()
    }

    return this.data.users.filter(u => u.role === 'teacher')
  }

  // 获取学生账号
  async getStudentAccounts() {
    if (!this.isConnected) {
      await this.connect()
    }

    return this.data.users.filter(u => u.role === 'student')
  }
  // 重置用户密码
  async resetUserPassword(userId, newPassword = '123456') {
    if (!this.isConnected) {
      await this.connect()
    }

    const user = this.data.users.find(u => u.id === userId)
    if (user) {
      user.password = newPassword
      console.log('密码重置成功:', user.username)
      return { success: true, message: '密码重置成功' }
    } else {
      return { success: false, message: '用户不存在' }
    }
  }

  // 为学生分配班级
  async assignStudentsToClasses() {
    if (!this.isConnected) {
      await this.connect()
    }

    // 按学院、年级、专业分组学生
    const studentsByGroup = {}
    this.data.students.forEach(student => {
      const key = `${student.college_id}-${student.grade}-${student.major}`
      if (!studentsByGroup[key]) {
        studentsByGroup[key] = []
      }
      studentsByGroup[key].push(student)
    })

    // 为每个分组分配班级
    Object.keys(studentsByGroup).forEach(key => {
      const students = studentsByGroup[key]
      const [collegeId, grade, major] = key.split('-')
      
      // 找到对应的班级
      const matchingClasses = this.data.classes.filter(cls => 
        cls.college_id === parseInt(collegeId) && 
        cls.grade === parseInt(grade) && 
        cls.major === major
      )

      if (matchingClasses.length > 0) {
        // 将学生分配到班级
        students.forEach((student, index) => {
          const classIndex = index % matchingClasses.length
          student.class_id = matchingClasses[classIndex].id
        })
      }
    })

    console.log('学生班级分配完成')
  }
  // 更新班级学生数量
  async updateClassStudentCounts() {
    if (!this.isConnected) {
      await this.connect()
    }

    // 先分配学生到班级
    await this.assignStudentsToClasses()

    // 统计每个班级的实际学生数量
    this.data.classes.forEach(classItem => {
      const studentCount = this.data.students.filter(student => student.class_id === classItem.id).length
      classItem.student_count = studentCount
    })

    console.log('班级学生数量已更新')
  }

  // 获取所有数据（用于页面加载）
  async getAllData() {
    if (!this.isConnected) {
      await this.connect()
    }

    // 更新班级学生数量
    await this.updateClassStudentCounts()
    
    // 更新年级统计信息
    await this.updateGradeStatistics()

    return {
      colleges: this.data.colleges,
      students: this.data.students,
      teachers: this.data.teachers,
      courses: this.data.courses,
      classes: this.data.classes,
      grades: this.data.grades,
      users: this.data.users
    }
  }

  // 更新年级统计信息
  async updateGradeStatistics() {
    if (!this.isConnected) {
      await this.connect()
    }

    this.data.grades.forEach(grade => {
      // 统计该年级的学生数量
      const studentCount = this.data.students.filter(student => student.grade === grade.year).length
      
      // 统计该年级的班级数量
      const classCount = this.data.classes.filter(classItem => classItem.grade === grade.year).length
      
      grade.total_students = studentCount
      grade.total_classes = classCount
    })

    console.log('年级统计信息已更新')
  }

  // 获取所有年级
  async getGrades() {
    if (!this.isConnected) {
      await this.connect()
    }
    
    await this.updateGradeStatistics()
    return this.data.grades
  }

  // 添加年级
  async addGrade(gradeData) {
    if (!this.isConnected) {
      await this.connect()
    }

    // 检查年级是否已存在
    const existingGrade = this.data.grades.find(g => g.year === gradeData.year)
    if (existingGrade) {
      throw new Error('该年级已存在')
    }

    const newGrade = {
      id: Math.max(...this.data.grades.map(g => g.id)) + 1,
      year: gradeData.year,
      name: `${gradeData.year}级`,
      enrollment_year: gradeData.year,
      graduation_year: gradeData.year + 4,
      status: 'active',
      total_students: 0,
      total_classes: 0,
      description: gradeData.description || `${gradeData.year}年入学年级`
    }

    this.data.grades.push(newGrade)
    this.saveDataToStorage()
    console.log('添加年级成功:', newGrade)
    return newGrade
  }

  // 更新年级
  async updateGrade(gradeId, gradeData) {
    if (!this.isConnected) {
      await this.connect()
    }

    const index = this.data.grades.findIndex(g => g.id === gradeId)
    if (index === -1) {
      throw new Error('年级不存在')
    }

    // 检查年份是否与其他年级冲突
    if (gradeData.year && gradeData.year !== this.data.grades[index].year) {
      const existingGrade = this.data.grades.find(g => g.year === gradeData.year && g.id !== gradeId)
      if (existingGrade) {
        throw new Error('该年级已存在')
      }
    }

    const oldGrade = this.data.grades[index]
    
    this.data.grades[index] = { 
      ...this.data.grades[index], 
      ...gradeData,
      name: gradeData.year ? `${gradeData.year}级` : this.data.grades[index].name,
      graduation_year: gradeData.year ? gradeData.year + 4 : this.data.grades[index].graduation_year
    }
    
    // 如果年级状态发生变化，同步更新该年级下所有学生的状态
    if (gradeData.status && gradeData.status !== oldGrade.status) {
      await this.updateStudentsStatusByGrade(oldGrade.year, gradeData.status)
    }
    
    this.saveDataToStorage()
    console.log('更新年级成功:', this.data.grades[index])
    return this.data.grades[index]
  }
  // 删除年级
  async deleteGrade(gradeId) {
    if (!this.isConnected) {
      await this.connect()
    }

    const index = this.data.grades.findIndex(g => g.id === gradeId)
    if (index === -1) {
      throw new Error('年级不存在')
    }

    const grade = this.data.grades[index]
    
    // 检查是否有学生或班级关联
    const hasStudents = this.data.students.some(s => s.grade === grade.year)
    const hasClasses = this.data.classes.some(c => c.grade === grade.year)
    
    if (hasStudents || hasClasses) {
      throw new Error('该年级下还有学生或班级，无法删除')
    }

    const deletedGrade = this.data.grades.splice(index, 1)[0]
    this.saveDataToStorage()
    console.log('删除年级成功:', deletedGrade)
    return deletedGrade
  }

  // 初始化班级状态（为没有status字段的班级添加默认状态）
  async initializeClassStatus() {
    if (!this.isConnected) {
      await this.connect()
    }

    let initializedCount = 0
    this.data.classes.forEach(cls => {
      if (!cls.status) {
        // 根据年级判断状态
        if (cls.grade <= 2021) {
          cls.status = '已毕业'
        } else {
          cls.status = '在读'
        }
        initializedCount++
      }
    })

    if (initializedCount > 0) {
      console.log(`初始化了 ${initializedCount} 个班级的状态`)
      this.saveDataToStorage()
    }
  }
  // 根据年级状态更新该年级下所有学生和班级的状态
  async updateStudentsStatusByGrade(gradeYear, gradeStatus) {
    if (!this.isConnected) {
      await this.connect()
    }

    // 先初始化班级状态
    await this.initializeClassStatus()

    // 找到该年级下的所有学生
    const studentsInGrade = this.data.students.filter(student => student.grade === gradeYear)
    
    // 找到该年级下的所有班级
    const classesInGrade = this.data.classes.filter(cls => cls.grade === gradeYear)
    
    if (studentsInGrade.length === 0 && classesInGrade.length === 0) {
      console.log(`年级 ${gradeYear} 下没有学生和班级`)
      return
    }

    // 根据年级状态确定学生和班级状态
    let studentStatus, classStatus
    switch (gradeStatus) {
      case 'graduated':
        studentStatus = '已毕业'
        classStatus = '已毕业'
        break
      case 'active':
        studentStatus = '在读'
        classStatus = '在读'
        break
      default:
        studentStatus = '在读'
        classStatus = '在读'
    }

    // 批量更新学生状态
    let updatedStudentCount = 0
    studentsInGrade.forEach(student => {
      if (student.status !== studentStatus) {
        student.status = studentStatus
        updatedStudentCount++
      }
    })

    // 批量更新班级状态
    let updatedClassCount = 0
    classesInGrade.forEach(cls => {
      if (cls.status !== classStatus) {
        cls.status = classStatus
        updatedClassCount++
      }
    })

    console.log(`年级 ${gradeYear} 状态更新为 ${gradeStatus}，同步更新了 ${updatedStudentCount} 名学生的状态为 ${studentStatus}，${updatedClassCount} 个班级的状态为 ${classStatus}`)
    
    // 保存数据
    this.saveDataToStorage()
  }

  // 获取年级详情（包含班级和学生信息）
  async getGradeDetails(gradeId) {
    if (!this.isConnected) {
      await this.connect()
    }

    const grade = this.data.grades.find(g => g.id === gradeId)
    if (!grade) {
      throw new Error('年级不存在')
    }

    // 获取该年级的班级
    const classes = this.data.classes.filter(c => c.grade === grade.year)
    
    // 获取该年级的学生
    const students = this.data.students.filter(s => s.grade === grade.year)
    
    // 按班级分组学生
    const studentsByClass = {}
    students.forEach(student => {
      const classId = student.class_id
      if (!studentsByClass[classId]) {
        studentsByClass[classId] = []
      }
      studentsByClass[classId].push(student)
    })

    return {
      grade,
      classes: classes.map(classItem => ({
        ...classItem,
        students: studentsByClass[classItem.id] || []
      })),
      totalStudents: students.length,
      totalClasses: classes.length
    }
  }

  // ========== 专业管理 ==========

  // 获取所有专业
  async getMajors() {
    if (!this.isConnected) {
      await this.connect()
    }
    
    await this.updateMajorStatistics()
    return this.data.majors
  }

  // 添加专业
  async addMajor(majorData) {
    if (!this.isConnected) {
      await this.connect()
    }

    // 检查专业代码是否已存在
    const existingMajor = this.data.majors.find(m => m.code === majorData.code)
    if (existingMajor) {
      throw new Error('专业代码已存在')
    }

    // 检查学院是否存在
    const college = this.data.colleges.find(c => c.id === majorData.college_id)
    if (!college) {
      throw new Error('学院不存在')
    }

    const newMajor = {
      id: Math.max(...this.data.majors.map(m => m.id)) + 1,
      ...majorData,
      student_count: 0,
      course_count: 0
    }

    this.data.majors.push(newMajor)
    this.saveDataToStorage()
    console.log('添加专业成功:', newMajor)
    return newMajor
  }
  // 更新专业
  async updateMajor(majorId, majorData) {
    if (!this.isConnected) {
      await this.connect()
    }

    const index = this.data.majors.findIndex(m => m.id === majorId)
    if (index === -1) {
      throw new Error('专业不存在')
    }

    // 检查专业代码是否与其他专业冲突
    if (majorData.code) {
      const existingMajor = this.data.majors.find(m => m.code === majorData.code && m.id !== majorId)
      if (existingMajor) {
        throw new Error('专业代码已存在')
      }
    }

    // 检查学院是否存在
    if (majorData.college_id) {
      const college = this.data.colleges.find(c => c.id === majorData.college_id)
      if (!college) {
        throw new Error('学院不存在')
      }
    }

    this.data.majors[index] = { ...this.data.majors[index], ...majorData }
    this.saveDataToStorage()
    console.log('更新专业成功:', this.data.majors[index])
    return this.data.majors[index]
  }

  // 删除专业
  async deleteMajor(majorId) {
    if (!this.isConnected) {
      await this.connect()
    }

    const index = this.data.majors.findIndex(m => m.id === majorId)
    if (index === -1) {
      throw new Error('专业不存在')
    }

    const major = this.data.majors[index]
    
    // 检查是否有学生选择该专业
    const studentsInMajor = this.data.students.filter(s => s.major === major.name)
    if (studentsInMajor.length > 0) {
      throw new Error('该专业下还有学生，无法删除')
    }

    this.data.majors.splice(index, 1)
    this.saveDataToStorage()
    console.log('删除专业成功:', major)
    return true
  }
  // 更新专业统计信息
  async updateMajorStatistics() {
    if (!this.isConnected) {
      await this.connect()
    }

    // 确保majors数组存在
    if (!this.data.majors) {
      console.log('majors数组不存在，初始化为空数组')
      this.data.majors = []
    }

    // 更新每个专业的学生数量和课程数量
    this.data.majors.forEach(major => {
      // 统计该专业的学生数量
      const studentCount = this.data.students.filter(s => s.major === major.name).length
      major.student_count = studentCount

      // 统计该专业的课程数量（这里简化处理，实际应该根据课程与专业的关系来统计）
      const courseCount = this.data.courses.filter(c => c.college_id === major.college_id).length
      major.course_count = courseCount
    })

    this.saveDataToStorage()
  }

  // 获取专业详情
  async getMajorDetails(majorId) {
    if (!this.isConnected) {
      await this.connect()
    }

    const major = this.data.majors.find(m => m.id === majorId)
    if (!major) {
      throw new Error('专业不存在')
    }

    // 获取该专业的学生
    const students = this.data.students.filter(s => s.major === major.name)
    
    // 获取该专业的课程
    const courses = this.data.courses.filter(c => c.college_id === major.college_id)

    return {
      major,
      students,
      courses,
      totalStudents: students.length,
      totalCourses: courses.length
    }
  }

  // 权限管理相关方法
  async getTeacherPermissions() {
    if (!this.isConnected) {
      await this.connect()
    }
    
    const teachers = await this.getTeachers()
    const colleges = await this.getColleges()
    
    return teachers.map(teacher => {
      const college = colleges.find(c => c.id === teacher.college_id)
      
      // 根据职称分配默认权限
      let defaultPermissions = []
      if (teacher.title === '教授') {
        defaultPermissions = ['student_management', 'course_management', 'grade_management', 'schedule_management', 'leave_approval', 'data_view']
      } else if (teacher.title === '副教授') {
        defaultPermissions = ['course_management', 'grade_management', 'schedule_management', 'leave_approval', 'data_view']
      } else if (teacher.title === '讲师') {
        defaultPermissions = ['course_management', 'grade_management', 'schedule_management']
      }
      
      return {
        id: teacher.id,
        teacher_no: teacher.teacher_no,
        name: teacher.name,
        title: teacher.title,
        college_name: college?.name || '未知学院',
        permission_status: 'active',
        permissions: defaultPermissions
      }
    })
  }

  async getStudentPermissions() {
    if (!this.isConnected) {
      await this.connect()
    }
    
    const students = await this.getStudents()
    const classes = await this.getClasses()
    
    return students.map(student => {
      const classInfo = classes.find(c => c.id === student.class_id)
      
      // 根据年级分配默认权限
      let defaultPermissions = ['course_selection', 'grade_view', 'schedule_view', 'profile_edit', 'notification_view']
      
      // 高年级学生可能有更多权限
      if (student.grade >= 2023) {
        defaultPermissions.push('leave_apply')
      }
      
      return {
        id: student.id,
        student_no: student.student_no,
        name: student.name,
        grade: student.grade,
        major: student.major,
        class_name: classInfo?.name || '未分配班级',
        permission_status: 'active',
        permissions: defaultPermissions
      }
    })
  }
  async getPermissionPoints() {
    if (!this.isConnected) {
      await this.connect()
    }
    
    // 从localStorage获取权限点数据，如果没有则初始化
    let permissionPoints = JSON.parse(localStorage.getItem('permissionPoints') || '[]')
    
    if (permissionPoints.length === 0) {
      // 初始化默认权限点
      permissionPoints = [
        // 教师权限
        { id: 1, code: 'student_management', name: '学生管理', description: '管理学生信息，包括添加、编辑、删除学生', category: 'teacher', status: 'active', created_at: '2024-01-01' },
        { id: 2, code: 'course_management', name: '课程管理', description: '管理课程信息，包括添加、编辑、删除课程', category: 'teacher', status: 'active', created_at: '2024-01-01' },
        { id: 3, code: 'grade_management', name: '成绩管理', description: '管理学生成绩，包括录入、修改、查询成绩', category: 'teacher', status: 'active', created_at: '2024-01-01' },
        { id: 4, code: 'schedule_management', name: '课表管理', description: '管理课程安排和课表信息', category: 'teacher', status: 'active', created_at: '2024-01-01' },
        { id: 5, code: 'leave_approval', name: '请假审批', description: '审批学生请假申请的权限', category: 'teacher', status: 'active', created_at: '2024-01-01' },
        { id: 6, code: 'data_view', name: '数据查看', description: '查看系统统计数据和报表', category: 'teacher', status: 'active', created_at: '2024-01-01' },
        
        // 学生权限
        { id: 7, code: 'course_selection', name: '选课功能', description: '学生选择课程的功能权限', category: 'student', status: 'active', created_at: '2024-01-01' },
        { id: 8, code: 'grade_view', name: '成绩查看', description: '查看个人成绩和成绩单', category: 'student', status: 'active', created_at: '2024-01-01' },
        { id: 9, code: 'schedule_view', name: '课表查看', description: '查看个人课程安排', category: 'student', status: 'active', created_at: '2024-01-01' },
        { id: 10, code: 'leave_apply', name: '请假申请', description: '提交请假申请的功能', category: 'student', status: 'active', created_at: '2024-01-01' },
        { id: 11, code: 'profile_edit', name: '个人信息编辑', description: '编辑个人基本信息的权限', category: 'student', status: 'active', created_at: '2024-01-01' },
        { id: 12, code: 'notification_view', name: '通知查看', description: '查看系统通知和公告', category: 'student', status: 'active', created_at: '2024-01-01' },
        
        // 管理员权限
        { id: 13, code: 'system_settings', name: '系统设置', description: '系统配置和参数设置权限', category: 'admin', status: 'active', created_at: '2024-01-01' },
        { id: 14, code: 'user_management', name: '用户管理', description: '管理所有用户账号和权限', category: 'admin', status: 'active', created_at: '2024-01-01' },
        { id: 15, code: 'college_management', name: '学院管理', description: '管理学院信息和组织结构', category: 'admin', status: 'active', created_at: '2024-01-01' },
        { id: 16, code: 'permission_management', name: '权限管理', description: '管理系统权限和角色分配', category: 'admin', status: 'active', created_at: '2024-01-01' },
        
        // 系统权限
        { id: 17, code: 'data_backup', name: '数据备份', description: '系统数据备份和恢复权限', category: 'system', status: 'active', created_at: '2024-01-01' },
        { id: 18, code: 'log_management', name: '日志管理', description: '查看和管理系统操作日志', category: 'system', status: 'active', created_at: '2024-01-01' }
      ]
      
      // 保存到localStorage
      localStorage.setItem('permissionPoints', JSON.stringify(permissionPoints))
    }
    
    return permissionPoints
  }

  // 添加权限点
  async addPermissionPoint(pointData) {
    if (!this.isConnected) {
      await this.connect()
    }
    
    const permissionPoints = await this.getPermissionPoints()
    const newId = Math.max(...permissionPoints.map(p => p.id), 0) + 1
    
    const newPoint = {
      id: newId,
      code: pointData.code,
      name: pointData.name,
      description: pointData.description,
      category: pointData.category,
      status: pointData.status || 'active',
      created_at: new Date().toISOString().split('T')[0]
    }
    
    permissionPoints.push(newPoint)
    localStorage.setItem('permissionPoints', JSON.stringify(permissionPoints))
    
    return { success: true, data: newPoint }
  }
  // 更新权限点
  async updatePermissionPoint(id, pointData) {
    if (!this.isConnected) {
      await this.connect()
    }
    
    const permissionPoints = await this.getPermissionPoints()
    const index = permissionPoints.findIndex(p => p.id === id)
    
    if (index === -1) {
      return { success: false, message: '权限点不存在' }
    }
    
    permissionPoints[index] = {
      ...permissionPoints[index],
      ...pointData,
      id: id // 确保ID不变
    }
    
    localStorage.setItem('permissionPoints', JSON.stringify(permissionPoints))
    
    return { success: true, data: permissionPoints[index] }
  }

  // 删除权限点
  async deletePermissionPoint(id) {
    if (!this.isConnected) {
      await this.connect()
    }
    
    const permissionPoints = await this.getPermissionPoints()
    const index = permissionPoints.findIndex(p => p.id === id)
    
    if (index === -1) {
      return { success: false, message: '权限点不存在' }
    }
    
    permissionPoints.splice(index, 1)
    localStorage.setItem('permissionPoints', JSON.stringify(permissionPoints))
    
    return { success: true }
  }

  // 切换权限点状态
  async togglePermissionPointStatus(id) {
    if (!this.isConnected) {
      await this.connect()
    }
    
    const permissionPoints = await this.getPermissionPoints()
    const index = permissionPoints.findIndex(p => p.id === id)
    
    if (index === -1) {
      return { success: false, message: '权限点不存在' }
    }
    
    permissionPoints[index].status = permissionPoints[index].status === 'active' ? 'inactive' : 'active'
    localStorage.setItem('permissionPoints', JSON.stringify(permissionPoints))
    
    return { success: true, data: permissionPoints[index] }
  }

  // ==================== 学生相关函数 ====================
  
  // 获取学生的课程
  async getStudentCourses(studentId) {
    if (!this.isConnected) {
      await this.connect()
    }
    
    console.log('getStudentCourses 调试信息:')
    console.log('- studentId:', studentId)
    console.log('- this.data:', this.data)
    console.log('- student_courses:', this.data.student_courses)
    console.log('- courses:', this.data.courses)
    
    // 从student_courses表中获取学生的课程
    const studentCourses = this.data.student_courses || []
    const courses = this.data.courses || []
    console.log('- studentCourses 原始数据:', studentCourses)
    console.log('- courses 原始数据:', courses)
    
    // 为课程添加时间信息（一节课包含2-4个节次）
    const courseTimeMap = {
      // T001教师的课程（teacher_id: 1）- 周一
      1: { day: 1, startTime: '08:00', endTime: '11:10', classroom: 'A101', teacher_id: 1, periods: 4 }, // 数据结构 - 周一 4节 (08:00-11:10)
      47: { day: 1, startTime: '14:00', endTime: '17:10', classroom: 'A205', teacher_id: 1, periods: 4 }, // 数据结构实验 - 周一 4节 (14:00-17:10)
      
      // T001教师的课程 - 周二（调整以避免与"操作系统"上午冲突）
      43: { day: 2, startTime: '14:00', endTime: '15:30', classroom: 'A201', teacher_id: 1, periods: 2 }, // 算法导论 - 周二 2节 (14:00-15:30)
      
      // T001教师的课程 - 周三
      44: { day: 3, startTime: '08:00', endTime: '11:10', classroom: 'A202', teacher_id: 1, periods: 4 }, // 程序设计基础 - 周三 4节 (08:00-11:10)
      
      // T001教师的课程 - 周四
      45: { day: 4, startTime: '14:00', endTime: '16:20', classroom: 'A203', teacher_id: 1, periods: 3 }, // 高级数据结构 - 周四 3节 (14:00-16:20)
      
      // T001教师的课程 - 周五
      46: { day: 5, startTime: '14:00', endTime: '15:30', classroom: 'A204', teacher_id: 1, periods: 2 }, // 算法竞赛 - 周五 2节 (14:00-15:30)
      
      // 其他教师的课程
      6: { day: 1, startTime: '14:00', endTime: '15:30', classroom: 'A106', teacher_id: 6, periods: 2 }, // 人工智能导论 - 周一 2节 (14:00-15:30)
      
      // 周二课程
      2: { day: 2, startTime: '08:00', endTime: '11:10', classroom: 'A102', teacher_id: 2, periods: 4 }, // 操作系统 - 周二 4节 (08:00-11:10)
      
      // 周三课程
      3: { day: 3, startTime: '08:00', endTime: '11:10', classroom: 'A103', teacher_id: 3, periods: 4 }, // 数据库原理 - 周三 4节 (08:00-11:10)
      10: { day: 3, startTime: '14:00', endTime: '15:30', classroom: 'A110', teacher_id: 10, periods: 2 }, // 编译原理 - 周三 2节 (14:00-15:30)
      
      // 周四课程
      4: { day: 4, startTime: '08:00', endTime: '11:10', classroom: 'A104', teacher_id: 4, periods: 4 }, // 计算机网络 - 周四 4节 (08:00-11:10)
      
      // 周五课程
      5: { day: 5, startTime: '08:00', endTime: '11:10', classroom: 'A105', teacher_id: 5, periods: 4 }, // 软件工程 - 周五 4节 (08:00-11:10)
      
      // 其他课程
      8: { day: 1, startTime: '16:00', endTime: '17:30', classroom: 'A108', teacher_id: 8, periods: 2 }, // 算法设计与分析 - 周一 2节 (16:00-17:30)
      9: { day: 2, startTime: '19:00', endTime: '20:30', classroom: 'A109', teacher_id: 9, periods: 2 }, // 计算机组成原理 - 周二 2节 (19:00-20:30)
      
      // 其他专业课程
      11: { day: 1, startTime: '08:00', endTime: '09:30', classroom: 'B101', teacher_id: 39, periods: 2 }, // 微观经济学
      12: { day: 2, startTime: '08:00', endTime: '09:30', classroom: 'B102', teacher_id: 40, periods: 2 }, // 宏观经济学
      13: { day: 3, startTime: '08:00', endTime: '09:30', classroom: 'B103', teacher_id: 41, periods: 2 }, // 管理学原理
      14: { day: 4, startTime: '08:00', endTime: '09:30', classroom: 'B104', teacher_id: 42, periods: 2 }, // 会计学原理
      15: { day: 5, startTime: '08:00', endTime: '09:30', classroom: 'B105', teacher_id: 43, periods: 2 }, // 市场营销学
      16: { day: 1, startTime: '10:00', endTime: '11:30', classroom: 'B106', teacher_id: 44, periods: 2 }, // 金融学
      
      17: { day: 1, startTime: '14:00', endTime: '15:30', classroom: 'C101', teacher_id: 21, periods: 2 }, // 中国古代文学
      18: { day: 2, startTime: '14:00', endTime: '15:30', classroom: 'C102', teacher_id: 22, periods: 2 }, // 中国现代文学
      19: { day: 3, startTime: '14:00', endTime: '15:30', classroom: 'C103', teacher_id: 23, periods: 2 }, // 外国文学
      20: { day: 4, startTime: '14:00', endTime: '15:30', classroom: 'C104', teacher_id: 24, periods: 2 }, // 文学理论
      21: { day: 5, startTime: '14:00', endTime: '15:30', classroom: 'C105', teacher_id: 25, periods: 2 }, // 英语精读
      
      22: { day: 1, startTime: '08:00', endTime: '11:10', classroom: 'D101', teacher_id: 51, periods: 4 }, // 高等数学
      23: { day: 2, startTime: '08:00', endTime: '09:30', classroom: 'D102', teacher_id: 52, periods: 2 }, // 线性代数
      24: { day: 3, startTime: '08:00', endTime: '09:30', classroom: 'D103', teacher_id: 53, periods: 2 }, // 概率论与数理统计
      25: { day: 4, startTime: '08:00', endTime: '09:30', classroom: 'D104', teacher_id: 54, periods: 2 } // 离散数学
    }
    
    const filteredCourses = studentCourses.filter(sc => sc.student_id === studentId)
    console.log('- 过滤后的选课记录:', filteredCourses)
    
    const studentCourseList = filteredCourses
      .map(sc => {
        const course = courses.find(c => c.id === sc.course_id)
        console.log(`- 查找课程 ${sc.course_id}:`, course)
        if (course) {
          const timeInfo = courseTimeMap[course.id] || { 
            day: 1, 
            startTime: '08:00', 
            endTime: '11:40', 
            classroom: 'A101', 
            teacher_id: 1, 
            periods: 4 
          }
          
          // 从教师表中查找对应的教师信息
          const teachers = this.data.teachers || []
          const teacher = teachers.find(t => t.id === timeInfo.teacher_id)
          const teacherName = teacher ? teacher.name : `教师${timeInfo.teacher_id}`
          
          const result = { 
            ...course, 
            selected: true,
            day: timeInfo.day,
            startTime: timeInfo.startTime,
            endTime: timeInfo.endTime,
            classroom: timeInfo.classroom,
            teacher: teacherName,
            teacher_id: timeInfo.teacher_id,
            periods: timeInfo.periods
          }
          console.log(`- 处理后的课程 ${course.id}:`, result)
          return result
        }
        return null
      })
      .filter(course => course !== null)
    
    console.log('- 最终返回的课程列表:', studentCourseList)
    return studentCourseList
  }

  // 获取所有课程
  async getAllCourses() {
    if (!this.isConnected) {
      await this.connect()
    }
    
    return this.data.courses || []
  }
  // 获取所有学生选课记录
  async getAllStudentCourses() {
    if (!this.isConnected) {
      await this.connect()
    }
    
    const studentCourses = this.data.student_courses || []
    const courses = this.data.courses || []
    const students = this.data.students || []
    
    return studentCourses.map(sc => {
      const course = courses.find(c => c.id === sc.course_id)
      const student = students.find(s => s.id === sc.student_id)
      
      return {
        ...sc,
        course_name: course ? course.course_name : '未知课程',
        course_code: course ? course.course_code : 'N/A',
        student_name: student ? student.name : '未知学生',
        student_no: student ? student.student_no : 'N/A'
      }
    })
  }

  // 获取所有学生成绩
  async getAllStudentGrades() {
    if (!this.isConnected) {
      await this.connect()
    }
    
    const studentGrades = this.data.student_grades || []
    const courses = this.data.courses || []
    const students = this.data.students || []
    
    return studentGrades.map(grade => {
      const course = courses.find(c => c.id === grade.course_id)
      const student = students.find(s => s.id === grade.student_id)
      
      return {
        ...grade,
        course_name: course ? course.course_name : '未知课程',
        course_code: course ? course.course_code : 'N/A',
        student_name: student ? student.name : '未知学生',
        student_no: student ? student.student_no : 'N/A'
      }
    })
  }

  // 获取学生成绩
  async getStudentGrades(studentId) {
    if (!this.isConnected) {
      await this.connect()
    }
    
    // 从student_grades表中获取学生成绩
    const studentGrades = this.data.student_grades || []
    const courses = this.data.courses || []
    
    const grades = studentGrades
      .filter(g => g.student_id === studentId)
      .map(grade => {
        const course = courses.find(c => c.id === grade.course_id)
        return {
          ...grade,
          course_name: course ? course.name : '未知课程',
          course_code: course ? course.code : 'N/A'
        }
      })
    
    return grades
  }

  // 获取学生请假记录
  async getStudentLeaves(studentId) {
    if (!this.isConnected) {
      await this.connect()
    }
    
    // 从leave_applications表中获取学生请假记录
    const leaves = this.data.leave_applications || []
    
    return leaves.filter(leave => leave.student_id === studentId)
  }
  // 添加学生课程
  async addStudentCourse(studentId, courseId) {
    if (!this.isConnected) {
      await this.connect()
    }
    
    // 检查是否已经选择
    const studentCourses = this.data.student_courses || []
    const existing = studentCourses.find(sc => sc.student_id === studentId && sc.course_id === courseId)
    
    if (existing) {
      throw new Error('已经选择了这门课程')
    }
    
    // 添加新的学生课程记录
    const newStudentCourse = {
      id: studentCourses.length + 1,
      student_id: studentId,
      course_id: courseId,
      selected_at: new Date().toISOString()
    }
    
    studentCourses.push(newStudentCourse)
    this.data.student_courses = studentCourses
    this.saveDataToStorage()
    
    return { success: true, data: newStudentCourse }
  }

  // 移除学生课程
  async removeStudentCourse(studentId, courseId) {
    if (!this.isConnected) {
      await this.connect()
    }
    
    const studentCourses = this.data.student_courses || []
    const index = studentCourses.findIndex(sc => sc.student_id === studentId && sc.course_id === courseId)
    
    if (index === -1) {
      throw new Error('未找到该课程记录')
    }
    
    studentCourses.splice(index, 1)
    this.data.student_courses = studentCourses
    this.saveDataToStorage()
    
    return { success: true }
  }

  // 添加请假申请
  async addLeaveApplication(leaveData) {
    if (!this.isConnected) {
      await this.connect()
    }
    
    const leaveApplications = this.data.leave_applications || []
    
    const newLeave = {
      id: leaveApplications.length + 1,
      ...leaveData,
      created_at: new Date().toISOString()
    }
    
    leaveApplications.push(newLeave)
    this.data.leave_applications = leaveApplications
    this.saveDataToStorage()
    
    return { success: true, data: newLeave }
  }

  // 获取所有报修申请
  async getAllRepairApplications() {
    if (!this.isConnected) {
      await this.connect()
    }
    
    return this.data.repair_applications || []
  }

  // 获取教师的考勤记录
  async getTeacherAttendanceRecords(teacherId, courseId = null) {
    if (!this.isConnected) {
      await this.connect()
    }
    
    const records = this.data.attendance_records || []
    let filtered = records.filter(r => r.teacher_id === teacherId)
    
    if (courseId) {
      filtered = filtered.filter(r => r.course_id === courseId)
    }
    
    return filtered
  }

  // 获取教师的作业列表
  async getTeacherHomework(teacherId, courseId = null) {
    if (!this.isConnected) {
      await this.connect()
    }
    
    const homework = this.data.homework || []
    let filtered = homework.filter(h => h.teacher_id === teacherId)
    
    if (courseId) {
      filtered = filtered.filter(h => h.course_id === courseId)
    }
    
    return filtered
  }
  // 获取作业提交记录
  async getHomeworkSubmissions(homeworkId) {
    if (!this.isConnected) {
      await this.connect()
    }
    
    const submissions = this.data.homework_submissions || []
    return submissions.filter(s => s.homework_id === homeworkId)
  }

  // 获取教师的考试列表
  async getTeacherExams(teacherId, courseId = null) {
    if (!this.isConnected) {
      await this.connect()
    }
    
    const exams = this.data.exams || []
    let filtered = exams.filter(e => e.teacher_id === teacherId)
    
    if (courseId) {
      filtered = filtered.filter(e => e.course_id === courseId)
    }
    
    return filtered
  }

  // 获取考试成绩
  async getExamScores(examId) {
    if (!this.isConnected) {
      await this.connect()
    }
    
    const scores = this.data.exam_scores || []
    return scores.filter(s => s.exam_id === examId)
  }

  // 获取教师的教学资料
  async getTeacherMaterials(teacherId, courseId = null) {
    if (!this.isConnected) {
      await this.connect()
    }
    
    const materials = this.data.teaching_materials || []
    let filtered = materials.filter(m => m.teacher_id === teacherId)
    
    if (courseId) {
      filtered = filtered.filter(m => m.course_id === courseId)
    }
    
    return filtered
  }

  // ====== 教学资源 CRUD ======
  async addTeacherMaterial(materialData) {
    if (!this.isConnected) {
      await this.connect()
    }
    const newMaterial = {
      id: materialData.id || Date.now(),
      download_count: 0,
      created_at: new Date().toISOString().slice(0, 19).replace('T', ' '),
      ...materialData
    }
    this.data.teaching_materials = this.data.teaching_materials || []
    this.data.teaching_materials.unshift(newMaterial)
    this.saveDataToStorage()
    return { success: true, data: newMaterial }
  }

  async deleteTeacherMaterial(id) {
    if (!this.isConnected) {
      await this.connect()
    }
    const list = this.data.teaching_materials || []
    const index = list.findIndex(m => m.id === id)
    if (index > -1) {
      const removed = list.splice(index, 1)[0]
      this.data.teaching_materials = list
      this.saveDataToStorage()
      return { success: true, data: removed }
    }
    return { success: false, message: 'material not found' }
  }
  async updateTeacherMaterial(id, update) {
    if (!this.isConnected) {
      await this.connect()
    }
    const list = this.data.teaching_materials || []
    const index = list.findIndex(m => m.id === id)
    if (index > -1) {
      list[index] = { ...list[index], ...update }
      this.data.teaching_materials = list
      this.saveDataToStorage()
      return { success: true, data: list[index] }
    }
    return { success: false, message: 'material not found' }
  }

  // 作业 CRUD
  async addTeacherHomework(homeworkData) {
    if (!this.isConnected) {
      await this.connect()
    }
    const newHomework = {
      id: homeworkData.id || Date.now(),
      status: homeworkData.status || 'published',
      submission_count: homeworkData.submission_count || 0,
      graded_count: homeworkData.graded_count || 0,
      created_at: new Date().toISOString().slice(0, 19).replace('T', ' '),
      ...homeworkData
    }
    this.data.homework = this.data.homework || []
    this.data.homework.unshift(newHomework)
    this.saveDataToStorage()
    return { success: true, data: newHomework }
  }

  async deleteTeacherHomework(id) {
    if (!this.isConnected) {
      await this.connect()
    }
    const list = this.data.homework || []
    const index = list.findIndex(h => h.id === id)
    if (index > -1) {
      const removed = list.splice(index, 1)[0]
      this.data.homework = list
      this.saveDataToStorage()
      return { success: true, data: removed }
    }
    return { success: false, message: 'homework not found' }
  }

  async updateHomeworkSubmission(submissionId, update) {
    if (!this.isConnected) {
      await this.connect()
    }
    const submissions = this.data.homework_submissions || []
    const index = submissions.findIndex(s => s.id === submissionId)
    if (index > -1) {
      submissions[index] = { ...submissions[index], ...update }
      this.data.homework_submissions = submissions
      this.saveDataToStorage()
      return { success: true, data: submissions[index] }
    }
    return { success: false, message: 'submission not found' }
  }

  // 考试 CRUD
  async addTeacherExam(examData) {
    if (!this.isConnected) {
      await this.connect()
    }
    const newExam = {
      id: examData.id || Date.now(),
      status: examData.status || 'scheduled',
      created_at: new Date().toISOString().slice(0, 19).replace('T', ' '),
      ...examData
    }
    this.data.exams = this.data.exams || []
    this.data.exams.unshift(newExam)
    this.saveDataToStorage()
    return { success: true, data: newExam }
  }

  async deleteTeacherExam(id) {
    if (!this.isConnected) {
      await this.connect()
    }
    const list = this.data.exams || []
    const index = list.findIndex(e => e.id === id)
    if (index > -1) {
      const removed = list.splice(index, 1)[0]
      this.data.exams = list
      this.saveDataToStorage()
      return { success: true, data: removed }
    }
    return { success: false, message: 'exam not found' }
  }
  async upsertExamScore(examId, studentId, payload) {
    if (!this.isConnected) {
      await this.connect()
    }
    const scores = this.data.exam_scores || []
    let score = scores.find(s => s.exam_id === examId && s.student_id === studentId)
    if (score) {
      Object.assign(score, payload)
    } else {
      score = {
        id: Date.now(),
        exam_id: examId,
        course_id: payload.course_id || null,
        student_id: studentId,
        student_name: payload.student_name || '未知',
        status: 'completed',
        exam_date: payload.exam_date || new Date().toISOString().slice(0, 10),
        ...payload
      }
      scores.push(score)
      this.data.exam_scores = scores
    }
    this.saveDataToStorage()
    return { success: true, data: score }
  }

  // 获取学生学分统计
  async getStudentCredits(studentId) {
    if (!this.isConnected) {
      await this.connect()
    }
    
    const studentGrades = this.data.student_grades || []
    const courses = this.data.courses || []
    
    // 获取学生已完成的课程成绩
    const completedGrades = studentGrades.filter(g => 
      g.student_id === studentId && g.status === 'completed'
    )
    
    let totalCredits = 0
    let requiredCredits = 0
    let electiveCredits = 0
    let totalGPA = 0
    let completedCourses = 0
    
    completedGrades.forEach(grade => {
      const course = courses.find(c => c.id === grade.course_id)
      if (course) {
        totalCredits += course.credits
        totalGPA += grade.gpa * course.credits
        completedCourses++
        
        if (course.type === '必修课') {
          requiredCredits += course.credits
        } else {
          electiveCredits += course.credits
        }
      }
    })
    
    const averageGPA = completedCourses > 0 ? totalGPA / totalCredits : 0
    
    return {
      totalCredits,
      completedCredits: totalCredits,
      requiredCredits,
      electiveCredits,
      averageGPA: Math.round(averageGPA * 100) / 100,
      completedCourses
    }
  }
}

// 创建真实数据库服务实例
const realDatabaseService = new RealDatabaseService()

export default realDatabaseService