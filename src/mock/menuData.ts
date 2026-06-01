export interface Dish {
  id: string
  name: string
  price: number
  emoji: string
  description: string
  category: string
  tags?: string[]
  spicy?: boolean
  recommend?: boolean
}

export interface Category {
  id: string
  name: string
  icon: string
  children?: Category[]
}

export const categories: Category[] = [
  { id: 'all', name: '全部', icon: '🍽️' },
  {
    id: 'main', name: '主食', icon: '🍚',
    children: [
      { id: 'rice', name: '米饭', icon: '🍚' },
      { id: 'noodle', name: '面食', icon: '🍜' },
      { id: 'western', name: '西餐', icon: '🥩' },
    ],
  },
  {
    id: 'appetizer', name: '小食', icon: '🥟',
    children: [
      { id: 'fried', name: '炸物', icon: '🍟' },
      { id: 'cold', name: '冷盘', icon: '🥗' },
      { id: 'dimsum', name: '点心', icon: '🥟' },
    ],
  },
  {
    id: 'drink', name: '饮品', icon: '🥤',
    children: [
      { id: 'cold-drink', name: '冷饮', icon: '🧊' },
      { id: 'hot-drink', name: '热饮', icon: '☕' },
      { id: 'alcohol', name: '微醺', icon: '🍷' },
    ],
  },
  { id: 'dessert', name: '甜品', icon: '🍰' },
  { id: 'special', name: '特色', icon: '⭐', children: [] },
]

