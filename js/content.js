/* All text for the game, in English (en) and Simplified Chinese (zh).
   Edit wording here; the game logic lives in game.js. */
window.GAME = {
  ui: {
    title: { en: 'Right in His Eyes', zh: '在耶和华眼中看为正' },
    subtitle: { en: 'An escape game for the ECC Convocation 2026', zh: '2026年欧陆灵修会解谜游戏' },
    introBody: {
      en: 'Four kings of Judah walked the road you walk today. Each one met an obstacle, and each one met a quieter temptation. Climb all four steps, collect the four pieces of the eye, and open the last door.',
      zh: '犹大的四位王走过你们今天要走的路。每一位都遇到了阻碍，也都遇到了更隐蔽的试探。登上四层台阶，集齐眼睛的四块碎片，打开最后一道门。'
    },
    rules: [
      { en: 'You have 36 minutes. The clock keeps running if you go over.', zh: '你们有36分钟。超时后计时会继续。' },
      { en: 'Some choices are traps. Each trap adds 1 minute to your time.', zh: '有些选择是陷阱，每落入一个陷阱，用时加1分钟。' },
      { en: 'Every wrong answer adds 30 seconds, so think before you guess.', zh: '每次答错，用时加30秒，所以猜之前先想一想。' },
      { en: 'Have a Bible ready, on paper or in an app. Every king sends you searching the Scriptures.', zh: '请准备好圣经（纸本或手机应用都可以）。每一位王都需要你们查考圣经。' },
      { en: 'Each puzzle has three hints that open by themselves. The third one gives the answer. You can open a hint early for 1 minute.', zh: '每个谜题有三个提示，会自动出现，第三个提示就是答案。也可以提前打开提示，用时加1分钟。' },
      { en: 'One phone per team. Read aloud and solve together.', zh: '每队一部手机。大声读出来，一起解谜。' }
    ],
    teamLabel: { en: 'Team name', zh: '队名' },
    teamPlaceholder: { en: 'e.g. Valley of Berakah', zh: '例如：比拉迦谷' },
    start: { en: 'Start the climb', zh: '开始攀登' },
    left: { en: 'left', zh: '剩余' },
    over: { en: 'over', zh: '超时' },
    hintsTitle: { en: 'Hints', zh: '提示' },
    hintLocked: { en: 'Hint {n} opens in {t}', zh: '提示{n}将在{t}后出现' },
    hintNow: { en: 'Open hint {n} now (+1 min)', zh: '立即打开提示{n}（加1分钟）' },
    hintAnswer: { en: 'Answer', zh: '答案' },
    riddleLock: { en: 'Your four answers, in order', zh: '按顺序填入四个答案' },
    letterTitle: { en: 'The letter', zh: '那封书信' },
    prayerTitle: { en: 'Hezekiah’s prayer', zh: '希西家的祷告' },
    twistTap: { en: 'Tap a word the Assyrians twisted, then write the true word.', zh: '点击被亚述人改动的字词，写出经上原本的字词。' },
    twistWord: { en: 'Word: {w}', zh: '字词：{w}' },
    twistFix: { en: 'True word in place of “{w}”', zh: '代替“{w}”的原字词' },
    twistUndo: { en: 'Undo', zh: '撤销' },
    prayerCheck: { en: 'Spread the prayer before the LORD', zh: '在耶和华面前献上祷告' },
    prayerWrong: { en: '{n} of 6 twisted words are fixed. 30 seconds added.', zh: '6个被改动的字词中，已改正{n}个。用时加30秒。' },
    prayerExtra: { en: ' Words you marked that were never twisted: {m}.', zh: '你标出的字词中，有{m}个本来就没有被改动。' },
    openLock: { en: 'Open the lock', zh: '开锁' },
    lockWrong: { en: 'That code does not open the lock. 30 seconds added.', zh: '密码不对，用时加30秒。' },
    continue: { en: 'Continue', zh: '继续' },
    nextStep: { en: 'Climb to the next step', zh: '登上下一层台阶' },
    toFinale: { en: 'Go to the last door', zh: '前往最后一道门' },
    trapAdded: { en: 'Trap: 1 minute added to your time.', zh: '落入陷阱：用时加1分钟。' },
    trapAvoided: { en: 'Trap avoided.', zh: '避开了陷阱。' },
    fragmentTitle: { en: 'You found a piece of the eye', zh: '你们找到了眼睛的一块碎片' },
    scrollTitle: { en: 'Your scroll', zh: '你们的书卷' },
    scrollEmpty: { en: 'Every king you meet is written here.', zh: '你们遇见的每位王都会记在这里。' },
    years: { en: '{n} years', zh: '{n}年' },
    fell: { en: 'fell into the trap', zh: '落入陷阱' },
    avoided: { en: 'avoided the trap', zh: '避开陷阱' },
    restart: { en: 'Restart game', zh: '重新开始' },
    restartConfirm: { en: 'Restart the game? This team’s progress will be erased.', zh: '确定重新开始吗？本队进度将被清除。' },
    lastDoor: { en: 'Last door', zh: '最后一道门' },
    step: { en: 'Step {n}', zh: '第{n}层' },
    kidron: { en: 'Cast into the Kidron', zh: '已扔进汲沦溪' },
    clearRubble: { en: 'Clear rubble', zh: '清理瓦砾' },
    dust: { en: 'Only dust', zh: '只有尘土' },
    dustNear: { en: 'Only dust. {n} of the stones around it hide something.', zh: '只有尘土。周围有{n}块石头藏着东西。' },
    remember: { en: 'Remember this number. The last door asks for it.', zh: '记住这个数字，最后一道门会用到。' },
    sealed: { en: 'piece of the eye found', zh: '已找到眼睛碎片' },
    found: { en: 'Found {n} of {t}', zh: '已找到 {n}/{t}' },
    bookTitle: { en: 'The Book of the Law', zh: '律法书' },
    bookPiece: { en: 'A piece of the Book', zh: '律法书的一片' },
    josGate: { en: 'The lock opens once all {t} things are out of the rubble.', zh: '把{t}样东西都从瓦砾中找出来，锁才会打开。' },
    asaLock: { en: 'Verse numbers in 2 Chronicles 15 for what is still standing, in tablet order', zh: '留下之物在代下15章的节数，按石版顺序填写' },
    josLock: { en: 'Josiah’s age at each step, in the order they happened', zh: '按发生的顺序，填入约西亚每一步时的年龄' },
    finaleLock: { en: 'Years of each reign, in the order you climbed', zh: '按攀登的顺序，填入每位王作王的年数' },
    endTitle: { en: 'The door is open', zh: '门开了' },
    yourTime: { en: 'Your time', zh: '你们的用时' },
    inclTraps: { en: 'including {t} added for traps, hints and wrong answers', zh: '含陷阱、提示和错误答案加时{t}' },
    trapsFell: { en: 'Traps your team fell into', zh: '你们落入的陷阱' },
    noTraps: { en: 'None. Your team avoided every trap.', zh: '没有，你们避开了所有陷阱。' },
    reflectTitle: { en: 'Talk about it together', zh: '一起分享' },
    reflect: [
      { en: 'Which trap tempted your team the most? Why did it look like the sensible choice?', zh: '哪个陷阱最吸引你们？为什么它看起来像是明智的选择？' },
      { en: 'Each king started well. What helps us keep going when the obstacle is not an army but comfort, pride or the wrong friends?', zh: '每位王都有好的开始。当阻碍不是敌军，而是安逸、骄傲或交错朋友时，什么能帮助我们坚持下去？' },
      { en: 'Where will your eyes be fixed as you step into 2027?', zh: '迈入2027年，你的眼目要仰望哪里？' }
    ],
    playAgain: { en: 'Restart for the next team', zh: '为下一队重新开始' }
  },

  finalVerse: {
    text: {
      en: '“And Asa did what was right in the eyes of the LORD, as David his father had done.”',
      zh: '“亚撒效法他祖大卫行耶和华他神眼中看为正的事。”'
    },
    ref: { en: '1 Kings 15:11', zh: '王上 15:11' }
  },

  chapters: [
    {
      id: 'asa',
      king: { en: 'Asa', zh: '亚撒' },
      years: 41,
      steps: ['puzzle', 'trap', 'fragment'],
      title: { en: 'Asa: clear the land', zh: '亚撒：洁净全地' },
      intro: {
        en: 'Asa became king over a land full of altars to other gods. When Zerah the Cushite came with an army of a million, Asa prayed, and the LORD gave Judah the victory (2 Chronicles 14). Then the prophet Azariah told him: “If you seek Him, He will be found by you” (15:2).\n\nTap everything set up for other gods to cast it into the Kidron Valley. Leave standing what Asa kept or did for the LORD. Then open a Bible to 2 Chronicles 15: for each tablet still standing, find the verse that tells of it. The verse numbers, in tablet order, open the lock.',
        zh: '亚撒作王时，地上满了外邦神的坛。古实王谢拉率百万大军来攻，亚撒祷告，耶和华就使犹大得胜（代下14章）。先知亚撒利雅对他说：“你们若寻求他，就必寻见”（15:2）。\n\n点击所有为别神设立的东西，把它们扔进汲沦溪。亚撒为耶和华保留或所做的要留下。然后翻开圣经历代志下15章：找出记载每块留下石版的那一节。按石版顺序填入节数，打开锁。'
      },
      tiles: [
        { v: 12, name: { en: 'A covenant to seek the LORD with all their heart', zh: '立约尽心寻求耶和华' } },
        { name: { en: 'Altars of foreign gods', zh: '外邦神的坛' } },
        { name: { en: 'Sacred pillars', zh: '柱像' } },
        { name: { en: 'Asherah poles', zh: '木偶' } },
        { v: 18, name: { en: 'Silver and gold dedicated to God’s house', zh: '分别为圣的金银' } },
        { name: { en: 'Incense altars', zh: '日像' } },
        { name: { en: 'The idols his fathers had made', zh: '他列祖所造的偶像' } },
        { v: 8, name: { en: 'The altar of the LORD', zh: '耶和华的坛' } },
        { name: { en: 'Detestable idols in Judah and Benjamin', zh: '犹大和便雅悯地可憎的偶像' } },
        { name: { en: 'Idols in the cities taken from Ephraim', zh: '以法莲山地城中的偶像' } },
        { v: 14, name: { en: 'An oath sworn with shouting, trumpets and rams’ horns', zh: '大声欢呼、吹号吹角起誓' } },
        { name: { en: 'The queen mother’s image', zh: '太后的偶像' }, sub: { en: 'Made by Maacah, your grandmother', zh: '你祖母玛迦所造' } }
      ],
      answer: [12, 18, 8, 14],
      hints: [
        { en: 'Four tablets stay standing, and every one of them is in 2 Chronicles 15:8–18. The queen mother’s image must go too (15:16).', zh: '有四块石版要留下，都记在代下15:8–18。太后的偶像也要除掉（15:16）。' },
        { en: 'Keep the covenant, the silver and gold, the altar of the LORD and the oath. The covenant is verse 12.', zh: '留下立约、金银、耶和华的坛和起誓。立约是第12节。' },
        { en: 'The code is 12 18 8 14.', zh: '密码是 12 18 8 14。' }
      ],
      hintAt: [3, 5, 6.5],
      solved: {
        en: 'The land is clean. All Judah rejoiced at the oath, for they had sworn with all their heart and sought Him with all their soul, “and He was found by them, and the LORD gave them rest all around” (2 Chronicles 15:15).',
        zh: '全地洁净了。犹大众人为所起的誓欢喜，因他们是尽心起誓、尽意寻求耶和华，“耶和华就被他们寻见，且赐他们四境平安”（代下15:15）。'
      },
      trap: {
        scene: {
          en: 'Years later, Baasha king of Israel builds Ramah to cut off your road. Your treasury still holds the silver and gold of the LORD’s house. What do you do?',
          zh: '多年以后，以色列王巴沙修筑拉玛，要断绝你的道路。你的府库里还有耶和华殿里的金银。你怎么做？'
        },
        wise: { en: 'Leave the treasury alone. Remember how Zerah’s million fell, and wait for the LORD to answer before you move', zh: '不动府库。想想谢拉的百万大军是怎样败的，等候耶和华的回应再行动' },
        trap: { en: 'Send the silver and gold to Ben-Hadad of Aram. One treaty, and Baasha must withdraw without a single soldier lost', zh: '把金银送给亚兰王便哈达。只要一份盟约，巴沙就必须撤退，一个士兵也不会损失' },
        order: ['trap', 'wise'],
        trapResult: {
          en: 'This is what Asa did. Ben-Hadad helped, but the seer Hanani told him: “Because you have relied on the king of Syria, and have not relied on the LORD your God… you have done foolishly” (2 Chronicles 16:7–9).',
          zh: '亚撒就是这样做的。便哈达帮助了他，但先见哈拿尼对他说：“因你仰赖亚兰王，没有仰赖耶和华你的神……你这事行得愚昧”（代下16:7–9）。'
        },
        wiseResult: {
          en: 'Asa once relied on the LORD, and a million soldiers fell before him. Years later he forgot and sent the temple’s silver to Aram. You remembered.',
          zh: '亚撒曾经仰赖耶和华，百万大军就败在他面前。多年后他忘记了，把殿里的金银送给亚兰王。你们记住了。'
        },
        short: { en: 'Asa: the silver for Ben-Hadad', zh: '亚撒：把金银送给便哈达' }
      },
      fragment: {
        text: {
          en: '“For the eyes of the LORD run to and fro throughout the whole earth, to show Himself strong on behalf of those whose heart is loyal to Him.”',
          zh: '“耶和华的眼目遍察全地，要显大能帮助向他心存诚实的人。”'
        },
        ref: { en: '2 Chronicles 16:9', zh: '代下 16:9' }
      },
      reign: { en: 'Asa reigned 41 years in Jerusalem (1 Kings 15:10).', zh: '亚撒在耶路撒冷作王四十一年（王上15:10）。' }
    },

    {
      id: 'jeh',
      king: { en: 'Jehoshaphat', zh: '约沙法' },
      years: 25,
      steps: ['trap', 'puzzle', 'fragment'],
      title: { en: 'Jehoshaphat: the battle is God’s', zh: '约沙法：胜败在乎神' },
      trap: {
        scene: {
          en: 'Ahab king of Israel asks you to go to war with him at Ramoth Gilead. His 400 prophets promise victory. Only Micaiah, the LORD’s prophet, warns that Israel will be scattered on the mountains. What do you do?',
          zh: '以色列王亚哈邀你与他同去攻打基列的拉末。他的四百个先知都说必胜，只有耶和华的先知米该雅说，以色列人必散在山上。你怎么做？'
        },
        wise: { en: 'Thank Ahab, but stay out of this war. One true prophet outweighs four hundred', zh: '谢谢亚哈，但不参与这场战争。一位真先知胜过四百人' },
        trap: { en: 'Stand with your brother. Say “I am as you are, my people as your people.” Israel and Judah should be united, and you did ask for the prophets first', zh: '与弟兄站在一起，说“你我不分彼此，我的民与你的民一样”。以色列和犹大本该合一，而且你已经先求问过先知了' },
        order: ['wise', 'trap'],
        trapResult: {
          en: 'This is what Jehoshaphat did (2 Chronicles 18:3). Enemy chariots surrounded him and he barely escaped. The seer Jehu met him on the way home: “Should you help the wicked and love those who hate the LORD?” (2 Chronicles 19:2).',
          zh: '约沙法就是这样做的（代下18:3）。敌军的战车围住他，他险些丧命。回来时先见耶户对他说：“你岂当帮助恶人，爱那恨恶耶和华的人呢？”（代下19:2）'
        },
        wiseResult: {
          en: 'Jehoshaphat heard Micaiah’s warning and went anyway. Enemy chariots surrounded him and he barely escaped. You listened.',
          zh: '约沙法听了米该雅的警告却仍然去了，敌军的战车围住他，他险些丧命。你们听从了。'
        },
        short: { en: 'Jehoshaphat: riding out with Ahab', zh: '约沙法：与亚哈同去' }
      },
      intro: {
        en: 'A vast army of Moab, Ammon and Mount Seir is coming. Jehoshaphat proclaims a fast and prays: “We do not know what to do, but our eyes are on You.” The prophet Jahaziel answers: “The battle is not yours, but God’s.”\n\nLong before this day, Jehoshaphat had filled Judah with the Word of God. Search the Scriptures: open a Bible to 2 Chronicles 17–20 and answer the four riddles. Every answer is a number.',
        zh: '摩押人、亚扪人和西珥山人的大军来攻。约沙法宣告禁食，祷告说：“我们也不知道怎样行，我们的眼目单仰望你。”先知雅哈悉回答：“胜败不在乎你们，乃在乎神。”\n\n早在这一天之前，约沙法就让神的话充满了犹大。请查考圣经：翻开历代志下17–20章，回答四个谜题。每个答案都是一个数字。'
      },
      riddles: [
        { en: 'In which year of his reign did Jehoshaphat send men out to teach in the cities of Judah?', zh: '约沙法作王第几年，差派人到犹大各城教训百姓？' },
        { en: 'Count them: how many people are named as going out to teach with the Book of the Law?', zh: '数一数：带着律法书出去教训百姓的人，经上一共记了几个名字？' },
        { en: 'How old was Jehoshaphat when he became king?', zh: '约沙法登基的时候几岁？' },
        { en: 'On which day did the people gather in the Valley of Berakah?', zh: '众人在第几日聚集在比拉迦谷？' }
      ],
      answer: [3, 16, 35, 4],
      hints: [
        { en: 'Look in 2 Chronicles 17:7, 17:7–9, 20:31 and 20:26.', zh: '请看代下17:7、17:7–9、20:31和20:26。' },
        { en: 'For riddle 2, count the leaders, the Levites and the priests together. Riddle 1 is 3 and riddle 4 is 4.', zh: '第二题要把首领、利未人和祭司的名字一起数。第一题是3，第四题是4。' },
        { en: 'The code is 3 16 35 4.', zh: '密码是 3 16 35 4。' }
      ],
      hintAt: [2.5, 4, 5.5],
      solved: {
        en: 'The singers went out ahead of the army, and as they began to sing, the LORD set ambushes. Ammon and Moab turned on Mount Seir, then on each other. Judah needed three days to gather the spoil, and they named the place the Valley of Berakah, “blessing” (2 Chronicles 20:22–26).',
        zh: '歌唱的人走在军队前面，他们一开始歌唱赞美，耶和华就派伏兵。亚扪人和摩押人起来击杀西珥山人，然后又彼此击杀。犹大人收取财物三日，就称那地为比拉迦谷，意思是“称颂”（代下20:22–26）。'
      },
      fragment: {
        text: {
          en: '“Nor do we know what to do, but our eyes are upon You.”',
          zh: '“我们也不知道怎样行，我们的眼目单仰望你。”'
        },
        ref: { en: '2 Chronicles 20:12', zh: '代下 20:12' }
      },
      reign: { en: 'Jehoshaphat reigned 25 years in Jerusalem (2 Chronicles 20:31).', zh: '约沙法在耶路撒冷作王二十五年（代下20:31）。' }
    },

    {
      id: 'hez',
      king: { en: 'Hezekiah', zh: '希西家' },
      years: 29,
      steps: ['puzzle', 'trap', 'fragment'],
      title: { en: 'Hezekiah: spread the letter', zh: '希西家：在耶和华面前展开书信' },
      intro: {
        en: 'Sennacherib’s commander surrounds Jerusalem and sends Hezekiah a letter. Hezekiah takes it up to the house of the LORD, spreads it out before Him, and prays (2 Kings 19:14).\n\nBut the Assyrians have twisted his prayer: 6 words below are wrong. Open a Bible to 2 Kings 19:15–19, compare word by word, tap each twisted word and write the true one. Any translation works.',
        zh: '西拿基立的将军围困耶路撒冷，又送信给希西家。希西家把书信拿到耶和华的殿，在耶和华面前展开，向耶和华祷告（王下19:14）。\n\n但亚述人篡改了他的祷告：下面有6个字词是错的。请翻开圣经王下19:15–19，逐字对照，点击每个被改动的字词，写出原本的字词。任何译本都可以。'
      },
      letter: {
        text: {
          en: 'Do not let your God in whom you trust deceive you, saying, “Jerusalem shall not be given into the hand of the king of Assyria.” You have heard what the kings of Assyria have done to all lands… Have the gods of the nations delivered them?',
          zh: '不要听你所倚靠的神欺哄你说：“耶路撒冷必不交在亚述王的手中。”你总听说亚述诸王向列国所行的……这些国的神何曾救了这些国呢？'
        },
        ref: { en: '2 Kings 19:10–12', zh: '王下 19:10–12' }
      },
      /* The prayer as tappable words: English splits on spaces, Chinese on |.
         {n:word} is twisted word n as shown; twist[n] lists the true words accepted. */
      prayer: {
        en: '“LORD, the God of Israel, enthroned above the {0:clouds}, You alone are God of all the kingdoms of the earth. You have made heaven and earth. Incline Your ear, O LORD, and hear; {1:lift} Your eyes, O LORD, and see. Hear the words Sennacherib has sent to mock the {2:mighty} God. Truly, LORD, the kings of Assyria have laid waste the nations and their lands, and have thrown their gods into the {3:river}, for they were not gods, but the work of men’s hands, wood and {4:gold}. So they destroyed them. Now, O LORD our God, save us from his hand, that all the kingdoms of the earth may {5:fear} that You alone, O LORD, are God.”',
        zh: '“坐在|{0:云彩}|上|耶和华|以色列的神啊，|你是|天下|万国的神，|你曾|创造|天地。|耶和华啊，|求你|侧耳|而听；|耶和华啊，|求你|{1:举目}|而看；|要听|西拿基立|打发使者|来辱骂|{2:全能}|神的话。|耶和华啊，|亚述诸王|果然|使列国|和列国之地|变为荒凉，|将列国的|神像|都扔在|{3:河}|里，|因为它|本不是神，|乃是|人手所造的，|是木头|{4:金子}|的，|所以|灭绝它。|耶和华|我们的神啊，|现在|求你|救我们|脱离|亚述王的手，|使天下|万国|都|{5:惧怕}|惟独你|耶和华|是神。”'
      },
      /* Accepted true words for each twisted word, in either language.
         Answers are compared without spaces, punctuation, capitals or a leading "the". */
      twist: [
        ['cherubim', 'cherubims', 'cherubs', 'cherub', '基路伯', '二基路伯'],
        ['open', '睁眼', '睁', '睁开', '睁开眼', '睁眼睛'],
        ['living', '永生', '永生神'],
        ['fire', 'fires', '火', '火里'],
        ['stone', 'stones', '石头', '石'],
        ['know', 'mayknow', '知道']
      ],
      hints: [
        { en: 'Exactly 6 words are twisted. Read 2 Kings 19:15–19 slowly beside the screen; Isaiah 37:16–20 has the same prayer. A marked word you change your mind about can be undone.', zh: '正好有6个字词被改动。把王下19:15–19放在旁边慢慢对照；以赛亚书37:16–20也有同样的祷告。标错的字词可以撤销。' },
        { en: 'The first three: what God is enthroned above, what Hezekiah asks God to do with His eyes, and what kind of God Sennacherib mocked. They are cherubim, open and living.', zh: '前三个是：神坐在什么之上，希西家求神怎样看，西拿基立辱骂的是怎样的神。答案是基路伯、睁眼、永生。' },
        { en: 'clouds → cherubim, lift → open, mighty → living, river → fire, gold → stone, fear → know.', zh: '云彩 → 基路伯，举目 → 睁眼，全能 → 永生，河 → 火，金子 → 石头，惧怕 → 知道。' }
      ],
      hintAt: [3, 5, 6.5],
      solved: {
        en: 'Isaiah sent word to Hezekiah: “Because you have prayed to Me against Sennacherib king of Assyria, I have heard.” That night the angel of the LORD struck 185,000 in the Assyrian camp (2 Kings 19:20, 35).',
        zh: '以赛亚打发人去见希西家说：“你既然求我攻击亚述王西拿基立，我已听见了。”当夜耶和华的使者在亚述营中杀了十八万五千人（王下19:20，35）。'
      },
      trap: {
        scene: {
          en: 'The LORD healed Hezekiah and made the shadow go back ten steps on the stairway of Ahaz. Now envoys from Babylon arrive with letters and a gift. They want to see your kingdom. What do you do?',
          zh: '耶和华医治了希西家，又使亚哈斯日晷上的日影往后退了十度。现在巴比伦的使者带着书信和礼物来了，他们想看看你的国。你怎么做？'
        },
        wise: { en: 'Welcome them warmly, and make sure they leave knowing the sign was the LORD’s doing, not yours', zh: '热情接待他们，并让他们知道那神迹是耶和华所行的，不是你' },
        trap: { en: 'Give them a full tour of the treasury and the armoury. Babylon is a useful ally against Assyria, and allies want to see strength', zh: '带他们参观宝库和军器库。巴比伦是对抗亚述的好盟友，盟友要看到你的实力' },
        order: ['trap', 'wise'],
        trapResult: {
          en: 'This is what Hezekiah did. His heart had become proud (2 Chronicles 32:25), and Isaiah told him: “All that is in your house… shall be carried to Babylon; nothing shall be left” (2 Kings 20:17).',
          zh: '希西家就是这样做的。他心里骄傲（代下32:25），以赛亚对他说：“凡你家里所有的……都要被掳到巴比伦去，不留下一样”（王下20:17）。'
        },
        wiseResult: {
          en: 'The envoys came to ask about the wonder God had done (2 Chronicles 32:31). Hezekiah showed them his treasures instead. You pointed them to God.',
          zh: '使者是来访问神所行的奇事（代下32:31），希西家却给他们看自己的财宝。你们把他们指向了神。'
        },
        short: { en: 'Hezekiah: the treasure house for Babylon', zh: '希西家：给巴比伦人看宝库' }
      },
      fragment: {
        text: {
          en: '“Incline Your ear, O LORD, and hear; open Your eyes, O LORD, and see.”',
          zh: '“耶和华啊，求你侧耳而听；耶和华啊，求你睁眼而看。”'
        },
        ref: { en: '2 Kings 19:16', zh: '王下 19:16' }
      },
      reign: { en: 'Hezekiah reigned 29 years in Jerusalem (2 Kings 18:2).', zh: '希西家在耶路撒冷作王二十九年（王下18:2）。' }
    },

    {
      id: 'jos',
      king: { en: 'Josiah', zh: '约西亚' },
      years: 31,
      steps: ['puzzle', 'trap', 'fragment'],
      title: { en: 'Josiah: the Book in the rubble', zh: '约西亚：瓦砾中的律法书' },
      intro: {
        en: 'The house of the LORD has been neglected for years. Somewhere in the rubble lie four things that mark the steps of Josiah’s life, and the four torn pieces of the Book of the Law. Find all eight to open the lock.\n\nDig carefully. A stone that hides only dust adds 5 seconds and shows how many of the stones around it, diagonals included, hide something. A 0 clears the stones around it for free. Three stones are already cleared: start there.\n\nEach thing you find points to a verse. Look it up in your Bible, work out how old Josiah was at each step, and open the lock.',
        zh: '耶和华的殿荒废多年。瓦砾中藏着标记约西亚一生脚步的四样东西，还有律法书被撕开的四片。八样都找到，锁才会打开。\n\n小心挖掘。每清理一块只有尘土的石头，用时加5秒；它会显示周围（包括斜角）有几块石头藏着东西。显示0的石头会自动清开周围的石头，不加时间。已经有三块石头清理好了，从那里开始。\n\n每样东西都指向一节经文。请在圣经中查出来，算出约西亚每一步时的年龄，打开锁。'
      },
      cols: 6,
      rubbleCount: 48,
      open: [5, 23, 39],
      items: {
        6: { icon: 'lamp', name: { en: 'An oil lamp', zh: '油灯' }, clue: { en: '2 Chronicles 34:3. In which year of his reign did he begin to seek the God of his father David?', zh: '代下34:3：他作王第几年开始寻求他祖大卫的神？' } },
        7: { icon: 'scroll', piece: 0, text: { en: 'He did what was right in the eyes of the LORD', zh: '约西亚行耶和华' } },
        15: { icon: 'crown', name: { en: 'A small crown', zh: '小冠冕' }, clue: { en: '2 Kings 22:1. How old was Josiah when he became king?', zh: '王下22:1：约西亚登基的时候几岁？' } },
        16: { icon: 'scroll', piece: 1, text: { en: 'and walked in all the way of David his father,', zh: '眼中看为正的事，' } },
        25: { icon: 'trowel', name: { en: 'A mason’s trowel', zh: '泥瓦匠的抹子' }, clue: { en: '2 Chronicles 34:8. In which year of his reign did he send men to repair the house of the LORD?', zh: '代下34:8：他作王第几年差人修理耶和华的殿？' } },
        38: { icon: 'scroll', piece: 2, text: { en: 'and he did not turn aside', zh: '效法他祖大卫所行的，' } },
        44: { icon: 'hammer', name: { en: 'A hammer', zh: '锤子' }, clue: { en: '2 Chronicles 34:3. In which year of his reign did he begin to purge Judah and Jerusalem of the idols?', zh: '代下34:3：他作王第几年开始洁净犹大和耶路撒冷，除掉偶像？' } },
        45: { icon: 'scroll', piece: 3, text: { en: 'to the right or to the left.', zh: '不偏左右。' } }
      },
      bookRef: { en: '2 Kings 22:2', zh: '王下22:2' },
      answer: [8, 16, 20, 26],
      hints: [
        { en: 'Start from the three cleared stones. If a number already has that many hidden stones around it, every one of them hides something: tap them. Compare two numbers that share stones. Josiah’s age is 8 plus the year of his reign.', zh: '从三块已清理的石头开始。如果某个数字周围未清理的石头正好就是那么多块，它们都藏着东西，直接点开。比较两个共用石头的数字。约西亚的年龄是8加上他作王的年数。' },
        { en: 'The pieces of the Book lie at row 2 column 2, row 3 column 5, row 7 column 3 and row 8 column 4. He sought God in the 8th year of his reign, began the purge in the 12th, and repaired the temple in the 18th.', zh: '律法书的碎片在第2行第2列、第3行第5列、第7行第3列和第8行第4列。他作王第八年寻求神，第十二年开始洁净全地，第十八年修殿。' },
        { en: 'The code is 8 16 20 26. The lock is open now, even if the rubble is not cleared.', zh: '密码是 8 16 20 26。即使瓦砾还没清完，锁现在也可以打开了。' }
      ],
      hintAt: [3, 5, 6.5],
      solved: {
        en: 'Hilkiah the high priest found the Book of the Law in the house of the LORD. When Josiah heard its words, he tore his clothes and humbled himself (2 Kings 22:8–11).\n\nDid you notice? The last two ages read 2026.',
        zh: '大祭司希勒家在耶和华殿里得了律法书。约西亚听见律法书上的话，就撕裂衣服，在神面前自卑（王下22:8–11）。\n\n你们注意到了吗？最后两个年龄连起来是2026。'
      },
      trap: {
        scene: {
          en: 'Pharaoh Neco marches north to Carchemish and passes through your land. He sends word: “God has commanded me to hurry. Stop opposing God, who is with me.” What do you do?',
          zh: '法老尼哥北上攻打迦基米施，经过你的地。他差人来说：“神吩咐我速行，你不要干预神的事，因为神是与我同在。”你怎么做？'
        },
        wise: { en: 'Let Neco pass. Strange as it is, an unexpected messenger may be speaking for God', zh: '让尼哥过去。虽然奇怪，但意想不到的人也可能在替神说话' },
        trap: { en: 'Stop him at Megiddo. An Egyptian army in your land cannot be trusted, whatever he claims about God', zh: '在米吉多拦住他。埃及大军进入你的地，不管他怎样说神，都不可信' },
        order: ['trap', 'wise'],
        trapResult: {
          en: 'This is what Josiah did. He “did not heed the words of Necho from the mouth of God” and archers wounded him at Megiddo (2 Chronicles 35:22–23).',
          zh: '约西亚就是这样做的。他“不听从神借尼哥之口所说的话”，在米吉多被弓箭手射伤（代下35:22–23）。'
        },
        wiseResult: {
          en: 'God can speak through an unexpected messenger. Josiah would not listen, and he died after the battle at Megiddo. You listened.',
          zh: '神可以借意想不到的人说话。约西亚不肯听，在米吉多一战后死了。你们听从了。'
        },
        short: { en: 'Josiah: the battle at Megiddo', zh: '约西亚：米吉多之战' }
      },
      fragment: {
        text: {
          en: '“Your eyes shall not see all the calamity which I will bring on this place.”',
          zh: '“我要降与这地的一切灾祸，你也不至亲眼看见。”'
        },
        ref: { en: '2 Kings 22:20', zh: '王下 22:20' }
      },
      reign: { en: 'Josiah reigned 31 years in Jerusalem (2 Kings 22:1).', zh: '约西亚在耶路撒冷作王三十一年（王下22:1）。' }
    }
  ],

  finale: {
    id: 'fin',
    steps: ['finale'],
    title: { en: 'The last door', zh: '最后一道门' },
    intro: {
      en: 'Four kings, four reigns. Each one began by doing what was right in the eyes of the LORD. Enter how many years each king reigned, in the order you climbed.',
      zh: '四位王，四段在位年数。每一位都是从行耶和华眼中看为正的事开始的。按你们攀登的顺序，输入每位王作王的年数。'
    },
    answer: [41, 25, 29, 31],
    hints: [
      { en: 'Each reign was given when you found a piece of the eye. Asa reigned 41 years.', zh: '每找到一块眼睛碎片时，都告诉过你们那位王作王的年数。亚撒作王41年。' },
      { en: 'Jehoshaphat reigned 25 years. Now Hezekiah and Josiah.', zh: '约沙法作王25年。还有希西家和约西亚。' },
      { en: 'The code is 41 25 29 31.', zh: '密码是 41 25 29 31。' }
    ],
    hintAt: [1, 2, 2.5]
  }
};
