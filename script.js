// 游戏数据存储
const gameData = {
    age: '',
    year: '',
    identity: '',
    taste: '',
    newyear: '',
    soundScore: 0,
    landmark: '',
    season: '',
    hero: ''
};

// 页面元素
const screens = document.querySelectorAll('.screen');
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');

// 第1站元素
const ageBtns = document.querySelectorAll('.age-card');
const ageResult = document.getElementById('ageResult');
const ageResultText = document.querySelector('#ageResult .result-text');
const station1Next = document.getElementById('station1Next');

// 第2站元素
const optionBtns = document.querySelectorAll('.option-card');
const station2Sub = document.getElementById('station2Sub');
const station2Next = document.getElementById('station2Next');

// 第3站元素
const tasteQuestion1 = document.getElementById('tasteQuestion1');
const tasteQuestion2 = document.getElementById('tasteQuestion2');
const tasteResult = document.getElementById('tasteResult');
const station3Next = document.getElementById('station3Next');

// 第4站元素
const soundCards = document.querySelectorAll('.sound-card');
const soundFinalResult = document.getElementById('soundFinalResult');
const station4Next = document.getElementById('station4Next');

// 第5站元素
const mapQuestion1 = document.getElementById('mapQuestion1');
const mapQuestion2 = document.getElementById('mapQuestion2');
const mapResult = document.getElementById('mapResult');
const station5Next = document.getElementById('station5Next');

// 第6站元素
const heroOtherInput = document.getElementById('heroOtherInput');
const heroResult = document.getElementById('heroResult');
const station6Next = document.getElementById('station6Next');

// 档案元素
const archiveAge = document.getElementById('archiveAge');
const archiveYear = document.getElementById('archiveYear');
const archiveIdentity = document.getElementById('archiveIdentity');
const archiveTaste = document.getElementById('archiveTaste');
const archiveSound = document.getElementById('archiveSound');
const archiveLandmark = document.getElementById('archiveLandmark');
const archiveSeason = document.getElementById('archiveSeason');
const archiveHero = document.getElementById('archiveHero');

// 年龄对应的年代和描述
const ageResponses = {
    '5-6': {
        year: '1967-1968',
        text: '📟 时光机锁定1967-1968年！那年的鲁桥，生产队的钟还没敲你就醒了，湖面上升起白雾，妈在灶台前烧柴火做饭。你还小，最大的事就是跟在姐姐屁股后头满村跑……'
    },
    '7-8': {
        year: '1969-1970',
        text: '📟 时光机锁定1969-1970年！那年的鲁桥，你已经背着布书包上学了，放学不是玩——是去湖边割草喂猪、拾柴火烧灶。不过偷空摘个莲蓬塞嘴里的时候，天底下没有比那更甜的……'
    },
    '9-10': {
        year: '1971-1972',
        text: '📟 时光机锁定1971-1972年！那年的鲁桥，你已经是个顶事的大孩子了。弟妹你带，饭你帮着做，布鞋你学着纳。可晚上趴在煤油灯下写作业的时候，心里还是个小姑娘……'
    },
    '11-13': {
        year: '1973-1975',
        text: '📟 时光机锁定1973-1975年！那年的鲁桥，你已经半个大人了。生产队的工分你挣过，湖里的活你干过，但大队放露天电影那天晚上，你跟伙伴挤在人群里看《红灯记》，高兴得什么都忘了……'
    }
};

