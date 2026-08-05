import { CourseUnit } from '../types';

export const JAPANESE_COURSE_CURRICULUM: CourseUnit[] = [
  {
    id: 'unit_1',
    unitNumber: 1,
    level: 'N5 Cơ bản',
    titleVi: 'Lời chào hỏi & Giới thiệu bản thân',
    titleJp: 'あいさつと自己紹介 (Aisatsu & Jikoshoukai)',
    descriptionVi: 'Học cách chào hỏi các buổi trong ngày, cảm ơn, xin lỗi và tự giới thiệu tên, quốc tịch cơ bản.',
    iconName: 'Sparkles',
    colorTheme: 'from-rose-500 to-pink-500',
    lessons: [
      {
        id: 'u1_l1',
        titleVi: 'Bài 1: Lời chào các buổi trong ngày',
        titleJp: '毎日のあいさつ',
        descriptionVi: 'Chào buổi sáng, buổi chiều, chào tạm biệt và cảm ơn trong tiếng Nhật.',
        xpReward: 25,
        estimatedMinutes: 5,
        vocabulary: [
          { jp: 'おはようございます', romaji: 'ohayou gozaimasu', vi: 'Chào buổi sáng (lịch sự)' },
          { jp: 'こんにちは', romaji: 'konnichiwa', vi: 'Chào buổi trưa / chiều' },
          { jp: 'こんばんは', romaji: 'konbanwa', vi: 'Chào buổi tối' },
          { jp: 'ありがとうございます', romaji: 'arigatou gozaimasu', vi: 'Xin cảm ơn rất nhiều' },
          { jp: 'さようなら', romaji: 'sayounara', vi: 'Tạm biệt' },
          { jp: 'すみません', romaji: 'sumimasen', vi: 'Xin lỗi / Xin làm phiền' }
        ],
        grammarNote: {
          title: 'Văn hóa chào hỏi Nhật Bản (Aisatsu)',
          points: [
            {
              title: 'Lịch sự với Gozaimasu',
              explanation: 'Thêm ございます (gozaimasu) vào sau おはよう hoặc ありがとう để thể hiện sự trang trọng, lễ phép với người lớn tuổi hoặc cấp trên.',
              exampleJp: 'おはようございます！',
              exampleRomaji: 'Ohayou gozaimasu!',
              exampleVi: 'Chào buổi sáng ạ!'
            },
            {
              title: 'Âm đọc は trong こんにちは / こんばんは',
              explanation: 'Chữ は ở cuối hai câu này là trợ từ lịch sử nên được phát âm là "wa" thay vì "ha".',
              exampleJp: 'こんにちは',
              exampleRomaji: 'Konnichiwa',
              exampleVi: 'Xin chào (buổi ngày)'
            }
          ]
        },
        exercises: [
          {
            id: 'ex_1_1',
            type: 'multiple_choice',
            promptVi: 'Khi gặp thầy cô vào 8 giờ sáng, câu chào lịch sự chuẩn mực là gì?',
            options: ['おはようございます', 'こんばんは', 'さようなら', 'おやすみなさい'],
            correctAnswer: 'おはようございます',
            audioText: 'おはようございます',
            explanation: 'おはようございます là lời chào trang trọng dùng vào buổi sáng.'
          },
          {
            id: 'ex_1_2',
            type: 'word_match',
            promptVi: 'Nối các cặp từ chào hỏi tiếng Nhật với nghĩa tiếng Việt tương ứng:',
            correctAnswer: '',
            pairs: [
              { id: 'p1', jp: 'こんにちは', romaji: 'konnichiwa', vi: 'Chào buổi chiều' },
              { id: 'p2', jp: 'ありがとうございます', romaji: 'arigatou gozaimasu', vi: 'Cảm ơn bạn' },
              { id: 'p3', jp: 'すみません', romaji: 'sumimasen', vi: 'Xin lỗi / làm phiền' },
              { id: 'p4', jp: 'こんばんは', romaji: 'konbanwa', vi: 'Chào buổi tối' }
            ]
          },
          {
            id: 'ex_1_3',
            type: 'listening',
            promptVi: 'Lắng nghe phát âm và chọn nghĩa tiếng Việt chính xác:',
            audioText: 'ありがとうございます',
            options: ['Xin cảm ơn rất nhiều', 'Chào buổi sáng', 'Tạm biệt', 'Chúc ngủ ngon'],
            correctAnswer: 'Xin cảm ơn rất nhiều',
            hint: 'Nghe kỹ cụm từ kết thúc bằng "gozaimasu"'
          },
          {
            id: 'ex_1_4',
            type: 'sentence_builder',
            promptVi: 'Sắp xếp các từ để tạo thành câu chào: "Chào buổi sáng (lịch sự)"',
            correctAnswer: ['おはよう', 'ございます'],
            options: ['ございます', 'おはよう', 'こんにちは', 'です'],
            audioText: 'おはようございます'
          }
        ]
      },
      {
        id: 'u1_l2',
        titleVi: 'Bài 2: Tự giới thiệu bản thân (Jikoshoukai)',
        titleJp: '自己紹介 (Jikoshoukai)',
        descriptionVi: 'Mẫu câu N1 は N2 です (Tôi là...). Giới thiệu tên, quốc tịch và nghề nghiệp.',
        xpReward: 30,
        estimatedMinutes: 7,
        vocabulary: [
          { jp: 'わたし', romaji: 'watashi', vi: 'Tôi', kanji: '私' },
          { jp: 'はじめまして', romaji: 'hajimemashite', vi: 'Rất vui được gặp bạn lần đầu' },
          { jp: 'どうぞよろしくおねがいします', romaji: 'douzo yoroshiku onegaishimasu', vi: 'Rất mong nhận được sự giúp đỡ' },
          { jp: 'ベトナムじん', romaji: 'betonamujin', vi: 'Người Việt Nam' },
          { jp: 'がくせい', romaji: 'gakusei', vi: 'Học sinh / sinh viên', kanji: '学生' },
          { jp: 'にほんご', romaji: 'nihongo', vi: 'Tiếng Nhật', kanji: '日本語' }
        ],
        grammarNote: {
          title: 'Cấu trúc cơ bản: N1 は N2 です',
          points: [
            {
              title: 'Trợ từ は (wa)',
              explanation: 'Đứng sau chủ ngữ để xác định chủ đề được nói đến trong câu. Viết là は nhưng đọc là "wa".',
              exampleJp: 'わたしは がくせいです。',
              exampleRomaji: 'Watashi wa gakusei desu.',
              exampleVi: 'Tôi là học sinh.'
            },
            {
              title: 'Đuôi câu です (desu)',
              explanation: 'Dùng ở cuối câu khẳng định danh từ/tính từ, mang ý nghĩa lịch sự tương đương "thì / là / ở".',
              exampleJp: 'わたしは ベトナムじんです。',
              exampleRomaji: 'Watashi wa betonamujin desu.',
              exampleVi: 'Tôi là người Việt Nam.'
            }
          ]
        },
        exercises: [
          {
            id: 'ex_1_2_1',
            type: 'sentence_builder',
            promptVi: 'Sắp xếp các từ thành câu: "Tôi là học sinh."',
            correctAnswer: ['わたし', 'は', 'がくせい', 'です'],
            options: ['わたし', 'です', 'は', 'がくせい', 'じゃありません'],
            audioText: 'わたしはがくせいです'
          },
          {
            id: 'ex_1_2_2',
            type: 'fill_blank',
            promptVi: 'Điền trợ từ thích hợp vào chỗ trống:',
            promptJp: 'わたし [ ? ] ベトナムじんです。',
            promptRomaji: 'Watashi [ ? ] betonamujin desu.',
            options: ['は', 'が', 'を', 'に'],
            correctAnswer: 'は',
            audioText: 'わたしはベトナムじんです',
            explanation: 'Trợ từ は (đọc wa) dùng để đánh dấu chủ ngữ trong câu.'
          },
          {
            id: 'ex_1_2_3',
            type: 'dialogue',
            promptVi: 'Đọc và lắng nghe đoạn hội thoại giới thiệu bản thân:',
            dialogueLines: [
              { speaker: 'Minh', jp: 'はじめまして。わたしは ミンです。', romaji: 'Hajimemashite. Watashi wa Min desu.', vi: 'Xin chào lần đầu gặp mặt. Tôi tên là Minh.' },
              { speaker: 'Minh', jp: 'ベトナムじんです。どうぞよろしくおねがいします。', romaji: 'Betonamujin desu. Douzo yoroshiku onegaishimasu.', vi: 'Tôi là người Việt Nam. Rất mong được giúp đỡ.' },
              { speaker: 'Tanaka', jp: 'はじめまして。たなかです。よろしくおねがいします。', romaji: 'Hajimemashite. Tanaka desu. Yoroshiku onegaishimasu.', vi: 'Rất vui được gặp bạn. Tôi là Tanaka. Rất mong được giúp đỡ.' }
            ],
            correctAnswer: 'Hoàn thành'
          }
        ]
      }
    ]
  },
  {
    id: 'unit_2',
    unitNumber: 2,
    level: 'N5 Cơ bản',
    titleVi: 'Đồ vật xung quanh & Đại từ chỉ định',
    titleJp: 'これ・それ・あれ・どれ (Kore, Sore, Are, Dore)',
    descriptionVi: 'Chỉ định đồ vật gần mình, gần người nghe và ở xa cả hai người. Hỏi giá tiền và sở hữu.',
    iconName: 'Package',
    colorTheme: 'from-amber-500 to-orange-500',
    lessons: [
      {
        id: 'u2_l1',
        titleVi: 'Bài 1: Cái này, cái đó, cái kia (Kore / Sore / Are)',
        titleJp: '物の名前と指示代名詞',
        descriptionVi: 'Học cách chỉ đồ vật: Kore (gần mình), Sore (gần bạn), Are (ở đằng xa).',
        xpReward: 30,
        estimatedMinutes: 6,
        vocabulary: [
          { jp: 'これ', romaji: 'kore', vi: 'Cái này (gần người nói)' },
          { jp: 'それ', romaji: 'sore', vi: 'Cái đó (gần người nghe)' },
          { jp: 'あれ', romaji: 'are', vi: 'Cái kia (xa cả hai)' },
          { jp: 'どれ', romaji: 'dore', vi: 'Cái nào? (từ để hỏi)' },
          { jp: 'ほん', romaji: 'hon', vi: 'Quyển sách', kanji: '本' },
          { jp: 'ペン', romaji: 'pen', vi: 'Cây bút' },
          { jp: 'とけい', romaji: 'tokei', vi: 'Đồng hồ', kanji: '時計' },
          { jp: 'かさ', romaji: 'kasa', vi: 'Cái ô / dù', kanji: '傘' }
        ],
        grammarNote: {
          title: 'Quy tắc vị trí Ko - So - A - Do (こ・そ・あ・ど)',
          points: [
            {
              title: 'Vị trí tương quan',
              explanation: 'これ (gần tôi), それ (gần bạn), あれ (xa cả 2 chúng ta), どれ (cái nào giữa nhiều món).',
              exampleJp: 'これは ほんです。',
              exampleRomaji: 'Kore wa hon desu.',
              exampleVi: 'Đây là quyển sách.'
            },
            {
              title: 'Câu hỏi xác nhận: ...ですか',
              explanation: 'Thêm trợ từ か vào cuối câu để tạo thành câu hỏi, không cần đổi trật tự từ.',
              exampleJp: 'これは なんですか。',
              exampleRomaji: 'Kore wa nan desu ka.',
              exampleVi: 'Cái này là cái gì thế?'
            }
          ]
        },
        exercises: [
          {
            id: 'ex_2_1',
            type: 'multiple_choice',
            promptVi: 'Đồ vật đang ở ngay cạnh người bạn đang nói chuyện, bạn muốn hỏi "Đó là cái gì?", bạn dùng từ nào?',
            options: ['それ', 'これ', 'あれ', 'どれ'],
            correctAnswer: 'それ',
            audioText: 'それはなんですか',
            explanation: 'それ dùng để chỉ đồ vật ở gần người nghe đối diện.'
          },
          {
            id: 'ex_2_2',
            type: 'sentence_builder',
            promptVi: 'Sắp xếp các từ thành câu: "Cái này là quyển sách của tôi."',
            correctAnswer: ['これ', 'は', 'わたし', 'の', 'ほん', 'です'],
            options: ['これ', 'ほん', 'は', 'の', 'です', 'わたし', 'それ'],
            audioText: 'これはわたしのほんです'
          },
          {
            id: 'ex_2_3',
            type: 'word_match',
            promptVi: 'Nối từ chỉ đồ vật với nghĩa tiếng Việt:',
            correctAnswer: '',
            pairs: [
              { id: 'p2_1', jp: 'ほん', romaji: 'hon', vi: 'Quyển sách' },
              { id: 'p2_2', jp: 'とけい', romaji: 'tokei', vi: 'Đồng hồ' },
              { id: 'p2_3', jp: 'かさ', romaji: 'kasa', vi: 'Cái ô' },
              { id: 'p2_4', jp: 'ペン', romaji: 'pen', vi: 'Cây bút' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'unit_3',
    unitNumber: 3,
    level: 'N5 Cơ bản',
    titleVi: 'Nơi chốn & Mua sắm tại Nhật Bản',
    titleJp: '場所とお買い物 (Basho to Okaimono)',
    descriptionVi: 'Hỏi đường, hỏi vị trí quầy hàng, hỏi giá tiền (Ikura) và số đếm tiền Yên (En).',
    iconName: 'ShoppingBag',
    colorTheme: 'from-emerald-500 to-teal-500',
    lessons: [
      {
        id: 'u3_l1',
        titleVi: 'Bài 1: Vị trí nơi chốn (Koko / Soko / Asoko)',
        titleJp: 'ここは どこですか',
        descriptionVi: 'Cách nói ở đây, ở đó, ở đằng kia, nhà vệ sinh, nhà ga, cửa hàng tiện lợi.',
        xpReward: 35,
        estimatedMinutes: 6,
        vocabulary: [
          { jp: 'ここ', romaji: 'koko', vi: 'Ở đây' },
          { jp: 'そこ', romaji: 'soko', vi: 'Ở đó' },
          { jp: 'あそこ', romaji: 'asoko', vi: 'Ở đằng kia' },
          { jp: 'どこ', romaji: 'doko', vi: 'Ở đâu?' },
          { jp: 'トイレ', romaji: 'toire', vi: 'Nhà vệ sinh' },
          { jp: 'えき', romaji: 'eki', vi: 'Nhà ga', kanji: '駅' },
          { jp: 'コンビニ', romaji: 'konbini', vi: 'Cửa hàng tiện lợi' },
          { jp: 'いくら', romaji: 'ikura', vi: 'Bao nhiêu tiền?' },
          { jp: 'えん', romaji: 'en', vi: 'Tiền Yên Nhật (¥)', kanji: '円' }
        ],
        grammarNote: {
          title: 'Mẫu câu hỏi vị trí & giá cả',
          points: [
            {
              title: 'Hỏi địa điểm: N は どこですか',
              explanation: 'Dùng khi muốn tìm nhà vệ sinh, ga tàu hoặc cửa hàng tiện lợi.',
              exampleJp: 'トイレは どこですか。',
              exampleRomaji: 'Toire wa doko desu ka.',
              exampleVi: 'Nhà vệ sinh ở đâu vậy ạ?'
            },
            {
              title: 'Hỏi giá tiền: これは いくらですか',
              explanation: 'Dùng khi đi mua sắm, trả lời bằng [Số tiền] + えんです (en desu).',
              exampleJp: 'これは ひゃくえんです。',
              exampleRomaji: 'Kore wa hyaku en desu.',
              exampleVi: 'Cái này là 100 Yên.'
            }
          ]
        },
        exercises: [
          {
            id: 'ex_3_1',
            type: 'multiple_choice',
            promptVi: 'Bạn muốn hỏi người bán hàng "Cái này bao nhiêu tiền?", bạn nói câu nào?',
            options: ['これは いくらですか', 'ここは どこですか', 'だれですか', 'なんじですか'],
            correctAnswer: 'これは いくらですか',
            audioText: 'これはいくらですか',
            explanation: 'いくら (ikura) là từ để hỏi về giá tiền.'
          },
          {
            id: 'ex_3_2',
            type: 'sentence_builder',
            promptVi: 'Sắp xếp câu: "Nhà ga ở đằng kia."',
            correctAnswer: ['えき', 'は', 'あそこ', 'です'],
            options: ['あそこ', 'です', 'えき', 'は', 'ここ'],
            audioText: 'えきはあそこです'
          },
          {
            id: 'ex_3_3',
            type: 'listening',
            promptVi: 'Lắng nghe phát âm và chọn đáp án:',
            audioText: 'トイレはどこですか',
            options: ['Nhà vệ sinh ở đâu vậy?', 'Đây là nhà ga', 'Cửa hàng bao nhiêu tiền?', 'Xin chào bạn'],
            correctAnswer: 'Nhà vệ sinh ở đâu vậy?'
          }
        ]
      }
    ]
  },
  {
    id: 'unit_4',
    unitNumber: 4,
    level: 'N5 Cơ bản',
    titleVi: 'Thời gian, Giờ giấc & Lịch trình thường ngày',
    titleJp: '時間と日常生活 (Jikan to Nichijouseikatsu)',
    descriptionVi: 'Cách nói mấy giờ (ji), mấy phút (pun), các ngày trong tuần và động từ thức dậy, đi ngủ.',
    iconName: 'Clock',
    colorTheme: 'from-cyan-500 to-blue-500',
    lessons: [
      {
        id: 'u4_l1',
        titleVi: 'Bài 1: Mấy giờ rồi? (Ima nanji desu ka)',
        titleJp: 'いま 何時ですか',
        descriptionVi: 'Nói giờ, phút và lịch sinh hoạt hàng ngày.',
        xpReward: 35,
        estimatedMinutes: 8,
        vocabulary: [
          { jp: 'いま', romaji: 'ima', vi: 'Bây giờ', kanji: '今' },
          { jp: 'なんじ', romaji: 'nanji', vi: 'Mấy giờ?', kanji: '何時' },
          { jp: 'じ', romaji: 'ji', vi: 'Giờ (ví dụ: 1 giờ = ichi-ji)', kanji: '時' },
          { jp: 'ふん / ぷん', romaji: 'fun / pun', vi: 'Phút', kanji: '分' },
          { jp: 'はん', romaji: 'han', vi: 'Rưỡi (30 phút)', kanji: '半' },
          { jp: 'おきます', romaji: 'okimasu', vi: 'Thức dậy', kanji: '起きます' },
          { jp: 'ねます', romaji: 'nemasu', vi: 'Đi ngủ', kanji: '寝ます' },
          { jp: 'はたらきます', romaji: 'hatarakimasu', vi: 'Làm việc', kanji: '働きます' }
        ],
        grammarNote: {
          title: 'Hỏi giờ và trợ từ thời gian に (ni)',
          points: [
            {
              title: 'Bây giờ là mấy giờ: いま なんじですか',
              explanation: 'Trả lời: [Số giờ] + じ + [Số phút] + ふん/ぷん + です。',
              exampleJp: 'いま しちじはんです。',
              exampleRomaji: 'Ima shichiji han desu.',
              exampleVi: 'Bây giờ là 7 giờ rưỡi.'
            },
            {
              title: 'Hành động vào lúc mấy giờ: [Thời gian có số] + に + Động từ',
              explanation: 'Trợ từ に đánh dấu mốc thời gian cụ thể thực hiện hành động.',
              exampleJp: 'わたしは 6じに おきます。',
              exampleRomaji: 'Watashi wa rokuji ni okimasu.',
              exampleVi: 'Tôi thức dậy vào lúc 6 giờ.'
            }
          ]
        },
        exercises: [
          {
            id: 'ex_4_1',
            type: 'fill_blank',
            promptVi: 'Chọn trợ từ thích hợp điền vào câu: "Tôi thức dậy lúc 7 giờ."',
            promptJp: 'わたしは 7じ [ ? ] おきます。',
            promptRomaji: 'Watashi wa shichiji [ ? ] okimasu.',
            options: ['に', 'を', 'で', 'は'],
            correctAnswer: 'に',
            audioText: 'わたしはしちじにおきます',
            explanation: 'Trợ từ に dùng để chỉ mốc thời gian cụ thể (có số giờ/ngày).'
          },
          {
            id: 'ex_4_2',
            type: 'sentence_builder',
            promptVi: 'Sắp xếp câu: "Bây giờ là 9 giờ."',
            correctAnswer: ['いま', 'は', 'くじ', 'です'],
            options: ['いま', 'くじ', 'です', 'は', 'なんじ'],
            audioText: 'いまはくじです'
          }
        ]
      }
    ]
  },
  {
    id: 'unit_5',
    unitNumber: 5,
    level: 'N5 Nâng cao',
    titleVi: 'Ẩm thực & Gọi món tại quán ăn Nhật Bản',
    titleJp: '日本料理とレストラン (Nihonryouri to Resutoran)',
    descriptionVi: 'Đặt bàn, gọi món với mẫu câu を ください (o kudasai), tính từ miêu tả món ăn ngon (oishii).',
    iconName: 'Utensils',
    colorTheme: 'from-amber-600 to-rose-600',
    lessons: [
      {
        id: 'u5_l1',
        titleVi: 'Bài 1: Gọi món tại quán ăn (Chuumon)',
        titleJp: 'レストランで注文する',
        descriptionVi: 'Cách xin thực đơn, gọi món ramen, sushi, nước ngọt và thanh toán tiền.',
        xpReward: 40,
        estimatedMinutes: 7,
        vocabulary: [
          { jp: 'メニュー', romaji: 'menyuu', vi: 'Thực đơn' },
          { jp: 'ラーメン', romaji: 'raamen', vi: 'Mì Ramen' },
          { jp: 'すし', romaji: 'sushi', vi: 'Món Sushi', kanji: '寿司' },
          { jp: 'おみず', romaji: 'omizu', vi: 'Nước lọc', kanji: 'お水' },
          { jp: 'おねがいします', romaji: 'onegaishimasu', vi: 'Làm ơn / vui lòng cho tôi' },
          { jp: 'おいしい', romaji: 'oishii', vi: 'Ngon miệng', kanji: '美味しい' },
          { jp: 'おかいけい', romaji: 'okaikei', vi: 'Tính tiền / hóa đơn', kanji: 'お会計' }
        ],
        grammarNote: {
          title: 'Mẫu câu gọi món: [Tên món] + を おねがいします / を ください',
          points: [
            {
              title: 'Gọi món lịch sự',
              explanation: 'Để xin menu hoặc gọi món, chỉ cần nói [Tên món] + を ください (o kudasai) hoặc を おねがいします (o onegaishimasu).',
              exampleJp: 'ラーメンを ひとつ おねがいします。',
              exampleRomaji: 'Raamen o hitotsu onegaishimasu.',
              exampleVi: 'Cho tôi một phần mì ramen nhé.'
            },
            {
              title: 'Xin tính tiền khi ăn xong',
              explanation: 'Vẫy tay nhẹ và nói: すみません、おかいけい おねがいします (Sumimasen, okaikei onegaishimasu).',
              exampleJp: 'おかいけい おねがいします。',
              exampleRomaji: 'Okaikei onegaishimasu.',
              exampleVi: 'Làm ơn cho tôi thanh toán.'
            }
          ]
        },
        exercises: [
          {
            id: 'ex_5_1',
            type: 'sentence_builder',
            promptVi: 'Sắp xếp câu gọi món: "Làm ơn cho tôi nước lọc."',
            correctAnswer: ['おみず', 'を', 'ください'],
            options: ['おみず', 'ください', 'を', 'は', 'たべます'],
            audioText: 'おみずをください'
          },
          {
            id: 'ex_5_2',
            type: 'dialogue',
            promptVi: 'Hội thoại gọi món tại tiệm mì Ramen:',
            dialogueLines: [
              { speaker: 'Bạn', jp: 'すみません、メニューを おねがいします。', romaji: 'Sumimasen, menyuu o onegaishimasu.', vi: 'Xin lỗi, làm ơn cho tôi xem thực đơn.' },
              { speaker: 'Nhân viên', jp: 'はい、どうぞ！', romaji: 'Hai, douzo!', vi: 'Vâng, xin mời quý khách!' },
              { speaker: 'Bạn', jp: 'ラーメンを ふたつ ください。', romaji: 'Raamen o futatsu kudasai.', vi: 'Cho tôi 2 tô mì ramen nhé.' },
              { speaker: 'Bạn', jp: 'とても おいしいです！', romaji: 'Totemo oishii desu!', vi: 'Mì ngon lắm ạ!' }
            ],
            correctAnswer: 'Hoàn thành'
          }
        ]
      }
    ]
  },
  {
    id: 'unit_6',
    unitNumber: 6,
    level: 'N4 Trung cấp',
    titleVi: 'Thể Te (て) - Nối câu & Nhờ vả lịch sự',
    titleJp: 'テ形と丁寧なお願い (Te-kei to Onegai)',
    descriptionVi: 'Cốt lõi ngữ pháp tiếng Nhật: Chia động từ thể Te, xin phép (Te-mo ii desu ka), nhờ vả (Te-kudasai).',
    iconName: 'Layers',
    colorTheme: 'from-purple-500 to-indigo-500',
    lessons: [
      {
        id: 'u6_l1',
        titleVi: 'Bài 1: Nhờ vả lịch sự với V-てください',
        titleJp: '〜てください',
        descriptionVi: 'Xin vui lòng hãy giúp đỡ, chờ một chút, nhắc lại một lần nữa.',
        xpReward: 50,
        estimatedMinutes: 9,
        vocabulary: [
          { jp: 'まってください', romaji: 'matte kudasai', vi: 'Xin vui lòng hãy đợi', kanji: '待ってください' },
          { jp: 'ちょっと', romaji: 'chotto', vi: 'Một chút, một lát' },
          { jp: 'もういちど', romaji: 'mou ichido', vi: 'Một lần nữa', kanji: 'もう一度' },
          { jp: 'いってください', romaji: 'itte kudasai', vi: 'Xin hãy nói', kanji: '言ってください' },
          { jp: 'みせてください', romaji: 'misete kudasai', vi: 'Xin hãy cho xem', kanji: '見せてください' },
          { jp: 'たすけてください', romaji: 'tasukete kudasai', vi: 'Hãy giúp tôi với!', kanji: '助けてください' }
        ],
        grammarNote: {
          title: 'Cấu trúc V-てください (Xin hãy làm...)',
          points: [
            {
              title: 'Cách dùng',
              explanation: 'Động từ thể て + ください dùng để đưa ra yêu cầu, nhờ vả một cách lịch sự, thân thiện.',
              exampleJp: 'ちょっと まってください。',
              exampleRomaji: 'Chotto matte kudasai.',
              exampleVi: 'Xin vui lòng chờ một chút ạ.'
            },
            {
              title: 'Khi muốn nghe lại câu vừa rồi',
              explanation: 'Dùng mẫu câu cực kỳ hữu ích trong giao tiếp: もういちど いってください。',
              exampleJp: 'もういちど いってください。',
              exampleRomaji: 'Mou ichido itte kudasai.',
              exampleVi: 'Làm ơn hãy nói lại một lần nữa.'
            }
          ]
        },
        exercises: [
          {
            id: 'ex_6_1',
            type: 'sentence_builder',
            promptVi: 'Sắp xếp câu: "Xin vui lòng chờ một chút ạ."',
            correctAnswer: ['ちょっと', 'まって', 'ください'],
            options: ['まって', 'ちょっと', 'ください', 'みせて', 'です'],
            audioText: 'ちょっとまってください'
          },
          {
            id: 'ex_6_2',
            type: 'multiple_choice',
            promptVi: 'Khi bạn không nghe kịp người đối diện vừa nói gì và muốn họ nhắc lại, bạn nói:',
            options: ['もういちど いってください', 'さようなら', 'いくらですか', 'おやすみなさい'],
            correctAnswer: 'もういちど いってください',
            audioText: 'もういちどいってください',
            explanation: 'もう一度言ってください mang nghĩa "Làm ơn hãy nói lại lần nữa".'
          }
        ]
      }
    ]
  },
  {
    id: 'unit_7',
    unitNumber: 7,
    level: 'N3 Giao tiếp Đời sống',
    titleVi: 'Giao tiếp thực tế, Công việc & Văn hóa ứng xử',
    titleJp: 'ビジネス会話と実生活 (Business & Daily Life)',
    descriptionVi: 'Kính ngữ cơ bản, nói lời cảm ơn đồng nghiệp (Otsukaresama desu), bày tỏ quan điểm cá nhân (To omoimasu).',
    iconName: 'Briefcase',
    colorTheme: 'from-blue-600 to-slate-700',
    lessons: [
      {
        id: 'u7_l1',
        titleVi: 'Bài 1: Văn hóa công sở & Đồng nghiệp',
        titleJp: 'お疲れ様です (Otsukaresama desu)',
        descriptionVi: 'Các câu nói cửa miệng không thể thiếu khi đi làm và sinh sống tại Nhật Bản.',
        xpReward: 60,
        estimatedMinutes: 10,
        vocabulary: [
          { jp: 'おつかれさまです', romaji: 'otsukaresama desu', vi: 'Bạn đã vất vả rồi / Chào đồng nghiệp', kanji: 'お疲れ様です' },
          { jp: 'おさきにしつれいします', romaji: 'osaki ni shitsurei shimasu', vi: 'Tôi xin phép về trước ạ', kanji: 'お先に失礼します' },
          { jp: 'かしこまりました', romaji: 'kashikomarimashita', vi: 'Tôi đã hiểu rõ / Tôi xin tuân lệnh' },
          { jp: 'どうもおせわになります', romaji: 'doumo osewa ni narimasu', vi: 'Cảm ơn vì đã luôn chiếu cố' },
          { jp: 'だいじょうぶです', romaji: 'daijoubu desu', vi: 'Không sao đâu / Ổn cả', kanji: '大丈夫です' }
        ],
        grammarNote: {
          title: 'Văn hóa chào hỏi công sở (Business Manner)',
          points: [
            {
              title: 'お疲れ様です (Otsukaresama desu)',
              explanation: 'Câu chào dùng nhiều nhất ở công ty, khi gặp đồng nghiệp ở hành lang, sau cuộc họp hoặc khi hết giờ làm.',
              exampleJp: 'きょうも おつかれさまでした！',
              exampleRomaji: 'Kyou mo otsukaresama deshita!',
              exampleVi: 'Hôm nay mọi người cũng đã vất vả rồi!'
            },
            {
              title: 'Khi ra về trước: お先に失礼します',
              explanation: 'Phép lịch sự bắt buộc khi bạn tan ca sớm hơn các đồng nghiệp khác trong phòng.',
              exampleJp: 'おさきに しつれいします。',
              exampleRomaji: 'Osaki ni shitsurei shimasu.',
              exampleVi: 'Tôi xin phép về trước ạ.'
            }
          ]
        },
        exercises: [
          {
            id: 'ex_7_1',
            type: 'multiple_choice',
            promptVi: 'Khi bạn hoàn thành công việc và chuẩn bị ra về trước đồng nghiệp trong công ty, bạn chào câu gì?',
            options: ['おさきにしつれいします', 'こんにちは', 'はじめまして', 'おやすみなさい'],
            correctAnswer: 'おさきにしつれいします',
            audioText: 'おさきにしつれいします',
            explanation: 'お先に失礼します (Osaki ni shitsurei shimasu) là lời chào chuẩn mực khi tan làm về trước.'
          },
          {
            id: 'ex_7_2',
            type: 'sentence_builder',
            promptVi: 'Sắp xếp câu: "Hôm nay bạn đã vất vả nhiều rồi ạ."',
            correctAnswer: ['きょう', 'も', 'おつかれさま', 'でした'],
            options: ['おつかれさま', 'きょう', 'でした', 'も', 'です'],
            audioText: 'きょうもおつかれさまでした'
          }
        ]
      }
    ]
  }
];
