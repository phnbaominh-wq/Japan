import { KanaItem } from '../types';

export const SEION_KANA: KanaItem[] = [
  // Hàng A
  { id: 'a', romaji: 'a', hiragana: 'あ', katakana: 'ア', row: 'a', category: 'seion', vietnameseSound: 'a', exampleWord: { japanese: 'あめ (雨)', romaji: 'ame', meaningVi: 'Cơn mưa / kẹo' }, strokeCount: 3, tip: 'Nét ngang trước, nét cong xuống, nét vòng tròn' },
  { id: 'i', romaji: 'i', hiragana: 'い', katakana: 'イ', row: 'a', category: 'seion', vietnameseSound: 'i', exampleWord: { japanese: 'いぬ (犬)', romaji: 'inu', meaningVi: 'Con chó' }, strokeCount: 2, tip: 'Nét móc trái cao hơn, nét phải ngắn hơn' },
  { id: 'u', romaji: 'u', hiragana: 'う', katakana: 'ウ', row: 'a', category: 'seion', vietnameseSound: 'u (hơi dẹt môi)', exampleWord: { japanese: 'うみ (海)', romaji: 'umi', meaningVi: 'Biển cả' }, strokeCount: 2, tip: 'Nét chấm trên nghiêng, nét cong dưới uốn mềm' },
  { id: 'e', romaji: 'e', hiragana: 'え', katakana: 'エ', row: 'a', category: 'seion', vietnameseSound: 'ê', exampleWord: { japanese: 'えき (駅)', romaji: 'eki', meaningVi: 'Nhà ga' }, strokeCount: 2, tip: 'Nét chấm nhỏ, nét dưới như số 7 lượn sóng' },
  { id: 'o', romaji: 'o', hiragana: 'お', katakana: 'オ', row: 'a', category: 'seion', vietnameseSound: 'ô', exampleWord: { japanese: 'お茶 (おちゃ)', romaji: 'ocha', meaningVi: 'Trà xanh' }, strokeCount: 3, tip: 'Ngang, sổ dọc thắt nút, chấm bên phải' },

  // Hàng KA
  { id: 'ka', romaji: 'ka', hiragana: 'か', katakana: 'カ', row: 'ka', category: 'seion', vietnameseSound: 'ca', exampleWord: { japanese: 'かわ (川)', romaji: 'kawa', meaningVi: 'Dòng sông' }, strokeCount: 3 },
  { id: 'ki', romaji: 'ki', hiragana: 'き', katakana: 'キ', row: 'ka', category: 'seion', vietnameseSound: 'ki', exampleWord: { japanese: 'き (木)', romaji: 'ki', meaningVi: 'Cây cối' }, strokeCount: 4 },
  { id: 'ku', romaji: 'ku', hiragana: 'く', katakana: 'ク', row: 'ka', category: 'seion', vietnameseSound: 'cu', exampleWord: { japanese: 'くるま (車)', romaji: 'kuruma', meaningVi: 'Xe ô tô' }, strokeCount: 1, tip: 'Một nét gấp khúc như chiếc mỏ chim' },
  { id: 'ke', romaji: 'ke', hiragana: 'け', katakana: 'ケ', row: 'ka', category: 'seion', vietnameseSound: 'kê', exampleWord: { japanese: 'けさ (今朝)', romaji: 'kesa', meaningVi: 'Sáng nay' }, strokeCount: 3 },
  { id: 'ko', romaji: 'ko', hiragana: 'こ', katakana: 'コ', row: 'ka', category: 'seion', vietnameseSound: 'cô', exampleWord: { japanese: 'こども (子供)', romaji: 'kodomo', meaningVi: 'Trẻ em' }, strokeCount: 2 },

  // Hàng SA
  { id: 'sa', romaji: 'sa', hiragana: 'さ', katakana: 'サ', row: 'sa', category: 'seion', vietnameseSound: 'xa', exampleWord: { japanese: 'さくら (桜)', romaji: 'sakura', meaningVi: 'Hoa anh đào' }, strokeCount: 3 },
  { id: 'shi', romaji: 'shi', hiragana: 'し', katakana: 'シ', row: 'sa', category: 'seion', vietnameseSound: 'xi (khẽ khàng)', exampleWord: { japanese: 'しろ (白)', romaji: 'shiro', meaningVi: 'Màu trắng' }, strokeCount: 1, tip: 'Nét móc câu cong mượt mà' },
  { id: 'su', romaji: 'su', hiragana: 'す', katakana: 'ス', row: 'sa', category: 'seion', vietnameseSound: 'xư', exampleWord: { japanese: 'すし (寿司)', romaji: 'sushi', meaningVi: 'Món Sushi' }, strokeCount: 2 },
  { id: 'se', romaji: 'se', hiragana: 'せ', katakana: 'セ', row: 'sa', category: 'seion', vietnameseSound: 'xê', exampleWord: { japanese: 'せんせい (先生)', romaji: 'sensei', meaningVi: 'Thầy cô giáo' }, strokeCount: 3 },
  { id: 'so', romaji: 'so', hiragana: 'そ', katakana: 'ソ', row: 'sa', category: 'seion', vietnameseSound: 'xô', exampleWord: { japanese: 'そら (空)', romaji: 'sora', meaningVi: 'Bầu trời' }, strokeCount: 1, tip: 'Một nét liền uốn lượn zic-zac rồi cong tròn' },

  // Hàng TA
  { id: 'ta', romaji: 'ta', hiragana: 'た', katakana: 'タ', row: 'ta', category: 'seion', vietnameseSound: 'ta', exampleWord: { japanese: 'たべる (食べる)', romaji: 'taberu', meaningVi: 'Ăn uống' }, strokeCount: 4 },
  { id: 'chi', romaji: 'chi', hiragana: 'ち', katakana: 'チ', row: 'ta', category: 'seion', vietnameseSound: 'chi', exampleWord: { japanese: 'ちず (地図)', romaji: 'chizu', meaningVi: 'Bản đồ' }, strokeCount: 2 },
  { id: 'tsu', romaji: 'tsu', hiragana: 'つ', katakana: 'ツ', row: 'ta', category: 'seion', vietnameseSound: 'tsu (bật hơi)', exampleWord: { japanese: 'つき (月)', romaji: 'tsuki', meaningVi: 'Mặt trăng' }, strokeCount: 1, tip: 'Hình vòng cung như sóng biển cuộn' },
  { id: 'te', romaji: 'te', hiragana: 'て', katakana: 'テ', row: 'ta', category: 'seion', vietnameseSound: 'tê', exampleWord: { japanese: 'て (手)', romaji: 'te', meaningVi: 'Bàn tay' }, strokeCount: 1 },
  { id: 'to', romaji: 'to', hiragana: 'と', katakana: 'ト', row: 'ta', category: 'seion', vietnameseSound: 'tô', exampleWord: { japanese: 'ともだち (友達)', romaji: 'tomodachi', meaningVi: 'Bạn bè' }, strokeCount: 2 },

  // Hàng NA
  { id: 'na', romaji: 'na', hiragana: 'な', katakana: 'ナ', row: 'na', category: 'seion', vietnameseSound: 'na', exampleWord: { japanese: 'なつ (夏)', romaji: 'natsu', meaningVi: 'Mùa hè' }, strokeCount: 4 },
  { id: 'ni', romaji: 'ni', hiragana: 'に', katakana: 'ニ', row: 'na', category: 'seion', vietnameseSound: 'ni', exampleWord: { japanese: 'にほん (日本)', romaji: 'nihon', meaningVi: 'Nhật Bản' }, strokeCount: 3 },
  { id: 'nu', romaji: 'nu', hiragana: 'ぬ', katakana: 'ヌ', row: 'na', category: 'seion', vietnameseSound: 'nu', exampleWord: { japanese: 'いぬ (犬)', romaji: 'inu', meaningVi: 'Con chó' }, strokeCount: 2 },
  { id: 'ne', romaji: 'ne', hiragana: 'ね', katakana: 'ネ', row: 'na', category: 'seion', vietnameseSound: 'nê', exampleWord: { japanese: 'ねこ (猫)', romaji: 'neko', meaningVi: 'Con mèo' }, strokeCount: 2 },
  { id: 'no', romaji: 'no', hiragana: 'の', katakana: 'ノ', row: 'na', category: 'seion', vietnameseSound: 'nô', exampleWord: { japanese: 'のむ (飲む)', romaji: 'nomu', meaningVi: 'Uống' }, strokeCount: 1, tip: 'Nét xoắn ốc mượt mà một vòng' },

  // Hàng HA
  { id: 'ha', romaji: 'ha', hiragana: 'は', katakana: 'ハ', row: 'ha', category: 'seion', vietnameseSound: 'ha', exampleWord: { japanese: 'はな (花)', romaji: 'hana', meaningVi: 'Bông hoa' }, strokeCount: 3 },
  { id: 'hi', romaji: 'hi', hiragana: 'hi', katakana: 'ヒ', row: 'ha', category: 'seion', vietnameseSound: 'hi', exampleWord: { japanese: 'ひと (人)', romaji: 'hito', meaningVi: 'Con người' }, strokeCount: 1, tip: 'Nét uốn như chiếc móng ngựa' },
  { id: 'fu', romaji: 'fu', hiragana: 'ふ', katakana: 'フ', row: 'ha', category: 'seion', vietnameseSound: 'phu (thổi nhẹ môi)', exampleWord: { japanese: 'ふじさん (富士山)', romaji: 'fujisan', meaningVi: 'Núi Phú Sĩ' }, strokeCount: 4 },
  { id: 'he', romaji: 'he', hiragana: 'へ', katakana: 'ヘ', row: 'ha', category: 'seion', vietnameseSound: 'hê', exampleWord: { japanese: 'へや (部屋)', romaji: 'heya', meaningVi: 'Căn phòng' }, strokeCount: 1, tip: 'Nét mái nhà nhấp nhô' },
  { id: 'ho', romaji: 'ho', hiragana: 'ほ', katakana: 'ホ', row: 'ha', category: 'seion', vietnameseSound: 'hô', exampleWord: { japanese: 'ほし (星)', romaji: 'hoshi', meaningVi: 'Ngôi sao' }, strokeCount: 4 },

  // Hàng MA
  { id: 'ma', romaji: 'ma', hiragana: 'ま', katakana: 'マ', row: 'ma', category: 'seion', vietnameseSound: 'ma', exampleWord: { japanese: 'まち (町)', romaji: 'machi', meaningVi: 'Thành phố / thị trấn' }, strokeCount: 3 },
  { id: 'mi', romaji: 'mi', hiragana: 'み', katakana: 'ミ', row: 'ma', category: 'seion', vietnameseSound: 'mi', exampleWord: { japanese: 'みず (水)', romaji: 'mizu', meaningVi: 'Nước lọc' }, strokeCount: 2 },
  { id: 'mu', romaji: 'mu', hiragana: 'む', katakana: 'ム', row: 'ma', category: 'seion', vietnameseSound: 'mu', exampleWord: { japanese: 'むし (虫)', romaji: 'mushi', meaningVi: 'Côn trùng' }, strokeCount: 3 },
  { id: 'me', romaji: 'me', hiragana: 'め', katakana: 'メ', row: 'ma', category: 'seion', vietnameseSound: 'mê', exampleWord: { japanese: 'め (目)', romaji: 'me', meaningVi: 'Đôi mắt' }, strokeCount: 2 },
  { id: 'mo', romaji: 'mo', hiragana: 'mo', katakana: 'モ', row: 'ma', category: 'seion', vietnameseSound: 'mô', exampleWord: { japanese: 'もり (森)', romaji: 'mori', meaningVi: 'Khu rừng' }, strokeCount: 3 },

  // Hàng YA
  { id: 'ya', romaji: 'ya', hiragana: 'や', katakana: 'ヤ', row: 'ya', category: 'seion', vietnameseSound: 'da / ya', exampleWord: { japanese: 'やま (山)', romaji: 'yama', meaningVi: 'Ngọn núi' }, strokeCount: 3 },
  { id: 'yu', romaji: 'yu', hiragana: 'ゆ', katakana: 'ユ', row: 'ya', category: 'seion', vietnameseSound: 'du / yu', exampleWord: { japanese: 'ゆき (雪)', romaji: 'yuki', meaningVi: 'Tuyết trắng' }, strokeCount: 2 },
  { id: 'yo', romaji: 'yo', hiragana: 'よ', katakana: 'ヨ', row: 'ya', category: 'seion', vietnameseSound: 'dô / yô', exampleWord: { japanese: 'よる (夜)', romaji: 'yoru', meaningVi: 'Ban đêm' }, strokeCount: 2 },

  // Hàng RA
  { id: 'ra', romaji: 'ra', hiragana: 'ら', katakana: 'ラ', row: 'ra', category: 'seion', vietnameseSound: 'la / ra (uốn lưỡi nhẹ)', exampleWord: { japanese: 'らいおん (ライオン)', romaji: 'raion', meaningVi: 'Sư tử' }, strokeCount: 2 },
  { id: 'ri', romaji: 'ri', hiragana: 'り', katakana: 'リ', row: 'ra', category: 'seion', vietnameseSound: 'li / ri', exampleWord: { japanese: 'りんご (林檎)', romaji: 'ringo', meaningVi: 'Quả táo' }, strokeCount: 2 },
  { id: 'ru', romaji: 'ru', hiragana: 'る', katakana: 'ル', row: 'ra', category: 'seion', vietnameseSound: 'lu / ru', exampleWord: { japanese: 'くるま (車)', romaji: 'kuruma', meaningVi: 'Xe cộ' }, strokeCount: 1 },
  { id: 're', romaji: 're', hiragana: 'れ', katakana: 'レ', row: 'ra', category: 'seion', vietnameseSound: 'lê / rê', exampleWord: { japanese: 'れいぞうこ (冷蔵庫)', romaji: 'reizouko', meaningVi: 'Tủ lạnh' }, strokeCount: 2 },
  { id: 'ro', romaji: 'ro', hiragana: 'ろ', katakana: 'ロ', row: 'ra', category: 'seion', vietnameseSound: 'lô / rô', exampleWord: { japanese: 'ろうそく (蝋燭)', romaji: 'rousoku', meaningVi: 'Cây nến' }, strokeCount: 1 },

  // Hàng WA & N
  { id: 'wa', romaji: 'wa', hiragana: 'わ', katakana: 'ワ', row: 'wa', category: 'seion', vietnameseSound: 'oa', exampleWord: { japanese: 'わたし (私)', romaji: 'watashi', meaningVi: 'Tôi' }, strokeCount: 2 },
  { id: 'wo', romaji: 'wo', hiragana: 'を', katakana: 'ヲ', row: 'wa', category: 'seion', vietnameseSound: 'ô (trợ từ chỉ tân ngữ)', exampleWord: { japanese: 'ほんをよむ (本を読む)', romaji: 'hon o yomu', meaningVi: 'Đọc sách' }, strokeCount: 3 },
  { id: 'n', romaji: 'n', hiragana: 'ん', katakana: 'ン', row: 'wa', category: 'seion', vietnameseSound: 'n / ng (âm mũi)', exampleWord: { japanese: 'ほん (本)', romaji: 'hon', meaningVi: 'Quyển sách' }, strokeCount: 1, tip: 'Nét như chữ h viết tay mềm' }
];