// 第2站的子问题
const station2SubQuestions = {
    A: {
        title: '🪷 微山湖就是你们的粮仓和游乐场——',
        question: '你最常干的是哪样？',
        options: [
            '1️⃣ 捞菱角（水里一捞一把，生的直接啃，又脆又甜）',
            '2️⃣ 摘莲蓬（划着小船钻荷塘，衣服湿透了也高兴）',
            '3️⃣ 挖藕（冬天光着脚踩泥塘，冻得直跺脚，但挖出一截大藕比啥都高兴）',
            '4️⃣ 摸鱼/逮虾（手伸泥里摸，摸到一条能高兴一天）',
            '5️⃣ 拾鸭蛋（芦苇荡里找野鸭蛋，找到跟捡金子似的）'
        ],
        soul: '灵魂拷问：干活偷吃被大人发现过没？"先吃多少再拿多少回去？"😂',
        result: '📟 湖边长大的闺女认证通过！👍',
        follow: '追问一句：那个年代的菱角和莲蓬，是不是真比现在的甜？还是因为那时候没啥零食，啥都香？🤔 另外你冬天挖藕是不是脚冻裂了也去？那时候有没有蛤蜊油抹手？🧴',
        identity: '湖边小能手'
    },
    B: {
        title: '🌾 那个年代，割草喂猪、拾柴烧灶是每天的功课——',
        question: '你的装备是什么？',
        options: [
            '1️⃣ 背个竹筐/柳条筐（装满了背不动也得背）',
            '2️⃣ 拿把镰刀（大小刚好够手握，割草贼快）',
            '3️⃣ 啥都没有，手拔的！（你够硬核😂）'
        ],
        soul: '灵魂拷问：割草的时候是不是顺便玩了半天？跟小伙伴在田埂上追蝴蝶、逮蚂蚱、编草戒指？回家筐没满，路上现塞的？😂',
        result: '📟 干活摸鱼两不误认证通过！✅',
        follow: '你有没有过这种情况——筐里草不够满，底下塞了树枝撑起来假装满了？回家被妈一眼看穿？😂 那个年代的柴火，是不是灶膛里噼里啪啦烧起来的时候，整间屋子又暖又香？那个味道现在还记得不？',
        identity: '割草小达人'
    },
    C: {
        title: '👶 那个年代的老大，就是半个妈——',
        question: '你在家排老几？带弟妹的时候最头疼啥？',
        options: [
            '1️⃣ 弟弟哭个不停，你得背着他写作业',
            '2️⃣ 妹妹乱跑，你满村追',
            '3️⃣ 两个人抢东西，你两头哄',
            '4️⃣ 最怕他们摔着碰着，妈回来你得挨骂'
        ],
        soul: '做饭你从几岁开始学的？是不是踩着板凳够灶台？第一个学会做的是啥？疙瘩汤？糊饼？',
        result: '📟 那个年代的闺女，哪个不是从小就顶事？👍',
        follow: '你做饭有没有把锅烧糊过？第一次独立做饭是不是紧张得不行？😂 但那个年代的孩子，八九岁就能操持一家人的饭了，现在想想真厉害。',
        identity: '小小当家人'
    },
    D: {
        title: '🧵 那个年代的闺女，针线活是必修课——',
        question: '你最先学的是啥？',
        options: [
            '1️⃣ 纳鞋底（一针一针扎过去，鞋底厚得跟砖似的，能穿一年）',
            '2️⃣ 缝补衣服（新三年旧三年，缝缝补补又三年）',
            '3️⃣ 织毛衣/织围巾（毛线拆了织、织了拆，一件毛衣传仨孩子）',
            '4️⃣ 做布鞋（从剪样到缝帮到上底，全套都会）',
            '5️⃣ 绣花/纳鞋垫（鞋垫上绣个花，算那个年代的小奢侈了）'
        ],
        soul: '灵魂拷问：你有没有扎过手？扎了多少次才学会的？😂',
        result: '📟 手艺认证通过！✅',
        follow: '那个年代全家的鞋都是妈和姐姐做的，你肯定也贡献了不少双。现在想想，纳鞋底那个麻绳穿过布层的"嗤嗤"声，是不是还在耳边？🧵 另外你的针线活是妈教的还是自己琢磨的？你做的那双鞋，穿起来是不是比买的还舒服？',
        identity: '巧手小织女'
    },
    E: {
        title: '🤸 再苦的年代，孩子也是要玩的！',
        question: '你最爱玩啥？',
        options: [
            '1️⃣ 跳皮筋（那时候皮筋是用啥做的？自行车内胎剪的？还是攒的橡皮筋？）',
            '2️⃣ 丢沙包（沙包里装的是沙子还是豆子？）',
            '3️⃣ 抓子儿/抓石子（几个石子能玩一下午）',
            '4️⃣ 跳房子/跳格子（拿树枝在地上画线就行）',
            '5️⃣ 藏猫猫/捉迷藏（满村跑，躲草垛里、藏门后头）'
        ],
        soul: '灵魂拷问：玩疯了回家晚了，有没有挨过揍？😂',
        result: '📟 玩心不死认证通过！✅',
        follow: '那个年代没有玩具店，但啥都能玩——石子、树枝、泥巴、芦苇，湖边的孩子从来不缺乐子。你现在是不是还会想，那时候的开心咋那么容易呢？一个沙包就能乐一整天。',
        identity: '欢乐小玩家'
    }
};

