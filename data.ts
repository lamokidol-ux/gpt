export type Subject = 'Toán' | 'Vật lí' | 'Hóa học';
export const subjects: {name:Subject;short:string;color:string;desc:string;chapters:string[]}[] = [
 {name:'Toán',short:'TOÁN',color:'#5b9cff',desc:'Tư duy định lượng, hàm số và hình học.',chapters:['Hàm số và đạo hàm','Nguyên hàm – Tích phân','Mũ và Logarit','Vectơ và tọa độ trong không gian','Xác suất và thống kê']},
 {name:'Vật lí',short:'VẬT LÍ',color:'#27c6a5',desc:'Hiểu bản chất hiện tượng và mô hình vật lí.',chapters:['Dao động điều hòa','Sóng cơ và sóng âm','Điện trường và dòng điện','Từ trường và cảm ứng điện từ','Vật lí nhiệt và khí lí tưởng']},
 {name:'Hóa học',short:'HÓA HỌC',color:'#b28cff',desc:'Cấu tạo chất, phản ứng và sự biến đổi hóa học.',chapters:['Cân bằng hóa học','Điện hóa học','Đại cương kim loại','Ester – Lipid – Carbohydrate','Amino acid – Peptide – Protein']}
];
export const lessons = [
 {id:'t1',subject:'Toán' as Subject,title:'Ý nghĩa của đạo hàm',level:'Nền tảng',summary:'Đạo hàm mô tả tốc độ biến thiên tức thời của hàm số tại một điểm.',body:['Đạo hàm tại x₀ là giới hạn của tỉ số giữa độ biến thiên của hàm số và độ biến thiên của biến số khi độ biến thiên tiến về 0.','Về hình học, f’(x₀) là hệ số góc của tiếp tuyến đồ thị y = f(x) tại điểm có hoành độ x₀.','Nếu f’(x) > 0 trên một khoảng thì hàm số đồng biến trên khoảng đó; nếu f’(x) < 0 thì hàm số nghịch biến.'],formula:"f’(x₀) = lim[h→0] (f(x₀+h) − f(x₀))/h"},
 {id:'l1',subject:'Vật lí' as Subject,title:'Định luật Ôm cho đoạn mạch',level:'Nền tảng',summary:'Cường độ dòng điện qua điện trở tỉ lệ thuận với hiệu điện thế và tỉ lệ nghịch với điện trở.',body:['Với điện trở thuần R không đổi, khi hiệu điện thế U tăng thì cường độ dòng điện I tăng tương ứng.','Công thức áp dụng cho đoạn mạch có điện trở thuần: I = U/R.','Đơn vị: I tính bằng ampe (A), U bằng vôn (V), R bằng ôm (Ω).'],formula:'I = U/R'},
 {id:'h1',subject:'Hóa học' as Subject,title:'Số oxi hóa và phản ứng oxi hóa – khử',level:'Nền tảng',summary:'Phản ứng oxi hóa – khử có sự thay đổi số oxi hóa của một hay nhiều nguyên tố.',body:['Quá trình oxi hóa là quá trình nhường electron; số oxi hóa tăng.','Quá trình khử là quá trình nhận electron; số oxi hóa giảm.','Trong phản ứng oxi hóa – khử, tổng số electron chất khử nhường bằng tổng số electron chất oxi hóa nhận.'],formula:'Chất khử → nhường e⁻ ; Chất oxi hóa → nhận e⁻'}
];
export const questions = [
 {id:1,subject:'Toán' as Subject,topic:'Đạo hàm',level:'Cơ bản',q:'Đạo hàm của hàm số f(x) = x² tại x = 3 bằng bao nhiêu?',options:['3','6','9','12'],answer:1,explain:'Ta có f’(x) = 2x, nên f’(3) = 2·3 = 6.'},
 {id:2,subject:'Vật lí' as Subject,topic:'Định luật Ôm',level:'Cơ bản',q:'Điện trở R = 6 Ω mắc vào hiệu điện thế 12 V. Cường độ dòng điện là bao nhiêu?',options:['0,5 A','2 A','6 A','72 A'],answer:1,explain:'Áp dụng I = U/R = 12/6 = 2 A.'},
 {id:3,subject:'Hóa học' as Subject,topic:'Oxi hóa – khử',level:'Cơ bản',q:'Trong quá trình Fe²⁺ → Fe³⁺ + e⁻, ion Fe²⁺ đã xảy ra quá trình nào?',options:['Quá trình khử','Quá trình oxi hóa','Không thay đổi số oxi hóa','Phản ứng axit–bazơ'],answer:1,explain:'Fe²⁺ nhường 1 electron, số oxi hóa tăng từ +2 lên +3 nên là quá trình oxi hóa.'},
 {id:4,subject:'Toán' as Subject,topic:'Hàm số',level:'Vận dụng',q:'Hàm số y = x³ có đạo hàm là biểu thức nào?',options:['x²','2x','3x²','3x'],answer:2,explain:'Dùng quy tắc đạo hàm lũy thừa: (xⁿ)’ = n·xⁿ⁻¹. Do đó (x³)’ = 3x².'},
 {id:5,subject:'Vật lí' as Subject,topic:'Công suất điện',level:'Cơ bản',q:'Công thức tính công suất điện của đoạn mạch là gì?',options:['P = UI','P = U/I','P = I/R','P = R/U'],answer:0,explain:'Công suất điện P = UI, trong đó U là hiệu điện thế và I là cường độ dòng điện.'},
 {id:6,subject:'Hóa học' as Subject,topic:'Điện hóa',level:'Cơ bản',q:'Trong pin điện hóa đang hoạt động, quá trình oxi hóa xảy ra tại điện cực nào?',options:['Cathode','Anode','Cả hai điện cực như nhau','Không có điện cực'],answer:1,explain:'Trong pin điện hóa (pin Galvani), anode là nơi xảy ra oxi hóa; cathode là nơi xảy ra khử.'}
];
export const formulas = [
 {s:'Toán',name:'Đạo hàm lũy thừa',f:"(xⁿ)’ = n·xⁿ⁻¹",note:'Với n là số thực và biểu thức xác định.'},
 {s:'Toán',name:'Phương trình tiếp tuyến',f:'y = f’(x₀)(x − x₀) + f(x₀)',note:'Tiếp tuyến đồ thị tại điểm có hoành độ x₀.'},
 {s:'Vật lí',name:'Định luật Ôm',f:'I = U/R',note:'Đoạn mạch chỉ có điện trở thuần.'},
 {s:'Vật lí',name:'Công suất điện',f:'P = UI = I²R = U²/R',note:'Các biểu thức tương đương với điện trở thuần.'},
 {s:'Hóa học',name:'Bảo toàn khối lượng',f:'m(chất tham gia) = m(sản phẩm)',note:'Áp dụng cho hệ phản ứng kín, xét đầy đủ các chất.'},
 {s:'Hóa học',name:'Liên hệ số mol – nồng độ mol',f:'Cₘ = n/V',note:'V tính bằng lít (L).'}
];