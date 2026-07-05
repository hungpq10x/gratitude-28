export interface ProgramDay {
  day: number;
  title: string;
  description: string;
  morningPrompt: string;
}

// Nội dung 28 ngày do đội ngũ tự biên soạn bằng tiếng Việt,
// xoay quanh các chủ đề biết ơn phổ quát. Không trích dẫn sách nào.
export const PROGRAM: ProgramDay[] = [
  {
    day: 1,
    title: 'Khởi đầu hành trình',
    description:
      'Hôm nay bạn bắt đầu 28 ngày nuôi dưỡng lòng biết ơn. Đừng vội tìm điều gì to tát — chỉ cần nhìn quanh cuộc sống hiện tại và nhận ra những gì đang ổn. Một khởi đầu nhẹ nhàng là đủ.',
    morningPrompt:
      'Hãy viết ra 10 điều bất kỳ trong cuộc sống khiến bạn thấy may mắn ngay lúc này.',
  },
  {
    day: 2,
    title: 'Sức khỏe của bạn',
    description:
      'Sức khỏe thường chỉ được chú ý khi nó trục trặc. Hôm nay, hãy để ý những gì cơ thể và tinh thần bạn vẫn đang làm tốt: một hơi thở sâu, một buổi sáng tỉnh dậy không đau ốm.',
    morningPrompt:
      'Hãy nghĩ về những điều cơ thể và tinh thần bạn đang làm được mỗi ngày mà bạn ít khi để ý.',
  },
  {
    day: 3,
    title: 'Gia đình',
    description:
      'Gia đình là những người gắn với ta lâu nhất, kể cả khi không hoàn hảo. Hôm nay hãy nhớ đến từng người thân và một điều cụ thể họ đã làm cho bạn, dù nhỏ đến đâu.',
    morningPrompt:
      'Hãy viết về những người thân trong gia đình và điều cụ thể mỗi người đã mang lại cho bạn.',
  },
  {
    day: 4,
    title: 'Tiền bạc và sự đủ đầy',
    description:
      'Dễ tập trung vào những gì còn thiếu, nhưng bạn đã và đang được chu cấp theo nhiều cách: bữa ăn, chỗ ở, những lần được giúp đỡ đúng lúc. Hôm nay hãy nhìn vào phần "đang có".',
    morningPrompt:
      'Hãy nhớ lại những lần tiền bạc đến với bạn đúng lúc, và những gì nó đã giúp bạn trang trải.',
  },
  {
    day: 5,
    title: 'Công việc',
    description:
      'Công việc — dù đang thuận lợi hay vất vả — cho bạn thu nhập, kỹ năng và những mối quan hệ. Hôm nay hãy tìm những điểm sáng trong công việc hiện tại hoặc những cơ hội bạn từng có.',
    morningPrompt:
      'Hãy viết về những điều công việc đã mang lại cho bạn: kỹ năng, con người, cơ hội, thu nhập.',
  },
  {
    day: 6,
    title: 'Bạn bè và những mối quan hệ',
    description:
      'Một người bạn hiểu mình là tài sản quý. Hôm nay hãy nghĩ đến những người bạn cũ và mới, những người từng lắng nghe, giúp đỡ hay đơn giản là ở cạnh bạn lúc cần.',
    morningPrompt:
      'Hãy nhớ đến những người bạn quan trọng và một kỷ niệm khiến bạn quý họ.',
  },
  {
    day: 7,
    title: 'Cơ thể của bạn',
    description:
      'Đôi mắt để nhìn, đôi chân để đi, đôi tay để làm việc — cơ thể phục vụ bạn không ngừng nghỉ. Hôm nay hãy cảm ơn từng bộ phận thay vì chê trách những điểm chưa ưng ý.',
    morningPrompt:
      'Hãy cảm ơn từng bộ phận trên cơ thể và điều nó giúp bạn làm được mỗi ngày.',
  },
  {
    day: 8,
    title: 'Thức ăn và nước uống',
    description:
      'Mỗi bữa ăn là kết quả của rất nhiều người: người trồng, người chở, người nấu. Hôm nay, trước khi ăn hay uống, hãy dừng lại một giây để nhận ra điều đó.',
    morningPrompt:
      'Hãy viết về những món ăn, thức uống bạn yêu thích và những gì chúng nuôi dưỡng trong bạn.',
  },
  {
    day: 9,
    title: 'Giấc ngủ và sự nghỉ ngơi',
    description:
      'Được ngủ một giấc yên trong chăn ấm là điều không phải ai cũng có. Hôm nay hãy trân trọng chiếc giường, khoảnh khắc được nghỉ, và cả những giấc ngủ đã phục hồi bạn.',
    morningPrompt:
      'Hãy nghĩ về những giấc ngủ ngon và các khoảnh khắc nghỉ ngơi đã giúp bạn hồi sức.',
  },
  {
    day: 10,
    title: 'Thiên nhiên quanh ta',
    description:
      'Nắng sớm, cơn mưa, tán cây bên đường — thiên nhiên vẫn âm thầm nuôi sống chúng ta mỗi ngày. Hôm nay hãy bước ra ngoài, hoặc nhìn qua cửa sổ, và để ý một điều đẹp.',
    morningPrompt:
      'Hãy viết về những điều trong thiên nhiên khiến bạn dễ chịu: bầu trời, cây cối, không khí, mưa nắng.',
  },
  {
    day: 11,
    title: 'Những điều nhỏ bé',
    description:
      'Ly cà phê nóng, tin nhắn hỏi thăm, chỗ ngồi trống trên xe buýt — hạnh phúc thường trốn trong những điều rất nhỏ. Hôm nay hãy săn tìm chúng.',
    morningPrompt:
      'Hãy liệt kê những niềm vui nhỏ trong 24 giờ qua mà bình thường bạn sẽ bỏ qua.',
  },
  {
    day: 12,
    title: 'Mái ấm của bạn',
    description:
      'Nơi bạn ở — dù rộng hay hẹp — che mưa nắng, giữ những đồ vật thân quen và là chốn để trở về. Hôm nay hãy đi một vòng quanh nhà và nhìn nó bằng con mắt biết ơn.',
    morningPrompt:
      'Hãy viết về ngôi nhà của bạn và những góc, đồ vật, tiện nghi khiến bạn thấy an toàn, dễ chịu.',
  },
  {
    day: 13,
    title: 'Tri thức và việc học',
    description:
      'Biết đọc, biết viết, biết dùng điện thoại bạn đang cầm — tất cả đều nhờ ai đó đã dạy bạn. Hôm nay hãy nhớ đến những người thầy, cuốn sách và bài học đã mở mang cho bạn.',
    morningPrompt:
      'Hãy nhớ về những người, cuốn sách hay trải nghiệm đã dạy bạn điều quan trọng.',
  },
  {
    day: 14,
    title: 'Tha thứ và buông nhẹ',
    description:
      'Mang theo oán giận cũng như xách một túi đá đi khắp nơi. Hôm nay, hãy thử tìm một điều đáng ghi nhận ở người từng làm bạn tổn thương — không phải để quên chuyện cũ, mà để bạn nhẹ hơn.',
    morningPrompt:
      'Hãy nghĩ về một người hoặc chuyện không vui, và tìm những điều bạn vẫn có thể ghi nhận từ đó.',
  },
  {
    day: 15,
    title: 'Chính bạn',
    description:
      'Bạn đã đi được nửa hành trình. Người đưa bạn tới đây chính là bạn: những cố gắng, những lần đứng dậy, những phẩm chất riêng. Hôm nay hãy dành lòng biết ơn cho chính mình.',
    morningPrompt:
      'Hãy viết về những điểm mạnh, nỗ lực và quyết định đúng đắn của chính bạn.',
  },
  {
    day: 16,
    title: 'Quê hương và nơi mình sống',
    description:
      'Con đường quen, quán ăn góc phố, giọng nói địa phương — nơi ta sống cho ta cảm giác thuộc về. Hôm nay hãy nghĩ về vùng đất đã nuôi bạn lớn và nơi bạn đang gắn bó.',
    morningPrompt:
      'Hãy viết về quê hương hoặc thành phố bạn đang sống và những gì nơi đó cho bạn.',
  },
  {
    day: 17,
    title: 'Lòng tốt của người lạ',
    description:
      'Người giữ cửa thang máy, bác tài chờ thêm vài giây, người chỉ đường tận tình — ta vẫn nhận lòng tốt từ những người không quen mỗi ngày. Hôm nay hãy để ý và ghi nhận họ.',
    morningPrompt:
      'Hãy nhớ lại những lần người lạ giúp đỡ bạn, dù chỉ là một hành động rất nhỏ.',
  },
  {
    day: 18,
    title: 'Tiện nghi hiện đại',
    description:
      'Nước sạch chảy từ vòi, đèn sáng khi bật công tắc, tin nhắn đến người thân trong một giây. Những tiện nghi này là mơ ước của bao thế hệ trước. Hôm nay hãy dùng chúng với lòng trân trọng.',
    morningPrompt:
      'Hãy liệt kê những tiện nghi bạn dùng hằng ngày và cuộc sống sẽ khác thế nào nếu thiếu chúng.',
  },
  {
    day: 19,
    title: 'Âm nhạc, nghệ thuật và cái đẹp',
    description:
      'Một bản nhạc đúng tâm trạng, một bộ phim hay, một bức ảnh đẹp — nghệ thuật khiến cuộc sống giàu có hơn phần vật chất. Hôm nay hãy nhớ những tác phẩm đã chạm đến bạn.',
    morningPrompt:
      'Hãy viết về những bài hát, bộ phim, cuốn truyện hay cái đẹp từng làm bạn rung động.',
  },
  {
    day: 20,
    title: 'Bài học từ thử thách',
    description:
      'Những giai đoạn khó khăn thường là nơi ta trưởng thành nhanh nhất. Hôm nay hãy nhìn lại một thử thách đã qua và tìm những gì nó để lại cho bạn: sức bền, sự thấu hiểu, hướng đi mới.',
    morningPrompt:
      'Hãy nghĩ về những khó khăn đã qua và điều quý giá mỗi lần vấp ngã dạy cho bạn.',
  },
  {
    day: 21,
    title: 'Hiện tại này',
    description:
      'Quá khứ đã khép, tương lai chưa tới — thứ ta thật sự có là hôm nay. Ba tuần đã trôi qua trong hành trình; hôm nay hãy biết ơn chính khoảnh khắc bạn đang sống.',
    morningPrompt:
      'Hãy viết về những gì đang hiện diện quanh bạn ngay sáng nay khiến bạn thấy đủ.',
  },
  {
    day: 22,
    title: 'Biết ơn trước: sức khỏe mong muốn',
    description:
      'Lòng biết ơn không chỉ dành cho những gì đã có, mà còn có thể gửi trước cho điều ta hướng tới. Hôm nay hãy hình dung trạng thái khỏe mạnh, tràn năng lượng mà bạn mong muốn — và cảm ơn như thể nó đang đến.',
    morningPrompt:
      'Hãy viết lời cảm ơn cho sức khỏe và năng lượng mà bạn đang vun đắp mỗi ngày.',
  },
  {
    day: 23,
    title: 'Biết ơn trước: mục tiêu của bạn',
    description:
      'Hãy nghĩ về những mục tiêu bạn đang theo đuổi trong công việc và cuộc sống. Viết lời cảm ơn trước cho chúng giúp bạn nhìn rõ đích đến và tin vào con đường mình đi.',
    morningPrompt:
      'Hãy viết lời cảm ơn cho những mục tiêu bạn đang tiến tới, như thể chúng đang dần thành hình.',
  },
  {
    day: 24,
    title: 'Năm giác quan',
    description:
      'Nhìn, nghe, chạm, nếm, ngửi — năm cánh cửa cho ta trải nghiệm cả thế giới. Hôm nay hãy dùng từng giác quan một cách có chủ đích và cảm ơn từng món quà đó.',
    morningPrompt:
      'Hãy viết về những trải nghiệm đẹp mà mỗi giác quan mang lại cho bạn.',
  },
  {
    day: 25,
    title: 'Tình yêu thương quanh bạn',
    description:
      'Yêu thương có mặt trong bữa cơm mẹ nấu, lời động viên của đồng nghiệp, cái ôm của con trẻ. Hôm nay hãy để ý mọi hình dạng của yêu thương đang bao quanh bạn.',
    morningPrompt:
      'Hãy nhớ những khoảnh khắc gần đây bạn cảm nhận được sự quan tâm, yêu thương từ người khác.',
  },
  {
    day: 26,
    title: 'Những ký ức đẹp',
    description:
      'Ký ức đẹp là kho báu không ai lấy đi được: một chuyến đi, một mùa hè cũ, một buổi tối cười nghiêng ngả. Hôm nay hãy mở kho báu ấy ra và sống lại vài khoảnh khắc.',
    morningPrompt:
      'Hãy viết về những kỷ niệm hạnh phúc mà mỗi lần nhớ lại bạn vẫn thấy ấm áp.',
  },
  {
    day: 27,
    title: 'Lan tỏa lòng biết ơn',
    description:
      'Lòng biết ơn trọn vẹn nhất khi được nói ra. Hôm nay, ngoài việc viết, hãy chọn ít nhất một người và nói hoặc nhắn cho họ lời cảm ơn cụ thể của bạn.',
    morningPrompt:
      'Hãy viết về những người bạn muốn gửi lời cảm ơn hôm nay và điều bạn muốn nói với họ.',
  },
  {
    day: 28,
    title: 'Nhìn lại hành trình',
    description:
      'Bạn đã đi trọn 28 ngày. Hôm nay hãy đọc lại nhật ký, nhìn xem góc nhìn của mình đã đổi khác ra sao, và cảm ơn chính hành trình này. Lòng biết ơn giờ đây có thể trở thành thói quen mỗi ngày của bạn.',
    morningPrompt:
      'Hãy viết về những thay đổi bạn nhận thấy ở bản thân sau 28 ngày thực hành biết ơn.',
  },
];