// 味道选项
const tasteOptions = {
    A: '玉米面饼子/窝头',
    B: '红薯/地瓜干',
    C: '微山湖的鱼',
    D: '咸鸭蛋/咸菜',
    E: '贴饼子熬小鱼',
    F: '过年才能吃上的：炸丸子/炖肉/白面饺子'
};

// 新年期待选项
const newyearOptions = {
    A: '吃顿白面饺子/肉',
    B: '穿新衣裳',
    C: '放鞭炮',
    D: '走亲戚',
    E: '压岁钱'
};

// 声音答案（选项A为正确答案）
const soundAnswers = {
    1: { correct: 'B', response: '✅ 大队部钟声！那钟一响，全村人出动，下湖的、下地的、去饲养棚的，那是整个村子的心跳！' },
    2: { correct: 'A', response: '✅ 《东方红》！那时候有线广播大喇叭，早中晚各响一回，全村都听得到。你家的喇叭是不是挂在房梁上？早上一响全家起床！' },
    3: { correct: 'A', response: '✅ 京剧《沙家浜》！那个年代就这几出样板戏翻来覆去看，阿庆嫂的词你是不是到现在还能背两句？"来的都是客，全凭嘴一张~"' },
    4: { correct: 'A', response: '✅ 火车鸣笛！京沪线从旁边过！铁道游击队就是在这片铁道上打的！那个年代的火车是蒸汽机车，黑烟白汽的，你们是不是跑去看过？站在铁道边数车厢？' },
    5: { correct: 'A', response: '📟 夏天夜晚的声音！蛙叫蝉鸣，那就是你童年的催眠曲。那个年代没有空调没有电扇，晚上铺个凉席在院子里或者湖边，听着蛙声数星星就睡着了……' }
};

// 地图选项
const mapOptions = {
    A: '微山湖边/码头',
    B: '生产队场院/打谷场',
    C: '大队部/合作社',
    D: '鲁桥集市/赶会',
    E: '铁道边',
    F: '学校'
};

// 季节选项
const seasonOptions = {
    A: '春天——湖水解冻，芦苇冒芽',
    B: '夏天——湖里泡着不回来！摘莲蓬捞菱角',
    C: '秋天——收藕的季节！满湖金黄',
    D: '冬天——湖面结冰，踩冰玩耍'
};