export const dishes: Dish[] = [
  // ===== 主食 - 米饭 =====
  { id: 'd001', name: '红烧牛腩饭', price: 38, emoji: '🐂', description: '慢炖 4 小时的牛腩，入口即化，搭配秘制酱汁', category: 'rice', tags: ['人气', '推荐'], recommend: true },
  { id: 'd002', name: '照烧鸡腿饭', price: 32, emoji: '🍗', description: '日式照烧酱腌制，外焦里嫩', category: 'rice', tags: ['经典'] },
  { id: 'd003', name: '咖喱猪排饭', price: 36, emoji: '🍛', description: '厚切猪排，酥脆金黄，搭配浓郁咖喱', category: 'rice', tags: ['人气'], recommend: true },
  { id: 'd004', name: '滑蛋虾仁饭', price: 34, emoji: '🦐', description: '嫩滑蛋液裹鲜虾仁，清淡鲜美', category: 'rice', tags: ['清淡'] },

  // ===== 主食 - 面食 =====
  { id: 'd005', name: '日式豚骨拉面', price: 35, emoji: '🍜', description: '浓白豚骨汤底，溏心蛋配上等叉烧', category: 'noodle', tags: ['人气', '推荐'], recommend: true },
  { id: 'd006', name: '酸辣拌面', price: 22, emoji: '🌶️', description: '手工宽面，酸辣开胃，夏日首选', category: 'noodle', tags: ['辣', '清爽'], spicy: true },
  { id: 'd007', name: '番茄鸡蛋面', price: 20, emoji: '🍅', description: '酸甜番茄汤底，家常味道', category: 'noodle', tags: ['清淡'] },

  // ===== 主食 - 西餐 =====
  { id: 'd008', name: '黑椒牛柳意面', price: 42, emoji: '🥩', description: '澳洲牛柳搭配黑椒汁，意面 Q 弹', category: 'western', tags: ['人气'], recommend: true },
  { id: 'd009', name: '奶油蘑菇烩饭', price: 38, emoji: '🍄', description: '意式烩饭，奶油菌菇浓香四溢', category: 'western', tags: ['素食可选'] },
  { id: 'd010', name: '牛油果鸡胸沙拉', price: 35, emoji: '🥑', description: '健康低卡，牛油果搭配烤鸡胸', category: 'western', tags: ['轻食', '健康'] },

  // ===== 小食 - 炸物 =====
  { id: 'd011', name: '黄金薯条', price: 18, emoji: '🍟', description: '粗切薯条，外酥里糯', category: 'fried', tags: ['经典'] },
  { id: 'd012', name: '唐扬鸡块', price: 22, emoji: '🍗', description: '日式炸鸡，柠檬汁提味', category: 'fried', tags: ['人气', '推荐'], recommend: true },
  { id: 'd013', name: '芝士薯角', price: 24, emoji: '🧀', description: '黄金薯角淋上融化芝士', category: 'fried', tags: ['芝士控'] },

  // ===== 小食 - 冷盘 =====
  { id: 'd014', name: '凯撒沙拉', price: 28, emoji: '🥗', description: '罗马生菜配帕玛森芝士与面包丁', category: 'cold', tags: ['轻食'] },
  { id: 'd015', name: '凉拌海蜇', price: 26, emoji: '🪸', description: '爽脆海蜇，麻油香醋凉拌', category: 'cold', tags: ['清爽'] },

  // ===== 小食 - 点心 =====
  { id: 'd016', name: '水晶虾饺', price: 28, emoji: '🥟', description: '晶莹剔透，整只鲜虾', category: 'dimsum', tags: ['经典', '推荐'], recommend: true },
  { id: 'd017', name: '叉烧包', price: 22, emoji: '🥟', description: '松软外皮，蜜汁叉烧馅', category: 'dimsum', tags: ['经典'] },
  { id: 'd018', name: '蛋挞', price: 16, emoji: '🥧', description: '酥脆挞皮，嫩滑蛋奶馅', category: 'dimsum', tags: ['甜品'], recommend: true },

  // ===== 饮品 - 冷饮 =====
  { id: 'd019', name: '招牌奶茶', price: 18, emoji: '🧋', description: '锡兰红茶现泡，搭配鲜奶与手工珍珠', category: 'cold-drink', tags: ['人气', '推荐'], recommend: true },
  { id: 'd020', name: '青柠莫吉托(无酒精)', price: 22, emoji: '🍋', description: '清新青柠搭配薄荷，清凉一夏', category: 'cold-drink', tags: ['清爽'] },
  { id: 'd021', name: '杨枝甘露', price: 24, emoji: '🥭', description: '芒果柚子西米露，经典港式甜品饮品', category: 'cold-drink', tags: ['人气'] },

  // ===== 饮品 - 热饮 =====
  { id: 'd022', name: '热可可', price: 20, emoji: '☕', description: '比利时可可粉搭配棉花糖', category: 'hot-drink', tags: ['暖胃', '甜蜜'] },
  { id: 'd023', name: '桂花拿铁', price: 26, emoji: '🌸', description: '意式浓缩搭配桂花糖浆与奶泡', category: 'hot-drink', tags: ['推荐'], recommend: true },
  { id: 'd024', name: '红枣姜茶', price: 18, emoji: '🫚', description: '暖宫暖胃，甜蜜入心', category: 'hot-drink', tags: ['暖胃', '养生'] },

  // ===== 饮品 - 微醺 =====
  { id: 'd025', name: '蜜桃气泡酒', price: 32, emoji: '🍑', description: '清甜蜜桃搭配气泡酒，微醺刚刚好', category: 'alcohol', tags: ['微醺', '推荐'], recommend: true },
  { id: 'd026', name: '青梅酒', price: 28, emoji: '🫒', description: '自酿青梅，酸甜可口，酒精度 8%', category: 'alcohol', tags: ['经典'] },

  // ===== 甜品 =====
  { id: 'd027', name: '抹茶提拉米苏', price: 32, emoji: '🍵', description: '日式抹茶与意式经典融合', category: 'dessert', tags: ['人气', '推荐'], recommend: true },
  { id: 'd028', name: '焦糖布丁', price: 20, emoji: '🍮', description: '法式焦糖布丁，丝滑入口', category: 'dessert', tags: ['经典'], recommend: true },
  { id: 'd029', name: '芒果糯米饭', price: 26, emoji: '🥭', description: '泰式甜品，椰浆糯米配新鲜芒果', category: 'dessert', tags: ['特色'] },
  { id: 'd030', name: '巧克力熔岩蛋糕', price: 35, emoji: '🍫', description: '现烤熔岩蛋糕搭配香草冰淇淋', category: 'dessert', tags: ['人气'], recommend: true },

  // ===== 特色 =====
  { id: 'd031', name: '情侣套餐 A', price: 128, emoji: '💕', description: '任选主食 2 份 + 小食 1 份 + 饮品 2 杯，超值之选', category: 'special', tags: ['超值', '推荐'], recommend: true },
  { id: 'd032', name: '情侣套餐 B', price: 168, emoji: '💖', description: '任选主食 2 份 + 小食 2 份 + 甜品 1 份 + 饮品 2 杯', category: 'special', tags: ['豪华', '推荐'], recommend: true },
  { id: 'd033', name: '惊喜盲盒', price: 48, emoji: '🎁', description: '随机搭配 3 道菜品，给味蕾一场冒险', category: 'special', tags: ['有趣', '神秘'] },
]
