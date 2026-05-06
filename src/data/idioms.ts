export interface Idiom {
  word: string;
  pinyin: string;
  meaning: string;
}

export const idiomsData: Idiom[] = [
  { word: "一心一意", pinyin: "yī xīn yī yì", meaning: "只有一个心眼儿，没有别的考虑。" },
  { word: "二龙戏珠", pinyin: "èr lóng xì zhū", meaning: "两条龙相对，戏玩着一颗宝珠。" },
  { word: "三心二意", pinyin: "sān xīn èr yì", meaning: "意志不坚定，犹豫不决。" },
  { word: "四面八方", pinyin: "sì miàn bā fāng", meaning: "指各个方面或各个地方。" },
  { word: "五颜六色", pinyin: "wǔ yán liù sè", meaning: "形容色彩复杂或花样繁多。" },
  { word: "六神无主", pinyin: "liù shén wú zhǔ", meaning: "形容惊慌着急，没了主意，不知如何才好。" },
  { word: "七上八下", pinyin: "qī shàng bā xià", meaning: "形容心里慌乱不安，无所适从。" },
  { word: "八面玲珑", pinyin: "bā miàn líng lóng", meaning: "原指窗户宽敞明亮。后用来形容人处世圆滑，待人接物面面俱到。" },
  { word: "九牛一毛", pinyin: "jiǔ niú yī máo", meaning: "九条牛身上的一根毛。比喻极大数量中极微小的数量，微不足道。" },
  { word: "十全十美", pinyin: "shí quán shí měi", meaning: "十分完美，毫无欠缺。" },
  { word: "百发百中", pinyin: "bǎi fā bǎi zhòng", meaning: "形容射箭或打枪准确，每次都命中目标。也比喻做事有充分把握。" },
  { word: "千军万马", pinyin: "qiān jūn wàn mǎ", meaning: "形容雄壮的队伍或浩大的声势。" },
  { word: "万紫千红", pinyin: "wàn zǐ qiān hóng", meaning: "形容百花齐放，色彩艳丽。也比喻事物丰富多彩。" },
  { word: "不可思议", pinyin: "bù kě sī yì", meaning: "原有神秘奥妙的意思。现多指无法想象，难以理解。" },
  { word: "自言自语", pinyin: "zì yán zì yǔ", meaning: "自己一个人低声嘀咕。" },
  { word: "理直气壮", pinyin: "lǐ zhí qì zhuàng", meaning: "理由充分，说话气势就壮。" },
  { word: "无微不至", pinyin: "wú wēi bù zhì", meaning: "没有一处细微的地方不照顾到。形容关怀、照顾得非常细心周到。" },
  { word: "守株待兔", pinyin: "shǒu zhū dài tù", meaning: "原比喻希图不经过努力而得到成功的侥幸心理。现也比喻死守狭隘经验，不知变通。" },
  { word: "掩耳盗铃", pinyin: "yǎn ěr dào líng", meaning: "偷铃铛怕别人听见而捂住自己的耳朵。比喻自己欺骗自己，明明掩盖不住的事情偏要想法子掩盖。" },
  { word: "亡羊补牢", pinyin: "wáng yáng bǔ láo", meaning: "羊逃跑了再去修补羊圈，还不算晚。比喻出了问题以后想办法补救，可以防止继续受损失。" },
  { word: "狐假虎威", pinyin: "hú jiǎ hǔ wēi", meaning: "狐狸假借老虎的威势。比喻依仗别人的势力欺压人。" },
  { word: "拔苗助长", pinyin: "bá miáo zhù zhǎng", meaning: "比喻违反事物发展的客观规律，急于求成，反而把事情弄糟。" },
  { word: "井底之蛙", pinyin: "jǐng dǐ zhī wā", meaning: "井底的青蛙认为天只有井口那么大。比喻那些见识短浅的人。" },
  { word: "刻舟求剑", pinyin: "kè zhōu qiú jiàn", meaning: "比喻不懂事物已发展变化而仍静止地看问题。" },
  { word: "杯弓蛇影", pinyin: "bēi gōng shé yǐng", meaning: "将映在酒杯里的弓影误认为蛇。比喻因疑神疑鬼而引起恐惧。" },
  { word: "画蛇添足", pinyin: "huà shé tiān zú", meaning: "画蛇时给蛇添上脚。比喻做多余的事，反而不恰当。" },
  { word: "对牛弹琴", pinyin: "duì niú tán qín", meaning: "讥笑听话的人不懂对方说得是什么。用以讥笑说话的人不看对象。" },
  { word: "精卫填海", pinyin: "jīng wèi tián hǎi", meaning: "旧时比喻仇恨极深，立志报复。后比喻意志坚决，不畏艰难。" },
  { word: "愚公移山", pinyin: "yú gōng yí shān", meaning: "比喻坚持不懈地改造自然和坚定不移地进行斗争。" },
  { word: "画龙点睛", pinyin: "huà lóng diǎn jīng", meaning: "原形容梁代画家张僧繇作画的神妙。后多比喻写文章或讲话时，在关键处用几句话点明实质，使内容生动有力。" }
];

// Helper to get a random subset of idioms
export const getRandomIdioms = (count: number): Idiom[] => {
  const shuffled = [...idiomsData].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};