// 英雄选项
const heroOptions = {
    1: { name: '妈', trait: '比如你身上那股子能扛的劲儿。你妈一个人操持一家老小吃穿，灯下纳鞋底、灶前蒸干粮，从没说过撑不住——你到现在也是，撑不住了也不说。' },
    2: { name: '爸', trait: '比如你话不多但心里有数的性格。你爸下湖干活回来再累也逗你们笑，那种"再难也把日子过下去"的劲儿，你继承了。' },
    3: { name: '奶奶', trait: '比如你身上那些书本上学不来的本事。奶奶那辈人，看天识天气、看水识鱼群、一把盐腌一缸菜、一双手养活一大家子——你现在操持家里的大大小小，用的还是她教的那些。' },
    4: { name: '铁道游击队/刘洪', trait: '比如你骨子里那股不服输的倔。在铁道边长大的孩子，从小听的就是"打鬼子"的故事，你知道真英雄就在家门口，你知道普通人也能干大事。' },
    5: { name: '样板戏里的英雄', trait: '比如你心里一直住着一个"该站出来就得站出来"的信念。那个年代的女孩子，嘴上不说，心里都想当阿庆嫂那样的人——又聪明又硬气。' },
    6: { name: '其他', trait: '那个人一定在你心里留下了很深的印记，到现在还在影响你。' }
};

// 切换屏幕
function goToScreen(screenId) {
    screens.forEach(screen => screen.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

// 开场动画结束后显示开始按钮
setTimeout(() => {
    startBtn.style.opacity = '1';
    startBtn.style.transform = 'translateY(0)';
}, 4500);

// 开始游戏
startBtn.addEventListener('click', () => {
    goToScreen('station1');
});

// 第1站：选择年龄
ageBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const age = btn.dataset.age;
        gameData.age = age;
        gameData.year = ageResponses[age].year;
        
        ageResultText.innerHTML = ageResponses[age].text;
        ageResult.classList.remove('hidden');
        station1Next.classList.remove('hidden');
    });
});

station1Next.addEventListener('click', () => {
    goToScreen('station2');
});

// 第2站：选择放学后的活动
optionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const option = btn.dataset.option;
        if (option && station2SubQuestions[option]) {
            const subQ = station2SubQuestions[option];
            gameData.identity = subQ.identity;
            
            let subHtml = `
                <p><strong>${subQ.title}</strong></p>
                <p>${subQ.question}</p>
                <div class="sub-options">
            `;
            subQ.options.forEach(opt => {
                subHtml += `<button class="sub-option-btn">${opt}</button>`;
            });
            subHtml += `</div><p>${subQ.soul}</p>`;
            
            station2Sub.innerHTML = subHtml;
            station2Sub.classList.remove('hidden');
            
            // 点击子选项后的处理
            setTimeout(() => {
                const subBtns = station2Sub.querySelectorAll('.sub-option-btn');
                subBtns.forEach(subBtn => {
                    subBtn.addEventListener('click', () => {
                        station2Sub.innerHTML = `<p>${subQ.result}</p><p>${subQ.follow}</p>`;
                        station2Next.classList.remove('hidden');
                    });
                });
            }, 100);
        }
    });
});

station2Next.addEventListener('click', () => {
    goToScreen('station3');
});

// 第3站：年代味道
document.querySelectorAll('[data-taste]').forEach(btn => {
    btn.addEventListener('click', () => {
        gameData.taste = tasteOptions[btn.dataset.taste];
        tasteQuestion1.classList.add('hidden');
        tasteQuestion2.classList.remove('hidden');
    });
});

document.querySelectorAll('[data-newyear]').forEach(btn => {
    btn.addEventListener('click', () => {
        gameData.newyear = newyearOptions[btn.dataset.newyear];
        tasteQuestion2.classList.add('hidden');
        tasteResult.innerHTML = `📟 味觉锚点锁定！<br><br>让我猜——你小时候是不是觉得咸鸭蛋的蛋黄是全世界最好吃的东西？一个蛋分四瓣，你那瓣里蛋黄最大的一口永远是最后吃的？🤤<br><br>贴饼子熬小鱼党举手——那个年代的铁锅，锅边饼子焦黄嘎脆，锅底小鱼鲜香，一铲子下去鱼和饼子一起吃，比现在啥山珍海味都香！<br><br>另外那个年代，你家是不是也用过粮票、布票？买肉要肉票，买布要布票，过年才舍得全用上？`;
        tasteResult.classList.remove('hidden');
        station3Next.classList.remove('hidden');
    });
});