export const DAKUON_KANA: KanaItem[] = [
  // Hàng GA (từ Ka + tenten ゛)
  { id: 'ga', romaji: 'ga', hiragana: 'が', katakana: 'ガ', row: 'dakuon', category: 'dakuon', vietnameseSound: 'ga', exampleWord: { japanese: 'がくせい (学生)', romaji: 'gakusei', meaningVi: 'Học sinh, sinh viên' } },
  { id: 'gi', romaji: 'gi', hiragana: 'ぎ', katakana: 'ギ', row: 'dakuon', category: 'dakuon', vietnameseSound: 'gi (gh-i)', exampleWord: { japanese: 'ぎんこう (銀行)', romaji: 'ginkou', meaningVi: 'Ngân hàng' } },
  { id: 'gu', romaji: 'gu', hiragana: 'ぐ', katakana: 'グ', row: 'dakuon', category: 'dakuon', vietnameseSound: 'gu', exampleWord: { japanese: 'ぐんたい (軍隊)', romaji: 'guntai', meaningVi: 'Quân đội' } },
  { id: 'ge', romaji: 'ge', hiragana: 'げ', katakana: 'ゲ', row: 'dakuon', category: 'dakuon', vietnameseSound: 'ghê', exampleWord: { japanese: 'げんき (元気)', romaji: 'genki', meaningVi: 'Khỏe mạnh' } },
  { id: 'go', romaji: 'go', hiragana: 'ご', katakana: 'ゴ', row: 'dakuon', category: 'dakuon', vietnameseSound: 'gô', exampleWord: { japanese: 'ごはん (ご飯)', romaji: 'gohan', meaningVi: 'Cơm / bữa ăn' } },

  // Hàng ZA (từ Sa + tenten ゛)
  { id: 'za', romaji: 'za', hiragana: 'ざ', katakana: 'ザ', row: 'dakuon', category: 'dakuon', vietnameseSound: 'za', exampleWord: { japanese: 'ざっし (雑誌)', romaji: 'zasshi', meaningVi: 'Tạp chí' } },
  { id: 'ji', romaji: 'ji', hiragana: 'じ', katakana: 'ジ', row: 'dakuon', category: 'dakuon', vietnameseSound: 'ji (gi-i)', exampleWord: { japanese: 'じかん (時間)', romaji: 'jikan', meaningVi: 'Thời gian' } },
  { id: 'zu', romaji: 'zu', hiragana: 'ず', katakana: 'ズ', row: 'dakuon', category: 'dakuon', vietnameseSound: 'zư', exampleWord: { japanese: 'ちず (地図)', romaji: 'chizu', meaningVi: 'Bản đồ' } },
  { id: 'ze', romaji: 'ze', hiragana: 'ぜ', katakana: 'ゼ', row: 'dakuon', category: 'dakuon', vietnameseSound: 'zê', exampleWord: { japanese: 'ぜんぶ (全部)', romaji: 'zenbu', meaningVi: 'Tất cả' } },
  { id: 'zo', romaji: 'zo', hiragana: 'ぞ', katakana: 'ゾ', row: 'dakuon', category: 'dakuon', vietnameseSound: 'zô', exampleWord: { japanese: 'ぞう (象)', romaji: 'zou', meaningVi: 'Con voi' } },

  // Hàng DA (từ Ta + tenten ゛)
  { id: 'da', romaji: 'da', hiragana: 'だ', katakana: 'ダ', row: 'dakuon', category: 'dakuon', vietnameseSound: 'đa', exampleWord: { japanese: 'だいがく (大学)', romaji: 'daigaku', meaningVi: 'Trường đại học' } },
  { id: 'dji', romaji: 'ji (di)', hiragana: 'ぢ', katakana: 'ヂ', row: 'dakuon', category: 'dakuon', vietnameseSound: 'ji', exampleWord: { japanese: 'はなぢ (鼻血)', romaji: 'hanaji', meaningVi: 'Chảy máu cam' } },
  { id: 'dzu', romaji: 'zu (du)', hiragana: 'づ', katakana: 'ヅ', row: 'dakuon', category: 'dakuon', vietnameseSound: 'zu', exampleWord: { japanese: 'つづく (続く)', romaji: 'tsuzuku', meaningVi: 'Tiếp tục' } },
  { id: 'de', romaji: 'de', hiragana: 'で', katakana: 'デ', row: 'dakuon', category: 'dakuon', vietnameseSound: 'đê', exampleWord: { japanese: 'でんしゃ (電車)', romaji: 'densha', meaningVi: 'Tàu điện' } },
  { id: 'do', romaji: 'do', hiragana: 'ど', katakana: 'ド', row: 'dakuon', category: 'dakuon', vietnameseSound: 'đô', exampleWord: { japanese: 'どこ (何処)', romaji: 'doko', meaningVi: 'Ở đâu' } },

  // Hàng BA (từ Ha + tenten ゛)
  { id: 'ba', romaji: 'ba', hiragana: 'ば', katakana: 'バ', row: 'dakuon', category: 'dakuon', vietnameseSound: 'ba', exampleWord: { japanese: 'ばんごう (番号)', romaji: 'bangou', meaningVi: 'Số thứ tự' } },
  { id: 'bi', romaji: 'bi', hiragana: 'び', katakana: 'ビ', row: 'dakuon', category: 'dakuon', vietnameseSound: 'bi', exampleWord: { japanese: 'びょういん (病院)', romaji: 'byouin', meaningVi: 'Bệnh viện' } },
  { id: 'bu', romaji: 'bu', hiragana: 'ぶ', katakana: 'ブ', row: 'dakuon', category: 'dakuon', vietnameseSound: 'bu', exampleWord: { japanese: 'ぶたにく (豚肉)', romaji: 'butaniku', meaningVi: 'Thịt heo' } },
  { id: 'be', romaji: 'be', hiragana: 'べ', katakana: 'ベ', row: 'dakuon', category: 'dakuon', vietnameseSound: 'bê', exampleWord: { japanese: 'べんきょう (勉強)', romaji: 'benkyou', meaningVi: 'Học tập' } },
  { id: 'bo', romaji: 'bo', hiragana: 'ぼ', katakana: 'ボ', row: 'dakuon', category: 'dakuon', vietnameseSound: 'bô', exampleWord: { japanese: 'ぼうし (帽子)', romaji: 'boushi', meaningVi: 'Cái mũ / nón' } },
];

