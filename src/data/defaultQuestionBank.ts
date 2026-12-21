import { Question, ExamConfig } from '../types/exam';

export const DEFAULT_QUESTION_BANK: Question[] = [
  {
    "id": "q_tin7_1",
    "type": "single_choice",
    "prompt": "Thiết bị vào - ra đóng vai trò gì trong hệ thống máy tính?",
    "options": [
      {
        "id": "opt_1_a",
        "text": "Chỉ xử lí dữ liệu bên trong máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_1_b",
        "text": "Giúp máy tính trao đổi dữ liệu với thế giới bên ngoài.",
        "is_correct": true
      },
      {
        "id": "opt_1_c",
        "text": "Chỉ cung cấp nguồn điện cho máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_1_d",
        "text": "Điều khiển toàn bộ hoạt động của phần mềm.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_1_thiet_bi_vao_ra",
      "phan_cung"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_2",
    "type": "single_choice",
    "prompt": "Thiết bị nào sau đây dùng để tiếp nhận thông tin và chuyển vào máy tính (thiết bị vào)?",
    "options": [
      {
        "id": "opt_2_a",
        "text": "Bàn phím, chuột, micro.",
        "is_correct": true
      },
      {
        "id": "opt_2_b",
        "text": "Màn hình, máy in, loa.",
        "is_correct": false
      },
      {
        "id": "opt_2_c",
        "text": "Bộ xử lí trung tâm (CPU).",
        "is_correct": false
      },
      {
        "id": "opt_2_d",
        "text": "Máy chiếu, tai nghe.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_1_thiet_bi_vao_ra",
      "phan_cung"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_3",
    "type": "single_choice",
    "prompt": "Thiết bị nào sau đây nhận thông tin từ máy tính đưa ra bên ngoài (thiết bị ra)?",
    "options": [
      {
        "id": "opt_3_a",
        "text": "Chuột, bàn phím.",
        "is_correct": false
      },
      {
        "id": "opt_3_b",
        "text": "Máy in, loa, màn hình.",
        "is_correct": true
      },
      {
        "id": "opt_3_c",
        "text": "Micro, máy quét.",
        "is_correct": false
      },
      {
        "id": "opt_3_d",
        "text": "Ổ đĩa cứng.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_1_thiet_bi_vao_ra",
      "phan_cung"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_4",
    "type": "single_choice",
    "prompt": "Máy chiếu thuộc loại thiết bị nào?",
    "options": [
      {
        "id": "opt_4_a",
        "text": "Thiết bị vào.",
        "is_correct": false
      },
      {
        "id": "opt_4_b",
        "text": "Thiết bị ra.",
        "is_correct": true
      },
      {
        "id": "opt_4_c",
        "text": "Thiết bị lưu trữ.",
        "is_correct": false
      },
      {
        "id": "opt_4_d",
        "text": "Thiết bị xử lí.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_1_thiet_bi_vao_ra",
      "phan_cung"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_5",
    "type": "single_choice",
    "prompt": "Micro làm việc với dạng thông tin nào?",
    "options": [
      {
        "id": "opt_5_a",
        "text": "Văn bản.",
        "is_correct": false
      },
      {
        "id": "opt_5_b",
        "text": "Hình ảnh.",
        "is_correct": false
      },
      {
        "id": "opt_5_c",
        "text": "Âm thanh.",
        "is_correct": true
      },
      {
        "id": "opt_5_d",
        "text": "Video.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_1_thiet_bi_vao_ra",
      "phan_cung"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_6",
    "type": "single_choice",
    "prompt": "Thiết bị nào vừa là thiết bị vào vừa là thiết bị ra?",
    "options": [
      {
        "id": "opt_6_a",
        "text": "Màn hình máy tính thông thường.",
        "is_correct": false
      },
      {
        "id": "opt_6_b",
        "text": "Bàn phím.",
        "is_correct": false
      },
      {
        "id": "opt_6_c",
        "text": "Màn hình cảm ứng (touch screen).",
        "is_correct": true
      },
      {
        "id": "opt_6_d",
        "text": "Loa thường.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_1_thiet_bi_vao_ra",
      "phan_cung"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_7",
    "type": "single_choice",
    "prompt": "Tấm cảm ứng (touchpad) trên máy tính xách tay có chức năng giống với thiết bị nào?",
    "options": [
      {
        "id": "opt_7_a",
        "text": "Màn hình.",
        "is_correct": false
      },
      {
        "id": "opt_7_b",
        "text": "Chuột máy tính.",
        "is_correct": true
      },
      {
        "id": "opt_7_c",
        "text": "Bàn phím.",
        "is_correct": false
      },
      {
        "id": "opt_7_d",
        "text": "Máy in.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_1_thiet_bi_vao_ra",
      "phan_cung"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_8",
    "type": "single_choice",
    "prompt": "Thao tác nào sau đây là thao tác tắt máy tính an toàn, đúng cách?",
    "options": [
      {
        "id": "opt_8_a",
        "text": "Rút phích cắm điện đột ngột.",
        "is_correct": false
      },
      {
        "id": "opt_8_b",
        "text": "Nhấn giữ nút nguồn (Power) vài giây.",
        "is_correct": false
      },
      {
        "id": "opt_8_c",
        "text": "Sử dụng nút lệnh Shut down của hệ điều hành.",
        "is_correct": true
      },
      {
        "id": "opt_8_d",
        "text": "Tắt công tắc màn hình rồi rút điện.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_1_thiet_bi_vao_ra",
      "phan_cung"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_9",
    "type": "single_choice",
    "prompt": "Để đảm bảo an toàn điện và tránh hỏng thiết bị, việc kết nối dây nguồn cho máy tính nên được thực hiện khi nào?",
    "options": [
      {
        "id": "opt_9_a",
        "text": "Trước khi cắm tất cả các thiết bị khác.",
        "is_correct": false
      },
      {
        "id": "opt_9_b",
        "text": "Cắm đan xen trong quá trình kết nối các thiết bị.",
        "is_correct": false
      },
      {
        "id": "opt_9_c",
        "text": "Sau khi đã kết nối các thiết bị (chuột, bàn phím, màn hình...) xong.",
        "is_correct": true
      },
      {
        "id": "opt_9_d",
        "text": "Chỉ cần cắm dây nguồn, không cần quan tâm thứ tự.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_1_thiet_bi_vao_ra",
      "phan_cung"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_10",
    "type": "single_choice",
    "prompt": "Nếu cố gắng cắm đầu nối dây màn hình vào sai cổng, hậu quả có thể là gì?",
    "options": [
      {
        "id": "opt_10_a",
        "text": "Màn hình sẽ hiển thị đẹp hơn.",
        "is_correct": false
      },
      {
        "id": "opt_10_b",
        "text": "Máy tính tự động điều chỉnh cho phù hợp.",
        "is_correct": false
      },
      {
        "id": "opt_10_c",
        "text": "Sẽ không lắp được hoặc có thể làm hỏng đầu nối.",
        "is_correct": true
      },
      {
        "id": "opt_10_d",
        "text": "Máy tính tự động tắt nguồn.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_1_thiet_bi_vao_ra",
      "phan_cung"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_11",
    "type": "single_choice",
    "prompt": "Việc làm nào sau đây KHÔNG NÊN thực hiện khi sử dụng máy tính?",
    "options": [
      {
        "id": "opt_11_a",
        "text": "Giữ bàn tay khô, sạch khi dùng máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_11_b",
        "text": "Để đồ uống gần chuột, bàn phím.",
        "is_correct": true
      },
      {
        "id": "opt_11_c",
        "text": "Đọc kĩ hướng dẫn sử dụng thiết bị.",
        "is_correct": false
      },
      {
        "id": "opt_11_d",
        "text": "Gõ phím dứt khoát nhưng nhẹ nhàng.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_1_thiet_bi_vao_ra",
      "phan_cung"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_12",
    "type": "single_choice",
    "prompt": "Tại sao không nên chạm vào phần kim loại của máy tính khi đang cắm điện hoặc lau dọn chưa rút điện?",
    "options": [
      {
        "id": "opt_12_a",
        "text": "Làm trầy xước máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_12_b",
        "text": "Dễ gây ra giật điện, không an toàn.",
        "is_correct": true
      },
      {
        "id": "opt_12_c",
        "text": "Làm máy tính chạy chậm đi.",
        "is_correct": false
      },
      {
        "id": "opt_12_d",
        "text": "Làm mất dữ liệu trong máy.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_1_thiet_bi_vao_ra",
      "phan_cung"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_13",
    "type": "single_choice",
    "prompt": "Hệ điều hành là gì?",
    "options": [
      {
        "id": "opt_13_a",
        "text": "Là một loại thiết bị phần cứng của máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_13_b",
        "text": "Là phần mềm ứng dụng dùng để gõ văn bản.",
        "is_correct": false
      },
      {
        "id": "opt_13_c",
        "text": "Là phần mềm hệ thống quản lí, điều khiển hoạt động chung của máy tính và quản lí dữ liệu.",
        "is_correct": true
      },
      {
        "id": "opt_13_d",
        "text": "Là trang web dùng để tìm kiếm thông tin.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_2_phan_mem_may_tinh",
      "he_dieu_hanh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_14",
    "type": "single_choice",
    "prompt": "Phần mềm nào sau đây LÀ một hệ điều hành?",
    "options": [
      {
        "id": "opt_14_a",
        "text": "Microsoft Word.",
        "is_correct": false
      },
      {
        "id": "opt_14_b",
        "text": "Windows 10.",
        "is_correct": true
      },
      {
        "id": "opt_14_c",
        "text": "Google Chrome.",
        "is_correct": false
      },
      {
        "id": "opt_14_d",
        "text": "Zalo.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_2_phan_mem_may_tinh",
      "he_dieu_hanh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_15",
    "type": "single_choice",
    "prompt": "Chức năng nào sau đây KHÔNG phải là chức năng cơ bản của hệ điều hành?",
    "options": [
      {
        "id": "opt_15_a",
        "text": "Quản lí các thiết bị và dữ liệu của máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_15_b",
        "text": "Cung cấp môi trường trao đổi thông tin (giao diện) giữa người và máy.",
        "is_correct": false
      },
      {
        "id": "opt_15_c",
        "text": "Trực tiếp chỉnh sửa hiệu ứng của một bức ảnh nghệ thuật.",
        "is_correct": true
      },
      {
        "id": "opt_15_d",
        "text": "Cung cấp môi trường cho phép chạy các phần mềm ứng dụng.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_2_phan_mem_may_tinh",
      "he_dieu_hanh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_16",
    "type": "single_choice",
    "prompt": "Phần mềm ứng dụng có đặc điểm gì?",
    "options": [
      {
        "id": "opt_16_a",
        "text": "Quản lí phần cứng máy tính trực tiếp.",
        "is_correct": false
      },
      {
        "id": "opt_16_b",
        "text": "Giúp con người thực hiện những công việc cụ thể (soạn văn bản, nghe nhạc...).",
        "is_correct": true
      },
      {
        "id": "opt_16_c",
        "text": "Phải cài đặt đầu tiên để máy tính hoạt động được.",
        "is_correct": false
      },
      {
        "id": "opt_16_d",
        "text": "Là phần mềm không bao giờ bị lỗi.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_2_phan_mem_may_tinh",
      "he_dieu_hanh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_17",
    "type": "single_choice",
    "prompt": "Mối quan hệ giữa hệ điều hành và phần mềm ứng dụng là gì?",
    "options": [
      {
        "id": "opt_17_a",
        "text": "Phần mềm ứng dụng chạy trong môi trường do hệ điều hành tạo ra.",
        "is_correct": true
      },
      {
        "id": "opt_17_b",
        "text": "Hệ điều hành chạy bên trong phần mềm ứng dụng.",
        "is_correct": false
      },
      {
        "id": "opt_17_c",
        "text": "Cả hai hoạt động độc lập, không liên quan đến nhau.",
        "is_correct": false
      },
      {
        "id": "opt_17_d",
        "text": "Phần mềm ứng dụng có chức năng điều khiển hệ điều hành.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_2_phan_mem_may_tinh",
      "he_dieu_hanh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_18",
    "type": "single_choice",
    "prompt": "Tệp có phần mở rộng '.docx' hoặc '.doc' thường chứa dữ liệu thuộc loại nào?",
    "options": [
      {
        "id": "opt_18_a",
        "text": "Âm thanh.",
        "is_correct": false
      },
      {
        "id": "opt_18_b",
        "text": "Hình ảnh.",
        "is_correct": false
      },
      {
        "id": "opt_18_c",
        "text": "Văn bản.",
        "is_correct": true
      },
      {
        "id": "opt_18_d",
        "text": "Video.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_3_quan_li_du_lieu",
      "tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_19",
    "type": "single_choice",
    "prompt": "Để nhận biết một tệp thuộc loại gì và dùng phần mềm nào để mở, hệ điều hành thường dựa vào đâu?",
    "options": [
      {
        "id": "opt_19_a",
        "text": "Kích thước của tệp.",
        "is_correct": false
      },
      {
        "id": "opt_19_b",
        "text": "Ngày tạo tệp.",
        "is_correct": false
      },
      {
        "id": "opt_19_c",
        "text": "Phần mở rộng của tên tệp.",
        "is_correct": true
      },
      {
        "id": "opt_19_d",
        "text": "Tên người tạo ra tệp.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_3_quan_li_du_lieu",
      "tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_20",
    "type": "single_choice",
    "prompt": "Tệp nào sau đây có thể là một tệp hình ảnh?",
    "options": [
      {
        "id": "opt_20_a",
        "text": "Baicacao.mp3",
        "is_correct": false
      },
      {
        "id": "opt_20_b",
        "text": "PhaoHoa.jpg",
        "is_correct": true
      },
      {
        "id": "opt_20_c",
        "text": "TapLamVan.doc",
        "is_correct": false
      },
      {
        "id": "opt_20_d",
        "text": "Game.exe",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_3_quan_li_du_lieu",
      "tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_21",
    "type": "single_choice",
    "prompt": "Tại sao nên phân loại dữ liệu và lưu trữ theo trật tự thư mục, đặt tên rõ ràng?",
    "options": [
      {
        "id": "opt_21_a",
        "text": "Để máy tính chạy nhanh hơn.",
        "is_correct": false
      },
      {
        "id": "opt_21_b",
        "text": "Để máy tính không bị nhiễm virus.",
        "is_correct": false
      },
      {
        "id": "opt_21_c",
        "text": "Để dễ dàng, nhanh chóng tìm kiếm và truy cập lại khi cần.",
        "is_correct": true
      },
      {
        "id": "opt_21_d",
        "text": "Để phần mềm ứng dụng hoạt động chính xác hơn.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_3_quan_li_du_lieu",
      "tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_22",
    "type": "single_choice",
    "prompt": "Tệp chương trình máy tính trong hệ điều hành Windows thường có phần mở rộng nào?",
    "options": [
      {
        "id": "opt_22_a",
        "text": ".mp3, .mp4",
        "is_correct": false
      },
      {
        "id": "opt_22_b",
        "text": ".doc, .docx",
        "is_correct": false
      },
      {
        "id": "opt_22_c",
        "text": ".exe, .com, .bat, .msi",
        "is_correct": true
      },
      {
        "id": "opt_22_d",
        "text": ".jpg, .png",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_3_quan_li_du_lieu",
      "tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_23",
    "type": "single_choice",
    "prompt": "Nếu em nhìn thấy một tệp có đuôi '.exe' trong ổ đĩa hệ thống và không biết rõ về nó, em NÊN làm gì?",
    "options": [
      {
        "id": "opt_23_a",
        "text": "Lập tức xoá nó để giải phóng bộ nhớ.",
        "is_correct": false
      },
      {
        "id": "opt_23_b",
        "text": "Không nên xoá hay di chuyển vì đó có thể là tệp hệ thống/chương trình cần thiết.",
        "is_correct": true
      },
      {
        "id": "opt_23_c",
        "text": "Đổi đuôi tệp thành '.txt' để dễ đọc.",
        "is_correct": false
      },
      {
        "id": "opt_23_d",
        "text": "Tải lên mạng xã hội chia sẻ cho bạn bè.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_3_quan_li_du_lieu",
      "tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_24",
    "type": "single_choice",
    "prompt": "Sao lưu dữ liệu là thao tác nào sau đây?",
    "options": [
      {
        "id": "opt_24_a",
        "text": "Đổi tên toàn bộ thư mục trong máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_24_b",
        "text": "Tạo ra bản sao các tệp/thư mục và lưu chúng lên một thiết bị lưu trữ khác.",
        "is_correct": true
      },
      {
        "id": "opt_24_c",
        "text": "Xoá dữ liệu gốc và chỉ giữ lại một phiên bản duy nhất.",
        "is_correct": false
      },
      {
        "id": "opt_24_d",
        "text": "Đăng tải dữ liệu lên mạng để mọi người cùng xem.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_3_quan_li_du_lieu",
      "tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_25",
    "type": "single_choice",
    "prompt": "Nhược điểm của sao lưu cục bộ (lưu trên ổ cứng ngoài, USB để cùng chỗ với máy tính) là gì?",
    "options": [
      {
        "id": "opt_25_a",
        "text": "Khôi phục dữ liệu rất chậm.",
        "is_correct": false
      },
      {
        "id": "opt_25_b",
        "text": "Chi phí rất cao.",
        "is_correct": false
      },
      {
        "id": "opt_25_c",
        "text": "Nếu rủi ro làm mất cả máy tính lẫn USB (ví dụ hỏa hoạn, mất cắp) thì bản sao cũng bị mất theo.",
        "is_correct": true
      },
      {
        "id": "opt_25_d",
        "text": "Không thể lưu được các tệp dung lượng lớn.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_3_quan_li_du_lieu",
      "tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_26",
    "type": "single_choice",
    "prompt": "Sao lưu từ xa (như lưu trữ trên công nghệ đám mây) có ưu điểm gì nổi bật?",
    "options": [
      {
        "id": "opt_26_a",
        "text": "Không cần kết nối Internet vẫn sao lưu được.",
        "is_correct": false
      },
      {
        "id": "opt_26_b",
        "text": "An toàn hơn khi máy tính gốc bị hỏng vật lí hoặc thất lạc, có thể truy cập từ máy tính khác có Internet.",
        "is_correct": true
      },
      {
        "id": "opt_26_c",
        "text": "Không bao giờ sợ bị tin tặc tấn công.",
        "is_correct": false
      },
      {
        "id": "opt_26_d",
        "text": "Tốc độ truyền tải luôn nhanh hơn so với copy ra USB.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_3_quan_li_du_lieu",
      "tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_27",
    "type": "single_choice",
    "prompt": "Mật khẩu (password) nào sau đây được coi là một mật khẩu MẠNH?",
    "options": [
      {
        "id": "opt_27_a",
        "text": "12345678",
        "is_correct": false
      },
      {
        "id": "opt_27_b",
        "text": "HaNoi2023",
        "is_correct": false
      },
      {
        "id": "opt_27_c",
        "text": "2n#M1nhKhoa",
        "is_correct": true
      },
      {
        "id": "opt_27_d",
        "text": "nguyenvanA",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_3_quan_li_du_lieu",
      "tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_28",
    "type": "single_choice",
    "prompt": "Phần mềm nào sau đây được sử dụng để phát hiện và tiêu diệt phần mềm độc hại (virus)?",
    "options": [
      {
        "id": "opt_28_a",
        "text": "Microsoft PowerPoint.",
        "is_correct": false
      },
      {
        "id": "opt_28_b",
        "text": "Google Chrome.",
        "is_correct": false
      },
      {
        "id": "opt_28_c",
        "text": "Windows Defender, Kaspersky, Bkav.",
        "is_correct": true
      },
      {
        "id": "opt_28_d",
        "text": "File Explorer.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_3_quan_li_du_lieu",
      "tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_29",
    "type": "single_choice",
    "prompt": "Trong Windows 10, ứng dụng nào giúp quản lí tệp và thư mục (tạo, đổi tên, sao chép, di chuyển, xoá...)?",
    "options": [
      {
        "id": "opt_29_a",
        "text": "Microsoft Paint.",
        "is_correct": false
      },
      {
        "id": "opt_29_b",
        "text": "File Explorer.",
        "is_correct": true
      },
      {
        "id": "opt_29_c",
        "text": "Control Panel.",
        "is_correct": false
      },
      {
        "id": "opt_29_d",
        "text": "Task Manager.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_3_quan_li_du_lieu",
      "tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_30",
    "type": "single_choice",
    "prompt": "Để tạo một thư mục mới trên màn hình nền (Desktop), thao tác nào là ĐÚNG?",
    "options": [
      {
        "id": "opt_30_a",
        "text": "Nháy đúp chuột trái -> chọn New -> Folder.",
        "is_correct": false
      },
      {
        "id": "opt_30_b",
        "text": "Nháy nút phải chuột -> chọn New -> Folder.",
        "is_correct": true
      },
      {
        "id": "opt_30_c",
        "text": "Nháy chuột trái -> chọn View -> Folder.",
        "is_correct": false
      },
      {
        "id": "opt_30_d",
        "text": "Kéo thả chuột từ góc này sang góc kia của màn hình.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_3_quan_li_du_lieu",
      "tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_31",
    "type": "single_choice",
    "prompt": "Lệnh nào dùng để đổi tên một thư mục hoặc tệp đã chọn?",
    "options": [
      {
        "id": "opt_31_a",
        "text": "Copy.",
        "is_correct": false
      },
      {
        "id": "opt_31_b",
        "text": "Paste.",
        "is_correct": false
      },
      {
        "id": "opt_31_c",
        "text": "Delete.",
        "is_correct": false
      },
      {
        "id": "opt_31_d",
        "text": "Rename.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_3_quan_li_du_lieu",
      "tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_32",
    "type": "single_choice",
    "prompt": "Thao tác sử dụng cặp lệnh 'Copy' và 'Paste' đối với một tệp sẽ dẫn đến kết quả gì?",
    "options": [
      {
        "id": "opt_32_a",
        "text": "Tệp gốc bị xoá đi.",
        "is_correct": false
      },
      {
        "id": "opt_32_b",
        "text": "Tệp gốc bị di chuyển sang vị trí mới.",
        "is_correct": false
      },
      {
        "id": "opt_32_c",
        "text": "Tạo ra một bản sao của tệp tại vị trí mới, tệp gốc vẫn giữ nguyên.",
        "is_correct": true
      },
      {
        "id": "opt_32_d",
        "text": "Tệp gốc bị đổi tên.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_3_quan_li_du_lieu",
      "tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_33",
    "type": "single_choice",
    "prompt": "Các kênh trao đổi thông tin phổ biến trên Internet hiện nay bao gồm những gì?",
    "options": [
      {
        "id": "opt_33_a",
        "text": "Chỉ có thư điện tử (email).",
        "is_correct": false
      },
      {
        "id": "opt_33_b",
        "text": "Thư điện tử, diễn đàn (Forum), mạng xã hội.",
        "is_correct": true
      },
      {
        "id": "opt_33_c",
        "text": "Điện báo, bưu điện truyền thống.",
        "is_correct": false
      },
      {
        "id": "opt_33_d",
        "text": "Chỉ có diễn đàn thảo luận.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_4_mang_xa_hoi",
      "internet_an_toan"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_34",
    "type": "single_choice",
    "prompt": "Mạng xã hội là gì?",
    "options": [
      {
        "id": "opt_34_a",
        "text": "Là mạng kết nối các máy tính trong một trường học bằng dây cáp.",
        "is_correct": false
      },
      {
        "id": "opt_34_b",
        "text": "Là phần mềm hệ thống giúp máy tính hoạt động.",
        "is_correct": false
      },
      {
        "id": "opt_34_c",
        "text": "Là một cộng đồng trực tuyến để mọi người có thể tương tác, giao tiếp với nhau.",
        "is_correct": true
      },
      {
        "id": "opt_34_d",
        "text": "Là một thư viện điện tử chỉ chứa sách kĩ thuật số.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_4_mang_xa_hoi",
      "internet_an_toan"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_35",
    "type": "single_choice",
    "prompt": "Mục đích chính của mạng xã hội Facebook hoặc Zalo là gì?",
    "options": [
      {
        "id": "opt_35_a",
        "text": "Chia sẻ video kĩ thuật cao là chủ yếu.",
        "is_correct": false
      },
      {
        "id": "opt_35_b",
        "text": "Thảo luận các bài toán giải tích chuyên sâu.",
        "is_correct": false
      },
      {
        "id": "opt_35_c",
        "text": "Giao lưu kết nối bạn bè, chia sẻ hình ảnh, suy nghĩ cá nhân.",
        "is_correct": true
      },
      {
        "id": "opt_35_d",
        "text": "Quản lí tệp tin trong máy tính nội bộ.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_4_mang_xa_hoi",
      "internet_an_toan"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_36",
    "type": "single_choice",
    "prompt": "Mạng xã hội YouTube tập trung chủ yếu vào việc chia sẻ loại dữ liệu nào?",
    "options": [
      {
        "id": "opt_36_a",
        "text": "Văn bản Word.",
        "is_correct": false
      },
      {
        "id": "opt_36_b",
        "text": "Hình ảnh (Ảnh chụp tĩnh).",
        "is_correct": false
      },
      {
        "id": "opt_36_c",
        "text": "Video.",
        "is_correct": true
      },
      {
        "id": "opt_36_d",
        "text": "Tệp thực thi chương trình.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_4_mang_xa_hoi",
      "internet_an_toan"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_37",
    "type": "single_choice",
    "prompt": "Tính năng nào sau đây KHÔNG phải là chức năng phổ biến của mạng xã hội?",
    "options": [
      {
        "id": "opt_37_a",
        "text": "Gửi tin nhắn riêng tư.",
        "is_correct": false
      },
      {
        "id": "opt_37_b",
        "text": "Đăng ảnh, video.",
        "is_correct": false
      },
      {
        "id": "opt_37_c",
        "text": "Viết chương trình điều khiển phần cứng máy tính.",
        "is_correct": true
      },
      {
        "id": "opt_37_d",
        "text": "Bình luận (comment) trên bài đăng của bạn bè.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_4_mang_xa_hoi",
      "internet_an_toan"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_38",
    "type": "single_choice",
    "prompt": "Độ tuổi tối thiểu thường được quy định để lập tài khoản trên nhiều mạng xã hội phổ biến (như Facebook) là bao nhiêu?",
    "options": [
      {
        "id": "opt_38_a",
        "text": "6 tuổi.",
        "is_correct": false
      },
      {
        "id": "opt_38_b",
        "text": "10 tuổi.",
        "is_correct": false
      },
      {
        "id": "opt_38_c",
        "text": "13 tuổi.",
        "is_correct": true
      },
      {
        "id": "opt_38_d",
        "text": "18 tuổi.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_4_mang_xa_hoi",
      "internet_an_toan"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_39",
    "type": "single_choice",
    "prompt": "Việc sử dụng mạng xã hội để đăng thông tin đe dọa, bắt nạt người khác là hành vi:",
    "options": [
      {
        "id": "opt_39_a",
        "text": "Được khuyến khích để tăng tương tác.",
        "is_correct": false
      },
      {
        "id": "opt_39_b",
        "text": "Sai trái, vi phạm quy tắc sử dụng và có thể vi phạm pháp luật.",
        "is_correct": true
      },
      {
        "id": "opt_39_c",
        "text": "Bình thường, thể hiện cá tính riêng.",
        "is_correct": false
      },
      {
        "id": "opt_39_d",
        "text": "Chỉ mang tính chất giải trí, không có hậu quả.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_4_mang_xa_hoi",
      "internet_an_toan"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_40",
    "type": "single_choice",
    "prompt": "Nếu em bắt gặp một thông tin 'sốc' trên mạng nhưng chưa được kiểm chứng, việc làm ĐÚNG đắn là gì?",
    "options": [
      {
        "id": "opt_40_a",
        "text": "Lập tức chia sẻ ngay để cảnh báo mọi người.",
        "is_correct": false
      },
      {
        "id": "opt_40_b",
        "text": "Thêm bình luận kích động vào bài viết.",
        "is_correct": false
      },
      {
        "id": "opt_40_c",
        "text": "Không chia sẻ vội, tìm hiểu kĩ tính xác thực của thông tin từ các nguồn chính thống.",
        "is_correct": true
      },
      {
        "id": "opt_40_d",
        "text": "Sao chép và đăng lại trên trang cá nhân của mình xem như là thông tin của mình.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_4_mang_xa_hoi",
      "internet_an_toan"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_41",
    "type": "single_choice",
    "prompt": "Khi sử dụng mạng xã hội, để đảm bảo an toàn thông tin cá nhân, em NÊN làm gì?",
    "options": [
      {
        "id": "opt_41_a",
        "text": "Công khai mật khẩu để bạn bè cùng sử dụng chung.",
        "is_correct": false
      },
      {
        "id": "opt_41_b",
        "text": "Để chế độ công khai (Public) toàn bộ thông tin ngày tháng năm sinh, số điện thoại, địa chỉ nhà.",
        "is_correct": false
      },
      {
        "id": "opt_41_c",
        "text": "Chỉ kết bạn và trò chuyện với người mà em thực sự quen biết và tin tưởng.",
        "is_correct": true
      },
      {
        "id": "opt_41_d",
        "text": "Đăng tải mọi hoạt động, lịch trình di chuyển chi tiết hàng ngày của bản thân lên mạng.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_4_mang_xa_hoi",
      "internet_an_toan"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_42",
    "type": "single_choice",
    "prompt": "Bạn B chụp ảnh đề thi chia sẻ lên mạng xã hội nhờ giải hộ trong giờ kiểm tra. Hành vi này:",
    "options": [
      {
        "id": "opt_42_a",
        "text": "Là hành vi vi phạm nghiêm trọng quy chế thi và pháp luật.",
        "is_correct": true
      },
      {
        "id": "opt_42_b",
        "text": "Là cách trao đổi thông tin nhanh chóng, sáng tạo.",
        "is_correct": false
      },
      {
        "id": "opt_42_c",
        "text": "Được khuyến khích vì giúp học sinh học hỏi lẫn nhau.",
        "is_correct": false
      },
      {
        "id": "opt_42_d",
        "text": "Chỉ bị nhắc nhở nhẹ nhàng vì đó là quyền cá nhân.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_4_mang_xa_hoi",
      "internet_an_toan"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_43",
    "type": "single_choice",
    "prompt": "Để chia sẻ một bức ảnh lên trang Facebook cá nhân, em sẽ sử dụng chức năng nào trong mục tạo bài viết?",
    "options": [
      {
        "id": "opt_43_a",
        "text": "Tìm kiếm bạn bè.",
        "is_correct": false
      },
      {
        "id": "opt_43_b",
        "text": "Ảnh/Video.",
        "is_correct": true
      },
      {
        "id": "opt_43_c",
        "text": "Video trực tiếp.",
        "is_correct": false
      },
      {
        "id": "opt_43_d",
        "text": "Tạo nhóm mới.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_4_mang_xa_hoi",
      "internet_an_toan"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_44",
    "type": "single_choice",
    "prompt": "Thao tác nào dùng để di chuyển một thư mục/tệp (cắt từ chỗ cũ sang chỗ mới)?",
    "options": [
      {
        "id": "opt_44_a",
        "text": "Copy và Paste.",
        "is_correct": false
      },
      {
        "id": "opt_44_b",
        "text": "Cut và Paste.",
        "is_correct": true
      },
      {
        "id": "opt_44_c",
        "text": "Delete và Paste.",
        "is_correct": false
      },
      {
        "id": "opt_44_d",
        "text": "Rename và Cut.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bai_4_mang_xa_hoi",
      "internet_an_toan"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_45",
    "type": "true_false",
    "prompt": "Đọc các phát biểu sau về 'Thiết bị vào - ra':",
    "items": [
      {
        "id": "sub_45_a",
        "text": "Thiết bị vào giúp con người nhập thông tin vào máy tính, ví dụ như bàn phím, micro.",
        "is_correct": true
      },
      {
        "id": "sub_45_b",
        "text": "Máy in và loa là các thiết bị vào, giúp máy tính thu nhận hình ảnh và âm thanh từ môi trường.",
        "is_correct": false
      },
      {
        "id": "sub_45_c",
        "text": "Màn hình cảm ứng vừa đóng vai trò thiết bị ra (hiển thị), vừa đóng vai trò thiết bị vào (nhận thao tác chạm).",
        "is_correct": true
      },
      {
        "id": "sub_45_d",
        "text": "Loa thông minh chỉ có chức năng phát âm thanh, không thể kết nối Internet hay nhận lệnh bằng giọng nói.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "dung_sai_chum",
      "on_tap_giua_ki_1"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_46",
    "type": "true_false",
    "prompt": "Đọc các phát biểu sau về 'Sử dụng máy tính an toàn':",
    "items": [
      {
        "id": "sub_46_a",
        "text": "Cần cấp nguồn điện cho máy tính ngay lập tức trước khi cắm dây cáp màn hình hay bàn phím.",
        "is_correct": false
      },
      {
        "id": "sub_46_b",
        "text": "Cắm nhầm cổng kết nối (ví dụ đầu cắm không phải USB cố cắm vào cổng USB) có thể gây chập điện hỏng thiết bị.",
        "is_correct": true
      },
      {
        "id": "sub_46_c",
        "text": "Nên tắt máy tính bằng lệnh Shut down của hệ điều hành thay vì ngắt nguồn điện trực tiếp.",
        "is_correct": true
      },
      {
        "id": "sub_46_d",
        "text": "Không nên rút dây điện khi lau dọn máy tính vì cần bật máy để xem lau đã sạch chưa.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "dung_sai_chum",
      "on_tap_giua_ki_1"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_47",
    "type": "true_false",
    "prompt": "Đọc các phát biểu sau về 'Hệ điều hành và Phần mềm ứng dụng':",
    "items": [
      {
        "id": "sub_47_a",
        "text": "Hệ điều hành phải được cài đặt đầu tiên để máy tính có thể hoạt động.",
        "is_correct": true
      },
      {
        "id": "sub_47_b",
        "text": "Microsoft Word và Excel là các hệ điều hành phổ biến nhất hiện nay.",
        "is_correct": false
      },
      {
        "id": "sub_47_c",
        "text": "Điện thoại thông minh (smartphone) không cần hệ điều hành, nó chỉ cần phần mềm ứng dụng để chạy.",
        "is_correct": false
      },
      {
        "id": "sub_47_d",
        "text": "Phần mở rộng của tệp (ví dụ .docx, .mp3) giúp hệ điều hành nhận diện loại tệp và chọn phần mềm mở tương ứng.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "dung_sai_chum",
      "on_tap_giua_ki_1"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_48",
    "type": "true_false",
    "prompt": "Đọc các phát biểu sau về 'Quản lí và bảo vệ dữ liệu':",
    "items": [
      {
        "id": "sub_48_a",
        "text": "Khi đặt tên tệp và thư mục, nên đặt tên tuỳ ý, không liên quan đến nội dung để bảo mật thông tin.",
        "is_correct": false
      },
      {
        "id": "sub_48_b",
        "text": "Các tệp có phần mở rộng .exe, .com thường là tệp chương trình, không nên tự ý xoá hay di chuyển.",
        "is_correct": true
      },
      {
        "id": "sub_48_c",
        "text": "Sao lưu dữ liệu lên công nghệ đám mây (Internet) giúp dữ liệu an toàn ngay cả khi máy tính vật lí bị hỏng.",
        "is_correct": true
      },
      {
        "id": "sub_48_d",
        "text": "Một mật khẩu mạnh chỉ cần chứa duy nhất các con số liên tiếp (như 12345678) cho dễ nhớ.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "dung_sai_chum",
      "on_tap_giua_ki_1"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_49",
    "type": "true_false",
    "prompt": "Đọc các phát biểu sau về 'Mạng xã hội':",
    "items": [
      {
        "id": "sub_49_a",
        "text": "Mạng xã hội là một cộng đồng trực tuyến nơi mọi người có thể tương tác, chia sẻ thông tin với nhau.",
        "is_correct": true
      },
      {
        "id": "sub_49_b",
        "text": "Mọi website trên Internet (kể cả trang đọc báo điện tử 1 chiều) đều được gọi là mạng xã hội.",
        "is_correct": false
      },
      {
        "id": "sub_49_c",
        "text": "Khi tham gia mạng xã hội, người dùng có thể gửi tin nhắn, bình luận hoặc chia sẻ ảnh, video.",
        "is_correct": true
      },
      {
        "id": "sub_49_d",
        "text": "Vì mạng xã hội là thế giới ảo, mọi người có thể tự do phát ngôn, lăng mạ người khác mà không phải chịu trách nhiệm.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "dung_sai_chum",
      "on_tap_giua_ki_1"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_50",
    "type": "true_false",
    "prompt": "Đọc các phát biểu sau về 'Quy tắc an toàn trên mạng Internet':",
    "items": [
      {
        "id": "sub_50_a",
        "text": "Việc đăng tải các thông tin giả mạo, sai sự thật trên mạng xã hội là hành vi bị cấm và có thể bị phạt.",
        "is_correct": true
      },
      {
        "id": "sub_50_b",
        "text": "Bất kì ai, ở mọi lứa tuổi, kể cả dưới 10 tuổi đều được phép tự do lập tài khoản Facebook mà không có giới hạn nào.",
        "is_correct": false
      },
      {
        "id": "sub_50_c",
        "text": "Khi nhận được một yêu cầu kết bạn từ một tài khoản hoàn toàn xa lạ, em nên chấp nhận ngay để có thêm nhiều bạn.",
        "is_correct": false
      },
      {
        "id": "sub_50_d",
        "text": "Mạng xã hội có tính hai mặt (tốt và xấu), chúng ta cần tìm hiểu kĩ và sử dụng đúng mục đích.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "dung_sai_chum",
      "on_tap_giua_ki_1"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin10_gk1_1",
    "type": "single_choice",
    "grade": "Lớp 10",
    "subject": "Tin học",
    "term": "Giữa kì I",
    "prompt": "Hệ đếm nhị phân (Binary system) sử dụng các kí số nào sau đây để biểu diễn dữ liệu trong máy tính?",
    "options": [
      {
        "id": "opt_t10_1_a",
        "text": "Chỉ gồm hai kí số 0 và 1",
        "is_correct": true
      },
      {
        "id": "opt_t10_1_b",
        "text": "Các kí số từ 0 đến 9",
        "is_correct": false
      },
      {
        "id": "opt_t10_1_c",
        "text": "Các kí số từ 0 đến 7",
        "is_correct": false
      },
      {
        "id": "opt_t10_1_d",
        "text": "Gồm 0, 1 và các chữ cái A đến F",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_10",
      "bieu_dien_thong_tin",
      "nhi_phan"
    ]
  },
  {
    "id": "q_tin10_ck1_2",
    "type": "single_choice",
    "grade": "Lớp 10",
    "subject": "Tin học",
    "term": "Cuối kì I",
    "prompt": "Trong ngôn ngữ lập trình Python, hàm nào sau đây được sử dụng để xuất dữ liệu ra màn hình?",
    "options": [
      {
        "id": "opt_t10_2_a",
        "text": "print()",
        "is_correct": true
      },
      {
        "id": "opt_t10_2_b",
        "text": "input()",
        "is_correct": false
      },
      {
        "id": "opt_t10_2_c",
        "text": "echo()",
        "is_correct": false
      },
      {
        "id": "opt_t10_2_d",
        "text": "output()",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_10",
      "lap_trinh_python",
      "cuoi_ki_1"
    ]
  },
  {
    "id": "q_tin8_gk1_3",
    "type": "single_choice",
    "grade": "Lớp 8",
    "subject": "Tin học",
    "term": "Giữa kì I",
    "prompt": "Thông tin trong môi trường số có đặc điểm nổi bật nào sau đây?",
    "options": [
      {
        "id": "opt_t8_3_a",
        "text": "Dễ dàng sao chép, lan truyền nhanh chóng và khó thu hồi triệt để",
        "is_correct": true
      },
      {
        "id": "opt_t8_3_b",
        "text": "Hoàn toàn bảo mật và không bao giờ bị rò rỉ",
        "is_correct": false
      },
      {
        "id": "opt_t8_3_c",
        "text": "Chỉ lưu trữ được trên giấy và sách vở in truyền thống",
        "is_correct": false
      },
      {
        "id": "opt_t8_3_d",
        "text": "Không thể chia sẻ qua mạng Internet",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_8",
      "thong_tin_so",
      "giua_ki_1"
    ]
  },
  {
    "id": "q_tin9_gk1_4",
    "type": "true_false",
    "grade": "Lớp 9",
    "subject": "Tin học",
    "term": "Giữa kì I",
    "prompt": "Xét tính Đúng / Sai của các khẳng định sau về mạng máy tính và an toàn thông tin:",
    "items": [
      {
        "id": "sub_t9_4_a",
        "text": "Mạng LAN là mạng kết nối các máy tính trong phạm vi hẹp như trường học, văn phòng.",
        "is_correct": true
      },
      {
        "id": "sub_t9_4_b",
        "text": "Địa chỉ IP là định danh duy nhất của mỗi thiết bị khi tham gia vào mạng Internet.",
        "is_correct": true
      },
      {
        "id": "sub_t9_4_c",
        "text": "Cáp mạng xoắn đôi (UTP) là phương tiện truyền dẫn không dây.",
        "is_correct": false
      },
      {
        "id": "sub_t9_4_d",
        "text": "Trang web có giao thức https:// giúp mã hóa bảo mật thông tin tốt hơn http://.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_9",
      "mang_may_tinh",
      "dung_sai"
    ]
  },
  {
    "id": "q_tin7_ck1_5",
    "type": "single_choice",
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên",
    "prompt": "Trong phần mềm bảng tính điện tử (MS Excel), cú pháp hàm nào sau đây dùng để tính tổng các ô từ A1 đến A5?",
    "options": [
      {
        "id": "opt_t7_ck1_a",
        "text": "=SUM(A1:A5)",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_b",
        "text": "=AVERAGE(A1:A5)",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_c",
        "text": "=TOTAL(A1..A5)",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_d",
        "text": "=COUNT(A1:A5)",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "bang_tinh_excel",
      "cuoi_ki_1"
    ]
  },
  {
    "id": "q_tin6_ot_1",
    "type": "single_choice",
    "prompt": "Thông tin là gì?",
    "options": [
      {
        "id": "opt_t6_ot_1_a",
        "text": "Những gì đem lại hiểu biết cho con người về thế giới xung quanh và về chính bản thân mình.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_1_b",
        "text": "Các con số, chữ viết và hình ảnh trên trang giấy.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_1_c",
        "text": "Bất kì vật thể nào xung quanh chúng ta.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_1_d",
        "text": "Các thiết bị điện tử có khả năng lưu trữ.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_1_thong_tin_va_du_lieu"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_2",
    "type": "single_choice",
    "prompt": "Dữ liệu là gì?",
    "options": [
      {
        "id": "opt_t6_ot_2_a",
        "text": "Sự hiểu biết của con người.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_2_b",
        "text": "Thông tin được ghi lên vật mang tin.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_2_c",
        "text": "Quá trình thu nhận và xử lí thông tin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_2_d",
        "text": "Các thiết bị dùng để kết nối mạng.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_1_thong_tin_va_du_lieu"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_3",
    "type": "single_choice",
    "prompt": "Vật mang tin là gì?",
    "options": [
      {
        "id": "opt_t6_ot_3_a",
        "text": "Những gì đem lại hiểu biết cho con người.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_3_b",
        "text": "Các thiết bị đầu cuối trong mạng máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_3_c",
        "text": "Phương tiện được dùng để lưu trữ và truyền tải thông tin.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_3_d",
        "text": "Các phần mềm giúp máy tính hoạt động.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_1_thong_tin_va_du_lieu"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_4",
    "type": "single_choice",
    "prompt": "Dữ liệu được thể hiện dưới những dạng cơ bản nào?",
    "options": [
      {
        "id": "opt_t6_ot_4_a",
        "text": "Chỉ văn bản và con số.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_4_b",
        "text": "Chỉ hình ảnh và âm thanh.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_4_c",
        "text": "Âm thanh, hình ảnh, văn bản và các con số.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_4_d",
        "text": "Các thiết bị phần cứng của máy tính.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_1_thong_tin_va_du_lieu"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_5",
    "type": "single_choice",
    "prompt": "Nhận định nào sau đây đúng về mối quan hệ giữa thông tin và dữ liệu?",
    "options": [
      {
        "id": "opt_t6_ot_5_a",
        "text": "Thông tin và dữ liệu là một, không có sự khác biệt.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_5_b",
        "text": "Thông tin được ghi lên vật mang tin trở thành dữ liệu.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_5_c",
        "text": "Thông tin luôn nằm trong máy tính, còn dữ liệu ở ngoài đời thực.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_5_d",
        "text": "Dữ liệu chỉ có ý nghĩa đối với máy tính, không có ý nghĩa đối với con người.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_1_thong_tin_va_du_lieu"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_6",
    "type": "single_choice",
    "prompt": "Sự hiểu biết mà thông tin đem lại luôn phụ thuộc vào yếu tố nào?",
    "options": [
      {
        "id": "opt_t6_ot_6_a",
        "text": "Tốc độ của máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_6_b",
        "text": "Độ lớn của vật mang tin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_6_c",
        "text": "Người tiếp nhận thông tin đó.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_6_d",
        "text": "Dãy bit biểu diễn thông tin.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_1_thong_tin_va_du_lieu"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_7",
    "type": "single_choice",
    "prompt": "Khi đi trên đường, bạn Minh thấy đèn giao thông chuyển sang màu đỏ nên dừng lại. Trong trường hợp này, 'đèn giao thông chuyển màu đỏ' đóng vai trò là gì?",
    "options": [
      {
        "id": "opt_t6_ot_7_a",
        "text": "Thông tin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_7_b",
        "text": "Dữ liệu.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_7_c",
        "text": "Quá trình xử lí.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_7_d",
        "text": "Bộ nhớ.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_1_thong_tin_va_du_lieu"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_8",
    "type": "single_choice",
    "prompt": "Từ việc thấy đèn đỏ, bạn Minh biết rằng mình 'phải dừng xe lại để đảm bảo an toàn'. Điều mà Minh biết được gọi là gì?",
    "options": [
      {
        "id": "opt_t6_ot_8_a",
        "text": "Thông tin.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_8_b",
        "text": "Dữ liệu.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_8_c",
        "text": "Vật mang tin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_8_d",
        "text": "Thiết bị vào.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_1_thong_tin_va_du_lieu"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_9",
    "type": "single_choice",
    "prompt": "Trong tình huống bạn An xem mục dự báo thời tiết trên tivi, chiếc tivi đóng vai trò là gì?",
    "options": [
      {
        "id": "opt_t6_ot_9_a",
        "text": "Thiết bị kết nối mạng.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_9_b",
        "text": "Dữ liệu thời tiết.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_9_c",
        "text": "Vật mang tin.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_9_d",
        "text": "Bộ xử lí thông tin.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_1_thong_tin_va_du_lieu"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_10",
    "type": "single_choice",
    "prompt": "Phát biểu: 'Theo bảng thống kê, tháng 6 Đà Nẵng ít mưa nhất so với Hà Nội, Huế' là:",
    "options": [
      {
        "id": "opt_t6_ot_10_a",
        "text": "Vật mang tin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_10_b",
        "text": "Dữ liệu.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_10_c",
        "text": "Bộ nhớ.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_10_d",
        "text": "Thông tin.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_1_thong_tin_va_du_lieu"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_11",
    "type": "single_choice",
    "prompt": "Một em bé 3 tuổi nhìn thấy dòng chữ 'CẤM LỬA' trên biển cảnh báo nhưng không hiểu ý nghĩa. Đối với em bé, dòng chữ đó là:",
    "options": [
      {
        "id": "opt_t6_ot_11_a",
        "text": "Thông tin quan trọng.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_11_b",
        "text": "Dữ liệu nhưng không đem lại thông tin.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_11_c",
        "text": "Vật mang tin vô hình.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_11_d",
        "text": "Bộ xử lí thông tin.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_1_thong_tin_va_du_lieu"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_12",
    "type": "single_choice",
    "prompt": "Quá trình xử lí thông tin của con người gồm bao nhiêu hoạt động cơ bản?",
    "options": [
      {
        "id": "opt_t6_ot_12_a",
        "text": "2 hoạt động.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_12_b",
        "text": "3 hoạt động.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_12_c",
        "text": "4 hoạt động.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_12_d",
        "text": "5 hoạt động.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_2_xu_li_thong_tin"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_13",
    "type": "single_choice",
    "prompt": "Các hoạt động cơ bản của quá trình xử lí thông tin theo thứ tự hợp lí thường là:",
    "options": [
      {
        "id": "opt_t6_ot_13_a",
        "text": "Lưu trữ -> Xử lí -> Truyền -> Thu nhận.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_13_b",
        "text": "Thu nhận -> Lưu trữ -> Xử lí -> Truyền.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_13_c",
        "text": "Xử lí -> Thu nhận -> Lưu trữ -> Truyền.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_13_d",
        "text": "Truyền -> Xử lí -> Thu nhận -> Lưu trữ.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_2_xu_li_thong_tin"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_14",
    "type": "single_choice",
    "prompt": "Máy tính gồm bao nhiêu thành phần chính để thực hiện các hoạt động xử lí thông tin?",
    "options": [
      {
        "id": "opt_t6_ot_14_a",
        "text": "3 (Thiết bị vào, thiết bị ra, phần mềm).",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_14_b",
        "text": "4 (Thiết bị vào, bộ nhớ, bộ xử lí, thiết bị ra).",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_14_c",
        "text": "2 (Phần cứng, Phần mềm).",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_14_d",
        "text": "5 (Bàn phím, chuột, CPU, màn hình, máy in).",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_2_xu_li_thong_tin"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_15",
    "type": "single_choice",
    "prompt": "Trong máy tính, thiết bị nào sau đây dùng để thu nhận thông tin (thiết bị vào)?",
    "options": [
      {
        "id": "opt_t6_ot_15_a",
        "text": "Bàn phím, chuột, máy quét.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_15_b",
        "text": "Màn hình, máy in, loa.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_15_c",
        "text": "Bộ xử lí (CPU).",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_15_d",
        "text": "Đĩa cứng, đĩa quang, thẻ nhớ.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_2_xu_li_thong_tin"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_16",
    "type": "single_choice",
    "prompt": "Bộ nhớ trong máy tính thực hiện chức năng gì?",
    "options": [
      {
        "id": "opt_t6_ot_16_a",
        "text": "Thu nhận thông tin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_16_b",
        "text": "Xử lí thông tin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_16_c",
        "text": "Truyền thông tin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_16_d",
        "text": "Lưu trữ thông tin.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_2_xu_li_thong_tin"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_17",
    "type": "single_choice",
    "prompt": "Bộ phận nào được ví như 'bộ não' của máy tính, đóng vai trò xử lí thông tin?",
    "options": [
      {
        "id": "opt_t6_ot_17_a",
        "text": "Bộ nhớ (RAM, Ổ cứng).",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_17_b",
        "text": "Bộ xử lí (CPU).",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_17_c",
        "text": "Thiết bị vào (Bàn phím, chuột).",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_17_d",
        "text": "Thiết bị ra (Màn hình).",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_2_xu_li_thong_tin"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_18",
    "type": "single_choice",
    "prompt": "Thiết bị ra của máy tính (như màn hình, máy in) tương ứng với hoạt động nào trong quá trình xử lí thông tin?",
    "options": [
      {
        "id": "opt_t6_ot_18_a",
        "text": "Thu nhận thông tin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_18_b",
        "text": "Xử lí thông tin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_18_c",
        "text": "Truyền/chia sẻ thông tin.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_18_d",
        "text": "Lưu trữ thông tin.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_2_xu_li_thong_tin"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_19",
    "type": "single_choice",
    "prompt": "Việc em chép bài trên bảng vào vở là hoạt động nào trong quá trình xử lí thông tin?",
    "options": [
      {
        "id": "opt_t6_ot_19_a",
        "text": "Thu nhận thông tin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_19_b",
        "text": "Xử lí thông tin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_19_c",
        "text": "Lưu trữ thông tin.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_19_d",
        "text": "Truyền thông tin.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_2_xu_li_thong_tin"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_20",
    "type": "single_choice",
    "prompt": "Em đang nghe chương trình ca nhạc trên đài phát thanh. Hoạt động nghe ca nhạc này là:",
    "options": [
      {
        "id": "opt_t6_ot_20_a",
        "text": "Thu nhận thông tin.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_20_b",
        "text": "Xử lí thông tin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_20_c",
        "text": "Truyền thông tin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_20_d",
        "text": "Lưu trữ thông tin.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_2_xu_li_thong_tin"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_21",
    "type": "single_choice",
    "prompt": "Não của cầu thủ phân tích vị trí thủ môn để sút bóng vào góc khung thành hở nhất. Đây là hoạt động:",
    "options": [
      {
        "id": "opt_t6_ot_21_a",
        "text": "Thu nhận thông tin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_21_b",
        "text": "Lưu trữ thông tin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_21_c",
        "text": "Xử lí thông tin.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_21_d",
        "text": "Truyền thông tin.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_2_xu_li_thong_tin"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_22",
    "type": "single_choice",
    "prompt": "Việc em thuyết trình chủ đề tình bạn trước toàn lớp thuộc hoạt động nào?",
    "options": [
      {
        "id": "opt_t6_ot_22_a",
        "text": "Thu nhận thông tin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_22_b",
        "text": "Truyền thông tin.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_22_c",
        "text": "Xử lí thông tin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_22_d",
        "text": "Bộ nhớ thông tin.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_2_xu_li_thong_tin"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_23",
    "type": "single_choice",
    "prompt": "Đặc điểm nào sau đây KHÔNG phải là ưu điểm của máy tính so với con người khi xử lí thông tin?",
    "options": [
      {
        "id": "opt_t6_ot_23_a",
        "text": "Tính toán với tốc độ cao, chính xác.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_23_b",
        "text": "Làm việc liên tục bền bỉ ngày đêm.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_23_c",
        "text": "Có khả năng tự tư duy, sáng tạo ra ý tưởng mới như con người.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_23_d",
        "text": "Lưu trữ được lượng thông tin khổng lồ trong không gian nhỏ.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_2_xu_li_thong_tin"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_24",
    "type": "single_choice",
    "prompt": "Thông tin trong máy tính thông dụng hiện nay được biểu diễn bằng các kí hiệu nào?",
    "options": [
      {
        "id": "opt_t6_ot_24_a",
        "text": "Các số từ 0 đến 9.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_24_b",
        "text": "Các chữ cái từ A đến Z.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_24_c",
        "text": "Hai kí hiệu 0 và 1.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_24_d",
        "text": "Hệ thống các mã vạch.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_3_thong_tin_trong_may_tinh"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_25",
    "type": "single_choice",
    "prompt": "Đơn vị nhỏ nhất để lưu trữ thông tin trong máy tính là gì?",
    "options": [
      {
        "id": "opt_t6_ot_25_a",
        "text": "Byte.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_25_b",
        "text": "Bit.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_25_c",
        "text": "Kilobyte.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_25_d",
        "text": "Megabyte.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_3_thong_tin_trong_may_tinh"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_26",
    "type": "single_choice",
    "prompt": "1 Byte có giá trị bằng bao nhiêu bit?",
    "options": [
      {
        "id": "opt_t6_ot_26_a",
        "text": "2 bit.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_26_b",
        "text": "8 bit.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_26_c",
        "text": "10 bit.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_26_d",
        "text": "1024 bit.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_3_thong_tin_trong_may_tinh"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_27",
    "type": "single_choice",
    "prompt": "Dãy bit là gì?",
    "options": [
      {
        "id": "opt_t6_ot_27_a",
        "text": "Dãy gồm các số từ 0 đến 9.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_27_b",
        "text": "Dãy gồm các kí tự bảng chữ cái.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_27_c",
        "text": "Dãy gồm những kí hiệu 0 và 1.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_27_d",
        "text": "Bảng mã văn bản nội bộ.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_3_thong_tin_trong_may_tinh"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_28",
    "type": "single_choice",
    "prompt": "1 Kilobyte (KB) xấp xỉ bằng bao nhiêu byte?",
    "options": [
      {
        "id": "opt_t6_ot_28_a",
        "text": "1 nghìn byte.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_28_b",
        "text": "1 triệu byte.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_28_c",
        "text": "1 tỉ byte.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_28_d",
        "text": "1 nghìn tỉ byte.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_3_thong_tin_trong_may_tinh"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_29",
    "type": "single_choice",
    "prompt": "Trong các đơn vị đo dung lượng thông tin sau, đơn vị nào lớn nhất?",
    "options": [
      {
        "id": "opt_t6_ot_29_a",
        "text": "Byte (B).",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_29_b",
        "text": "Megabyte (MB).",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_29_c",
        "text": "Gigabyte (GB).",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_29_d",
        "text": "Terabyte (TB).",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_3_thong_tin_trong_may_tinh"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_30",
    "type": "single_choice",
    "prompt": "Hình ảnh kĩ thuật số trong máy tính được cấu tạo từ đâu?",
    "options": [
      {
        "id": "opt_t6_ot_30_a",
        "text": "Các đường thẳng và đường cong.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_30_b",
        "text": "Các mảnh ghép vật lí.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_30_c",
        "text": "Các điểm ảnh (pixel).",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_30_d",
        "text": "Các mã màu nước.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_3_thong_tin_trong_may_tinh"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_31",
    "type": "single_choice",
    "prompt": "Để máy tính có thể xử lí được văn bản, hình ảnh, âm thanh, tất cả các dữ liệu này cần được:",
    "options": [
      {
        "id": "opt_t6_ot_31_a",
        "text": "In ra giấy.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_31_b",
        "text": "Chuyển đổi thành dãy bit.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_31_c",
        "text": "Chuyển thành ngôn ngữ Tiếng Việt.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_31_d",
        "text": "Phân loại theo thư mục riêng biệt.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_3_thong_tin_trong_may_tinh"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_32",
    "type": "single_choice",
    "prompt": "Một thẻ nhớ có dung lượng 16 GB, một bức ảnh chụp có dung lượng khoảng 12 MB. Thẻ nhớ đó chứa được khoảng bao nhiêu bức ảnh? (Biết 1 GB = 1024 MB)",
    "options": [
      {
        "id": "opt_t6_ot_32_a",
        "text": "Khoảng 133 bức ảnh.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_32_b",
        "text": "Khoảng 1024 bức ảnh.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_32_c",
        "text": "Khoảng 1365 bức ảnh.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_32_d",
        "text": "Khoảng 2048 bức ảnh.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_3_thong_tin_trong_may_tinh"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_33",
    "type": "single_choice",
    "prompt": "Dữ liệu được lưu trữ trên đĩa quang (CD, DVD) hoặc thẻ nhớ được xếp vào thành phần nào của hệ thống xử lí thông tin máy tính?",
    "options": [
      {
        "id": "opt_t6_ot_33_a",
        "text": "Bộ nhớ trong.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_33_b",
        "text": "Bộ nhớ ngoài (Thiết bị lưu trữ thông tin).",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_33_c",
        "text": "Thiết bị vào.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_33_d",
        "text": "Bộ xử lí.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_3_thong_tin_trong_may_tinh"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_34",
    "type": "single_choice",
    "prompt": "Kí tự 'A' được mã hoá trong máy tính thành dãy 01000001. Dãy này có độ dài là bao nhiêu?",
    "options": [
      {
        "id": "opt_t6_ot_34_a",
        "text": "1 bit.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_34_b",
        "text": "8 bit (1 byte).",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_34_c",
        "text": "8 byte.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_34_d",
        "text": "1 KB.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_3_thong_tin_trong_may_tinh"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_35",
    "type": "single_choice",
    "prompt": "Mạng máy tính là gì?",
    "options": [
      {
        "id": "opt_t6_ot_35_a",
        "text": "Tập hợp các thiết bị điện tử trong một căn nhà.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_35_b",
        "text": "Hai hay nhiều máy tính và các thiết bị được kết nối để truyền thông tin cho nhau.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_35_c",
        "text": "Mạng lưới đường bộ nối các thành phố.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_35_d",
        "text": "Phần mềm giúp máy tính kết nối Internet.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_4_mang_may_tinh"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_36",
    "type": "single_choice",
    "prompt": "Các thành phần chính của một mạng máy tính bao gồm:",
    "options": [
      {
        "id": "opt_t6_ot_36_a",
        "text": "Các thiết bị đầu cuối, các thiết bị kết nối và phần mềm mạng.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_36_b",
        "text": "Bàn phím, chuột, màn hình và hệ điều hành.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_36_c",
        "text": "Dây cáp mạng, điện thoại di động và máy in.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_36_d",
        "text": "Mạng có dây và mạng không dây.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_4_mang_may_tinh"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_37",
    "type": "single_choice",
    "prompt": "Thiết bị nào sau đây được gọi là thiết bị đầu cuối trong mạng máy tính?",
    "options": [
      {
        "id": "opt_t6_ot_37_a",
        "text": "Bộ chia (Hub).",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_37_b",
        "text": "Bộ định tuyến (Router).",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_37_c",
        "text": "Dây dẫn cáp mạng.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_37_d",
        "text": "Máy tính để bàn, điện thoại thông minh, máy in.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_4_mang_may_tinh"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_38",
    "type": "single_choice",
    "prompt": "Thiết bị nào sau đây đóng vai trò là thiết bị kết nối trong mạng máy tính?",
    "options": [
      {
        "id": "opt_t6_ot_38_a",
        "text": "Máy tính để bàn.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_38_b",
        "text": "Bộ chuyển mạch (Switch), Bộ định tuyến (Router).",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_38_c",
        "text": "Tai nghe không dây.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_38_d",
        "text": "Hệ điều hành máy tính.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_4_mang_may_tinh"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_39",
    "type": "single_choice",
    "prompt": "Phần mềm mạng có vai trò gì trong mạng máy tính?",
    "options": [
      {
        "id": "opt_t6_ot_39_a",
        "text": "Duy trì quy tắc, điều khiển quá trình truyền dữ liệu trên mạng.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_39_b",
        "text": "Là thiết bị vật lí để truyền tín hiệu không dây.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_39_c",
        "text": "Là nơi người dùng thao tác lưu trữ trực tiếp.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_39_d",
        "text": "Cung cấp nguồn điện cho các máy tính trong mạng.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_4_mang_may_tinh"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_40",
    "type": "single_choice",
    "prompt": "Một trong những ưu điểm nổi bật của kết nối mạng không dây so với mạng có dây là gì?",
    "options": [
      {
        "id": "opt_t6_ot_40_a",
        "text": "Không thể bị ảnh hưởng bởi nhiễu sóng hoặc thời tiết.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_40_b",
        "text": "Thiết bị có thể linh hoạt thay đổi vị trí mà vẫn duy trì kết nối mạng.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_40_c",
        "text": "Luôn luôn miễn phí cước sử dụng.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_40_d",
        "text": "Tốc độ truyền tải luôn cao hơn mạng có dây trong mọi hoàn cảnh.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_4_mang_may_tinh"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_41",
    "type": "single_choice",
    "prompt": "Việc 5 máy tính trong phòng làm việc cùng chia sẻ để dùng chung một chiếc máy in minh hoạ cho lợi ích nào của mạng máy tính?",
    "options": [
      {
        "id": "opt_t6_ot_41_a",
        "text": "Trao đổi dữ liệu.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_41_b",
        "text": "Liên lạc với nhau.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_41_c",
        "text": "Dùng chung các thiết bị trên mạng.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_41_d",
        "text": "Truy cập Internet tốc độ cao.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_4_mang_may_tinh"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_42",
    "type": "single_choice",
    "prompt": "Bạn Khoa gửi một tệp báo cáo bằng Word từ máy tính của mình sang máy tính của bạn An. Đây là tính năng gì của mạng máy tính?",
    "options": [
      {
        "id": "opt_t6_ot_42_a",
        "text": "Dùng chung thiết bị.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_42_b",
        "text": "Điều khiển thiết bị kết nối.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_42_c",
        "text": "Trao đổi dữ liệu.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_42_d",
        "text": "Bảo mật dữ liệu mạng.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_4_mang_may_tinh"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_43",
    "type": "single_choice",
    "prompt": "Đường truyền dữ liệu 'không nhìn thấy' thường sử dụng công nghệ nào để truyền tín hiệu?",
    "options": [
      {
        "id": "opt_t6_ot_43_a",
        "text": "Dây cáp quang.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_43_b",
        "text": "Dây cáp đồng.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_43_c",
        "text": "Sóng vô tuyến (wifi, bluetooth...).",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_43_d",
        "text": "Sóng siêu âm.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_4_mang_may_tinh"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_44",
    "type": "single_choice",
    "prompt": "Trường học cung cấp điểm truy cập mạng (Access Point) tại thư viện để học sinh dùng điện thoại tra cứu. Đây là ứng dụng của loại mạng nào?",
    "options": [
      {
        "id": "opt_t6_ot_44_a",
        "text": "Mạng có dây cục bộ.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_44_b",
        "text": "Mạng không dây.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ot_44_c",
        "text": "Mạng viễn thông cố định.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ot_44_d",
        "text": "Mạng lưới đường sắt.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_4_mang_may_tinh"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_45",
    "type": "true_false",
    "prompt": "Đọc các phát biểu sau về 'Thông tin và dữ liệu':",
    "items": [
      {
        "id": "sub_t6_ot_45_a",
        "text": "Thông tin là những gì đem lại hiểu biết cho con người về thế giới xung quanh.",
        "is_correct": true
      },
      {
        "id": "sub_t6_ot_45_b",
        "text": "Dữ liệu là thông tin được ghi lên vật mang tin.",
        "is_correct": true
      },
      {
        "id": "sub_t6_ot_45_c",
        "text": "Mọi dữ liệu (ví dụ như bản tin thời tiết) đều mang lại thông tin cho tất cả mọi đối tượng tiếp nhận bất kể độ tuổi hay trình độ.",
        "is_correct": false
      },
      {
        "id": "sub_t6_ot_45_d",
        "text": "Tấm bảng ghi giá vé xe là dữ liệu, còn chữ viết trên đó là vật mang tin.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_1_thong_tin_va_du_lieu"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_46",
    "type": "true_false",
    "prompt": "Đọc các phát biểu sau về 'Quá trình xử lí thông tin của con người':",
    "items": [
      {
        "id": "sub_t6_ot_46_a",
        "text": "Quá trình xử lí thông tin của con người chỉ gồm 3 hoạt động cơ bản: thu nhận, xử lí và truyền thông tin.",
        "is_correct": false
      },
      {
        "id": "sub_t6_ot_46_b",
        "text": "Ở hoạt động thu nhận thông tin, con người nhận thông tin từ thế giới bên ngoài nhờ vào các giác quan.",
        "is_correct": true
      },
      {
        "id": "sub_t6_ot_46_c",
        "text": "Thông tin chỉ được lưu trữ trong bộ não con người, không thể lưu trữ bằng cách ghi chép ra ngoài.",
        "is_correct": false
      },
      {
        "id": "sub_t6_ot_46_d",
        "text": "Việc bộ não liên kết các thông tin đã có, so sánh, phân tích để đưa ra kết luận được gọi là hoạt động xử lí thông tin.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_2_xu_li_thong_tin"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_47",
    "type": "true_false",
    "prompt": "Đọc các phát biểu sau về 'Xử lí thông tin trong máy tính':",
    "items": [
      {
        "id": "sub_t6_ot_47_a",
        "text": "Bàn phím, chuột máy tính đóng vai trò là các thiết bị thu nhận thông tin (thiết bị vào).",
        "is_correct": true
      },
      {
        "id": "sub_t6_ot_47_b",
        "text": "Màn hình máy tính có chức năng phân tích, xử lí thông tin giống như bộ não của con người.",
        "is_correct": false
      },
      {
        "id": "sub_t6_ot_47_c",
        "text": "Máy tính có ưu điểm vượt trội là tính toán với tốc độ rất cao, chính xác và có thể làm việc bền bỉ.",
        "is_correct": true
      },
      {
        "id": "sub_t6_ot_47_d",
        "text": "Khác với con người, máy tính hiện nay có thể dễ dàng thu nhận trực tiếp thông tin về mùi vị nhờ bộ xử lí CPU.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_2_xu_li_thong_tin"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_48",
    "type": "true_false",
    "prompt": "Đọc các phát biểu sau về 'Biểu diễn và đo lượng thông tin trong máy tính':",
    "items": [
      {
        "id": "sub_t6_ot_48_a",
        "text": "Trong máy tính, mọi loại thông tin (văn bản, hình ảnh, âm thanh) đều được chuyển thành dãy các kí hiệu 0 và 1.",
        "is_correct": true
      },
      {
        "id": "sub_t6_ot_48_b",
        "text": "Bit là đơn vị lớn nhất dùng để đo dung lượng thông tin.",
        "is_correct": false
      },
      {
        "id": "sub_t6_ot_48_c",
        "text": "Trong biểu diễn hình ảnh đen trắng, mỗi điểm ảnh (pixel) bắt buộc phải dùng 8 bit để biểu diễn.",
        "is_correct": false
      },
      {
        "id": "sub_t6_ot_48_d",
        "text": "Đơn vị 1 Kilobyte (KB) có giá trị xấp xỉ 1 nghìn byte (chính xác là 1024 byte).",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_3_thong_tin_trong_may_tinh"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_49",
    "type": "true_false",
    "prompt": "Đọc các phát biểu sau về 'Mạng máy tính':",
    "items": [
      {
        "id": "sub_t6_ot_49_a",
        "text": "Mạng máy tính là mạng lưới gồm hai hay nhiều máy tính và thiết bị được kết nối để truyền thông tin cho nhau.",
        "is_correct": true
      },
      {
        "id": "sub_t6_ot_49_b",
        "text": "Lợi ích của mạng máy tính chỉ dừng lại ở việc dùng chung máy in, không thể trao đổi các tệp tin qua lại.",
        "is_correct": false
      },
      {
        "id": "sub_t6_ot_49_c",
        "text": "Việc chia sẻ dữ liệu qua mạng giúp người dùng dễ dàng gửi một tệp ảnh cho nhau mà không cần chép qua USB.",
        "is_correct": true
      },
      {
        "id": "sub_t6_ot_49_d",
        "text": "Phần mềm mạng có vai trò như luật lệ giao thông, giúp điều khiển quá trình truyền dữ liệu.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_4_mang_may_tinh"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin6_ot_50",
    "type": "true_false",
    "prompt": "Đọc các phát biểu sau về 'Thành phần mạng và kết nối mạng':",
    "items": [
      {
        "id": "sub_t6_ot_50_a",
        "text": "Máy tính để bàn, điện thoại di động thông minh được xếp vào nhóm thiết bị đầu cuối của mạng máy tính.",
        "is_correct": true
      },
      {
        "id": "sub_t6_ot_50_b",
        "text": "Bộ định tuyến (Router) và Điểm truy cập không dây (Access Point) là các thiết bị kết nối.",
        "is_correct": true
      },
      {
        "id": "sub_t6_ot_50_c",
        "text": "Sử dụng mạng có dây sẽ tránh được hoàn toàn các sự cố như đứt dây do chuột cắn hay mưa bão so với mạng không dây.",
        "is_correct": false
      },
      {
        "id": "sub_t6_ot_50_d",
        "text": "Mạng không dây giúp các thiết bị (như điện thoại, laptop) có thể linh hoạt thay đổi vị trí mà vẫn duy trì được kết nối mạng.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_6",
      "on_tap_thuong_xuyen",
      "bai_4_mang_may_tinh"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Ôn tập thường xuyên"
  },
  {
    "id": "q_tin7_gk1_1",
    "type": "single_choice",
    "prompt": "Thiết bị vào - ra đóng vai trò gì trong hệ thống máy tính?",
    "options": [
      {
        "id": "opt_t7_gk1_1_a",
        "text": "Chỉ cung cấp nguồn điện cho máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_1_b",
        "text": "Điều khiển toàn bộ hoạt động của phần mềm.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_1_c",
        "text": "Giúp máy tính trao đổi dữ liệu với thế giới bên ngoài.",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_1_d",
        "text": "Chỉ xử lí dữ liệu bên trong máy tính.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_1_thiet_bi_vao_ra"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_2",
    "type": "single_choice",
    "prompt": "Thiết bị nào sau đây dùng để tiếp nhận thông tin và chuyển vào máy tính (thiết bị vào)?",
    "options": [
      {
        "id": "opt_t7_gk1_2_a",
        "text": "Bộ xử lí trung tâm (CPU).",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_2_b",
        "text": "Bàn phím, chuột, micro.",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_2_c",
        "text": "Màn hình, máy in, loa.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_2_d",
        "text": "Máy chiếu, tai nghe.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_1_thiet_bi_vao_ra"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_3",
    "type": "single_choice",
    "prompt": "Thiết bị nào sau đây nhận thông tin từ máy tính đưa ra bên ngoài (thiết bị ra)?",
    "options": [
      {
        "id": "opt_t7_gk1_3_a",
        "text": "Ổ đĩa cứng.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_3_b",
        "text": "Micro, máy quét.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_3_c",
        "text": "Máy in, loa, màn hình.",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_3_d",
        "text": "Chuột, bàn phím.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_1_thiet_bi_vao_ra"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_4",
    "type": "single_choice",
    "prompt": "Máy chiếu thuộc loại thiết bị nào?",
    "options": [
      {
        "id": "opt_t7_gk1_4_a",
        "text": "Thiết bị ra.",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_4_b",
        "text": "Thiết bị xử lí.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_4_c",
        "text": "Thiết bị vào.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_4_d",
        "text": "Thiết bị lưu trữ.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_1_thiet_bi_vao_ra"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_5",
    "type": "single_choice",
    "prompt": "Hệ điều hành là gì?",
    "options": [
      {
        "id": "opt_t7_gk1_5_a",
        "text": "Là một loại thiết bị phần cứng của máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_5_b",
        "text": "Là phần mềm hệ thống quản lí, điều khiển hoạt động chung của máy tính và quản lí dữ liệu.",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_5_c",
        "text": "Là trang web dùng để tìm kiếm thông tin.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_5_d",
        "text": "Là phần mềm ứng dụng dùng để gõ văn bản.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_2_he_dieu_hanh_va_phan_mem"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_6",
    "type": "single_choice",
    "prompt": "Phần mềm nào sau đây LÀ một hệ điều hành?",
    "options": [
      {
        "id": "opt_t7_gk1_6_a",
        "text": "Zalo.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_6_b",
        "text": "Google Chrome.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_6_c",
        "text": "Microsoft Word.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_6_d",
        "text": "Windows 10.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_2_he_dieu_hanh_va_phan_mem"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_7",
    "type": "single_choice",
    "prompt": "Chức năng nào sau đây KHÔNG phải là chức năng cơ bản của hệ điều hành?",
    "options": [
      {
        "id": "opt_t7_gk1_7_a",
        "text": "Trực tiếp chỉnh sửa hiệu ứng của một bức ảnh nghệ thuật.",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_7_b",
        "text": "Cung cấp môi trường trao đổi thông tin (giao diện) giữa người và máy.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_7_c",
        "text": "Quản lí các thiết bị và dữ liệu của máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_7_d",
        "text": "Cung cấp môi trường cho phép chạy các phần mềm ứng dụng.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_2_he_dieu_hanh_va_phan_mem"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_8",
    "type": "single_choice",
    "prompt": "Phần mềm ứng dụng có đặc điểm gì?",
    "options": [
      {
        "id": "opt_t7_gk1_8_a",
        "text": "Phải cài đặt đầu tiên để máy tính hoạt động được.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_8_b",
        "text": "Giúp con người thực hiện những công việc cụ thể (soạn văn bản, nghe nhạc...).",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_8_c",
        "text": "Là phần mềm không bao giờ bị lỗi.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_8_d",
        "text": "Quản lí phần cứng máy tính trực tiếp.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_2_he_dieu_hanh_va_phan_mem"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_9",
    "type": "single_choice",
    "prompt": "Tệp có phần mở rộng '.docx' hoặc '.doc' thường chứa dữ liệu thuộc loại nào?",
    "options": [
      {
        "id": "opt_t7_gk1_9_a",
        "text": "Hình ảnh.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_9_b",
        "text": "Văn bản.",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_9_c",
        "text": "Âm thanh.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_9_d",
        "text": "Video.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_3_quan_li_du_lieu_tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_10",
    "type": "single_choice",
    "prompt": "Để nhận biết một tệp thuộc loại gì và dùng phần mềm nào để mở, hệ điều hành thường dựa vào đâu?",
    "options": [
      {
        "id": "opt_t7_gk1_10_a",
        "text": "Ngày tạo tệp.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_10_b",
        "text": "Tên người tạo ra tệp.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_10_c",
        "text": "Phần mở rộng của tên tệp.",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_10_d",
        "text": "Kích thước của tệp.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_3_quan_li_du_lieu_tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_11",
    "type": "single_choice",
    "prompt": "Tệp chương trình máy tính trong hệ điều hành Windows thường có phần mở rộng nào?",
    "options": [
      {
        "id": "opt_t7_gk1_11_a",
        "text": ".exe, .com, .bat, .msi",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_11_b",
        "text": ".jpg, .png",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_11_c",
        "text": ".mp3, .mp4",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_11_d",
        "text": ".doc, .docx",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_3_quan_li_du_lieu_tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_12",
    "type": "single_choice",
    "prompt": "Trong Windows 10, ứng dụng nào giúp quản lí tệp và thư mục (tạo, đổi tên, sao chép, di chuyển, xoá...)?",
    "options": [
      {
        "id": "opt_t7_gk1_12_a",
        "text": "Microsoft Paint.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_12_b",
        "text": "File Explorer.",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_12_c",
        "text": "Control Panel.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_12_d",
        "text": "Task Manager.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_3_quan_li_du_lieu_tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_13",
    "type": "single_choice",
    "prompt": "Các kênh trao đổi thông tin phổ biến trên Internet hiện nay bao gồm những gì?",
    "options": [
      {
        "id": "opt_t7_gk1_13_a",
        "text": "Chỉ có diễn đàn thảo luận.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_13_b",
        "text": "Chỉ có thư điện tử (email).",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_13_c",
        "text": "Thư điện tử, diễn đàn (Forum), mạng xã hội.",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_13_d",
        "text": "Điện báo, bưu điện truyền thống.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_4_mang_xa_hoi_va_internet"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_14",
    "type": "single_choice",
    "prompt": "Mạng xã hội là gì?",
    "options": [
      {
        "id": "opt_t7_gk1_14_a",
        "text": "Là mạng kết nối các máy tính trong một trường học bằng dây cáp.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_14_b",
        "text": "Là một thư viện điện tử chỉ chứa sách kĩ thuật số.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_14_c",
        "text": "Là phần mềm hệ thống giúp máy tính hoạt động.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_14_d",
        "text": "Là một cộng đồng trực tuyến để mọi người có thể tương tác, giao tiếp với nhau.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_4_mang_xa_hoi_va_internet"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_15",
    "type": "single_choice",
    "prompt": "Mục đích chính của mạng xã hội Facebook hoặc Zalo là gì?",
    "options": [
      {
        "id": "opt_t7_gk1_15_a",
        "text": "Chia sẻ video kĩ thuật cao là chủ yếu.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_15_b",
        "text": "Quản lí tệp tin trong máy tính nội bộ.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_15_c",
        "text": "Giao lưu kết nối bạn bè, chia sẻ hình ảnh, suy nghĩ cá nhân.",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_15_d",
        "text": "Thảo luận các bài toán giải tích chuyên sâu.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_4_mang_xa_hoi_va_internet"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_16",
    "type": "single_choice",
    "prompt": "Mạng xã hội YouTube tập trung chủ yếu vào việc chia sẻ loại dữ liệu nào?",
    "options": [
      {
        "id": "opt_t7_gk1_16_a",
        "text": "Tệp thực thi chương trình.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_16_b",
        "text": "Video.",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_16_c",
        "text": "Hình ảnh (Ảnh chụp tĩnh).",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_16_d",
        "text": "Văn bản Word.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_4_mang_xa_hoi_va_internet"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_17",
    "type": "single_choice",
    "prompt": "Thiết bị nào vừa là thiết bị vào vừa là thiết bị ra?",
    "options": [
      {
        "id": "opt_t7_gk1_17_a",
        "text": "Màn hình máy tính thông thường.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_17_b",
        "text": "Bàn phím.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_17_c",
        "text": "Màn hình cảm ứng (touch screen).",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_17_d",
        "text": "Loa thường.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_1_thiet_bi_vao_ra"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_18",
    "type": "single_choice",
    "prompt": "Thao tác nào sau đây là thao tác tắt máy tính an toàn, đúng cách?",
    "options": [
      {
        "id": "opt_t7_gk1_18_a",
        "text": "Nhấn giữ nút nguồn (Power) vài giây.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_18_b",
        "text": "Rút phích cắm điện đột ngột.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_18_c",
        "text": "Tắt công tắc màn hình rồi rút điện.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_18_d",
        "text": "Sử dụng nút lệnh Shut down của hệ điều hành.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_1_thiet_bi_vao_ra"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_19",
    "type": "single_choice",
    "prompt": "Tại sao không nên chạm vào phần kim loại của máy tính khi đang cắm điện hoặc lau dọn chưa rút điện?",
    "options": [
      {
        "id": "opt_t7_gk1_19_a",
        "text": "Làm mất dữ liệu trong máy.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_19_b",
        "text": "Làm trầy xước máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_19_c",
        "text": "Làm máy tính chạy chậm đi.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_19_d",
        "text": "Dễ gây ra giật điện, không an toàn.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_1_thiet_bi_vao_ra"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_20",
    "type": "single_choice",
    "prompt": "Mối quan hệ giữa hệ điều hành và phần mềm ứng dụng là gì?",
    "options": [
      {
        "id": "opt_t7_gk1_20_a",
        "text": "Phần mềm ứng dụng chạy trong môi trường do hệ điều hành tạo ra.",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_20_b",
        "text": "Hệ điều hành chạy bên trong phần mềm ứng dụng.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_20_c",
        "text": "Cả hai hoạt động độc lập, không liên quan đến nhau.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_20_d",
        "text": "Phần mềm ứng dụng có chức năng điều khiển hệ điều hành.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_2_he_dieu_hanh_va_phan_mem"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_21",
    "type": "single_choice",
    "prompt": "Tại sao nên phân loại dữ liệu và lưu trữ theo trật tự thư mục, đặt tên rõ ràng?",
    "options": [
      {
        "id": "opt_t7_gk1_21_a",
        "text": "Để máy tính chạy nhanh hơn.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_21_b",
        "text": "Để dễ dàng, nhanh chóng tìm kiếm và truy cập lại khi cần.",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_21_c",
        "text": "Để phần mềm ứng dụng hoạt động chính xác hơn.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_21_d",
        "text": "Để máy tính không bị nhiễm virus.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_3_quan_li_du_lieu_tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_22",
    "type": "single_choice",
    "prompt": "Sao lưu dữ liệu là thao tác nào sau đây?",
    "options": [
      {
        "id": "opt_t7_gk1_22_a",
        "text": "Xoá dữ liệu gốc và chỉ giữ lại một phiên bản duy nhất.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_22_b",
        "text": "Tạo ra bản sao các tệp/thư mục và lưu chúng lên một thiết bị lưu trữ khác.",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_22_c",
        "text": "Đổi tên toàn bộ thư mục trong máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_22_d",
        "text": "Đăng tải dữ liệu lên mạng để mọi người cùng xem.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_3_quan_li_du_lieu_tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_23",
    "type": "single_choice",
    "prompt": "Nhược điểm của sao lưu cục bộ (lưu trên ổ cứng ngoài, USB để cùng chỗ với máy tính) là gì?",
    "options": [
      {
        "id": "opt_t7_gk1_23_a",
        "text": "Khôi phục dữ liệu rất chậm.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_23_b",
        "text": "Chi phí rất cao.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_23_c",
        "text": "Nếu rủi ro làm mất cả máy tính lẫn USB (ví dụ hỏa hoạn, mất cắp) thì bản sao cũng bị mất theo.",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_23_d",
        "text": "Không thể lưu được các tệp dung lượng lớn.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_3_quan_li_du_lieu_tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_24",
    "type": "single_choice",
    "prompt": "Lệnh nào dùng để đổi tên một thư mục hoặc tệp đã chọn?",
    "options": [
      {
        "id": "opt_t7_gk1_24_a",
        "text": "Paste.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_24_b",
        "text": "Delete.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_24_c",
        "text": "Rename.",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_24_d",
        "text": "Copy.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_3_quan_li_du_lieu_tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_25",
    "type": "single_choice",
    "prompt": "Thao tác sử dụng cặp lệnh 'Copy' và 'Paste' đối với một tệp sẽ dẫn đến kết quả gì?",
    "options": [
      {
        "id": "opt_t7_gk1_25_a",
        "text": "Tệp gốc bị đổi tên.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_25_b",
        "text": "Tệp gốc bị di chuyển sang vị trí mới.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_25_c",
        "text": "Tệp gốc bị xoá đi.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_25_d",
        "text": "Tạo ra một bản sao của tệp tại vị trí mới, tệp gốc vẫn giữ nguyên.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_3_quan_li_du_lieu_tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_26",
    "type": "single_choice",
    "prompt": "Tính năng nào sau đây KHÔNG phải là chức năng phổ biến của mạng xã hội?",
    "options": [
      {
        "id": "opt_t7_gk1_26_a",
        "text": "Viết chương trình điều khiển phần cứng máy tính.",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_26_b",
        "text": "Gửi tin nhắn riêng tư.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_26_c",
        "text": "Bình luận (comment) trên bài đăng của bạn bè.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_26_d",
        "text": "Đăng ảnh, video.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_4_mang_xa_hoi_va_internet"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_27",
    "type": "single_choice",
    "prompt": "Nếu em bắt gặp một thông tin 'sốc' trên mạng nhưng chưa được kiểm chứng, việc làm ĐÚNG đắn là gì?",
    "options": [
      {
        "id": "opt_t7_gk1_27_a",
        "text": "Sao chép và đăng lại trên trang cá nhân của mình xem như là thông tin của mình.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_27_b",
        "text": "Lập tức chia sẻ ngay để cảnh báo mọi người.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_27_c",
        "text": "Thêm bình luận kích động vào bài viết.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_27_d",
        "text": "Không chia sẻ vội, tìm hiểu kĩ tính xác thực của thông tin từ các nguồn chính thống.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_4_mang_xa_hoi_va_internet"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_28",
    "type": "single_choice",
    "prompt": "Thao tác nào dùng để di chuyển một thư mục/tệp (cắt từ chỗ cũ sang chỗ mới)?",
    "options": [
      {
        "id": "opt_t7_gk1_28_a",
        "text": "Cut và Paste.",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_28_b",
        "text": "Delete và Paste.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_28_c",
        "text": "Copy và Paste.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_28_d",
        "text": "Rename và Cut.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_3_quan_li_du_lieu_tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_29",
    "type": "single_choice",
    "prompt": "Nếu em nhìn thấy một tệp có đuôi '.exe' trong ổ đĩa hệ thống và không biết rõ về nó, em NÊN làm gì?",
    "options": [
      {
        "id": "opt_t7_gk1_29_a",
        "text": "Lập tức xoá nó để giải phóng bộ nhớ.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_29_b",
        "text": "Đổi đuôi tệp thành '.txt' để dễ đọc.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_29_c",
        "text": "Không nên xoá hay di chuyển vì đó có thể là tệp hệ thống/chương trình cần thiết.",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_29_d",
        "text": "Tải lên mạng xã hội chia sẻ cho bạn bè.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_3_quan_li_du_lieu_tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_30",
    "type": "single_choice",
    "prompt": "Khi sử dụng mạng xã hội, để đảm bảo an toàn thông tin cá nhân, em NÊN làm gì?",
    "options": [
      {
        "id": "opt_t7_gk1_30_a",
        "text": "Để chế độ công khai (Public) toàn bộ thông tin cá nhân.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_30_b",
        "text": "Chỉ kết bạn và trò chuyện với người mà em thực sự quen biết và tin tưởng.",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_30_c",
        "text": "Đăng tải chi tiết mọi lịch trình di chuyển hàng ngày của bản thân lên mạng.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_30_d",
        "text": "Công khai mật khẩu để bạn bè cùng sử dụng chung.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_4_mang_xa_hoi_va_internet"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_31",
    "type": "single_choice",
    "prompt": "Bạn An cắm USB vào máy tính để copy bài nhưng không thấy hiện lên, bực mình An liền rút USB ra ngay lập tức mà không sử dụng chức năng Eject (Ngắt kết nối an toàn). Việc làm này có nguy cơ gì lớn nhất?",
    "options": [
      {
        "id": "opt_t7_gk1_31_a",
        "text": "Làm lỗi cấu trúc, gây mất mát hoặc hỏng dữ liệu trong USB.",
        "is_correct": true
      },
      {
        "id": "opt_t7_gk1_31_b",
        "text": "Làm máy tính bị tắt nguồn đột ngột.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_31_c",
        "text": "Làm hỏng vĩnh viễn các cổng cắm USB của máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_31_d",
        "text": "Tự động chia sẻ dữ liệu USB lên mạng Internet.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_3_quan_li_du_lieu_tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_32",
    "type": "single_choice",
    "prompt": "Nhóm của em đang làm một dự án và muốn tạo một thư mục lưu trữ tài liệu chung để tất cả thành viên có thể truy cập, xem và chỉnh sửa từ xa mọi lúc mọi nơi. Biện pháp lưu trữ nào là TỐT NHẤT?",
    "options": [
      {
        "id": "opt_t7_gk1_32_a",
        "text": "Lưu ở ổ đĩa C của trưởng nhóm.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_32_b",
        "text": "Ghi ra đĩa CD rồi phát cho từng người trong nhóm.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_32_c",
        "text": "Lưu vào một chiếc USB và chuyền tay nhau luân phiên mượn.",
        "is_correct": false
      },
      {
        "id": "opt_t7_gk1_32_d",
        "text": "Lưu trên các dịch vụ lưu trữ đám mây như Google Drive, OneDrive.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "bai_3_quan_li_du_lieu_tep_va_thu_muc"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_tf_1",
    "type": "true_false",
    "prompt": "Đọc các phát biểu sau về quy tắc tham gia mạng xã hội và sử dụng Internet an toàn:",
    "items": [
      {
        "id": "sub_t7_gk1_1_a",
        "text": "Việc đăng tải, chia sẻ các thông tin giả mạo, sai sự thật trên mạng xã hội là hành vi bị pháp luật nghiêm cấm.",
        "is_correct": true
      },
      {
        "id": "sub_t7_gk1_1_b",
        "text": "Bất kì ai, ở mọi lứa tuổi kể cả dưới 10 tuổi đều được phép tự do lập tài khoản Facebook mà không có giới hạn nào.",
        "is_correct": false
      },
      {
        "id": "sub_t7_gk1_1_c",
        "text": "Khi nhận được một yêu cầu kết bạn từ một tài khoản hoàn toàn xa lạ, em nên chấp nhận ngay để mở rộng giao tiếp.",
        "is_correct": false
      },
      {
        "id": "sub_t7_gk1_1_d",
        "text": "Mạng xã hội là con dao hai lưỡi (có cả mặt tốt và mặt xấu), học sinh cần tìm hiểu kĩ và sử dụng đúng mục đích học tập, giao lưu lành mạnh.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "dung_sai_chum",
      "bai_4_mang_xa_hoi_va_internet"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin7_gk1_tf_2",
    "type": "true_false",
    "prompt": "Đọc tình huống sau: “Bạn Khoa mang máy tính xách tay ra quán cà phê để hoàn thành dự án Tin học. Trong lúc làm việc, Khoa thấy một chiếc USB lạ ai đó bỏ quên trên bàn liền cắm vào máy để xem thử nội dung, đồng thời Khoa kết nối vào wifi công cộng không mật khẩu để đăng nhập tài khoản cá nhân tải tài liệu. Do vội vã lấy đồ, Khoa vô tình làm đổ một chút nước ra cạnh máy tính.” Đánh giá các hành vi của Khoa:",
    "items": [
      {
        "id": "sub_t7_gk1_2_a",
        "text": "Việc cắm chiếc USB lạ nhặt được vào máy tính là hoàn toàn an toàn nếu Khoa chưa nháy đúp mở các tệp tin bên trong.",
        "is_correct": false
      },
      {
        "id": "sub_t7_gk1_2_b",
        "text": "Đăng nhập tài khoản cá nhân, mật khẩu qua mạng wifi công cộng không có mã hóa (không mật khẩu) có rủi ro bị tin tặc đánh cắp thông tin.",
        "is_correct": true
      },
      {
        "id": "sub_t7_gk1_2_c",
        "text": "Khoa cần lau tay khô, nhanh chóng thấm vùng nước bị đổ và cách li nguồn nước để tránh nước ngấm vào khe tản nhiệt hay cổng cắm gây chập cháy.",
        "is_correct": true
      },
      {
        "id": "sub_t7_gk1_2_d",
        "text": "Để bài tập dự án được an toàn tuyệt đối, Khoa chỉ cần làm xong và lưu nó duy nhất trên màn hình Desktop của máy tính xách tay đó.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "de_thi_giua_ki_1",
      "dung_sai_chum",
      "an_toan_may_tinh_va_du_lieu"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Giữa kì I"
  },
  {
    "id": "q_tin6_ck1_dc_1",
    "type": "single_choice",
    "prompt": "Thông tin được ghi lên vật mang tin trở thành gì?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_1_a",
        "text": "Kiến thức.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_1_b",
        "text": "Dữ liệu.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_1_c",
        "text": "Bộ xử lí.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_1_d",
        "text": "Phần mềm.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_2",
    "type": "single_choice",
    "prompt": "Quá trình xử lí thông tin của con người gồm những hoạt động cơ bản nào?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_2_a",
        "text": "Thu nhận, lưu trữ, xử lí và truyền thông tin.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_2_b",
        "text": "Nhập liệu, tính toán, in ấn và xóa thông tin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_2_c",
        "text": "Quan sát, ghi nhớ, suy nghĩ và sao lưu.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_2_d",
        "text": "Nghe, nhìn, đọc và viết thông tin.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_3",
    "type": "single_choice",
    "prompt": "Đơn vị nhỏ nhất để lưu trữ thông tin trong máy tính là gì?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_3_a",
        "text": "Byte.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_3_b",
        "text": "Kilobyte.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_3_c",
        "text": "Bit.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_3_d",
        "text": "Megabyte.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_4",
    "type": "single_choice",
    "prompt": "Giá trị của 1 Gigabyte (GB) bằng bao nhiêu Megabyte (MB)?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_4_a",
        "text": "100 MB.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_4_b",
        "text": "1000 MB.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_4_c",
        "text": "1024 MB.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_4_d",
        "text": "8 MB.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_5",
    "type": "single_choice",
    "prompt": "Khi em đọc bảng thông báo lượng mưa ở Hà Nội và rút ra nhận xét “Tháng 7 mưa nhiều nhất trong năm”, nhận xét đó là gì?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_5_a",
        "text": "Vật mang tin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_5_b",
        "text": "Dữ liệu.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_5_c",
        "text": "Thông tin.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_5_d",
        "text": "Thiết bị lưu trữ.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_6",
    "type": "single_choice",
    "prompt": "Trong máy tính, bộ phận nào thực hiện hoạt động xử lí thông tin tương tự như bộ não của con người?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_6_a",
        "text": "Thiết bị vào (bàn phím, chuột).",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_6_b",
        "text": "Bộ xử lí (CPU).",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_6_c",
        "text": "Thiết bị ra (màn hình, loa).",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_6_d",
        "text": "Bộ nhớ ngoài (thẻ nhớ, đĩa quang).",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_7",
    "type": "single_choice",
    "prompt": "Tại sao mọi thông tin dạng số, văn bản, hình ảnh, âm thanh đều phải chuyển thành dãy bit khi đưa vào máy tính?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_7_a",
        "text": "Để con người dễ đọc hơn trên màn hình.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_7_b",
        "text": "Vì máy tính thông dụng hiện nay chỉ làm việc với hai kí hiệu 0 và 1.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_7_c",
        "text": "Để giảm hoàn toàn kích thước tệp về 0 byte.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_7_d",
        "text": "Vì bộ nhớ máy tính không thể lưu trữ chữ cái.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_8",
    "type": "single_choice",
    "prompt": "Một bức ảnh chụp có dung lượng khoảng 4 MB. Một chiếc USB còn trống đúng 2 GB có thể lưu trữ tối đa bao nhiêu bức ảnh như vậy? (Biết 1 GB = 1024 MB)",
    "options": [
      {
        "id": "opt_t6_ck1_dc_8_a",
        "text": "256 bức ảnh.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_8_b",
        "text": "500 bức ảnh.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_8_c",
        "text": "512 bức ảnh.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_8_d",
        "text": "1024 bức ảnh.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_9",
    "type": "single_choice",
    "prompt": "Em đang chép nội dung tóm tắt bài học từ bảng vào vở để về nhà ôn tập. Việc làm này chủ yếu thuộc hoạt động nào trong quá trình xử lí thông tin?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_9_a",
        "text": "Thu nhận thông tin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_9_b",
        "text": "Lưu trữ thông tin.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_9_c",
        "text": "Xử lí thông tin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_9_d",
        "text": "Truyền thông tin.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_10",
    "type": "single_choice",
    "prompt": "Một hình ảnh đen trắng kĩ thuật số được vẽ trên lưới ô vuông kích thước 8 × 8 điểm ảnh (pixel), mỗi điểm ảnh đen trắng dùng 1 bit để biểu diễn. Tổng dung lượng của hình ảnh này là bao nhiêu byte?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_10_a",
        "text": "8 byte.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_10_b",
        "text": "16 byte.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_10_c",
        "text": "64 byte.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_10_d",
        "text": "512 byte.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_11",
    "type": "single_choice",
    "prompt": "Mạng máy tính được hình thành khi nào?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_11_a",
        "text": "Có một máy tính kết nối với bàn phím và chuột.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_11_b",
        "text": "Hai hay nhiều máy tính và các thiết bị được kết nối để truyền thông tin cho nhau.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_11_c",
        "text": "Có nhiều máy tính đặt chung trong một căn phòng.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_11_d",
        "text": "Máy tính được cài đặt nhiều phần mềm học tập.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd2_mang_may_tinh_va_internet"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_12",
    "type": "single_choice",
    "prompt": "Ba thành phần chính của một mạng máy tính bao gồm:",
    "options": [
      {
        "id": "opt_t6_ck1_dc_12_a",
        "text": "Màn hình, bàn phím và dây điện.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_12_b",
        "text": "Các thiết bị đầu cuối, các thiết bị kết nối và phần mềm mạng.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_12_c",
        "text": "Người dùng, máy chủ và trình duyệt web.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_12_d",
        "text": "Ổ cứng, thẻ nhớ và bộ xử lí trung tâm.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd2_mang_may_tinh_va_internet"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_13",
    "type": "single_choice",
    "prompt": "Internet là gì?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_13_a",
        "text": "Mạng kết nối các máy tính trong phạm vi một trường học.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_13_b",
        "text": "Một phần mềm dùng để soạn thảo văn bản trực tuyến.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_13_c",
        "text": "Mạng liên kết các mạng máy tính trên khắp thế giới.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_13_d",
        "text": "Hệ thống các đài phát thanh và truyền hình quốc gia.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd2_mang_may_tinh_va_internet"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_14",
    "type": "single_choice",
    "prompt": "Để máy tính có thể kết nối với Internet, người dùng cần đăng kí dịch vụ thông qua đâu?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_14_a",
        "text": "Một cửa hàng bán máy in.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_14_b",
        "text": "Nhà cung cấp dịch vụ Internet (ISP).",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_14_c",
        "text": "Người quản trị một trang web bất kì.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_14_d",
        "text": "Phần mềm diệt virus trên máy tính.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd2_mang_may_tinh_va_internet"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_15",
    "type": "single_choice",
    "prompt": "Phát biểu nào sau đây KHÔNG phải là đặc điểm của Internet?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_15_a",
        "text": "Tính toàn cầu.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_15_b",
        "text": "Tính tương tác.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_15_c",
        "text": "Tính không chủ sở hữu.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_15_d",
        "text": "Tính chính xác tuyệt đối của mọi thông tin.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd2_mang_may_tinh_va_internet"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_16",
    "type": "single_choice",
    "prompt": "Thiết bị nào sau đây là thiết bị kết nối (thiết bị trung gian) trong mạng máy tính?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_16_a",
        "text": "Máy in và máy quét.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_16_b",
        "text": "Điện thoại thông minh và máy tính bảng.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_16_c",
        "text": "Bộ chuyển mạch (Switch), bộ định tuyến (Router), điểm truy cập không dây.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_16_d",
        "text": "Máy ảnh kĩ thuật số và máy tính xách tay.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd2_mang_may_tinh_va_internet"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_17",
    "type": "single_choice",
    "prompt": "Vì sao kết nối mạng không dây (như Wi-Fi) thường thuận tiện hơn kết nối có dây đối với điện thoại và máy tính xách tay?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_17_a",
        "text": "Vì thiết bị có thể linh hoạt thay đổi vị trí mà vẫn duy trì kết nối, không vướng dây dẫn.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_17_b",
        "text": "Vì mạng không dây không cần bất kì thiết bị phát sóng nào.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_17_c",
        "text": "Vì mạng không dây luôn có tốc độ nhanh hơn mạng cáp quang.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_17_d",
        "text": "Vì mạng không dây giúp tiết kiệm hoàn toàn pin cho thiết bị.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd2_mang_may_tinh_va_internet"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_18",
    "type": "single_choice",
    "prompt": "Đặc điểm “Tính không chủ sở hữu” của Internet có nghĩa là gì?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_18_a",
        "text": "Không ai được phép sử dụng Internet nếu chưa xin phép.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_18_b",
        "text": "Internet không thuộc quyền sở hữu hay do riêng một cá nhân, tổ chức nào điều hành.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_18_c",
        "text": "Mọi dịch vụ trên Internet đều hoàn toàn miễn phí.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_18_d",
        "text": "Không ai có quyền đăng tải thông tin lên Internet.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd2_mang_may_tinh_va_internet"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_19",
    "type": "single_choice",
    "prompt": "Lợi ích nào sau đây của Internet hỗ trợ trực tiếp cho việc học tập của học sinh?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_19_a",
        "text": "Tham gia các khóa học trực tuyến và tra cứu nguồn tài liệu học tập phong phú.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_19_b",
        "text": "Chơi trò chơi điện tử trực tuyến liên tục nhiều giờ liền.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_19_c",
        "text": "Chia sẻ mật khẩu tài khoản học tập cho người lạ.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_19_d",
        "text": "Sao chép bài làm của người khác mà không cần tìm hiểu.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd2_mang_may_tinh_va_internet"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_20",
    "type": "single_choice",
    "prompt": "Trong một văn phòng có 6 máy tính để bàn nhưng chỉ có 1 chiếc máy in. Nhờ kết nối mạng máy tính, cả 6 máy đều có thể in tài liệu ra chiếc máy in đó. Điều này thể hiện lợi ích nào của mạng máy tính?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_20_a",
        "text": "Liên lạc bằng giọng nói.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_20_b",
        "text": "Dùng chung các thiết bị trên mạng.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_20_c",
        "text": "Tăng tốc độ xử lí của CPU.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_20_d",
        "text": "Tự động sửa lỗi văn bản.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd2_mang_may_tinh_va_internet"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_21",
    "type": "single_choice",
    "prompt": "Khi đang ngồi trên xe khách di chuyển từ Hà Nội đi Hải Phòng, hành khách vẫn có thể đọc báo và nhắn tin cho người thân qua điện thoại. Tình huống này minh họa cho đặc điểm nào của Internet và loại kết nối nào?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_21_a",
        "text": "Tính dễ tiếp cận – kết nối không dây.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_21_b",
        "text": "Tính ẩn danh – kết nối có dây.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_21_c",
        "text": "Tính lưu trữ – kết nối cáp đồng.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_21_d",
        "text": "Tính bảo mật – kết nối cáp quang.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd2_mang_may_tinh_va_internet"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_22",
    "type": "single_choice",
    "prompt": "Gia đình bạn Minh có 1 bộ định tuyến không dây (Wireless Router) nối Internet, 2 điện thoại di động, 1 máy tính xách tay kết nối Wi-Fi và 1 máy tính để bàn nối dây cáp vào bộ định tuyến đó. Nhận xét nào sau đây ĐÚNG về hệ thống mạng nhà bạn Minh?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_22_a",
        "text": "Không tạo thành mạng máy tính vì dùng cả dây dẫn và sóng không dây.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_22_b",
        "text": "Tạo thành mạng máy tính gồm 4 thiết bị đầu cuối và 1 thiết bị kết nối trung gian là bộ định tuyến không dây.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_22_c",
        "text": "Chỉ 2 điện thoại và máy tính xách tay mới nằm trong mạng, máy tính để bàn nằm ngoài mạng.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_22_d",
        "text": "Bộ định tuyến không dây đóng vai trò là thiết bị đầu cuối.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd2_mang_may_tinh_va_internet"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_23",
    "type": "single_choice",
    "prompt": "Cụm từ WWW là viết tắt của cụm từ tiếng Anh nào?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_23_a",
        "text": "World Web Wide.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_23_b",
        "text": "Wide World Web.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_23_c",
        "text": "World Wide Web.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_23_d",
        "text": "Web World Wide.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_24",
    "type": "single_choice",
    "prompt": "Website là gì?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_24_a",
        "text": "Một phần mềm dùng để soạn thảo văn bản.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_24_b",
        "text": "Một tập hợp các trang web liên quan được truy cập thông qua một địa chỉ.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_24_c",
        "text": "Tên gọi khác của dây cáp mạng Internet.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_24_d",
        "text": "Thiết bị phần cứng dùng để kết nối Wi-Fi.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_25",
    "type": "single_choice",
    "prompt": "Trang web đầu tiên được mở ra khi em truy cập vào một website được gọi là gì?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_25_a",
        "text": "Trang tin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_25_b",
        "text": "Trang chủ (Home page).",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_25_c",
        "text": "Trang liên kết.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_25_d",
        "text": "Trang tìm kiếm.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_26",
    "type": "single_choice",
    "prompt": "Phần mềm giúp người sử dụng truy cập và xem các trang web trên Internet gọi là gì?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_26_a",
        "text": "Hệ điều hành.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_26_b",
        "text": "Trình duyệt web.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_26_c",
        "text": "Phần mềm bảng tính.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_26_d",
        "text": "Phần mềm nén tệp.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_27",
    "type": "single_choice",
    "prompt": "Đâu là tên một trình duyệt web phổ biến hiện nay?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_27_a",
        "text": "Microsoft Word.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_27_b",
        "text": "Google Chrome.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_27_c",
        "text": "Unikey.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_27_d",
        "text": "Microsoft PowerPoint.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_28",
    "type": "single_choice",
    "prompt": "Máy tìm kiếm (Search Engine) là gì?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_28_a",
        "text": "Một thiết bị phần cứng gắn bên trong máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_28_b",
        "text": "Một website đặc biệt giúp người sử dụng tìm kiếm thông tin trên Internet nhanh chóng dựa vào từ khóa.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_28_c",
        "text": "Một ứng dụng chỉ dùng để nhắn tin giữa hai người.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_28_d",
        "text": "Một chương trình vẽ hình ảnh kĩ thuật số.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_29",
    "type": "single_choice",
    "prompt": "Để tìm kiếm thông tin bằng máy tìm kiếm, em cần nhập gì vào ô tìm kiếm?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_29_a",
        "text": "Mật khẩu máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_29_b",
        "text": "Từ khóa tìm kiếm.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_29_c",
        "text": "Số thứ tự trong lớp.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_29_d",
        "text": "Tên hệ điều hành đang dùng.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_30",
    "type": "single_choice",
    "prompt": "Cấu trúc chuẩn của một địa chỉ thư điện tử (Email) có dạng nào sau đây?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_30_a",
        "text": "<tên miền>@<tên đăng nhập>",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_30_b",
        "text": "<tên đăng nhập>#<tên miền nhà cung cấp dịch vụ>",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_30_c",
        "text": "<tên đăng nhập>@<tên miền nhà cung cấp dịch vụ>",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_30_d",
        "text": "www.<tên đăng nhập>.com",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_31",
    "type": "single_choice",
    "prompt": "Đâu là một địa chỉ thư điện tử hợp lệ?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_31_a",
        "text": "www.moet.gov.vn",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_31_b",
        "text": "minhanh6a@gmail.com",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_31_c",
        "text": "minhanh6a.gmail.com",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_31_d",
        "text": "minh anh@gmail.com",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_32",
    "type": "single_choice",
    "prompt": "Siêu văn bản (Hypertext) khác với văn bản thông thường ở điểm nào?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_32_a",
        "text": "Chỉ chứa các con số mà không có chữ cái.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_32_b",
        "text": "Tích hợp nhiều dạng dữ liệu (văn bản, hình ảnh, âm thanh, video) và chứa các siêu liên kết tới các trang web khác.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_32_c",
        "text": "Chỉ có thể đọc khi in ra giấy.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_32_d",
        "text": "Không thể hiển thị được trên màn hình máy tính.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_33",
    "type": "single_choice",
    "prompt": "Khi di chuyển con trỏ chuột vào một siêu liên kết (hyperlink) trên trang web, con trỏ chuột thường biến đổi thành hình gì?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_33_a",
        "text": "Hình đồng hồ cát.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_33_b",
        "text": "Hình bàn tay có ngón trỏ chỉ vào.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_33_c",
        "text": "Hình mũi tên hai chiều.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_33_d",
        "text": "Hình chữ I in hoa.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_34",
    "type": "single_choice",
    "prompt": "Kết quả mà máy tìm kiếm (như Google) trả về sau khi em gõ từ khóa và nhấn Enter là gì?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_34_a",
        "text": "Duy nhất một tệp văn bản Word đã soạn sẵn.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_34_b",
        "text": "Danh sách các liên kết trỏ đến những trang web có chứa từ khóa liên quan.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_34_c",
        "text": "Một hộp thư điện tử chứa các bức thư mới.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_34_d",
        "text": "Một bảng tính thống kê dung lượng máy tính.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_35",
    "type": "single_choice",
    "prompt": "Phát biểu nào sau đây phân biệt ĐÚNG giữa máy tìm kiếm (ví dụ Google) và trình duyệt web (ví dụ Google Chrome)?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_35_a",
        "text": "Trình duyệt web là phần mềm để mở và xem các trang web, còn máy tìm kiếm là một website giúp tìm thông tin trên Internet.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_35_b",
        "text": "Trình duyệt web và máy tìm kiếm là hai tên gọi hoàn toàn giống nhau.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_35_c",
        "text": "Máy tìm kiếm phải cài đặt vào ổ cứng, còn trình duyệt web không cần cài đặt.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_35_d",
        "text": "Chỉ trình duyệt Google Chrome mới mở được máy tìm kiếm Google.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_36",
    "type": "single_choice",
    "prompt": "So với thư truyền thống gửi qua bưu điện, ưu điểm nổi bật của thư điện tử (Email) là gì?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_36_a",
        "text": "Không cần máy tính hay kết nối Internet vẫn gửi được.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_36_b",
        "text": "Chi phí thấp, tốc độ truyền gần như tức thời, có thể gửi đồng thời cho nhiều người và đính kèm tệp.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_36_c",
        "text": "Tuyệt đối không bao giờ nhận phải thư rác hay mã độc.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_36_d",
        "text": "Có thể gửi trực tiếp các bưu phẩm vật lí như quần áo, sách giấy.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_37",
    "type": "single_choice",
    "prompt": "Trong địa chỉ thư điện tử “hoangnam2014@gmail.com”, phần “gmail.com” cho biết điều gì?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_37_a",
        "text": "Tên đăng nhập của người dùng.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_37_b",
        "text": "Mật khẩu hộp thư.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_37_c",
        "text": "Tên miền của nhà cung cấp dịch vụ thư điện tử.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_37_d",
        "text": "Địa chỉ nhà riêng của bạn Hoàng Nam.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_38",
    "type": "single_choice",
    "prompt": "Trong cửa sổ soạn thư điện tử, khi em muốn gửi kèm một bài thuyết trình PowerPoint hoặc bức ảnh cho bạn, em cần sử dụng chức năng nào?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_38_a",
        "text": "Chuyển tiếp (Forward).",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_38_b",
        "text": "Đính kèm tệp (biểu tượng chiếc kẹp giấy).",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_38_c",
        "text": "Thư rác (Spam).",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_38_d",
        "text": "Đăng xuất (Sign out).",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_39",
    "type": "single_choice",
    "prompt": "Để tìm kiếm thông tin chính xác về “di tích Hoàng thành Thăng Long” cho bài thuyết trình Lịch sử, từ khóa nào sau đây giúp thu hẹp kết quả tìm kiếm hiệu quả nhất?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_39_a",
        "text": "lịch sử Việt Nam",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_39_b",
        "text": "du lịch Hà Nội",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_39_c",
        "text": "\"Hoàng thành Thăng Long\"",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_39_d",
        "text": "di tích cổ",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_40",
    "type": "single_choice",
    "prompt": "Em muốn xem lại trang web vừa truy cập ngay trước đó trên cùng một thẻ (tab) của trình duyệt. Em cần nháy chuột vào nút lệnh nào trên thanh công cụ trình duyệt?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_40_a",
        "text": "Nút mũi tên quay lại (Back).",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_40_b",
        "text": "Nút mũi tên đi tới (Forward).",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_40_c",
        "text": "Nút tải lại trang (Reload/Refresh).",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_40_d",
        "text": "Nút dấu nhân (Close).",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_41",
    "type": "single_choice",
    "prompt": "Cô giáo gửi email giao bài tập nhóm cho cả lớp. Em muốn trả lời lại email đó cho riêng cô giáo để nộp bài thì nên chọn chức năng nào?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_41_a",
        "text": "Xóa thư (Delete).",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_41_b",
        "text": "Trả lời (Reply).",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_41_c",
        "text": "Báo cáo thư rác (Report spam).",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_41_d",
        "text": "Lưu nháp (Drafts).",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_42",
    "type": "single_choice",
    "prompt": "Khi đăng kí tài khoản Gmail, hệ thống báo lỗi “Tên người dùng đã được sử dụng. Hãy thử tên khác”. Nguyên nhân của thông báo này là gì?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_42_a",
        "text": "Máy tính của em bị mất kết nối Internet.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_42_b",
        "text": "Tên đăng nhập đó đã có người khác đăng kí trên cùng nhà cung cấp dịch vụ gmail.com vì mỗi địa chỉ email phải là duy nhất.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_42_c",
        "text": "Mật khẩu em nhập quá dài.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_42_d",
        "text": "Nhà cung cấp dịch vụ không cho phép học sinh lớp 6 dùng email.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_43",
    "type": "single_choice",
    "prompt": "Bạn Lan nhận được một email từ người lạ có tiêu đề “CHÚC MỪNG BẠN TRÚNG THƯỞNG ĐIỆN THOẠI 20 TRIỆU” kèm theo một tệp đính kèm lạ và đường link yêu cầu nhập mật khẩu email để nhận quà. Cách xử lí AN TOÀN và ĐÚNG ĐẮN nhất của Lan là gì?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_43_a",
        "text": "Nháy ngay vào đường link và nhập mật khẩu để kiểm tra xem có thật không.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_43_b",
        "text": "Tải tệp đính kèm về mở ra xem rồi chuyển tiếp cho cả lớp cùng nhận thưởng.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_43_c",
        "text": "Không mở tệp đính kèm, không nháy vào liên kết lạ, đánh dấu là thư rác/lừa đảo và xóa bỏ, đồng thời báo cho người lớn biết.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_43_d",
        "text": "Trả lời lại email để hỏi địa chỉ nhà người gửi.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_44",
    "type": "single_choice",
    "prompt": "Nhóm bạn An cần tìm kiếm hình ảnh và bài viết về “Khởi nghĩa Hai Bà Trưng” để làm báo tường điện tử. Nếu gõ từ khóa “Hai Bà Trưng” trên Google, kết quả xuất hiện lẫn cả tên đường, quận Hai Bà Trưng ở Hà Nội và trường học. Bạn An nên điều chỉnh cách tìm kiếm như thế nào để lọc đúng tư liệu lịch sử cần thiết?",
    "options": [
      {
        "id": "opt_t6_ck1_dc_44_a",
        "text": "Đổi sang trình duyệt web khác và vẫn gõ từ khóa “Hai Bà Trưng”.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_44_b",
        "text": "Cụ thể hóa từ khóa thành “khởi nghĩa Hai Bà Trưng năm 40” hoặc đặt trong dấu ngoặc kép \"khởi nghĩa Hai Bà Trưng\" kết hợp chuyển sang thẻ Hình ảnh khi cần tìm ảnh.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_dc_44_c",
        "text": "Gõ chữ in hoa toàn bộ từ khóa “HAI BÀ TRƯNG”.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_dc_44_d",
        "text": "Tắt máy tính khởi động lại để Google hiển thị kết quả khác.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_tf_45",
    "type": "true_false",
    "prompt": "Đọc các phát biểu sau về “Thông tin, dữ liệu và biểu diễn thông tin trong máy tính”:",
    "items": [
      {
        "id": "sub_t6_ck1_dc_45_a",
        "text": "Thông tin là những gì đem lại hiểu biết cho con người, còn dữ liệu là thông tin được ghi lên vật mang tin.",
        "is_correct": true
      },
      {
        "id": "sub_t6_ck1_dc_45_b",
        "text": "Trong máy tính, 1 byte bằng 10 bit và bit là đơn vị nhỏ nhất trong lưu trữ thông tin.",
        "is_correct": false
      },
      {
        "id": "sub_t6_ck1_dc_45_c",
        "text": "Một tệp video có dung lượng 2048 MB thì có dung lượng tương đương đúng 2 GB.",
        "is_correct": true
      },
      {
        "id": "sub_t6_ck1_dc_45_d",
        "text": "Khi một bức ảnh đen trắng 4 × 4 điểm ảnh được số hóa (quy ước ô đen là 1, ô trắng là 0), toàn bộ bức ảnh đó cần 16 bit để biểu diễn.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "dung_sai_chum",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_tf_46",
    "type": "true_false",
    "prompt": "Đọc các phát biểu sau về “Mạng máy tính và các thành phần mạng”:",
    "items": [
      {
        "id": "sub_t6_ck1_dc_46_a",
        "text": "Chỉ cần hai máy tính được kết nối với nhau để truyền thông tin là đã tạo thành một mạng máy tính.",
        "is_correct": true
      },
      {
        "id": "sub_t6_ck1_dc_46_b",
        "text": "Máy tính để bàn, điện thoại thông minh và máy in kết nối vào mạng được gọi là các thiết bị kết nối.",
        "is_correct": false
      },
      {
        "id": "sub_t6_ck1_dc_46_c",
        "text": "Sóng Wi-Fi và Bluetooth thuộc loại đường truyền dữ liệu không nhìn thấy (không dây).",
        "is_correct": true
      },
      {
        "id": "sub_t6_ck1_dc_46_d",
        "text": "Khi kết nối mạng, người sử dụng có thể chia sẻ dữ liệu và dùng chung các thiết bị như máy in.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "dung_sai_chum",
      "cd2_mang_may_tinh_va_internet"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_tf_47",
    "type": "true_false",
    "prompt": "Đọc các phát biểu sau về “Internet – Đặc điểm và lợi ích”:",
    "items": [
      {
        "id": "sub_t6_ck1_dc_47_a",
        "text": "Internet thuộc quyền sở hữu và quản lí duy nhất của một tổ chức toàn cầu nên mọi thông tin trên đó đều đã được kiểm duyệt tuyệt đối.",
        "is_correct": false
      },
      {
        "id": "sub_t6_ck1_dc_47_b",
        "text": "Nhờ Internet, học sinh có thể tham gia lớp học trực tuyến, trao đổi bài tập và tra cứu từ điển mọi lúc mọi nơi.",
        "is_correct": true
      },
      {
        "id": "sub_t6_ck1_dc_47_c",
        "text": "Tính tương tác của Internet cho phép người dùng không chỉ đọc thông tin mà còn có thể bình luận, gửi câu hỏi và chia sẻ bài viết.",
        "is_correct": true
      },
      {
        "id": "sub_t6_ck1_dc_47_d",
        "text": "Máy tính không cần đăng kí dịch vụ với nhà cung cấp dịch vụ Internet (ISP) vẫn có thể tự động truy cập Internet ở bất kì đâu.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "dung_sai_chum",
      "cd2_mang_may_tinh_va_internet"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_tf_48",
    "type": "true_false",
    "prompt": "Đọc các phát biểu sau về “Mạng thông tin toàn cầu (World Wide Web)”:",
    "items": [
      {
        "id": "sub_t6_ck1_dc_48_a",
        "text": "World Wide Web (WWW) là một tên gọi khác của mạng Internet.",
        "is_correct": false
      },
      {
        "id": "sub_t6_ck1_dc_48_b",
        "text": "Mỗi website đều có một địa chỉ truy cập riêng và thường mở đầu bằng trang chủ.",
        "is_correct": true
      },
      {
        "id": "sub_t6_ck1_dc_48_c",
        "text": "Trình duyệt web (như Google Chrome, Microsoft Edge, Firefox) là phần mềm giúp người dùng truy cập và xem nội dung các trang web.",
        "is_correct": true
      },
      {
        "id": "sub_t6_ck1_dc_48_d",
        "text": "Siêu liên kết trên một trang web chỉ có thể dẫn đến vị trí khác trên cùng trang web đó, không thể mở sang website khác.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "dung_sai_chum",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_tf_49",
    "type": "true_false",
    "prompt": "Đọc các phát biểu sau về “Tìm kiếm thông tin trên Internet”:",
    "items": [
      {
        "id": "sub_t6_ck1_dc_49_a",
        "text": "Google, Bing và Cốc Cốc là những ví dụ phổ biến về máy tìm kiếm.",
        "is_correct": true
      },
      {
        "id": "sub_t6_ck1_dc_49_b",
        "text": "Máy tìm kiếm luôn tìm được mọi thông tin mật trong máy tính cá nhân của người khác.",
        "is_correct": false
      },
      {
        "id": "sub_t6_ck1_dc_49_c",
        "text": "Khi kết quả tìm kiếm quá nhiều và lan man, người dùng nên thu hẹp từ khóa cho cụ thể hơn hoặc đặt cụm từ khóa chính xác trong dấu ngoặc kép.",
        "is_correct": true
      },
      {
        "id": "sub_t6_ck1_dc_49_d",
        "text": "Máy tìm kiếm chỉ hỗ trợ tìm kiếm thông tin dạng văn bản, không hỗ trợ tìm kiếm hình ảnh hay video.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "dung_sai_chum",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_dc_tf_50",
    "type": "true_false",
    "prompt": "Đọc tình huống sau về “Thư điện tử (Email)”: Bạn Hùng có địa chỉ email là hung6b@gmail.com muốn gửi thư đính kèm tệp ảnh cho hai bạn là Mai (mai6b@yahoo.com) và Nam (nam6b@gmail.com) để chuẩn bị bài thuyết trình nhóm.",
    "items": [
      {
        "id": "sub_t6_ck1_dc_50_a",
        "text": "Bạn Hùng không thể gửi thư từ tài khoản @gmail.com sang tài khoản @yahoo.com của bạn Mai vì khác nhà cung cấp dịch vụ.",
        "is_correct": false
      },
      {
        "id": "sub_t6_ck1_dc_50_b",
        "text": "Bạn Hùng có thể gửi cùng một bức thư điện tử đồng thời cho cả bạn Mai và bạn Nam trong một lần gửi.",
        "is_correct": true
      },
      {
        "id": "sub_t6_ck1_dc_50_c",
        "text": "Để đảm bảo an toàn tài khoản, sau khi sử dụng email trên máy tính phòng thực hành ở trường, bạn Hùng cần nhấn Đăng xuất (Sign out) trước khi rời đi.",
        "is_correct": true
      },
      {
        "id": "sub_t6_ck1_dc_50_d",
        "text": "Nếu hộp thư của bạn Hùng nhận được email từ người lạ kèm tệp tin tên “QuaTang.exe”, bạn Hùng nên mở ngay để kiểm tra vì email luôn an toàn, không có virus.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "dung_sai_chum",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_1",
    "type": "single_choice",
    "prompt": "Thông tin được ghi lên vật mang tin trở thành gì?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_1_a",
        "text": "Dữ liệu.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_kt_1_b",
        "text": "Phần mềm.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_1_c",
        "text": "Kiến thức.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_1_d",
        "text": "Bộ xử lí.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_2",
    "type": "single_choice",
    "prompt": "Quá trình xử lí thông tin của con người gồm những hoạt động cơ bản nào?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_2_a",
        "text": "Thu nhận, lưu trữ, xử lí và truyền thông tin.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_kt_2_b",
        "text": "Tìm kiếm, thu thập, sao chép và chia sẻ văn bản.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_2_c",
        "text": "Quan sát, ghi nhớ, suy luận và so sánh.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_2_d",
        "text": "Nhập liệu, tính toán và in ấn dữ liệu.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_3",
    "type": "single_choice",
    "prompt": "Đơn vị nhỏ nhất dùng để lưu trữ thông tin trong máy tính là gì?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_3_a",
        "text": "Megabyte.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_3_b",
        "text": "Bit.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_kt_3_c",
        "text": "Kilobyte.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_3_d",
        "text": "Byte.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_4",
    "type": "single_choice",
    "prompt": "Trong các đơn vị đo dung lượng thông tin, 1 Gigabyte (GB) bằng bao nhiêu Megabyte (MB)?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_4_a",
        "text": "2048 MB.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_4_b",
        "text": "512 MB.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_4_c",
        "text": "1000 MB.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_4_d",
        "text": "1024 MB.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_5",
    "type": "single_choice",
    "prompt": "Mạng máy tính được hình thành khi nào?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_5_a",
        "text": "Một máy tính xách tay được cài đặt sẵn nhiều phần mềm học tập và vẽ hình.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_5_b",
        "text": "Nhiều máy tính cá nhân được đặt gần nhau trong cùng một phòng tin học.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_5_c",
        "text": "Một máy tính để bàn được cắm đầy đủ màn hình, bàn phím và chuột quang.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_5_d",
        "text": "Hai hay nhiều máy tính và thiết bị được kết nối để truyền thông tin cho nhau.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd2_mang_may_tinh_va_internet"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_6",
    "type": "single_choice",
    "prompt": "Ba thành phần chính của một mạng máy tính bao gồm những gì?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_6_a",
        "text": "Người sử dụng mạng, nhà cung cấp dịch vụ và bộ nhớ ngoài.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_6_b",
        "text": "Thiết bị đầu cuối, thiết bị kết nối và phần mềm mạng.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_kt_6_c",
        "text": "Màn hình, bàn phím có dây và chuột quang.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_6_d",
        "text": "Ổ đĩa cứng gắn trong, thẻ nhớ di động và hệ điều hành.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd2_mang_may_tinh_va_internet"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_7",
    "type": "single_choice",
    "prompt": "Internet được định nghĩa đúng nhất là gì?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_7_a",
        "text": "Hệ thống đài phát thanh và truyền hình phủ sóng toàn quốc gia.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_7_b",
        "text": "Phần mềm ứng dụng hỗ trợ soạn thảo văn bản và tạo bảng tính.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_7_c",
        "text": "Mạng nội bộ chỉ nối các máy tính trong trường học.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_7_d",
        "text": "Mạng liên kết các mạng máy tính trên khắp thế giới.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd2_mang_may_tinh_va_internet"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_8",
    "type": "single_choice",
    "prompt": "Để kết nối máy tính với Internet, người dùng cần đăng kí dịch vụ thông qua đơn vị nào?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_8_a",
        "text": "Cửa hàng bán thiết bị máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_8_b",
        "text": "Người quản trị một trang web.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_8_c",
        "text": "Nhà cung cấp dịch vụ Internet.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_kt_8_d",
        "text": "Nhà sản xuất phần mềm diệt virus.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd2_mang_may_tinh_va_internet"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_9",
    "type": "single_choice",
    "prompt": "Cụm từ viết tắt WWW đại diện cho cụm từ tiếng Anh nào?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_9_a",
        "text": "World Web Wide.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_9_b",
        "text": "Wide World Web.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_9_c",
        "text": "Web World Wide.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_9_d",
        "text": "World Wide Web.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_10",
    "type": "single_choice",
    "prompt": "Website là gì?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_10_a",
        "text": "Đường dây cáp quang chuyên dụng nối trực tiếp giữa hai máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_10_b",
        "text": "Tập hợp các trang web liên quan có chung một địa chỉ truy cập.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_kt_10_c",
        "text": "Thiết bị phần cứng trung gian dùng để phát sóng mạng không dây.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_10_d",
        "text": "Phần mềm cài đặt trên máy tính dùng để soạn văn bản.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_11",
    "type": "single_choice",
    "prompt": "Trang web đầu tiên mở ra khi em truy cập vào một website được gọi là gì?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_11_a",
        "text": "Trang tìm kiếm.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_11_b",
        "text": "Trang chủ.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_kt_11_c",
        "text": "Trang liên kết.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_11_d",
        "text": "Trang tin.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_12",
    "type": "single_choice",
    "prompt": "Phần mềm giúp người sử dụng truy cập và xem các trang web trên Internet gọi là gì?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_12_a",
        "text": "Hệ điều hành.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_12_b",
        "text": "Phần mềm nén tệp.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_12_c",
        "text": "Trình duyệt web.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_kt_12_d",
        "text": "Phần mềm bảng tính.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_13",
    "type": "single_choice",
    "prompt": "Phần mềm nào sau đây là một trình duyệt web phổ biến?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_13_a",
        "text": "Google Chrome.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_kt_13_b",
        "text": "Microsoft Excel.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_13_c",
        "text": "Microsoft Word.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_13_d",
        "text": "Unikey.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_14",
    "type": "single_choice",
    "prompt": "Máy tìm kiếm (Search Engine) là gì?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_14_a",
        "text": "Thiết bị phần cứng giúp tăng tốc độ xử lí máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_14_b",
        "text": "Ứng dụng nhắn tin nội bộ giữa hai máy tính đặt trong cùng một phòng.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_14_c",
        "text": "Bộ định tuyến không dây phát tín hiệu Wi-Fi cho các thiết bị di động.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_14_d",
        "text": "Website giúp tìm kiếm thông tin trên Internet nhanh theo từ khóa.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_15",
    "type": "single_choice",
    "prompt": "Cấu trúc chuẩn của một địa chỉ thư điện tử (Email) có dạng nào?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_15_a",
        "text": "<tên đăng nhập>@<tên miền nhà cung cấp dịch vụ>",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_kt_15_b",
        "text": "<tên miền nhà cung cấp>@<tên đăng nhập>",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_15_c",
        "text": "www.<tên đăng nhập>.<tên miền nhà cung cấp dịch vụ>",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_15_d",
        "text": "<tên đăng nhập>#<tên miền nhà cung cấp dịch vụ>",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_16",
    "type": "single_choice",
    "prompt": "Dịch vụ nào trên Internet cho phép gửi và nhận thư kèm tệp tin gần như tức thời qua mạng máy tính?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_16_a",
        "text": "Trình duyệt web.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_16_b",
        "text": "Thư điện tử (Email).",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_kt_16_c",
        "text": "Bưu điện truyền thống.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_16_d",
        "text": "Máy tìm kiếm.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_17",
    "type": "single_choice",
    "prompt": "Khi đọc bảng lượng mưa Hà Nội và rút ra nhận xét “Tháng 7 mưa nhiều nhất”, nhận xét đó là gì?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_17_a",
        "text": "Thiết bị nhớ.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_17_b",
        "text": "Thông tin.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_kt_17_c",
        "text": "Vật mang tin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_17_d",
        "text": "Dữ liệu.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_18",
    "type": "single_choice",
    "prompt": "Vì sao văn bản, hình ảnh và âm thanh đều phải chuyển thành dãy bit khi đưa vào máy tính?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_18_a",
        "text": "Vì con người đọc mã nhị phân nhanh hơn chữ viết.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_18_b",
        "text": "Vì bộ nhớ ngoài như thẻ nhớ không lưu được hình ảnh hay âm thanh.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_18_c",
        "text": "Vì máy tính hiện nay chỉ làm việc với hai kí hiệu 0 và 1.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_kt_18_d",
        "text": "Vì quá trình này giúp giảm dung lượng mọi tệp về đúng bằng 0 byte.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_19",
    "type": "single_choice",
    "prompt": "Nhóm thiết bị nào sau đây đều là thiết bị kết nối (trung gian) trong mạng máy tính?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_19_a",
        "text": "Bộ chuyển mạch, bộ định tuyến và điểm truy cập không dây.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_kt_19_b",
        "text": "Máy in dùng chung, máy quét tài liệu và máy ảnh kĩ thuật số.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_19_c",
        "text": "Máy tính để bàn, máy tính xách tay và điện thoại thông minh.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_19_d",
        "text": "Trình duyệt web, ứng dụng nhắn tin và hệ điều hành.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd2_mang_may_tinh_va_internet"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_20",
    "type": "single_choice",
    "prompt": "Phát biểu nào sau đây KHÔNG phải là đặc điểm của Internet?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_20_a",
        "text": "Có tính tương tác, cho phép người dùng trao đổi thông tin hai chiều.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_20_b",
        "text": "Có tính không chủ sở hữu, không thuộc riêng cá nhân nào.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_20_c",
        "text": "Có tính toàn cầu, kết nối người dùng ở khắp mọi nơi trên thế giới.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_20_d",
        "text": "Mọi thông tin đăng tải trên Internet đều chính xác tuyệt đối.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd2_mang_may_tinh_va_internet"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_21",
    "type": "single_choice",
    "prompt": "Vì sao kết nối mạng không dây (Wi-Fi) thường tiện dụng hơn mạng có dây cho điện thoại?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_21_a",
        "text": "Mạng không dây giúp điện thoại không bị tiêu hao dung lượng pin.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_21_b",
        "text": "Thiết bị có thể di chuyển linh hoạt mà vẫn duy trì được kết nối.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_kt_21_c",
        "text": "Mạng không dây luôn có tốc độ truyền nhanh hơn mạng cáp quang.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_21_d",
        "text": "Mạng không dây không cần thiết bị phát sóng trung gian.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd2_mang_may_tinh_va_internet"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_22",
    "type": "single_choice",
    "prompt": "Siêu văn bản (Hypertext) khác với văn bản thông thường ở điểm nào?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_22_a",
        "text": "Chỉ mở được bằng phần mềm bảng tính mà không mở trên trình duyệt.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_22_b",
        "text": "Tích hợp nhiều dạng dữ liệu và chứa các siêu liên kết.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_kt_22_c",
        "text": "Chỉ chứa các chữ số 0 và 1, không hiện chữ cái.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_22_d",
        "text": "Chỉ đọc được nội dung sau khi in trực tiếp ra giấy trắng.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_23",
    "type": "single_choice",
    "prompt": "Khi di chuyển con trỏ chuột vào một siêu liên kết trên trang web, con trỏ thường đổi thành hình gì?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_23_a",
        "text": "Hình dấu nhân màu đỏ để đóng cửa sổ.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_23_b",
        "text": "Hình chiếc đồng hồ cát xoay tròn.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_23_c",
        "text": "Hình bàn tay có ngón trỏ chỉ vào.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_kt_23_d",
        "text": "Hình mũi tên hai chiều để kéo giãn.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_24",
    "type": "single_choice",
    "prompt": "Kết quả mà máy tìm kiếm trả về sau khi gõ từ khóa và nhấn Enter là gì?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_24_a",
        "text": "Một hộp thư điện tử mới chứa thư của những người trùng từ khóa.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_24_b",
        "text": "Bảng thống kê dung lượng trống của ổ đĩa cứng trên máy tính em.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_24_c",
        "text": "Danh sách liên kết trỏ tới trang web chứa từ khóa liên quan.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_kt_24_d",
        "text": "Một tệp văn bản hoàn chỉnh đã được máy tính soạn sẵn.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_25",
    "type": "single_choice",
    "prompt": "Phát biểu nào phân biệt ĐÚNG giữa trình duyệt web và máy tìm kiếm?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_25_a",
        "text": "Trình duyệt web và máy tìm kiếm là hai tên gọi khác nhau của một phần mềm.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_25_b",
        "text": "Máy tìm kiếm phải cài vào ổ cứng, còn trình duyệt chỉ mở qua link.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_25_c",
        "text": "Mỗi trình duyệt web chỉ truy cập được một máy tìm kiếm cố định.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_25_d",
        "text": "Trình duyệt là phần mềm xem web, còn máy tìm kiếm là website tìm tin.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_26",
    "type": "single_choice",
    "prompt": "Trong địa chỉ email “hoangnam2014@gmail.com”, phần “gmail.com” cho biết điều gì?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_26_a",
        "text": "Tên đăng nhập riêng của người sở hữu hộp thư.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_26_b",
        "text": "Địa chỉ nhà riêng và số điện thoại của người dùng.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_26_c",
        "text": "Mật khẩu bảo vệ tài khoản email trên máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_26_d",
        "text": "Tên miền của nhà cung cấp dịch vụ thư điện tử.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_27",
    "type": "single_choice",
    "prompt": "Trong cửa sổ soạn thư điện tử, biểu tượng chiếc kẹp giấy có công dụng gì?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_27_a",
        "text": "Đính kèm tệp gửi đi cùng bức thư.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_kt_27_b",
        "text": "Thay đổi mật khẩu đăng nhập của tài khoản.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_27_c",
        "text": "Đăng xuất khỏi hộp thư đang mở hiện tại.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_27_d",
        "text": "Chuyển bức thư vào mục thư rác.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_28",
    "type": "single_choice",
    "prompt": "Khi mở nhiều trang web cùng lúc trên một cửa sổ trình duyệt, thành phần nào giúp chuyển qua lại giữa các trang đó?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_28_a",
        "text": "Các thẻ (Tab) trên thanh trên cùng.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_kt_28_b",
        "text": "Nút tắt nguồn trong bảng chọn Start.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_28_c",
        "text": "Cổng cắm dây cáp mạng phía sau thân máy.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_28_d",
        "text": "Thư mục thư rác trong hộp thư điện tử.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_29",
    "type": "single_choice",
    "prompt": "Một bức ảnh chụp có dung lượng 4 MB. Chiếc USB còn trống đúng 2 GB lưu được tối đa bao nhiêu bức ảnh như vậy? (1 GB = 1024 MB)",
    "options": [
      {
        "id": "opt_t6_ck1_kt_29_a",
        "text": "256 bức ảnh.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_29_b",
        "text": "1024 bức ảnh.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_29_c",
        "text": "512 bức ảnh.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_kt_29_d",
        "text": "500 bức ảnh.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_30",
    "type": "single_choice",
    "prompt": "Thư viện trường có 5 máy tính nối mạng dùng chung 1 chiếc máy in. Việc này thể hiện lợi ích nào của mạng máy tính?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_30_a",
        "text": "Giúp máy tính hoạt động khi mất điện.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_30_b",
        "text": "Tự động sao lưu tệp lên đám mây quốc tế.",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_30_c",
        "text": "Dùng chung các thiết bị trên mạng.",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_kt_30_d",
        "text": "Tăng tốc độ xử lí của CPU.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd2_mang_may_tinh_va_internet"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_31",
    "type": "single_choice",
    "prompt": "Để tìm kiếm chính xác tài liệu về cụm từ “Hoàng thành Thăng Long” trên Google, cách nhập từ khóa nào hiệu quả nhất?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_31_a",
        "text": "\"Hoàng thành Thăng Long\"",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_kt_31_b",
        "text": "lịch sử Việt Nam",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_31_c",
        "text": "di tích lịch sử cổ tại Hà Nội",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_31_d",
        "text": "địa điểm du lịch nổi tiếng miền Bắc",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_32",
    "type": "single_choice",
    "prompt": "Để xem lại trang web vừa rời khỏi ngay trước đó trên cùng một thẻ trình duyệt, em nháy chuột vào nút lệnh nào?",
    "options": [
      {
        "id": "opt_t6_ck1_kt_32_a",
        "text": "Nút tải lại trang (Reload).",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_32_b",
        "text": "Nút đi tới (Forward).",
        "is_correct": false
      },
      {
        "id": "opt_t6_ck1_kt_32_c",
        "text": "Nút quay lại (Back).",
        "is_correct": true
      },
      {
        "id": "opt_t6_ck1_kt_32_d",
        "text": "Nút đóng thẻ (Close).",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_tf_1",
    "type": "true_false",
    "prompt": "Đọc các phát biểu sau về “Mạng máy tính và Internet”:",
    "items": [
      {
        "id": "sub_t6_ck1_kt_1_a",
        "text": "Sóng Wi-Fi và Bluetooth thuộc loại đường truyền dữ liệu không nhìn thấy (không dây).",
        "is_correct": true
      },
      {
        "id": "sub_t6_ck1_kt_1_b",
        "text": "Máy tính để bàn, điện thoại thông minh và máy in nối mạng đều được gọi là thiết bị kết nối.",
        "is_correct": false
      },
      {
        "id": "sub_t6_ck1_kt_1_c",
        "text": "Internet không thuộc quyền sở hữu của riêng cá nhân hay tổ chức nào nên mọi thông tin trên đó không phải lúc nào cũng đã được kiểm chứng.",
        "is_correct": true
      },
      {
        "id": "sub_t6_ck1_kt_1_d",
        "text": "Máy tính không cần đăng kí dịch vụ với nhà cung cấp dịch vụ Internet (ISP) vẫn tự động kết nối được vào Internet ở bất kì đâu.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "dung_sai_chum",
      "cd2_mang_may_tinh_va_internet"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin6_ck1_kt_tf_2",
    "type": "true_false",
    "prompt": "Tình huống: Bạn Hùng (hung6b@gmail.com) đang dùng máy tính tại phòng thực hành Tin học để gửi email đính kèm bài thuyết trình cho hai bạn là Mai (mai6b@yahoo.com) và Nam (nam6b@gmail.com). Trong hộp thư đến của Hùng bất ngờ có thư từ người lạ báo “Trúng thưởng 20 triệu” kèm tệp “QuaTang.exe” và đường link yêu cầu nhập mật khẩu email. Đánh giá các nhận định sau:",
    "items": [
      {
        "id": "sub_t6_ck1_kt_2_a",
        "text": "Hùng không thể gửi thư cho Mai vì địa chỉ email của Mai dùng nhà cung cấp dịch vụ @yahoo.com khác với @gmail.com.",
        "is_correct": false
      },
      {
        "id": "sub_t6_ck1_kt_2_b",
        "text": "Hùng có thể gửi cùng một bức thư kèm tệp bài thuyết trình đồng thời cho cả Mai và Nam trong một lần gửi.",
        "is_correct": true
      },
      {
        "id": "sub_t6_ck1_kt_2_c",
        "text": "Hùng không nên mở tệp “QuaTang.exe” và không nhập mật khẩu vào đường link lạ vì đó có dấu hiệu thư lừa đảo, chứa mã độc.",
        "is_correct": true
      },
      {
        "id": "sub_t6_ck1_kt_2_d",
        "text": "Sau khi gửi bài xong trên máy tính dùng chung ở trường, Hùng chỉ cần đóng cửa sổ trình duyệt mà không cần nhấn Đăng xuất (Sign out).",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_6",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_101",
      "dung_sai_chum",
      "cd3_luu_tru_tim_kiem_trao_doi"
    ],
    "grade": "Lớp 6",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_1",
    "type": "single_choice",
    "prompt": "Thiết bị nào sau đây vừa là thiết bị vào vừa là thiết bị ra?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_1_a",
        "text": "Bàn phím máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_1_b",
        "text": "Màn hình cảm ứng.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_1_c",
        "text": "Máy chiếu.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_1_d",
        "text": "Loa máy tính thông thường.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_2",
    "type": "single_choice",
    "prompt": "Phần mềm nào sau đây là hệ điều hành?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_2_a",
        "text": "Microsoft Excel.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_2_b",
        "text": "Google Chrome.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_2_c",
        "text": "Windows 10.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_2_d",
        "text": "Microsoft PowerPoint.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_3",
    "type": "single_choice",
    "prompt": "Trong hệ điều hành Windows, tệp chương trình máy tính thường có phần mở rộng nào sau đây?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_3_a",
        "text": ".docx, .txt",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_3_b",
        "text": ".jpg, .png",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_3_c",
        "text": ".exe, .com, .bat, .msi",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_3_d",
        "text": ".mp3, .mp4",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_4",
    "type": "single_choice",
    "prompt": "Chức năng nào sau đây KHÔNG phải là chức năng của hệ điều hành?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_4_a",
        "text": "Quản lí các thiết bị và dữ liệu của máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_4_b",
        "text": "Cung cấp giao diện trao đổi thông tin giữa người dùng và máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_4_c",
        "text": "Tạo và chỉnh sửa hiệu ứng cho một bức ảnh nghệ thuật.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_4_d",
        "text": "Cung cấp môi trường để chạy các phần mềm ứng dụng.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_5",
    "type": "single_choice",
    "prompt": "So với sao lưu cục bộ (lưu vào USB để cùng máy tính), ưu điểm nổi bật của sao lưu từ xa bằng công nghệ đám mây là gì?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_5_a",
        "text": "Không cần kết nối Internet vẫn có thể truy cập được mọi lúc.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_5_b",
        "text": "Dữ liệu vẫn an toàn khi máy tính gốc bị hỏng hoặc thất lạc và có thể truy cập từ bất kì máy tính nào có Internet.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_5_c",
        "text": "Tuyệt đối không bao giờ cần dùng mật khẩu bảo vệ.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_5_d",
        "text": "Luôn có tốc độ sao chép nhanh hơn ổ cứng gắn trong.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_6",
    "type": "single_choice",
    "prompt": "Trong File Explorer, khi thực hiện cặp lệnh Cut và Paste đối với một thư mục, kết quả nào sẽ xảy ra?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_6_a",
        "text": "Thư mục bị xóa vĩnh viễn khỏi máy tính.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_6_b",
        "text": "Tạo ra một bản sao mới và vẫn giữ nguyên thư mục ở vị trí cũ.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_6_c",
        "text": "Thư mục được di chuyển từ vị trí cũ sang vị trí mới.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_6_d",
        "text": "Thư mục được đổi sang tên mới tại chỗ cũ.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_7",
    "type": "single_choice",
    "prompt": "Mật khẩu nào sau đây là mật khẩu MẠNH nhất để bảo vệ tài khoản trên máy tính?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_7_a",
        "text": "12345678",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_7_b",
        "text": "nguyenvanan",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_7_c",
        "text": "HaNoi2026",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_7_d",
        "text": "T!nH0c#7A26",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_8",
    "type": "single_choice",
    "prompt": "Máy tính của em đang mở và chỉnh sửa một tệp văn bản lưu trực tiếp trên thẻ nhớ USB. Thứ tự các thao tác ĐÚNG nhất để tắt máy tính an toàn mà không làm mất hay hỏng dữ liệu trên thẻ nhớ là:",
    "options": [
      {
        "id": "opt_t7_ck1_dc_8_a",
        "text": "Rút thẻ nhớ ra trước → Đóng tệp → Chọn Shut down.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_8_b",
        "text": "Lưu nội dung tệp → Đóng tệp đang mở → Chọn ngắt kết nối an toàn (Safe To Remove Hardware / Eject) rồi rút thẻ nhớ → Chọn Shut down.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_8_c",
        "text": "Chọn Shut down ngay lập tức → Rút thẻ nhớ khi máy đang tắt.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_8_d",
        "text": "Nhấn giữ nút nguồn 5 giây → Rút thẻ nhớ ra.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_9",
    "type": "single_choice",
    "prompt": "Mạng xã hội là gì?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_9_a",
        "text": "Phần mềm dùng để quản lí tệp và thư mục trên ổ đĩa cứng.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_9_b",
        "text": "Cộng đồng trực tuyến để mọi người có thể tương tác, giao lưu và chia sẻ thông tin với nhau.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_9_c",
        "text": "Một thiết bị phần cứng giúp kết nối máy tính với máy in.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_9_d",
        "text": "Hệ thống dây cáp mạng nối các phòng học trong trường.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd2_mang_xa_hoi_trao_doi"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_10",
    "type": "single_choice",
    "prompt": "Website mạng xã hội nào sau đây có mục đích chính là chia sẻ và xem video?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_10_a",
        "text": "YouTube.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_10_b",
        "text": "File Explorer.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_10_c",
        "text": "Unikey.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_10_d",
        "text": "Windows Defender.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd2_mang_xa_hoi_trao_doi"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_11",
    "type": "single_choice",
    "prompt": "Phát biểu nào sau đây ĐÚNG về việc tham gia mạng xã hội?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_11_a",
        "text": "Tất cả mọi website trên Internet đều là mạng xã hội.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_11_b",
        "text": "Mạng xã hội chỉ có mặt tốt, không tồn tại rủi ro hay thông tin sai lệch.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_11_c",
        "text": "Nhiều mạng xã hội phổ biến (như Facebook) quy định độ tuổi tối thiểu để tạo tài khoản là từ 13 tuổi trở lên.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_11_d",
        "text": "Tham gia mạng xã hội bắt buộc phải công khai mật khẩu cho bạn bè biết.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd2_mang_xa_hoi_trao_doi"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_12",
    "type": "single_choice",
    "prompt": "Khi thấy một bài đăng trên mạng xã hội có nội dung giật gân nhưng chưa rõ nguồn gốc, hành động nào sau đây thể hiện cách sử dụng mạng xã hội có trách nhiệm?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_12_a",
        "text": "Chia sẻ ngay lên trang cá nhân để nhiều người biết.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_12_b",
        "text": "Bình luận kích động và gắn thẻ thêm nhiều bạn bè.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_12_c",
        "text": "Không chia sẻ vội, kiểm chứng thông tin từ các nguồn chính thống đáng tin cậy.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_12_d",
        "text": "Chụp màn hình gửi vào tất cả các nhóm lớp.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd2_mang_xa_hoi_trao_doi"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_13",
    "type": "single_choice",
    "prompt": "Việc làm nào sau đây thể hiện ứng xử CÓ VĂN HÓA khi giao tiếp qua mạng?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_13_a",
        "text": "Sử dụng ngôn ngữ, hình ảnh và biểu tượng lịch sự, tôn trọng người khác.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_13_b",
        "text": "Dùng tiếng lóng, lời lẽ thô tục để tranh luận cho thắng.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_13_c",
        "text": "Bình luận chê bai ngoại hình của bạn cùng lớp dưới ảnh bạn đăng.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_13_d",
        "text": "Tự ý đăng ảnh riêng tư của bạn lên mạng để trêu đùa.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_ung_xu_tren_mang"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_14",
    "type": "single_choice",
    "prompt": "Hành vi nào sau đây là hành vi truy cập KHÔNG hợp lệ vào nguồn thông tin?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_14_a",
        "text": "Truy cập trang web học tập trực tuyến bằng tài khoản của chính mình.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_14_b",
        "text": "Tìm hiểu mật khẩu và tự ý đăng nhập vào hộp thư điện tử của bạn cùng lớp.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_14_c",
        "text": "Tìm kiếm tài liệu lịch sử trên thư viện điện tử công cộng.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_14_d",
        "text": "Đọc báo thiếu niên trên trang web chính thống.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_ung_xu_tren_mang"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_15",
    "type": "single_choice",
    "prompt": "Biểu hiện nào sau đây là dấu hiệu cảnh báo của bệnh nghiện Internet?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_15_a",
        "text": "Sử dụng Internet 1 giờ mỗi ngày để tra cứu bài tập và đọc tin tức.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_15_b",
        "text": "Thường xuyên dành quá nhiều thời gian lên mạng, bỏ bê học tập, ăn ngủ thất thường và cáu gắt khi không được dùng mạng.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_15_c",
        "text": "Tham gia lớp học trực tuyến đúng giờ theo lịch của nhà trường.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_15_d",
        "text": "Chủ động tắt máy tính để ra sân chơi thể thao cùng bạn bè.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_ung_xu_tren_mang"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_16",
    "type": "single_choice",
    "prompt": "Khi bị kẻ xấu nhắn tin đe dọa hoặc bắt nạt trên mạng, em nên làm gì đầu tiên?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_16_a",
        "text": "Giấu kín vì sợ bố mẹ và thầy cô trách mắng.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_16_b",
        "text": "Nhắn tin chửi bới, đe dọa lại người đó.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_16_c",
        "text": "Lưu lại bằng chứng, chặn tài khoản đó và báo ngay cho bố mẹ, thầy cô hoặc người lớn đáng tin cậy.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_16_d",
        "text": "Làm theo mọi yêu cầu của kẻ xấu để được yên thân.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_ung_xu_tren_mang"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_17",
    "type": "single_choice",
    "prompt": "Vì sao khi giao tiếp qua mạng, một số người lại dễ có lời lẽ thiếu văn minh hơn so với khi gặp mặt trực tiếp?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_17_a",
        "text": "Vì khi giao tiếp qua mạng không nhìn thấy trực tiếp biểu cảm của nhau và nhiều người nghĩ mình có thể ẩn danh sau màn hình.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_17_b",
        "text": "Vì mạng Internet bắt buộc người dùng phải viết lời lẽ gay gắt.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_17_c",
        "text": "Vì bàn phím máy tính không gõ được các từ lịch sự.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_17_d",
        "text": "Vì giao tiếp qua mạng luôn hoàn toàn không bị pháp luật quản lí.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_ung_xu_tren_mang"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_18",
    "type": "single_choice",
    "prompt": "Tác hại nghiêm trọng của việc lạm dụng Internet (nghiện Internet) đối với học sinh là gì?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_18_a",
        "text": "Giúp cải thiện thị lực và tăng chiều cao nhanh hơn.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_18_b",
        "text": "Suy giảm sức khỏe thể chất và tinh thần, giảm sút kết quả học tập, ngại giao tiếp với thế giới thực.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_18_c",
        "text": "Giúp hoàn thành mọi bài tập về nhà mà không cần suy nghĩ.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_18_d",
        "text": "Không gây ảnh hưởng gì nếu chỉ sử dụng vào ban đêm.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_ung_xu_tren_mang"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_19",
    "type": "single_choice",
    "prompt": "Khi vô tình bấm vào một đường liên kết dẫn tới trang web chứa hình ảnh bạo lực hoặc nội dung không phù hợp lứa tuổi, cách xử lí ĐÚNG là gì?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_19_a",
        "text": "Chia sẻ đường link đó cho bạn bè xem thử.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_19_b",
        "text": "Đóng ngay trang web đó lại, không tải tệp hay làm theo hướng dẫn trên trang và báo cho người lớn biết.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_19_c",
        "text": "Lưu đường link vào mục yêu thích để hôm sau xem lại.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_19_d",
        "text": "Bình luận tranh cãi ngay dưới bài viết trên trang đó.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_ung_xu_tren_mang"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_20",
    "type": "single_choice",
    "prompt": "Bạn Nam muốn hạn chế thời gian sử dụng điện thoại, mạng xã hội để phòng tránh bệnh nghiện Internet. Giải pháp nào sau đây là THIẾT THỰC và HIỆU QUẢ nhất?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_20_a",
        "text": "Tuyệt đối không bao giờ đụng vào máy tính kể cả giờ học Tin học.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_20_b",
        "text": "Lập thời gian biểu học tập – sử dụng Internet hợp lí, tắt thông báo ứng dụng không cần thiết và tích cực tham gia thể thao, hoạt động cùng gia đình.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_20_c",
        "text": "Chỉ dùng mạng xã hội vào ban đêm sau 12 giờ.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_20_d",
        "text": "Lập thêm nhiều tài khoản mạng xã hội mới để chia nhỏ thời gian dùng.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_ung_xu_tren_mang"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_21",
    "type": "single_choice",
    "prompt": "Trong nhóm chat của lớp, hai bạn xảy ra hiểu lầm và bắt đầu dùng lời lẽ xúc phạm nhau. Là thành viên trong nhóm, em nên ứng xử như thế nào cho phù hợp văn hóa mạng?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_21_a",
        "text": "Cổ vũ hai bạn tranh cãi tiếp cho vui và chụp ảnh màn hình đăng công khai lên Facebook.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_21_b",
        "text": "Bình tĩnh khuyên giải hai bạn dừng tranh cãi công khai, trao đổi lịch sự để giải quyết hiểu lầm hoặc nhờ thầy cô chủ nhiệm hỗ trợ nếu cần.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_21_c",
        "text": "Vào hùa nói xấu một trong hai bạn.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_21_d",
        "text": "Rời khỏi nhóm ngay mà không thông báo với ai về các bài học chung.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd3_ung_xu_tren_mang"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_22",
    "type": "single_choice",
    "prompt": "Chức năng chính của phần mềm bảng tính (như Microsoft Excel) là gì?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_22_a",
        "text": "Chỉ dùng để vẽ tranh kĩ thuật số.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_22_b",
        "text": "Nhập, lưu trữ, trình bày dữ liệu dưới dạng bảng, tính toán tự động và tạo biểu đồ.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_22_c",
        "text": "Chỉ dùng để gửi và nhận thư điện tử.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_22_d",
        "text": "Quản lí và điều khiển trực tiếp phần cứng máy tính.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_23",
    "type": "single_choice",
    "prompt": "Trên trang tính, ô tính (Cell) được tạo thành từ đâu?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_23_a",
        "text": "Giao của hai cột liền kề nhau.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_23_b",
        "text": "Giao của hai hàng liền kề nhau.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_23_c",
        "text": "Giao của một cột và một hàng.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_23_d",
        "text": "Giao của hai trang tính khác nhau.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_24",
    "type": "single_choice",
    "prompt": "Địa chỉ của ô nằm ở cột D và hàng 7 trên trang tính được viết như thế nào?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_24_a",
        "text": "7D",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_24_b",
        "text": "D7",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_24_c",
        "text": "D:7",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_24_d",
        "text": "7:D",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_25",
    "type": "single_choice",
    "prompt": "Cách viết địa chỉ một vùng dữ liệu (khối ô) từ ô B2 đến ô E6 trên trang tính là:",
    "options": [
      {
        "id": "opt_t7_ck1_dc_25_a",
        "text": "B2-E6",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_25_b",
        "text": "B2;E6",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_25_c",
        "text": "B2:E6",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_25_d",
        "text": "B2.E6",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_26",
    "type": "single_choice",
    "prompt": "Khi nhập dữ liệu kiểu SỐ vào một ô tính (chưa định dạng căn lề), phần mềm bảng tính tự động căn lề dữ liệu đó sang phía nào?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_26_a",
        "text": "Căn lề trái.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_26_b",
        "text": "Căn lề phải.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_26_c",
        "text": "Căn giữa.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_26_d",
        "text": "Căn đều hai bên.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_27",
    "type": "single_choice",
    "prompt": "Khi nhập một công thức vào ô tính, kí tự ĐẦU TIÊN bắt buộc phải gõ là gì?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_27_a",
        "text": "Dấu cộng (+).",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_27_b",
        "text": "Dấu hai chấm (:).",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_27_c",
        "text": "Dấu bằng (=).",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_27_d",
        "text": "Dấu ngoặc đơn \"(\".",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_28",
    "type": "single_choice",
    "prompt": "Trong phần mềm bảng tính Excel, các kí hiệu dùng cho phép nhân, phép chia và phép lũy thừa lần lượt là:",
    "options": [
      {
        "id": "opt_t7_ck1_dc_28_a",
        "text": "x, :, ^",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_28_b",
        "text": "*, /, ^",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_28_c",
        "text": "*, :, **",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_28_d",
        "text": "x, /, ^",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_29",
    "type": "single_choice",
    "prompt": "Hàm nào trong phần mềm bảng tính dùng để tính TỔNG các giá trị số?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_29_a",
        "text": "AVERAGE",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_29_b",
        "text": "COUNT",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_29_c",
        "text": "SUM",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_29_d",
        "text": "MAX",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_30",
    "type": "single_choice",
    "prompt": "Hàm AVERAGE trong phần mềm bảng tính có công dụng gì?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_30_a",
        "text": "Tìm giá trị lớn nhất.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_30_b",
        "text": "Tính trung bình cộng các giá trị số.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_30_c",
        "text": "Tìm giá trị nhỏ nhất.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_30_d",
        "text": "Đếm số lượng ô chứa dữ liệu số.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_31",
    "type": "single_choice",
    "prompt": "Hàm nào dùng để tìm giá trị NHỎ NHẤT trong một vùng dữ liệu số?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_31_a",
        "text": "MAX",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_31_b",
        "text": "MIN",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_31_c",
        "text": "COUNT",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_31_d",
        "text": "SUM",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_32",
    "type": "single_choice",
    "prompt": "Trên cửa sổ bảng tính, Hộp tên (Name Box) và Thanh công thức (Formula Bar) lần lượt hiển thị thông tin gì của ô đang chọn?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_32_a",
        "text": "Hộp tên hiển thị công thức; thanh công thức hiển thị địa chỉ ô.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_32_b",
        "text": "Hộp tên hiển thị địa chỉ của ô hiện thời; thanh công thức hiển thị dữ liệu hoặc công thức chứa trong ô hiện thời.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_32_c",
        "text": "Cả hai đều chỉ hiển thị tên tệp bảng tính.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_32_d",
        "text": "Hộp tên hiển thị tổng số hàng; thanh công thức hiển thị tổng số cột.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_33",
    "type": "single_choice",
    "prompt": "Lợi ích quan trọng nhất của việc sử dụng ĐỊA CHỈ Ô trong công thức thay cho nhập trực tiếp giá trị số cụ thể là gì?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_33_a",
        "text": "Giúp ô tính hiển thị chữ to và đẹp hơn.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_33_b",
        "text": "Khi dữ liệu trong các ô tham chiếu thay đổi, kết quả của công thức sẽ tự động được tính toán và cập nhật lại.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_33_c",
        "text": "Giúp tệp bảng tính không bao giờ bị mất khi cúp điện.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_33_d",
        "text": "Không cần phải gõ dấu bằng (=) ở đầu công thức.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_34",
    "type": "single_choice",
    "prompt": "Công thức nào sau đây viết ĐÚNG cú pháp để chuyển đổi biểu thức toán học (15 + 5) × 4² : 2 vào bảng tính?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_34_a",
        "text": "(15+5)*4^2/2",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_34_b",
        "text": "=(15+5)x4^2:2",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_34_c",
        "text": "=(15+5)*4^2/2",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_34_d",
        "text": "=15+5*4^2/2",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_35",
    "type": "single_choice",
    "prompt": "Khi một ô tính hiển thị dãy kí hiệu “#####” sau khi nhập số hoặc tính công thức, nguyên nhân phổ biến nhất là gì?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_35_a",
        "text": "Công thức bị sai tên hàm.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_35_b",
        "text": "Độ rộng của cột quá hẹp không đủ chỗ để hiển thị hết dữ liệu số.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_35_c",
        "text": "Máy tính bị nhiễm virus.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_35_d",
        "text": "Dữ liệu nhập vào là kiểu văn bản.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_36",
    "type": "single_choice",
    "prompt": "Cách viết hàm nào sau đây ĐÚNG cú pháp trong Microsoft Excel?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_36_a",
        "text": "=SUM(A1:A5)",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_36_b",
        "text": "SUM=(A1:A5)",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_36_c",
        "text": "=SUM[A1:A5]",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_36_d",
        "text": "=SUM(A1-A5)",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_37",
    "type": "single_choice",
    "prompt": "Chức năng của hàm COUNT(A1:A10) là gì?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_37_a",
        "text": "Tính tổng tất cả các số từ ô A1 đến A10.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_37_b",
        "text": "Đếm tất cả các ô có dữ liệu (cả chữ và số) trong vùng A1:A10.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_37_c",
        "text": "Đếm số lượng các ô chứa dữ liệu SỐ trong vùng A1:A10.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_37_d",
        "text": "Đếm số ô trống trong vùng A1:A10.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_38",
    "type": "single_choice",
    "prompt": "Vùng dữ liệu B2:D5 trên trang tính bao gồm tất cả bao nhiêu ô tính?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_38_a",
        "text": "7 ô.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_38_b",
        "text": "9 ô.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_38_c",
        "text": "12 ô.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_38_d",
        "text": "15 ô.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_39",
    "type": "single_choice",
    "prompt": "Tại ô D2 có công thức =B2*C2. Nếu sao chép công thức từ ô D2 xuống ô D5 (hoặc kéo thả nút điền tự động), công thức tại ô D5 sẽ tự động thay đổi thành gì?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_39_a",
        "text": "=B2*C2",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_39_b",
        "text": "=B5*C5",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_39_c",
        "text": "=B3*C3",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_39_d",
        "text": "=D2*D5",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_40",
    "type": "single_choice",
    "prompt": "Giả sử các ô A1 = 6, A2 = 8, A3 = 10, A4 = 4. Kết quả của công thức =MAX(A1:A4) + MIN(A1:A4) là bao nhiêu?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_40_a",
        "text": "10",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_40_b",
        "text": "14",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_40_c",
        "text": "16",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_40_d",
        "text": "28",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_41",
    "type": "single_choice",
    "prompt": "Giả sử các ô B1 = 7, B2 = 9, B3 = \"Vắng\", B4 = 8. Kết quả của công thức =COUNT(B1:B4) là bao nhiêu?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_41_a",
        "text": "1",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_41_b",
        "text": "3",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_41_c",
        "text": "4",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_41_d",
        "text": "Báo lỗi #VALUE!",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_42",
    "type": "single_choice",
    "prompt": "Với dữ liệu ở Câu 41 (B1 = 7, B2 = 9, B3 = \"Vắng\", B4 = 8), kết quả của công thức =AVERAGE(B1:B4) là bao nhiêu?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_42_a",
        "text": "6",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_42_b",
        "text": "8",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_42_c",
        "text": "24",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_42_d",
        "text": "Báo lỗi #NAME?",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_43",
    "type": "single_choice",
    "prompt": "Trên trang tính, ô A1 chứa số 4, ô B1 chứa số 8, ô C1 chứa công thức =A1+B1 và ô D1 chứa công thức =AVERAGE(A1:C1). Nếu em sửa giá trị ở ô A1 từ 4 thành 10, thì giá trị hiển thị ở ô D1 sau khi cập nhật là bao nhiêu?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_43_a",
        "text": "8",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_43_b",
        "text": "10",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_43_c",
        "text": "12",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_43_d",
        "text": "18",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_44",
    "type": "single_choice",
    "prompt": "Trong bảng tổng kết quyên góp sách của lớp 7A: cột C (từ C3 đến C12) lưu số quyển sách của 10 tổ/nhóm (riêng ô C7 để trống do nhóm chưa nộp). Để tính trung bình số sách quyên góp trên TẤT CẢ 10 nhóm (tính cả nhóm chưa nộp là 0 quyển), công thức nào sau đây cho kết quả CHÍNH XÁC nhất?",
    "options": [
      {
        "id": "opt_t7_ck1_dc_44_a",
        "text": "=AVERAGE(C3:C12)",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_44_b",
        "text": "=SUM(C3:C12)/10",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_dc_44_c",
        "text": "=SUM(C3:C12)/COUNT(C3:C12)",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_dc_44_d",
        "text": "=COUNT(C3:C12)/10",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_tf_45",
    "type": "true_false",
    "prompt": "Đọc các phát biểu sau về “Thiết bị vào – ra, phần mềm và quản lí dữ liệu”:",
    "items": [
      {
        "id": "sub_t7_ck1_dc_45_a",
        "text": "Tấm cảm ứng (touchpad) trên máy tính xách tay có chức năng tương tự như chuột máy tính thông thường.",
        "is_correct": true
      },
      {
        "id": "sub_t7_ck1_dc_45_b",
        "text": "Máy tính chỉ cần cài đặt phần mềm ứng dụng (như Word, Excel) là đã có thể hoạt động mà không cần hệ điều hành.",
        "is_correct": false
      },
      {
        "id": "sub_t7_ck1_dc_45_c",
        "text": "Để bảo vệ dữ liệu tránh nhiễm virus, cần cài đặt phần mềm diệt virus, thường xuyên cập nhật và không mở tệp không rõ nguồn gốc.",
        "is_correct": true
      },
      {
        "id": "sub_t7_ck1_dc_45_d",
        "text": "Khi máy tính bị treo hoặc sau khi dùng xong, cách tắt máy an toàn nhất là rút ngay dây nguồn ra khỏi ổ cắm điện.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "dung_sai_chum",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_tf_46",
    "type": "true_false",
    "prompt": "Đọc các phát biểu sau về “Mạng xã hội và các kênh trao đổi thông tin trên Internet”:",
    "items": [
      {
        "id": "sub_t7_ck1_dc_46_a",
        "text": "Thư điện tử, diễn đàn (Forum) và mạng xã hội đều là các kênh trao đổi thông tin phổ biến trên Internet.",
        "is_correct": true
      },
      {
        "id": "sub_t7_ck1_dc_46_b",
        "text": "Mạng xã hội cho phép người dùng tương tác, chia sẻ bài viết, hình ảnh, video với bạn bè mà không cần gặp mặt trực tiếp.",
        "is_correct": true
      },
      {
        "id": "sub_t7_ck1_dc_46_c",
        "text": "Vì mạng xã hội là không gian ảo nên người dùng chia sẻ thông tin sai sự thật sẽ không bị xử lí theo quy định pháp luật.",
        "is_correct": false
      },
      {
        "id": "sub_t7_ck1_dc_46_d",
        "text": "Học sinh chụp ảnh đề thi gửi lên mạng xã hội nhờ người khác giải hộ trong giờ thi là hành vi vi phạm nghiêm trọng quy chế thi.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "dung_sai_chum",
      "cd2_mang_xa_hoi_trao_doi"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_tf_47",
    "type": "true_false",
    "prompt": "Đọc tình huống sau về “Ứng xử trên mạng”: Bạn Hà tham gia một nhóm học tập trên mạng xã hội. Gần đây, có một tài khoản lạ liên tục nhắn tin chế giễu ngoại hình của Hà và dọa sẽ ghép ảnh xấu đăng lên mạng nếu Hà không chuyển tiền. Đánh giá các cách ứng xử sau:",
    "items": [
      {
        "id": "sub_t7_ck1_dc_47_a",
        "text": "Bạn Hà nên giữ bí mật tuyệt đối, không kể cho bố mẹ hay thầy cô biết để tránh bị mắng.",
        "is_correct": false
      },
      {
        "id": "sub_t7_ck1_dc_47_b",
        "text": "Bạn Hà nên chụp lại màn hình tin nhắn làm bằng chứng, chặn tài khoản lạ đó và báo ngay cho bố mẹ hoặc thầy cô để được hỗ trợ.",
        "is_correct": true
      },
      {
        "id": "sub_t7_ck1_dc_47_c",
        "text": "Bạn Hà nên lập một tài khoản ẩn danh khác để nhắn tin đe dọa và chửi bới lại tài khoản lạ kia.",
        "is_correct": false
      },
      {
        "id": "sub_t7_ck1_dc_47_d",
        "text": "Để phòng tránh các rủi ro tương tự, học sinh nên hạn chế công khai thông tin và hình ảnh cá nhân cho người lạ trên mạng xã hội.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "dung_sai_chum",
      "cd3_ung_xu_tren_mang"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_tf_48",
    "type": "true_false",
    "prompt": "Đọc các phát biểu sau về “Làm quen với phần mềm bảng tính”:",
    "items": [
      {
        "id": "sub_t7_ck1_dc_48_a",
        "text": "Trên trang tính, các cột được đặt tên bằng chữ cái in hoa (A, B, C,...) còn các hàng được đánh số thứ tự (1, 2, 3,...).",
        "is_correct": true
      },
      {
        "id": "sub_t7_ck1_dc_48_b",
        "text": "Địa chỉ của một ô tính được viết theo thứ tự tên hàng trước, tên cột sau (ví dụ: 5C).",
        "is_correct": false
      },
      {
        "id": "sub_t7_ck1_dc_48_c",
        "text": "Mặc định khi nhập vào trang tính, dữ liệu văn bản được căn lề trái còn dữ liệu số được căn lề phải.",
        "is_correct": true
      },
      {
        "id": "sub_t7_ck1_dc_48_d",
        "text": "Để sửa dữ liệu đã nhập trong một ô, ta có thể nháy đúp chuột vào ô đó hoặc chọn ô rồi sửa trên thanh công thức.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "dung_sai_chum",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_tf_49",
    "type": "true_false",
    "prompt": "Đọc các phát biểu sau về “Tính toán tự động trên bảng tính”:",
    "items": [
      {
        "id": "sub_t7_ck1_dc_49_a",
        "text": "Nếu nhập biểu thức 10+20 vào một ô tính mà không có dấu bằng (=) ở đầu, Excel sẽ hiểu đó là dữ liệu văn bản chứ không thực hiện phép cộng.",
        "is_correct": true
      },
      {
        "id": "sub_t7_ck1_dc_49_b",
        "text": "Thứ tự ưu tiên thực hiện các phép toán trong công thức bảng tính hoàn toàn khác với thứ tự thực hiện trong toán học.",
        "is_correct": false
      },
      {
        "id": "sub_t7_ck1_dc_49_c",
        "text": "Khi sao chép công thức =A1+B1 từ ô C1 sang ô C2, công thức tại ô C2 sẽ tự động đổi thành =A2+B2.",
        "is_correct": true
      },
      {
        "id": "sub_t7_ck1_dc_49_d",
        "text": "Công thức =(8+4)/2^2 cho kết quả bằng 6.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "dung_sai_chum",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_dc_tf_50",
    "type": "true_false",
    "prompt": "Cho bảng điểm Tin học của 4 học sinh được nhập vào vùng B2:B5 như sau: B2 = 9, B3 = 7, B4 = \"Nghỉ thi\", B5 = 8. Xét các nhận định về kết quả các hàm sau:",
    "items": [
      {
        "id": "sub_t7_ck1_dc_50_a",
        "text": "Công thức =SUM(B2:B5) báo lỗi vì trong vùng dữ liệu có chứa ô văn bản \"Nghỉ thi\".",
        "is_correct": false
      },
      {
        "id": "sub_t7_ck1_dc_50_b",
        "text": "Công thức =AVERAGE(B2:B5) trả về kết quả là 8.",
        "is_correct": true
      },
      {
        "id": "sub_t7_ck1_dc_50_c",
        "text": "Công thức =COUNT(B2:B5) trả về kết quả là 3.",
        "is_correct": true
      },
      {
        "id": "sub_t7_ck1_dc_50_d",
        "text": "Nếu sửa ô B3 từ 7 thành 10 thì kết quả của công thức =MAX(B2:B5) sẽ tự động cập nhật từ 9 thành 10.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_cuong_cuoi_ki_1",
      "dung_sai_chum",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_1",
    "type": "single_choice",
    "prompt": "Thiết bị nào sau đây vừa là thiết bị vào vừa là thiết bị ra?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_1_a",
        "text": "Máy chiếu gắn trần.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_1_b",
        "text": "Loa vi tính thường.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_1_c",
        "text": "Màn hình cảm ứng.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_kt_1_d",
        "text": "Bàn phím máy tính.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_2",
    "type": "single_choice",
    "prompt": "Phần mềm nào sau đây là hệ điều hành?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_2_a",
        "text": "Microsoft Excel.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_2_b",
        "text": "Windows 10.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_kt_2_c",
        "text": "Microsoft PowerPoint.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_2_d",
        "text": "Google Chrome.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_3",
    "type": "single_choice",
    "prompt": "Trong Windows, tệp chương trình máy tính thường có phần mở rộng nào?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_3_a",
        "text": ".docx, .doc, .txt, .rtf",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_3_b",
        "text": ".mp3, .mp4, .avi, .wav",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_3_c",
        "text": ".exe, .com, .bat, .msi",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_kt_3_d",
        "text": ".jpg, .png, .bmp, .gif",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_4",
    "type": "single_choice",
    "prompt": "Mạng xã hội là gì?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_4_a",
        "text": "Thiết bị phần cứng trung gian giúp nối nhiều máy tính với máy in.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_4_b",
        "text": "Cộng đồng trực tuyến để mọi người tương tác và chia sẻ thông tin.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_kt_4_c",
        "text": "Hệ thống dây cáp quang nối các phòng máy tính trong cùng tòa nhà.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_4_d",
        "text": "Phần mềm hệ thống dùng để quản lí tệp tin lưu trên ổ đĩa cứng.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd2_mang_xa_hoi_trao_doi"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_5",
    "type": "single_choice",
    "prompt": "Website mạng xã hội nào có mục đích chính là chia sẻ và xem video?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_5_a",
        "text": "Microsoft Word.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_5_b",
        "text": "Windows Defender.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_5_c",
        "text": "YouTube.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_kt_5_d",
        "text": "File Explorer.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd2_mang_xa_hoi_trao_doi"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_6",
    "type": "single_choice",
    "prompt": "Việc làm nào thể hiện ứng xử CÓ VĂN HÓA khi giao tiếp qua mạng?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_6_a",
        "text": "Tự ý đăng tải hình ảnh riêng tư của bạn lên mạng để trêu đùa.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_6_b",
        "text": "Dùng ngôn ngữ lịch sự, tôn trọng người khác khi trao đổi.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_kt_6_c",
        "text": "Dùng lời lẽ chê bai ngoại hình bạn bè dưới các bài đăng ảnh.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_6_d",
        "text": "Sử dụng ngôn từ thô tục khi tranh luận trong các nhóm học tập.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd3_ung_xu_tren_mang"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_7",
    "type": "single_choice",
    "prompt": "Hành vi nào sau đây là truy cập KHÔNG hợp lệ vào nguồn thông tin?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_7_a",
        "text": "Đọc tin tức giáo dục và khoa học trên các trang báo chính thống.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_7_b",
        "text": "Tìm kiếm tư liệu lịch sử trên thư viện điện tử mở công cộng.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_7_c",
        "text": "Đăng nhập trang học trực tuyến bằng tài khoản của chính mình.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_7_d",
        "text": "Tự ý đăng nhập vào hộp thư điện tử của bạn cùng lớp.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd3_ung_xu_tren_mang"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_8",
    "type": "single_choice",
    "prompt": "Dấu hiệu nào sau đây cảnh báo tình trạng nghiện Internet ở học sinh?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_8_a",
        "text": "Lên mạng quá mức, bỏ bê học tập và cáu gắt khi bị ngắt mạng.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_kt_8_b",
        "text": "Dùng máy tính một giờ mỗi ngày để tra cứu tư liệu làm bài tập.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_8_c",
        "text": "Tham gia đầy đủ các buổi học trực tuyến theo lịch nhà trường.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_8_d",
        "text": "Chủ động tắt máy tính đúng giờ để chơi thể thao cùng bạn bè.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd3_ung_xu_tren_mang"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_9",
    "type": "single_choice",
    "prompt": "Trên trang tính, một ô tính (Cell) được tạo thành từ đâu?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_9_a",
        "text": "Giao của hai cột đặt liền kề nhau.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_9_b",
        "text": "Giao của hai trang tính khác nhau.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_9_c",
        "text": "Giao của hai hàng nằm sát nhau.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_9_d",
        "text": "Giao của một cột và một hàng.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_10",
    "type": "single_choice",
    "prompt": "Địa chỉ của ô nằm ở cột D và hàng 7 trên trang tính viết như thế nào?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_10_a",
        "text": "D7",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_kt_10_b",
        "text": "D:7",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_10_c",
        "text": "7D",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_10_d",
        "text": "7:D",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_11",
    "type": "single_choice",
    "prompt": "Cách viết địa chỉ vùng dữ liệu (khối ô) từ ô B2 đến ô E6 trên trang tính là:",
    "options": [
      {
        "id": "opt_t7_ck1_kt_11_a",
        "text": "B2;E6",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_11_b",
        "text": "B2..E6",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_11_c",
        "text": "B2-E6",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_11_d",
        "text": "B2:E6",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_12",
    "type": "single_choice",
    "prompt": "Khi nhập dữ liệu kiểu SỐ vào ô tính (chưa định dạng), bảng tính mặc định căn lề sang đâu?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_12_a",
        "text": "Căn chính giữa.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_12_b",
        "text": "Căn lề phải.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_kt_12_c",
        "text": "Căn lề trái.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_12_d",
        "text": "Căn đều hai bên.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_13",
    "type": "single_choice",
    "prompt": "Kí tự ĐẦU TIÊN bắt buộc phải gõ khi nhập một công thức vào ô tính là gì?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_13_a",
        "text": "Dấu mở ngoặc \"(\".",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_13_b",
        "text": "Dấu cộng (+).",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_13_c",
        "text": "Dấu bằng (=).",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_kt_13_d",
        "text": "Dấu hai chấm (:).",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_14",
    "type": "single_choice",
    "prompt": "Trong Excel, các kí hiệu dùng cho phép nhân, phép chia và phép lũy thừa lần lượt là:",
    "options": [
      {
        "id": "opt_t7_ck1_kt_14_a",
        "text": "x, :, ^",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_14_b",
        "text": "x, /, **",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_14_c",
        "text": "*, /, ^",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_kt_14_d",
        "text": "*, :, **",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_15",
    "type": "single_choice",
    "prompt": "Hàm nào trong phần mềm bảng tính dùng để tính TỔNG các giá trị số?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_15_a",
        "text": "SUM",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_kt_15_b",
        "text": "COUNT",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_15_c",
        "text": "AVERAGE",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_15_d",
        "text": "MAX",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_16",
    "type": "single_choice",
    "prompt": "Hàm nào trong phần mềm bảng tính dùng để tìm giá trị LỚN NHẤT trong vùng số liệu?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_16_a",
        "text": "SUM",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_16_b",
        "text": "COUNT",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_16_c",
        "text": "MIN",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_16_d",
        "text": "MAX",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_17",
    "type": "single_choice",
    "prompt": "Chức năng nào sau đây KHÔNG phải là chức năng cơ bản của hệ điều hành?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_17_a",
        "text": "Quản lí các thiết bị phần cứng và tệp dữ liệu.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_17_b",
        "text": "Chỉnh sửa hiệu ứng cho một bức ảnh nghệ thuật.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_kt_17_c",
        "text": "Cung cấp giao diện trao đổi giữa người và máy.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_17_d",
        "text": "Tạo môi trường để chạy các phần mềm ứng dụng.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_18",
    "type": "single_choice",
    "prompt": "Trong File Explorer, thao tác nào dùng để tạo một bản sao của tệp tin tại thư mục mới mà vẫn giữ tệp gốc?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_18_a",
        "text": "Thực hiện lệnh Delete rồi nhấn Enter.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_18_b",
        "text": "Thực hiện cặp lệnh Copy và Paste.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_kt_18_c",
        "text": "Thực hiện lệnh Rename rồi gõ tên mới.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_18_d",
        "text": "Thực hiện cặp lệnh Cut và Paste.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_19",
    "type": "single_choice",
    "prompt": "Phát biểu nào sau đây ĐÚNG khi nói về mạng xã hội?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_19_a",
        "text": "Mạng xã hội chỉ có mặt tốt, không tồn tại thông tin giả.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_19_b",
        "text": "Mọi website đọc báo trên Internet đều là mạng xã hội.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_19_c",
        "text": "Người dùng nên công khai mật khẩu để kết nối nhiều bạn.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_19_d",
        "text": "Nhiều mạng xã hội quy định độ tuổi tối thiểu từ 13 tuổi.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd2_mang_xa_hoi_trao_doi"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_20",
    "type": "single_choice",
    "prompt": "Khi bị tài khoản lạ nhắn tin đe dọa hoặc bắt nạt trên mạng, cách xử lí đúng nhất là gì?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_20_a",
        "text": "Lưu bằng chứng, chặn tài khoản và báo bố mẹ, thầy cô.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_kt_20_b",
        "text": "Lập tài khoản ẩn danh khác để nhắn tin đe dọa ngược lại.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_20_c",
        "text": "Làm theo toàn bộ yêu cầu của kẻ xấu để được yên thân.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_20_d",
        "text": "Giấu kín sự việc hoàn toàn vì sợ bị người lớn trách mắng.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd3_ung_xu_tren_mang"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_21",
    "type": "single_choice",
    "prompt": "Tác hại nghiêm trọng của việc lạm dụng Internet (nghiện Internet) đối với học sinh là gì?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_21_a",
        "text": "Giúp cải thiện thị lực và ngủ sâu hơn vào mỗi buổi tối.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_21_b",
        "text": "Chỉ làm tốn thêm tiền điện mà không ảnh hưởng sức khỏe.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_21_c",
        "text": "Suy giảm sức khỏe, sa sút học tập và ngại giao tiếp thực.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_kt_21_d",
        "text": "Không để lại hậu quả gì nếu chỉ dùng điện thoại ban đêm.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd3_ung_xu_tren_mang"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_22",
    "type": "single_choice",
    "prompt": "Khi vô tình bấm vào đường link mở ra trang web chứa nội dung bạo lực, em cần làm gì?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_22_a",
        "text": "Đóng ngay trang web, không tải tệp và báo người lớn.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_kt_22_b",
        "text": "Sao chép đường link gửi vào nhóm lớp cho bạn xem thử.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_22_c",
        "text": "Tải phần mềm quảng cáo trên trang để lọc nội dung xấu.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_22_d",
        "text": "Bình luận tranh cãi gay gắt dưới bài viết trên trang đó.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd3_ung_xu_tren_mang"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_23",
    "type": "single_choice",
    "prompt": "Trên cửa sổ bảng tính, Hộp tên (Name Box) dùng để hiển thị thông tin gì?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_23_a",
        "text": "Địa chỉ của ô tính đang được chọn.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_kt_23_b",
        "text": "Nội dung công thức của ô đang chọn.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_23_c",
        "text": "Tên tệp bảng tính đang mở hiện tại.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_23_d",
        "text": "Tổng số hàng và cột của trang tính.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_24",
    "type": "single_choice",
    "prompt": "Lợi ích quan trọng nhất của việc dùng ĐỊA CHỈ Ô trong công thức thay vì nhập trực tiếp con số là gì?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_24_a",
        "text": "Người dùng không cần phải gõ dấu bằng ở đầu công thức nữa.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_24_b",
        "text": "Bảng tính tự động tô màu tiêu đề và vẽ sẵn biểu đồ cột.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_24_c",
        "text": "Ngăn chặn hoàn toàn việc mất tệp khi máy tính mất điện.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_24_d",
        "text": "Kết quả tự động cập nhật khi dữ liệu ô tham chiếu thay đổi.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_25",
    "type": "single_choice",
    "prompt": "Công thức nào viết ĐÚNG cú pháp Excel cho biểu thức toán học (15 + 5) × 4² : 2?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_25_a",
        "text": "=(15+5)x4^2:2",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_25_b",
        "text": "(15+5)*4^2/2",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_25_c",
        "text": "=15+5*4^2/2",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_25_d",
        "text": "=(15+5)*4^2/2",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_26",
    "type": "single_choice",
    "prompt": "Khi ô tính hiển thị dãy kí hiệu “#####” sau khi nhập số, nguyên nhân phổ biến nhất là gì?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_26_a",
        "text": "Ô tính đang chứa dữ liệu kiểu văn bản ngắn.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_26_b",
        "text": "Tên hàm trong công thức bị gõ sai chính tả.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_26_c",
        "text": "Độ rộng cột quá hẹp so với dữ liệu số.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_kt_26_d",
        "text": "Tệp bảng tính đã bị nhiễm virus làm hỏng.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_27",
    "type": "single_choice",
    "prompt": "Chức năng của hàm COUNT(A1:A10) trong Excel là gì?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_27_a",
        "text": "Đếm mọi ô có cả chữ và số trong vùng A1:A10.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_27_b",
        "text": "Đếm số lượng ô đang trống trong vùng A1:A10.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_27_c",
        "text": "Đếm số ô chứa dữ liệu số trong vùng A1:A10.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_kt_27_d",
        "text": "Tính tổng các giá trị số trong vùng A1:A10.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_28",
    "type": "single_choice",
    "prompt": "Trong phần mềm bảng tính Excel, cách viết hàm nào sau đây ĐÚNG cú pháp?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_28_a",
        "text": "=AVERAGE(C2:C8)",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_kt_28_b",
        "text": "AVERAGE=(C2:C8)",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_28_c",
        "text": "=AVERAGE(C2-C8)",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_28_d",
        "text": "=AVERAGE[C2:C8]",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_29",
    "type": "single_choice",
    "prompt": "Mật khẩu nào sau đây đạt tiêu chuẩn mật khẩu MẠNH nhất để bảo vệ tài khoản máy tính?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_29_a",
        "text": "TruongPascal",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_29_b",
        "text": "12345678901",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_29_c",
        "text": "nguyenvanan",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_29_d",
        "text": "T!nH0c#7A26",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd1_may_tinh_va_cong_dong"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_30",
    "type": "single_choice",
    "prompt": "Tại ô D2 có công thức =B2*C2. Khi sao chép công thức từ ô D2 xuống ô D5, công thức tại ô D5 là gì?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_30_a",
        "text": "=B3*C3",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_30_b",
        "text": "=B5*C5",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_kt_30_c",
        "text": "=B2*C2",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_30_d",
        "text": "=D2*D5",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_31",
    "type": "single_choice",
    "prompt": "Cho các ô A1 = 6, A2 = 8, A3 = 10, A4 = 4. Kết quả của công thức =MAX(A1:A4) + MIN(A1:A4) là bao nhiêu?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_31_a",
        "text": "14",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_kt_31_b",
        "text": "28",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_31_c",
        "text": "16",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_31_d",
        "text": "10",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_32",
    "type": "single_choice",
    "prompt": "Vùng dữ liệu B3:E6 trên trang tính bao gồm tất cả bao nhiêu ô tính?",
    "options": [
      {
        "id": "opt_t7_ck1_kt_32_a",
        "text": "9 ô.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_32_b",
        "text": "16 ô.",
        "is_correct": true
      },
      {
        "id": "opt_t7_ck1_kt_32_c",
        "text": "12 ô.",
        "is_correct": false
      },
      {
        "id": "opt_t7_ck1_kt_32_d",
        "text": "20 ô.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_tf_1",
    "type": "true_false",
    "prompt": "Tình huống về “Ứng xử trên mạng”: Bạn Hà tham gia một nhóm học tập trực tuyến. Gần đây, một tài khoản lạ liên tục nhắn tin chế giễu ngoại hình của Hà và dọa sẽ ghép ảnh xấu đăng lên mạng nếu Hà không làm theo yêu cầu. Đánh giá các nhận định sau:",
    "items": [
      {
        "id": "sub_t7_ck1_kt_1_a",
        "text": "Bạn Hà nên giữ bí mật, không báo với cha mẹ hay thầy cô để tránh gây rắc rối.",
        "is_correct": false
      },
      {
        "id": "sub_t7_ck1_kt_1_b",
        "text": "Bạn Hà nên chụp lại màn hình tin nhắn làm bằng chứng, chặn tài khoản đó và báo ngay cho cha mẹ, thầy cô.",
        "is_correct": true
      },
      {
        "id": "sub_t7_ck1_kt_1_c",
        "text": "Bạn Hà nên lập một tài khoản ẩn danh khác để nhắn tin đe dọa và công kích lại tài khoản lạ kia.",
        "is_correct": false
      },
      {
        "id": "sub_t7_ck1_kt_1_d",
        "text": "Học sinh nên hạn chế chia sẻ công khai thông tin, hình ảnh cá nhân cho người lạ để giảm thiểu rủi ro trên mạng.",
        "is_correct": true
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "dung_sai_chum",
      "cd3_ung_xu_tren_mang"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  },
  {
    "id": "q_tin7_ck1_kt_tf_2",
    "type": "true_false",
    "prompt": "Cho bảng thống kê số quyển sách quyên góp của 4 tổ lớp 7A nhập tại vùng B2:B5 như sau: B2 = 12, B3 = 8, B4 = \"Chưa nộp\", B5 = 10. Ô B6 chứa công thức =SUM(B2:B5), ô B7 chứa công thức =AVERAGE(B2:B5). Xét các nhận định sau:",
    "items": [
      {
        "id": "sub_t7_ck1_kt_2_a",
        "text": "Công thức tại ô B6 báo lỗi #VALUE! vì ô B4 chứa dữ liệu kiểu văn bản \"Chưa nộp\".",
        "is_correct": false
      },
      {
        "id": "sub_t7_ck1_kt_2_b",
        "text": "Công thức =COUNT(B2:B5) trả về kết quả là 3 vì hàm COUNT bỏ qua ô chứa văn bản.",
        "is_correct": true
      },
      {
        "id": "sub_t7_ck1_kt_2_c",
        "text": "Giá trị hiển thị tại ô B7 là 10 (tính trung bình trên 3 tổ đã nhập số liệu).",
        "is_correct": true
      },
      {
        "id": "sub_t7_ck1_kt_2_d",
        "text": "Nếu muốn tính trung bình số sách trên cả 4 tổ (tính tổ chưa nộp là 0 quyển), chỉ cần dùng công thức =AVERAGE(B2:B5) là ra đúng 7,5.",
        "is_correct": false
      }
    ],
    "tags": [
      "tin_hoc_7",
      "cuoi_ki_1",
      "de_thi_mau_cuoi_ki_1",
      "ma_de_201",
      "dung_sai_chum",
      "cd4_phan_mem_bang_tinh"
    ],
    "grade": "Lớp 7",
    "subject": "Tin học",
    "term": "Cuối kì I"
  }
];

export const DEFAULT_EXAM_CONFIG: ExamConfig = {
  exam_id: "exam_tin7_giuaki1",
  title: "Đề Cương Ôn Tập Giữa Học Kì I - Môn Tin Học 7",
  duration_minutes: 45,
  max_violations_allowed: 3,
  total_questions_to_pick: 20,
  distribution: {
    single_choice: 16,
    true_false: 4
  },
  access_pin: "",
  teacher_password: "admin2026",
  variants_count: 12,
  base_code: 101,
  session_salt: 2026
};