station3Next.addEventListener('click', () => {
    goToScreen('station4');
});

// 声音播放功能
class SoundPlayer {
    constructor() {
        this.audioContext = null;
        this.isPlaying = false;
    }

    init() {
        if (!this.audioContext) {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
        return this.audioContext;
    }

    playBell() {
        const ctx = this.init();
        const now = ctx.currentTime;
        
        // 钟声效果
        const frequencies = [523.25, 392.00, 261.63, 392.00];
        
        frequencies.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            
            osc.connect(gain);
            gain.connect(ctx.destination);
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + i * 0.5);
            
            gain.gain.setValueAtTime(0.3, now + i * 0.5);
            gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.5 + 1);
            
            osc.start(now + i * 0.5);
            osc.stop(now + i * 0.5 + 1.5);
        });
    }

    playDongfanghong() {
        const ctx = this.init();
        const now = ctx.currentTime;
        
        // 《东方红》开头旋律
        const notes = [523.25, 659.25, 783.99, 1046.50, 783.99, 659.25, 523.25];
        const durations = [0.3, 0.3, 0.4, 0.6, 0.3, 0.3, 0.6];
        
        let time = now;
        notes.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            
            osc.connect(gain);
            gain.connect(ctx.destination);
            
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, time);
            
            gain.gain.setValueAtTime(0.2, time);
            gain.gain.exponentialRampToValueAtTime(0.01, time + durations[i]);
            
            osc.start(time);
            osc.stop(time + durations[i]);
            
            time += durations[i];
        });
    }

    playShajiabang() {
        const ctx = this.init();
        const now = ctx.currentTime;
        
        // 京剧风格旋律片段
        const notes = [659.25, 783.99, 880.00, 783.99, 659.25, 523.25, 659.25];
        
        let time = now;
        notes.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            
            osc.connect(gain);
            gain.connect(ctx.destination);
            
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(freq, time);
            
            gain.gain.setValueAtTime(0.15, time);
            gain.gain.exponentialRampToValueAtTime(0.01, time + 0.25);
            
            osc.start(time);
            osc.stop(time + 0.25);
            
            time += 0.25;
        });
    }

    playTrain() {
        const ctx = this.init();
        const now = ctx.currentTime;
        
        // 火车鸣笛声
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.exponentialRampToValueAtTime(100, now + 2);
        
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.3, now + 0.1);
        gain.gain.linearRampToValueAtTime(0.25, now + 1);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 2.5);
        
        osc.start(now);
        osc.stop(now + 2.5);
    }

    playSummer() {
        const ctx = this.init();
        const now = ctx.currentTime;
        
        // 青蛙叫声
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                
                osc.connect(gain);
                gain.connect(ctx.destination);
                
                osc.type = 'sine';
                osc.frequency.setValueAtTime(800 + Math.random() * 200, ctx.currentTime);
                
                gain.gain.setValueAtTime(0.1, ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
                
                osc.start(ctx.currentTime);
                osc.stop(ctx.currentTime + 0.2);
            }, i * 300);
        }
        
        // 知了叫声
        setTimeout(() => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            
            osc.connect(gain);
            gain.connect(ctx.destination);
            
            osc.type = 'square';
            osc.frequency.setValueAtTime(4000, ctx.currentTime);
            
            gain.gain.setValueAtTime(0.08, ctx.currentTime);
            gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5);
            
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + 1.5);
        }, 500);
    }

    play(soundType) {
        if (this.isPlaying) return;
        
        this.isPlaying = true;
        
        switch(soundType) {
            case 'bell':
                this.playBell();
                break;
            case 'dongfanghong':
                this.playDongfanghong();
                break;
            case 'shajiabang':
                this.playShajiabang();
                break;
            case 'train':
                this.playTrain();
                break;
            case 'summer':
                this.playSummer();
                break;
        }
        
        setTimeout(() => {
            this.isPlaying = false;
        }, 3000);
    }
}