export const HANDAKUON_KANA: KanaItem[] = [
  // Hàng PA (từ Ha + maru ゜)
  { id: 'pa', romaji: 'pa', hiragana: 'ぱ', katakana: 'パ', row: 'handakuon', category: 'handakuon', vietnameseSound: 'pa (bật hơi)', exampleWord: { japanese: 'ぱん (パン)', romaji: 'pan', meaningVi: 'Bánh mì' } },
  { id: 'pi', romaji: 'pi', hiragana: 'ぴ', katakana: 'ピ', row: 'handakuon', category: 'handakuon', vietnameseSound: 'pi', exampleWord: { japanese: 'ぴあの (ピアノ)', romaji: 'piano', meaningVi: 'Đàn piano' } },
  { id: 'pu', romaji: 'pu', hiragana: 'ぷ', katakana: 'プ', row: 'handakuon', category: 'handakuon', vietnameseSound: 'pu', exampleWord: { japanese: 'ぷーる (プール)', romaji: 'puuru', meaningVi: 'Hồ bơi' } },
  { id: 'pe', romaji: 'pe', hiragana: 'ぺ', katakana: 'ペ', row: 'handakuon', category: 'handakuon', vietnameseSound: 'pê', exampleWord: { japanese: 'ぺん (ペン)', romaji: 'pen', meaningVi: 'Cây bút' } },
  { id: 'po', romaji: 'po', hiragana: 'ぽ', katakana: 'ポ', row: 'handakuon', category: 'handakuon', vietnameseSound: 'pô', exampleWord: { japanese: 'ぽけっと (ポケット)', romaji: 'poketto', meaningVi: 'Túi áo' } },
];

export const YOON_KANA: KanaItem[] = [
  // Cột KYA
  { id: 'kya', romaji: 'kya', hiragana: 'きゃ', katakana: 'キャ', row: 'yoon', category: 'yoon', vietnameseSound: 'k-ya', exampleWord: { japanese: 'きゃく (客)', romaji: 'kyaku', meaningVi: 'Khách hàng' } },
  { id: 'kyu', romaji: 'kyu', hiragana: 'きゅ', katakana: 'キュ', row: 'yoon', category: 'yoon', vietnameseSound: 'k-yu', exampleWord: { japanese: 'きゅうり (胡瓜)', romaji: 'kyuuri', meaningVi: 'Quả dưa leo' } },
  { id: 'kyo', romaji: 'kyo', hiragana: 'きょ', katakana: 'キョ', row: 'yoon', category: 'yoon', vietnameseSound: 'k-yo', exampleWord: { japanese: 'きょう (今日)', romaji: 'kyou', meaningVi: 'Hôm nay' } },

  // Cột SHA
  { id: 'sha', romaji: 'sha', hiragana: 'しゃ', katakana: 'シャ', row: 'yoon', category: 'yoon', vietnameseSound: 'sha', exampleWord: { japanese: 'しゃしん (写真)', romaji: 'shashin', meaningVi: 'Bức ảnh' } },
  { id: 'shu', romaji: 'shu', hiragana: 'しゅ', katakana: 'シュ', row: 'yoon', category: 'yoon', vietnameseSound: 'shu', exampleWord: { japanese: 'しゅくだい (宿題)', romaji: 'shukudai', meaningVi: 'Bài tập về nhà' } },
  { id: 'sho', romaji: 'sho', hiragana: 'しょ', katakana: 'ショ', row: 'yoon', category: 'yoon', vietnameseSound: 'sho', exampleWord: { japanese: 'しょくどう (食堂)', romaji: 'shokudou', meaningVi: 'Nhà ăn' } },

  // Cột CHA
  { id: 'cha', romaji: 'cha', hiragana: 'ちゃ', katakana: 'チャ', row: 'yoon', category: 'yoon', vietnameseSound: 'cha', exampleWord: { japanese: 'おちゃ (お茶)', romaji: 'ocha', meaningVi: 'Trà' } },
  { id: 'chu', romaji: 'chu', hiragana: 'ちゅ', katakana: 'チュ', row: 'yoon', category: 'yoon', vietnameseSound: 'chu', exampleWord: { japanese: 'ちゅうごく (中国)', romaji: 'chuugoku', meaningVi: 'Trung Quốc' } },
  { id: 'cho', romaji: 'cho', hiragana: 'ちょ', katakana: 'チョ', row: 'yoon', category: 'yoon', vietnameseSound: 'cho', exampleWord: { japanese: 'ちょっと', romaji: 'chotto', meaningVi: 'Một chút, một lát' } },

  // Cột NYA
  { id: 'nya', romaji: 'nya', hiragana: 'にゃ', katakana: 'ニャ', row: 'yoon', category: 'yoon', vietnameseSound: 'nya (tiếng mèo kêu)', exampleWord: { japanese: 'にゃんこ', romaji: 'nyanko', meaningVi: 'Mèo con' } },
  { id: 'nyu', romaji: 'nyu', hiragana: 'にゅ', katakana: 'ニュ', row: 'yoon', category: 'yoon', vietnameseSound: 'nyu', exampleWord: { japanese: 'ぎゅうにゅう (牛乳)', romaji: 'gyuunyuu', meaningVi: 'Sữa bò' } },
  { id: 'nyo', romaji: 'nyo', hiragana: 'にょ', katakana: 'ニョ', row: 'yoon', category: 'yoon', vietnameseSound: 'nyo', exampleWord: { japanese: 'にょうぼう (女房)', romaji: 'nyoubou', meaningVi: 'Vợ tôi' } },

  // Cột HYA
  { id: 'hya', romaji: 'hya', hiragana: 'ひゃ', katakana: 'ヒャ', row: 'yoon', category: 'yoon', vietnameseSound: 'h-ya', exampleWord: { japanese: 'ひゃく (百)', romaji: 'hyaku', meaningVi: 'Một trăm (100)' } },
  { id: 'hyu', romaji: 'hyu', hiragana: 'ひゅ', katakana: 'ヒュ', row: 'yoon', category: 'yoon', vietnameseSound: 'h-yu', exampleWord: { japanese: 'ひゅーず', romaji: 'hyuuzu', meaningVi: 'Cầu chì' } },
  { id: 'hyo', romaji: 'hyo', hiragana: 'ひょ', katakana: 'ヒョ', row: 'yoon', category: 'yoon', vietnameseSound: 'h-yo', exampleWord: { japanese: 'ひょうげん (表現)', romaji: 'hyougen', meaningVi: 'Biểu hiện, diễn đạt' } },

  // Cột MYA
  { id: 'mya', romaji: 'mya', hiragana: 'みゃ', katakana: 'ミャ', row: 'yoon', category: 'yoon', vietnameseSound: 'm-ya', exampleWord: { japanese: 'みゃく (脈)', romaji: 'myaku', meaningVi: 'Mạch đập' } },
  { id: 'myu', romaji: 'myu', hiragana: 'みゅ', katakana: 'ミュ', row: 'yoon', category: 'yoon', vietnameseSound: 'm-yu', exampleWord: { japanese: 'みゅーじっく (ミュージック)', romaji: 'myuujikku', meaningVi: 'Âm nhạc' } },
  { id: 'myo', romaji: 'myo', hiragana: 'みょ', katakana: 'ミョ', row: 'yoon', category: 'yoon', vietnameseSound: 'm-yo', exampleWord: { japanese: 'みょうじ (名字)', romaji: 'myouji', meaningVi: 'Họ tên gia đình' } },

  // Cột RYA
  { id: 'rya', romaji: 'rya', hiragana: 'りゃ', katakana: 'リャ', row: 'yoon', category: 'yoon', vietnameseSound: 'r-ya', exampleWord: { japanese: 'りゃく (略)', romaji: 'ryaku', meaningVi: 'Viết tắt' } },
  { id: 'ryu', romaji: 'ryu', hiragana: 'りゅ', katakana: 'リュ', row: 'yoon', category: 'yoon', vietnameseSound: 'r-yu', exampleWord: { japanese: 'りゅうがく (留学)', romaji: 'ryuugaku', meaningVi: 'Du học' } },
  { id: 'ryo', romaji: 'ryo', hiragana: 'りょ', katakana: 'リョ', row: 'yoon', category: 'yoon', vietnameseSound: 'r-yo', exampleWord: { japanese: 'りょこう (旅行)', romaji: 'ryokou', meaningVi: 'Du lịch' } },

  // Cột GYA
  { id: 'gya', romaji: 'gya', hiragana: 'ぎゃ', katakana: 'ギャ', row: 'yoon', category: 'yoon', vietnameseSound: 'g-ya', exampleWord: { japanese: 'ぎゃく (逆)', romaji: 'gyaku', meaningVi: 'Ngược lại' } },
  { id: 'gyu', romaji: 'gyu', hiragana: 'ぎゅ', katakana: 'ギュ', row: 'yoon', category: 'yoon', vietnameseSound: 'g-yu', exampleWord: { japanese: 'ぎゅうにく (牛肉)', romaji: 'gyuuniku', meaningVi: 'Thịt bò' } },
  { id: 'gyo', romaji: 'gyo', hiragana: 'ぎょ', katakana: 'ギョ', row: 'yoon', category: 'yoon', vietnameseSound: 'g-yo', exampleWord: { japanese: 'ぎょうざ (餃子)', romaji: 'gyouza', meaningVi: 'Bánh sủi cảo Gyoza' } },

  // Cột JA
  { id: 'ja', romaji: 'ja', hiragana: 'じゃ', katakana: 'ジャ', row: 'yoon', category: 'yoon', vietnameseSound: 'ja (gi-a)', exampleWord: { japanese: 'じゃあね', romaji: 'jaa ne', meaningVi: 'Tạm biệt nhé' } },
  { id: 'ju', romaji: 'ju', hiragana: 'じゅ', katakana: 'ジュ', row: 'yoon', category: 'yoon', vietnameseSound: 'ju (gi-u)', exampleWord: { japanese: 'じゅぎょう (授業)', romaji: 'jugyou', meaningVi: 'Tiết học' } },
  { id: 'jo', romaji: 'jo', hiragana: 'じょ', katakana: 'ジョ', row: 'yoon', category: 'yoon', vietnameseSound: 'jo (gi-ô)', exampleWord: { japanese: 'じょせい (女性)', romaji: 'josei', meaningVi: 'Phụ nữ, nữ giới' } },

  // Cột BYA
  { id: 'bya', romaji: 'bya', hiragana: 'びゃ', katakana: 'ビャ', row: 'yoon', category: 'yoon', vietnameseSound: 'b-ya', exampleWord: { japanese: 'びゃくだん (白檀)', romaji: 'byakudan', meaningVi: 'Gỗ đàn hương' } },
  { id: 'byu', romaji: 'byu', hiragana: 'びゅ', katakana: 'ビュ', row: 'yoon', category: 'yoon', vietnameseSound: 'b-yu', exampleWord: { japanese: 'びゅー (ビュー)', romaji: 'byuu', meaningVi: 'Góc nhìn / View' } },
  { id: 'byo', romaji: 'byo', hiragana: 'びょ', katakana: 'ビョ', row: 'yoon', category: 'yoon', vietnameseSound: 'b-yo', exampleWord: { japanese: 'びょういん (病院)', romaji: 'byouin', meaningVi: 'Bệnh viện' } },

  // Cột PYA
  { id: 'pya', romaji: 'pya', hiragana: 'ぴゃ', katakana: 'ピャ', row: 'yoon', category: 'yoon', vietnameseSound: 'p-ya', exampleWord: { japanese: 'ろっぴゃく (六百)', romaji: 'roppyaku', meaningVi: 'Sáu trăm (600)' } },
  { id: 'pyu', romaji: 'pyu', hiragana: 'ぴゅ', katakana: 'ピュ', row: 'yoon', category: 'yoon', vietnameseSound: 'p-yu', exampleWord: { japanese: 'ぴゅあ (ピュア)', romaji: 'pyua', meaningVi: 'Thuần khiết / Pure' } },
  { id: 'pyo', romaji: 'pyo', hiragana: 'ぴょ', katakana: 'ピョ', row: 'yoon', category: 'yoon', vietnameseSound: 'p-yo', exampleWord: { japanese: 'はっぴょう (発表)', romaji: 'happyou', meaningVi: 'Phát biểu, thuyết trình' } },
];