const soundPlayer = new SoundPlayer();

// 第4站：年代声音
let currentSound = 1;
function checkSoundAnswer(soundNum, selectedAnswer) {
    const soundData = soundAnswers[soundNum];
    const resultDiv = document.getElementById(`sound${soundNum}Result`);
    
    if (selectedAnswer === soundData.correct) {
        gameData.soundScore++;
    }
    resultDiv.innerHTML = soundData.response;
    resultDiv.classList.remove('hidden');
    
    if (soundNum < 5) {
        setTimeout(() => {
            soundCards[soundNum - 1].classList.remove('active');
            soundCards[soundNum].classList.add('active');
            currentSound++;
        }, 2000);
    } else {
        setTimeout(() => {
            soundFinalResult.innerHTML = `声音密码验证完毕！答对 ${gameData.soundScore}/5 ✅<br><br>${gameData.soundScore === 5 ? '全对的话——样板戏你还会唱哪出？《红灯记》？"我家的表叔数不清"？😂' : ''}`;
            soundFinalResult.classList.remove('hidden');
            station4Next.classList.remove('hidden');
        }, 2000);
    }
}

// 为每个声音卡片的选项按钮添加事件监听器
soundCards.forEach((card, index) => {
    const soundNum = index + 1;
    const optionBtns = card.querySelectorAll('.sound-option-btn');
    optionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const selectedAnswer = btn.dataset.answer;
            // 标记选中状态
            optionBtns.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            // 验证答案
            checkSoundAnswer(soundNum, selectedAnswer);
        });
    });
    
    // 添加播放声音按钮事件
    const playBtn = card.querySelector('.play-sound-btn');
    if (playBtn) {
        playBtn.addEventListener('click', () => {
            const soundType = playBtn.dataset.sound;
            playBtn.classList.add('playing');
            soundPlayer.play(soundType);
            setTimeout(() => {
                playBtn.classList.remove('playing');
            }, 3000);
        });
    }
});

station4Next.addEventListener('click', () => {
    goToScreen('station5');
});

// 第5站：记忆地图
document.querySelectorAll('[data-map]').forEach(btn => {
    btn.addEventListener('click', () => {
        gameData.landmark = mapOptions[btn.dataset.map];
        mapQuestion1.classList.add('hidden');
        mapQuestion2.classList.remove('hidden');
    });
});

document.querySelectorAll('[data-season]').forEach(btn => {
    btn.addEventListener('click', () => {
        gameData.season = seasonOptions[btn.dataset.season];
        mapQuestion2.classList.add('hidden');
        mapResult.innerHTML = `📟 最后验证一下你的鲁桥血统——<br><br>"夜来"是什么意思？"杠赛来"呢？"揍嘛"呢？😂<br><br>这些你肯定张口就来！要是还能用鲁桥话说一句"杠赛来"，时光机给你加满星！⭐<br><br>额外加分题：你还记不记得大队放露天电影的时候，银幕挂在哪？你带不带小板凳？去晚了是不是只能坐反面看（人都是反的😂）？`;
        mapResult.classList.remove('hidden');
        station5Next.classList.remove('hidden');
    });
});

station5Next.addEventListener('click', () => {
    goToScreen('station6');
});

// 第6站：英雄帖
document.querySelectorAll('[data-hero]').forEach(btn => {
    btn.addEventListener('click', () => {
        const hero = btn.dataset.hero;
        if (hero == 6) {
            heroOtherInput.classList.remove('hidden');
            heroOtherInput.focus();
            heroOtherInput.addEventListener('blur', () => {
                if (heroOtherInput.value.trim()) {
                    gameData.hero = heroOtherInput.value.trim();
                    heroResult.innerHTML = `📟 英雄已确认！你身上至今还藏着TA的影子——<br><br>${heroOptions[6].trait}`;
                    heroResult.classList.remove('hidden');
                    station6Next.classList.remove('hidden');
                }
            });
        } else {
            gameData.hero = heroOptions[hero].name;
            heroResult.innerHTML = `📟 英雄已确认！你身上至今还藏着TA的影子——<br><br>${heroOptions[hero].trait}`;
            heroResult.classList.remove('hidden');
            station6Next.classList.remove('hidden');
        }
    });
});

station6Next.addEventListener('click', () => {
    // 填充档案
    archiveAge.textContent = `${gameData.age}岁`;
    archiveYear.textContent = `${gameData.year}年 · 山东济宁微山鲁桥`;
    archiveIdentity.textContent = gameData.identity;
    archiveTaste.textContent = gameData.taste;
    archiveSound.textContent = gameData.soundScore;
    archiveLandmark.textContent = gameData.landmark;
    archiveSeason.textContent = gameData.season;
    archiveHero.textContent = gameData.hero;
    
    goToScreen('final');
});

// 重新开始
restartBtn.addEventListener('click', () => {
    // 重置所有数据
    Object.keys(gameData).forEach(key => gameData[key] = '');
    gameData.soundScore = 0;
    
    // 重置所有界面元素
    screens.forEach(screen => screen.classList.remove('active'));
    document.getElementById('intro').classList.add('active');
    
    // 清空结果
    ageResultText.innerHTML = '';
    ageResult.classList.add('hidden');
    station2Sub.innerHTML = '';
    station2Sub.classList.add('hidden');
    tasteResult.innerHTML = '';
    tasteResult.classList.add('hidden');
    soundFinalResult.innerHTML = '';
    soundFinalResult.classList.add('hidden');
    mapResult.innerHTML = '';
    mapResult.classList.add('hidden');
    heroResult.innerHTML = '';
    heroResult.classList.add('hidden');
    
    // 隐藏下一页按钮
    station1Next.classList.add('hidden');
    station2Next.classList.add('hidden');
    station3Next.classList.add('hidden');
    station4Next.classList.add('hidden');
    station5Next.classList.add('hidden');
    station6Next.classList.add('hidden');
    
    // 显示问题
    tasteQuestion1.classList.remove('hidden');
    tasteQuestion2.classList.add('hidden');
    mapQuestion1.classList.remove('hidden');
    mapQuestion2.classList.add('hidden');
    
    // 重置声音问题
    soundCards.forEach((card, index) => {
        card.classList.toggle('active', index === 0);
        const input = card.querySelector('input');
        if (input) input.value = '';
        const result = card.querySelector('.answer-result');
        if (result) result.classList.add('hidden');
    });
    
    // 隐藏其他输入
    heroOtherInput.classList.add('hidden');
    heroOtherInput.value = '';
    
    // 重置开始按钮动画
    startBtn.style.opacity = '0';
    startBtn.style.transform = 'translateY(20px)';
    setTimeout(() => {
        startBtn.style.opacity = '1';
        startBtn.style.transform = 'translateY(0)';
    }, 4500);
});

// 返回上一站按钮事件
document.getElementById('station1Back').addEventListener('click', () => {
    goToScreen('intro');
});

document.getElementById('station2Back').addEventListener('click', () => {
    goToScreen('station1');
});

document.getElementById('station3Back').addEventListener('click', () => {
    goToScreen('station2');
});

document.getElementById('station4Back').addEventListener('click', () => {
    goToScreen('station3');
});

document.getElementById('station5Back').addEventListener('click', () => {
    goToScreen('station4');
});

document.getElementById('station6Back').addEventListener('click', () => {
    goToScreen('station5');
});

document.getElementById('finalBack').addEventListener('click', () => {
    goToScreen('station6');
});