export const SPECIAL_KANA_RULES: KanaItem[] = [
  // Âm ngắt (Sokuon - っ / ッ)
  {
    id: 'sokuon_kitte',
    romaji: 'kitte',
    hiragana: 'きって',
    katakana: 'キッテ',
    row: 'special',
    category: 'special',
    vietnameseSound: 'kít-tê (ngắt quãng 1 nhịp ở chữ っ)',
    exampleWord: { japanese: 'きって (切手)', romaji: 'kitte', meaningVi: 'Con tem' },
    tip: 'Âm ngắt (っ) làm gấp đôi phụ âm đứng liền sau nó: k, s, t, p.'
  },
  {
    id: 'sokuon_zasshi',
    romaji: 'zasshi',
    hiragana: 'ざっし',
    katakana: 'ザッシ',
    row: 'special',
    category: 'special',
    vietnameseSound: 'zát-shi',
    exampleWord: { japanese: 'ざっし (雑誌)', romaji: 'zasshi', meaningVi: 'Cuốn tạp chí' }
  },
  {
    id: 'sokuon_gakko',
    romaji: 'gakkou',
    hiragana: 'がっこう',
    katakana: 'ガッコウ',
    row: 'special',
    category: 'special',
    vietnameseSound: 'gát-kô-u',
    exampleWord: { japanese: 'がっこう (学校)', romaji: 'gakkou', meaningVi: 'Trường học' }
  },
  {
    id: 'sokuon_kissaten',
    romaji: 'kissaten',
    hiragana: 'きっさてん',
    katakana: 'キッサテン',
    row: 'special',
    category: 'special',
    vietnameseSound: 'kít-sa-ten',
    exampleWord: { japanese: 'きっさてん (喫茶店)', romaji: 'kissaten', meaningVi: 'Quán cà phê truyền thống' }
  },

  // Âm dài (Chouon - Trường âm: kéo dài gấp đôi 2 phách)
  {
    id: 'chouon_okaasan',
    romaji: 'okaasan',
    hiragana: 'おかあさん',
    katakana: 'オカアサン',
    row: 'special',
    category: 'special',
    vietnameseSound: 'ô-kaa-xàn (kéo dài âm A)',
    exampleWord: { japanese: 'おかあさん (お母さん)', romaji: 'okaasan', meaningVi: 'Mẹ (kính ngữ)' }
  },
  {
    id: 'chouon_oniisan',
    romaji: 'oniisan',
    hiragana: 'おにいさん',
    katakana: 'オニイサン',
    row: 'special',
    category: 'special',
    vietnameseSound: 'ô-nii-xàn (kéo dài âm I)',
    exampleWord: { japanese: 'おにいさん (お兄さん)', romaji: 'oniisan', meaningVi: 'Anh trai' }
  },
  {
    id: 'chouon_kuuki',
    romaji: 'kuuki',
    hiragana: 'くうき',
    katakana: 'クウキ',
    row: 'special',
    category: 'special',
    vietnameseSound: 'kuu-ki (kéo dài âm U)',
    exampleWord: { japanese: 'くうき (空気)', romaji: 'kuuki', meaningVi: 'Không khí' }
  },
  {
    id: 'chouon_sensei',
    romaji: 'sensei',
    hiragana: 'せんせい',
    katakana: 'センセイ',
    row: 'special',
    category: 'special',
    vietnameseSound: 'xen-xê-i (kéo dài âm E)',
    exampleWord: { japanese: 'せんせい (先生)', romaji: 'sensei', meaningVi: 'Thầy / Cô giáo' }
  },
  {
    id: 'chouon_koukou',
    romaji: 'koukou',
    hiragana: 'こうこう',
    katakana: 'コウコウ',
    row: 'special',
    category: 'special',
    vietnameseSound: 'kôô-kôô (kéo dài âm O)',
    exampleWord: { japanese: 'こうこう (高校)', romaji: 'koukou', meaningVi: 'Trường cấp 3' }
  },
  {
    id: 'chouon_katakana_coffee',
    romaji: 'koohii',
    hiragana: 'こーひー',
    katakana: 'コーヒー',
    row: 'special',
    category: 'special',
    vietnameseSound: 'kôô-hii (dùng dấu gạch ngang ー trong Katakana)',
    exampleWord: { japanese: 'コーヒー', romaji: 'koohii', meaningVi: 'Cà phê' }
  },
  {
    id: 'chouon_katakana_taxi',
    romaji: 'takushii',
    hiragana: 'たくしー',
    katakana: 'タクシー',
    row: 'special',
    category: 'special',
    vietnameseSound: 'ta-ku-shii',
    exampleWord: { japanese: 'タクシー', romaji: 'takushii', meaningVi: 'Xe taxi' }
  },
  {
    id: 'chouon_katakana_supermarket',
    romaji: 'suupaa',
    hiragana: 'すーぱー',
    katakana: 'スーパー',
    row: 'special',
    category: 'special',
    vietnameseSound: 'suu-paa',
    exampleWord: { japanese: 'スーパー', romaji: 'suupaa', meaningVi: 'Siêu thị' }
  }
];

export const ALL_KANA_ITEMS: KanaItem[] = [
  ...SEION_KANA,
  ...DAKUON_KANA,
  ...HANDAKUON_KANA,
  ...YOON_KANA,
  ...SPECIAL_KANA_RULES
];

export const KANA_ROW_GROUPS = [
  { id: 'a', nameVi: 'Hàng A (A, I, U, E, O)', category: 'seion', items: SEION_KANA.filter(k => k.row === 'a') },
  { id: 'ka', nameVi: 'Hàng KA (Ka, Ki, Ku, Ke, Ko)', category: 'seion', items: SEION_KANA.filter(k => k.row === 'ka') },
  { id: 'sa', nameVi: 'Hàng SA (Sa, Shi, Su, Se, So)', category: 'seion', items: SEION_KANA.filter(k => k.row === 'sa') },
  { id: 'ta', nameVi: 'Hàng TA (Ta, Chi, Tsu, Te, To)', category: 'seion', items: SEION_KANA.filter(k => k.row === 'ta') },
  { id: 'na', nameVi: 'Hàng NA (Na, Ni, Nu, Ne, No)', category: 'seion', items: SEION_KANA.filter(k => k.row === 'na') },
  { id: 'ha', nameVi: 'Hàng HA (Ha, Hi, Fu, He, Ho)', category: 'seion', items: SEION_KANA.filter(k => k.row === 'ha') },
  { id: 'ma', nameVi: 'Hàng MA (Ma, Mi, Mu, Me, Mo)', category: 'seion', items: SEION_KANA.filter(k => k.row === 'ma') },
  { id: 'ya', nameVi: 'Hàng YA (Ya, Yu, Yo)', category: 'seion', items: SEION_KANA.filter(k => k.row === 'ya') },
  { id: 'ra', nameVi: 'Hàng RA (Ra, Ri, Ru, Re, Ro)', category: 'seion', items: SEION_KANA.filter(k => k.row === 'ra') },
  { id: 'wa', nameVi: 'Hàng WA & N (Wa, Wo, N)', category: 'seion', items: SEION_KANA.filter(k => k.row === 'wa') },
  { id: 'dakuon', nameVi: 'Âm đục (Ga, Za, Da, Ba)', category: 'dakuon', items: DAKUON_KANA },
  { id: 'handakuon', nameVi: 'Âm bán đục (Hàng Pa)', category: 'handakuon', items: HANDAKUON_KANA },
  { id: 'yoon', nameVi: 'Âm ghép (Kya, Sha, Cha, Nya, Hya...)', category: 'yoon', items: YOON_KANA },
  { id: 'special', nameVi: 'Âm ngắt & Âm dài (Sokuon & Chouon)', category: 'special', items: SPECIAL_KANA_RULES }
];
