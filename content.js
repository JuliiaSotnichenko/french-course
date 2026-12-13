// Course content: A1 -> B1. Each unit = 3 lessons (Words, Conversation, Read & Speak).
// words: [french, english, emoji]
// phrases: [french, english]
// dialogue: [speaker, french, english]
// reading: { title, text, en, q: [[question, [options...], correctIndex]] }
// speak: [prompt (fr), prompt (en), model answer (fr)]
window.COURSE = [
  // ───────────────────────── A1 ─────────────────────────
  {
    id: 'a1-01', level: 'A1', title: 'Bonjour !', en: 'Hello & goodbye',
    tip: 'Use "tu" with friends and family, "vous" with strangers, older people and at work. "Salut" is only for friends.',
    words: [
      ['bonjour', 'hello / good morning', '👋'], ['bonsoir', 'good evening', '🌆'],
      ['salut', 'hi / bye (informal)', '🙌'], ['au revoir', 'goodbye', '🚪'],
      ['à bientôt', 'see you soon', '⏳'], ['merci', 'thank you', '🙏'],
      ['s\'il vous plaît', 'please (formal)', '🤲'], ['pardon', 'sorry / excuse me', '😅'],
      ['oui', 'yes', '✅'], ['non', 'no', '❌'],
    ],
    phrases: [
      ['Comment ça va ?', 'How are you? (informal)'], ['Ça va bien, merci. Et toi ?', 'I\'m fine, thanks. And you?'],
      ['Comment allez-vous ?', 'How are you? (formal)'], ['Très bien, merci.', 'Very well, thank you.'],
      ['Bonne journée !', 'Have a nice day!'],
    ],
    dialogue: [
      ['Léa', 'Salut Marc ! Comment ça va ?', 'Hi Marc! How are you?'],
      ['Marc', 'Ça va bien, merci. Et toi ?', 'I\'m fine, thanks. And you?'],
      ['Léa', 'Pas mal ! Tu vas au travail ?', 'Not bad! Are you going to work?'],
      ['Marc', 'Oui. Bonne journée, Léa !', 'Yes. Have a nice day, Léa!'],
      ['Léa', 'Merci, toi aussi. À bientôt !', 'Thanks, you too. See you soon!'],
    ],
    reading: {
      title: 'Le matin',
      text: 'Le matin, je dis bonjour à mon voisin. Il s\'appelle Paul. Il dit toujours : « Bonjour ! Comment allez-vous ? » Je réponds : « Très bien, merci ! » Le soir, je dis bonsoir.',
      en: 'In the morning, I say hello to my neighbour. His name is Paul. He always says: "Hello! How are you?" I answer: "Very well, thank you!" In the evening, I say good evening.',
      q: [
        ['Qui est Paul ?', ['le voisin', 'le frère', 'le professeur'], 0],
        ['Le soir, on dit…', ['bonjour', 'bonsoir', 'merci'], 1],
      ],
    },
    speak: [
      ['Comment ça va ?', 'How are you?', 'Ça va bien, merci. Et toi ?'],
      ['Dites bonjour à un collègue.', 'Say hello to a colleague (formal).', 'Bonjour ! Comment allez-vous ?'],
      ['Dites au revoir à un ami.', 'Say goodbye to a friend.', 'Salut ! À bientôt !'],
    ],
  },
  {
    id: 'a1-02', level: 'A1', title: 'Je me présente', en: 'Introducing yourself',
    tip: 'Many nationalities add -e for women: français → française, américain → américaine. "J\'ai 30 ans" — in French you "have" an age.',
    words: [
      ['je m\'appelle', 'my name is', '🏷️'], ['j\'habite à', 'I live in', '🏠'],
      ['je viens de', 'I come from', '🧭'], ['j\'ai … ans', 'I am … years old', '🎂'],
      ['le pays', 'the country', '🗺️'], ['la ville', 'the city', '🏙️'],
      ['ukrainien / ukrainienne', 'Ukrainian', '🇺🇦'], ['français / française', 'French', '🇫🇷'],
      ['je travaille', 'I work', '💼'], ['enchanté(e)', 'nice to meet you', '🤝'],
    ],
    phrases: [
      ['Comment tu t\'appelles ?', 'What\'s your name?'], ['Tu viens d\'où ?', 'Where are you from?'],
      ['Tu habites où ?', 'Where do you live?'], ['Tu as quel âge ?', 'How old are you?'],
      ['Qu\'est-ce que tu fais dans la vie ?', 'What do you do for a living?'],
    ],
    dialogue: [
      ['Hugo', 'Bonjour ! Je m\'appelle Hugo. Et toi ?', 'Hello! My name is Hugo. And you?'],
      ['{name}', 'Moi, c\'est {name}. Enchanté{e} !', 'I\'m {name}. Nice to meet you!'],
      ['Hugo', 'Enchanté ! Tu viens d\'où ?', 'Nice to meet you! Where are you from?'],
      ['{name}', 'Je viens {from}, mais j\'habite à {city}.', 'I come from {countryEn}, but I live in {city}.'],
      ['Hugo', 'Super ! Qu\'est-ce que tu fais dans la vie ?', 'Great! What do you do?'],
      ['{name}', 'Je suis {job}.', 'I\'m {jobEn}.'],
    ],
    reading: {
      title: 'Voici Sofia',
      text: 'Bonjour ! Je m\'appelle Sofia. J\'ai trente-deux ans. Je viens d\'Italie, mais j\'habite à Paris. Je travaille dans un hôtel. J\'aime beaucoup Paris !',
      en: 'Hello! My name is Sofia. I am thirty-two. I come from Italy, but I live in Paris. I work in a hotel. I really like Paris!',
      q: [
        ['Sofia vient d\'où ?', ['de France', 'd\'Italie', 'd\'Espagne'], 1],
        ['Où travaille Sofia ?', ['dans une banque', 'dans un hôtel', 'dans un café'], 1],
      ],
    },
    speak: [
      ['Comment tu t\'appelles ?', 'What\'s your name?', 'Je m\'appelle {name}.'],
      ['Tu viens d\'où ?', 'Where are you from?', 'Je viens {from}. Je suis {nat}.'],
      ['Tu habites où ?', 'Where do you live?', 'J\'habite à {city}.'],
    ],
  },
  {
    id: 'a1-03', level: 'A1', title: 'Les nombres 0–20', en: 'Numbers 0–20',
    tip: 'Before a vowel, numbers link: "deux ans" sounds like "deu-z-an", "six ans" like "si-z-an".',
    words: [
      ['zéro', '0', '0️⃣'], ['un, deux, trois', '1, 2, 3', '1️⃣'], ['quatre, cinq', '4, 5', '4️⃣'],
      ['six, sept', '6, 7', '6️⃣'], ['huit, neuf, dix', '8, 9, 10', '🔟'], ['onze, douze', '11, 12', '🕛'],
      ['treize, quatorze', '13, 14', '🔢'], ['quinze, seize', '15, 16', '🔢'],
      ['dix-sept, dix-huit', '17, 18', '🔢'], ['dix-neuf, vingt', '19, 20', '🔢'],
    ],
    phrases: [
      ['Quel est ton numéro de téléphone ?', 'What\'s your phone number?'], ['C\'est le zéro six, douze…', 'It\'s 06, 12…'],
      ['Combien ?', 'How many? / How much?'], ['J\'ai deux enfants.', 'I have two children.'],
      ['Tu peux répéter, s\'il te plaît ?', 'Can you repeat, please?'],
    ],
    dialogue: [
      ['Paul', 'Tu me donnes ton numéro ?', 'Will you give me your number?'],
      ['Nina', 'Oui. C\'est le zéro six, quinze, huit, douze, vingt.', 'Yes. It\'s 06 15 08 12 20.'],
      ['Paul', 'Pardon, tu peux répéter, s\'il te plaît ?', 'Sorry, can you repeat, please?'],
      ['Nina', 'Zéro six, quinze, huit, douze, vingt.', '06, 15, 08, 12, 20.'],
      ['Paul', 'Merci ! Je t\'appelle ce soir.', 'Thanks! I\'ll call you tonight.'],
    ],
    reading: {
      title: 'Dans ma classe',
      text: 'Dans ma classe de français, il y a quinze étudiants. Il y a huit femmes et sept hommes. La classe commence à dix heures. Il y a douze tables et une grande fenêtre.',
      en: 'In my French class, there are fifteen students. There are eight women and seven men. The class starts at ten o\'clock. There are twelve tables and a big window.',
      q: [
        ['Combien d\'étudiants ?', ['douze', 'quinze', 'dix'], 1],
        ['Combien de femmes ?', ['huit', 'sept', 'six'], 0],
      ],
    },
    speak: [
      ['Comptez de un à dix.', 'Count from 1 to 10.', 'Un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix.'],
      ['Tu as des frères et sœurs ?', 'Do you have brothers and sisters?', '{siblings}'],
      ['Dites : 14, 16, 19.', 'Say: 14, 16, 19.', 'Quatorze, seize, dix-neuf.'],
    ],
  },
  {
    id: 'a1-04', level: 'A1', title: 'Les nombres et les prix', en: 'Numbers 20–100 & prices',
    tip: '70 = soixante-dix (60+10), 80 = quatre-vingts (4×20), 90 = quatre-vingt-dix (4×20+10). In Belgium and Switzerland they say septante and nonante.',
    words: [
      ['trente', '30', '🔢'], ['quarante', '40', '🔢'], ['cinquante', '50', '🔢'],
      ['soixante', '60', '🔢'], ['soixante-dix', '70', '🔢'], ['quatre-vingts', '80', '🔢'],
      ['quatre-vingt-dix', '90', '🔢'], ['cent', '100', '💯'], ['l\'euro', 'euro', '💶'],
      ['ça coûte', 'it costs', '🏷️'],
    ],
    phrases: [
      ['Ça coûte combien ?', 'How much is it?'], ['C\'est cher !', 'It\'s expensive!'],
      ['Ce n\'est pas cher.', 'It\'s not expensive.'], ['Je peux payer par carte ?', 'Can I pay by card?'],
      ['Voilà, merci.', 'Here you are, thanks.'],
    ],
    dialogue: [
      ['Cliente', 'Bonjour ! Ce pull coûte combien ?', 'Hello! How much is this sweater?'],
      ['Vendeur', 'Il coûte quarante-cinq euros.', 'It costs 45 euros.'],
      ['Cliente', 'Et la robe ?', 'And the dress?'],
      ['Vendeur', 'Soixante-dix-neuf euros.', '79 euros.'],
      ['Cliente', 'Je prends le pull. Je peux payer par carte ?', 'I\'ll take the sweater. Can I pay by card?'],
      ['Vendeur', 'Oui, bien sûr.', 'Yes, of course.'],
    ],
    reading: {
      title: 'Au marché',
      text: 'Au marché, les tomates coûtent trois euros le kilo. Le fromage coûte douze euros. Un grand bouquet de fleurs coûte vingt-cinq euros. Aujourd\'hui, je dépense quarante euros.',
      en: 'At the market, tomatoes cost three euros a kilo. The cheese costs twelve euros. A big bouquet of flowers costs twenty-five euros. Today I spend forty euros.',
      q: [
        ['Le fromage coûte…', ['3 €', '12 €', '25 €'], 1],
        ['Combien je dépense ?', ['40 €', '14 €', '50 €'], 0],
      ],
    },
    speak: [
      ['Dites : 75, 82, 99.', 'Say: 75, 82, 99.', 'Soixante-quinze, quatre-vingt-deux, quatre-vingt-dix-neuf.'],
      ['Demandez le prix d\'un café.', 'Ask the price of a coffee.', 'Le café coûte combien, s\'il vous plaît ?'],
      ['Tu as quel âge ?', 'How old are you?', '{age}'],
    ],
  },
  {
    id: 'a1-05', level: 'A1', title: 'Quel temps fait-il ?', en: 'The weather',
    tip: 'Weather uses "il fait" + adjective (il fait beau, il fait froid) or a verb on its own: il pleut (it rains), il neige (it snows).',
    words: [
      ['il fait beau', 'it\'s nice weather', '☀️'], ['il fait mauvais', 'the weather is bad', '🌧️'],
      ['il fait chaud', 'it\'s hot', '🥵'], ['il fait froid', 'it\'s cold', '🥶'],
      ['il pleut', 'it\'s raining', '☔'], ['il neige', 'it\'s snowing', '❄️'],
      ['il y a du vent', 'it\'s windy', '💨'], ['il y a des nuages', 'it\'s cloudy', '☁️'],
      ['le soleil', 'the sun', '🌞'], ['la température', 'the temperature', '🌡️'],
    ],
    phrases: [
      ['Quel temps fait-il ?', 'What\'s the weather like?'], ['Il fait vingt degrés.', 'It\'s twenty degrees.'],
      ['Quel beau temps aujourd\'hui !', 'What lovely weather today!'], ['Il va pleuvoir.', 'It\'s going to rain.'],
      ['Prends un parapluie !', 'Take an umbrella!'],
    ],
    dialogue: [
      ['Julie', 'Quel temps fait-il ce matin ?', 'What\'s the weather like this morning?'],
      ['Tom', 'Il fait froid et il y a du vent.', 'It\'s cold and windy.'],
      ['Julie', 'Ah non ! Et cet après-midi ?', 'Oh no! And this afternoon?'],
      ['Tom', 'Il va pleuvoir. Prends un parapluie !', 'It\'s going to rain. Take an umbrella!'],
      ['Julie', 'D\'accord. Vivement l\'été !', 'OK. I can\'t wait for summer!'],
    ],
    reading: {
      title: 'Les saisons',
      text: 'En France, il y a quatre saisons. Au printemps, il fait doux. En été, il fait chaud et il y a du soleil. En automne, il pleut souvent. En hiver, il fait froid et parfois il neige.',
      en: 'In France there are four seasons. In spring it\'s mild. In summer it\'s hot and sunny. In autumn it often rains. In winter it\'s cold and sometimes it snows.',
      q: [
        ['En été, il fait…', ['froid', 'chaud', 'mauvais'], 1],
        ['Quand est-ce qu\'il pleut souvent ?', ['en automne', 'au printemps', 'en été'], 0],
      ],
    },
    speak: [
      ['Quel temps fait-il aujourd\'hui ?', 'What\'s the weather like today?', 'Aujourd\'hui, il fait beau et il fait quinze degrés.'],
      ['Tu préfères l\'été ou l\'hiver ?', 'Do you prefer summer or winter?', 'Je préfère l\'été, parce qu\'il fait chaud.'],
      ['Faites un commentaire sur la pluie.', 'Make small talk about the rain.', 'Il pleut encore ! Quel temps horrible !'],
    ],
  },
  {
    id: 'a1-06', level: 'A1', title: 'Les jours et l\'heure', en: 'Days, months & time',
    tip: 'Days and months have no capital letter in French: lundi, janvier. "Le lundi" = on Mondays (every Monday).',
    words: [
      ['lundi, mardi', 'Monday, Tuesday', '📅'], ['mercredi, jeudi', 'Wednesday, Thursday', '📅'],
      ['vendredi', 'Friday', '🎉'], ['samedi, dimanche', 'Saturday, Sunday', '🛋️'],
      ['aujourd\'hui', 'today', '📍'], ['demain', 'tomorrow', '➡️'], ['hier', 'yesterday', '⬅️'],
      ['la semaine', 'the week', '🗓️'], ['l\'heure', 'the hour / time', '⏰'], ['et demie', 'half past', '🕧'],
    ],
    phrases: [
      ['Quelle heure est-il ?', 'What time is it?'], ['Il est trois heures et quart.', 'It\'s quarter past three.'],
      ['On est quel jour aujourd\'hui ?', 'What day is it today?'], ['C\'est quand, ton anniversaire ?', 'When is your birthday?'],
      ['C\'est le douze décembre.', 'It\'s the twelfth of December.'],
    ],
    dialogue: [
      ['Max', 'Excusez-moi, quelle heure est-il ?', 'Excuse me, what time is it?'],
      ['Femme', 'Il est huit heures et demie.', 'It\'s half past eight.'],
      ['Max', 'Oh là là, je suis en retard ! Merci !', 'Oh no, I\'m late! Thanks!'],
      ['Femme', 'Vous avez un rendez-vous ?', 'Do you have an appointment?'],
      ['Max', 'Oui, à huit heures et quart !', 'Yes, at quarter past eight!'],
    ],
    reading: {
      title: 'Ma semaine',
      text: 'Le lundi et le mercredi, je vais à la salle de sport à sept heures. Le jeudi, j\'ai mon cours de français. Le vendredi soir, je dîne avec mes amis. Le dimanche, je me repose.',
      en: 'On Mondays and Wednesdays I go to the gym at seven. On Thursdays I have my French class. On Friday evenings I have dinner with my friends. On Sundays I rest.',
      q: [
        ['Quand est le cours de français ?', ['le lundi', 'le jeudi', 'le dimanche'], 1],
        ['Le dimanche, je…', ['dîne avec mes amis', 'vais au sport', 'me repose'], 2],
      ],
    },
    speak: [
      ['Quelle heure est-il ?', 'What time is it?', 'Il est neuf heures et demie.'],
      ['C\'est quand, ton anniversaire ?', 'When is your birthday?', '{birthday}'],
      ['Qu\'est-ce que tu fais le samedi ?', 'What do you do on Saturdays?', 'Le samedi, je fais les courses et je vois mes amis.'],
    ],
  },
  {
    id: 'a1-07', level: 'A1', title: 'Ma famille', en: 'Family',
    tip: 'My = mon (masculine), ma (feminine), mes (plural): mon frère, ma sœur, mes parents.',
    words: [
      ['la mère', 'mother', '👩'], ['le père', 'father', '👨'], ['les parents', 'parents', '👪'],
      ['le frère', 'brother', '👦'], ['la sœur', 'sister', '👧'], ['le mari', 'husband', '🤵'],
      ['la femme', 'wife / woman', '👰'], ['l\'enfant', 'child', '🧒'], ['le fils / la fille', 'son / daughter', '👶'],
      ['les grands-parents', 'grandparents', '👴'],
    ],
    phrases: [
      ['Tu as des frères et sœurs ?', 'Do you have brothers and sisters?'], ['Je suis fille unique.', 'I\'m an only child (girl).'],
      ['Tu es marié(e) ?', 'Are you married?'], ['Il s\'appelle comment ?', 'What\'s his name?'],
      ['Elle a quel âge ?', 'How old is she?'],
    ],
    dialogue: [
      ['Emma', 'C\'est qui sur la photo ?', 'Who\'s in the photo?'],
      ['Lucas', 'C\'est ma famille. Voici ma mère et mon père.', 'It\'s my family. Here are my mother and father.'],
      ['Emma', 'Et le petit garçon ?', 'And the little boy?'],
      ['Lucas', 'C\'est mon fils, Léo. Il a cinq ans.', 'That\'s my son, Léo. He\'s five.'],
      ['Emma', 'Il est mignon ! Tu as des frères et sœurs ?', 'He\'s cute! Do you have brothers and sisters?'],
      ['Lucas', 'Oui, j\'ai une sœur. Elle habite à Nice.', 'Yes, I have a sister. She lives in Nice.'],
    ],
    reading: {
      title: 'La famille de Claire',
      text: 'Claire a trente-cinq ans. Elle est mariée avec Thomas. Ils ont deux enfants : une fille, Jade, et un fils, Noé. Les parents de Claire habitent à la campagne. Le dimanche, toute la famille déjeune ensemble.',
      en: 'Claire is 35. She is married to Thomas. They have two children: a daughter, Jade, and a son, Noé. Claire\'s parents live in the countryside. On Sundays the whole family has lunch together.',
      q: [
        ['Le mari de Claire s\'appelle…', ['Noé', 'Thomas', 'Léo'], 1],
        ['Combien d\'enfants ont-ils ?', ['un', 'deux', 'trois'], 1],
      ],
    },
    speak: [
      ['Tu as des frères et sœurs ?', 'Do you have siblings?', '{siblings}'],
      ['Parle de ta mère.', 'Talk about your mother.', 'Ma mère s\'appelle … Elle a … ans. Elle habite à …'],
      ['Tu as des enfants ?', 'Do you have children?', '{kids}'],
    ],
  },
  {
    id: 'a1-08', level: 'A1', title: 'Au café', en: 'Ordering at a café',
    tip: '"Je voudrais" (I would like) is the polite way to order. "Un café" in France is a small espresso.',
    words: [
      ['un café', 'an espresso', '☕'], ['un thé', 'a tea', '🍵'], ['de l\'eau', 'some water', '💧'],
      ['un jus d\'orange', 'an orange juice', '🧃'], ['un croissant', 'a croissant', '🥐'], ['un sandwich', 'a sandwich', '🥪'],
      ['l\'addition', 'the bill', '🧾'], ['le serveur', 'the waiter', '🧑‍🍳'], ['je voudrais', 'I would like', '🙋'],
      ['avec / sans', 'with / without', '➕'],
    ],
    phrases: [
      ['Je voudrais un café, s\'il vous plaît.', 'I\'d like a coffee, please.'], ['Qu\'est-ce que vous prenez ?', 'What will you have?'],
      ['L\'addition, s\'il vous plaît.', 'The bill, please.'], ['Sur place ou à emporter ?', 'For here or to go?'],
      ['Un café au lait sans sucre.', 'A coffee with milk, no sugar.'],
    ],
    dialogue: [
      ['Serveur', 'Bonjour madame, qu\'est-ce que vous prenez ?', 'Hello madam, what will you have?'],
      ['Cliente', 'Je voudrais un café au lait et un croissant, s\'il vous plaît.', 'I\'d like a coffee with milk and a croissant, please.'],
      ['Serveur', 'Sur place ou à emporter ?', 'For here or to go?'],
      ['Cliente', 'Sur place. Et un verre d\'eau, s\'il vous plaît.', 'For here. And a glass of water, please.'],
      ['Serveur', 'Très bien. Ça fait six euros cinquante.', 'Very good. That\'s six fifty.'],
      ['Cliente', 'Voilà. Merci beaucoup !', 'Here you are. Thank you very much!'],
    ],
    reading: {
      title: 'Mon café préféré',
      text: 'Près de chez moi, il y a un petit café. Le matin, je prends un thé et une tartine. Le serveur s\'appelle Ahmed. Il est très gentil. Le café est calme et il y a une belle terrasse.',
      en: 'Near my home there is a small café. In the morning I have a tea and a slice of bread with butter. The waiter is called Ahmed. He is very nice. The café is quiet and has a nice terrace.',
      q: [
        ['Le matin, je prends…', ['un café', 'un thé', 'un jus'], 1],
        ['Le serveur est…', ['gentil', 'méchant', 'fatigué'], 0],
      ],
    },
    speak: [
      ['Commandez une boisson.', 'Order a drink.', 'Je voudrais un thé, s\'il vous plaît.'],
      ['Demandez l\'addition.', 'Ask for the bill.', 'L\'addition, s\'il vous plaît.'],
      ['Sur place ou à emporter ?', 'For here or to go?', 'À emporter, s\'il vous plaît.'],
    ],
  },
  {
    id: 'a1-09', level: 'A1', title: 'En ville', en: 'Around town',
    tip: '"À" + "le" becomes "au": je vais au cinéma. "À la" stays: je vais à la banque.',
    words: [
      ['la rue', 'the street', '🛣️'], ['la gare', 'the train station', '🚉'], ['la pharmacie', 'the pharmacy', '💊'],
      ['la boulangerie', 'the bakery', '🥖'], ['le supermarché', 'the supermarket', '🛒'], ['la banque', 'the bank', '🏦'],
      ['à gauche', 'to the left', '⬅️'], ['à droite', 'to the right', '➡️'], ['tout droit', 'straight ahead', '⬆️'],
      ['près de / loin de', 'near / far from', '📍'],
    ],
    phrases: [
      ['Excusez-moi, où est la gare ?', 'Excuse me, where is the station?'], ['C\'est loin ?', 'Is it far?'],
      ['Allez tout droit, puis à gauche.', 'Go straight on, then left.'], ['C\'est à cinq minutes à pied.', 'It\'s five minutes on foot.'],
      ['Il y a une pharmacie près d\'ici ?', 'Is there a pharmacy near here?'],
    ],
    dialogue: [
      ['Touriste', 'Excusez-moi, il y a une pharmacie près d\'ici ?', 'Excuse me, is there a pharmacy near here?'],
      ['Passant', 'Oui, rue Victor Hugo. Allez tout droit.', 'Yes, on Victor Hugo street. Go straight on.'],
      ['Touriste', 'C\'est loin ?', 'Is it far?'],
      ['Passant', 'Non, c\'est à cinq minutes à pied. Puis tournez à droite.', 'No, it\'s five minutes on foot. Then turn right.'],
      ['Touriste', 'Merci beaucoup !', 'Thank you very much!'],
      ['Passant', 'De rien. Bonne journée !', 'You\'re welcome. Have a nice day!'],
    ],
    reading: {
      title: 'Mon quartier',
      text: 'J\'habite dans un quartier sympa. En bas de chez moi, il y a une boulangerie. La pharmacie est à droite, à côté de la banque. Le supermarché est un peu loin, mais la gare est à dix minutes à pied.',
      en: 'I live in a nice neighbourhood. Downstairs there is a bakery. The pharmacy is on the right, next to the bank. The supermarket is a bit far, but the station is ten minutes on foot.',
      q: [
        ['Qu\'est-ce qu\'il y a en bas ?', ['une banque', 'une boulangerie', 'une gare'], 1],
        ['Le supermarché est…', ['un peu loin', 'à côté', 'en bas'], 0],
      ],
    },
    speak: [
      ['Demandez où est la gare.', 'Ask where the station is.', 'Excusez-moi, où est la gare, s\'il vous plaît ?'],
      ['Qu\'est-ce qu\'il y a dans ton quartier ?', 'What is there in your neighbourhood?', 'Dans mon quartier, il y a un supermarché et un parc.'],
      ['Expliquez le chemin.', 'Give directions.', 'Allez tout droit, puis tournez à gauche.'],
    ],
  },
  {
    id: 'a1-10', level: 'A1', title: 'Chez moi', en: 'My home',
    tip: '"Il y a" means "there is / there are" and never changes: il y a une cuisine, il y a deux chambres.',
    words: [
      ['l\'appartement', 'the flat', '🏢'], ['la maison', 'the house', '🏡'], ['la cuisine', 'the kitchen', '🍳'],
      ['la chambre', 'the bedroom', '🛏️'], ['le salon', 'the living room', '🛋️'], ['la salle de bains', 'the bathroom', '🛁'],
      ['le balcon', 'the balcony', '🌿'], ['grand / petit', 'big / small', '📏'], ['le lit', 'the bed', '🛌'],
      ['la table', 'the table', '🪑'],
    ],
    phrases: [
      ['J\'habite dans un appartement.', 'I live in a flat.'], ['Il y a deux chambres.', 'There are two bedrooms.'],
      ['C\'est au troisième étage.', 'It\'s on the third floor.'], ['Mon appartement est clair et calme.', 'My flat is bright and quiet.'],
      ['Entre, je t\'en prie !', 'Come in, please!'],
    ],
    dialogue: [
      ['Inès', 'Entre, je t\'en prie ! Voici mon nouvel appartement.', 'Come in, please! Here is my new flat.'],
      ['Sam', 'Oh, il est très clair ! Il y a combien de pièces ?', 'Oh, it\'s very bright! How many rooms?'],
      ['Inès', 'Trois : le salon, la chambre et la cuisine.', 'Three: the living room, the bedroom and the kitchen.'],
      ['Sam', 'Et il y a un balcon !', 'And there\'s a balcony!'],
      ['Inès', 'Oui, le matin je prends mon café ici.', 'Yes, in the morning I have my coffee here.'],
    ],
    reading: {
      title: 'Ma maison idéale',
      text: 'Ma maison idéale est à la campagne. Elle est grande, avec un jardin et beaucoup de fleurs. Il y a une grande cuisine, parce que j\'aime cuisiner. Dans le salon, il y a une cheminée.',
      en: 'My ideal house is in the countryside. It is big, with a garden and lots of flowers. There is a big kitchen because I like cooking. In the living room there is a fireplace.',
      q: [
        ['La maison idéale est…', ['en ville', 'à la campagne', 'à la mer'], 1],
        ['Pourquoi une grande cuisine ?', ['parce que j\'aime cuisiner', 'pour les enfants', 'pour dormir'], 0],
      ],
    },
    speak: [
      ['Tu habites dans une maison ou un appartement ?', 'Do you live in a house or a flat?', 'J\'habite dans {home} à {city}.'],
      ['Décris ton logement.', 'Describe your home.', 'Il y a deux chambres, un salon et une petite cuisine.'],
      ['Quelle est ta pièce préférée ?', 'What is your favourite room?', 'Ma pièce préférée, c\'est le salon.'],
    ],
  },
  {
    id: 'a1-11', level: 'A1', title: 'Ma journée', en: 'Daily routine',
    tip: 'Reflexive verbs use me/te/se: je me lève (I get up), tu te couches (you go to bed), il se douche (he showers).',
    words: [
      ['se réveiller', 'to wake up', '⏰'], ['se lever', 'to get up', '🛏️'], ['se doucher', 'to shower', '🚿'],
      ['prendre le petit-déjeuner', 'to have breakfast', '🥣'], ['aller au travail', 'to go to work', '🚌'],
      ['déjeuner', 'to have lunch', '🍽️'], ['rentrer', 'to go back home', '🏠'], ['dîner', 'to have dinner', '🍝'],
      ['se coucher', 'to go to bed', '😴'], ['d\'abord… ensuite… enfin', 'first… then… finally', '🔁'],
    ],
    phrases: [
      ['Je me lève à sept heures.', 'I get up at seven.'], ['Tu te lèves à quelle heure ?', 'What time do you get up?'],
      ['Je suis du matin.', 'I\'m a morning person.'], ['Je suis fatigué(e) ce soir.', 'I\'m tired tonight.'],
      ['D\'habitude, je déjeune à midi.', 'Usually I have lunch at noon.'],
    ],
    dialogue: [
      ['Chloé', 'Tu as l\'air fatigué ! Tu te lèves à quelle heure ?', 'You look tired! What time do you get up?'],
      ['Yanis', 'À six heures. Je commence le travail à sept heures et demie.', 'At six. I start work at half past seven.'],
      ['Chloé', 'Si tôt ! Et tu te couches à quelle heure ?', 'So early! And what time do you go to bed?'],
      ['Yanis', 'Vers minuit… C\'est trop tard, je sais.', 'Around midnight… It\'s too late, I know.'],
      ['Chloé', 'Il faut dormir plus !', 'You need to sleep more!'],
    ],
    reading: {
      title: 'Une journée de Marie',
      text: 'Marie se réveille à sept heures. D\'abord, elle prend une douche. Ensuite, elle prend son petit-déjeuner : un café et des tartines. Elle va au travail en vélo. Le soir, elle rentre à six heures, elle dîne et elle lit un livre. Enfin, elle se couche à onze heures.',
      en: 'Marie wakes up at seven. First she takes a shower. Then she has breakfast: a coffee and toast. She goes to work by bike. In the evening she comes home at six, has dinner and reads a book. Finally, she goes to bed at eleven.',
      q: [
        ['Comment va-t-elle au travail ?', ['en bus', 'en vélo', 'à pied'], 1],
        ['Elle se couche à…', ['onze heures', 'minuit', 'dix heures'], 0],
      ],
    },
    speak: [
      ['Tu te lèves à quelle heure ?', 'What time do you get up?', 'Je me lève à sept heures.'],
      ['Qu\'est-ce que tu manges le matin ?', 'What do you eat in the morning?', 'Le matin, je mange des tartines et je bois un café.'],
      ['Raconte ta soirée.', 'Describe your evening.', 'Je rentre à six heures, je dîne, puis je regarde une série.'],
    ],
  },
  {
    id: 'a1-12', level: 'A1', title: 'Le week-end', en: 'Weekend & hobbies',
    tip: 'J\'aime + verb in the infinitive: j\'aime lire, j\'aime nager. For sports use "faire du / de la": je fais du yoga.',
    words: [
      ['lire', 'to read', '📚'], ['nager', 'to swim', '🏊'], ['cuisiner', 'to cook', '👩‍🍳'],
      ['faire du sport', 'to do sport', '🏃'], ['faire du yoga', 'to do yoga', '🧘'], ['se promener', 'to go for a walk', '🚶'],
      ['regarder un film', 'to watch a film', '🎬'], ['écouter de la musique', 'to listen to music', '🎧'],
      ['voyager', 'to travel', '✈️'], ['j\'adore / je déteste', 'I love / I hate', '❤️'],
    ],
    phrases: [
      ['Qu\'est-ce que tu fais ce week-end ?', 'What are you doing this weekend?'], ['Tu as des projets ?', 'Do you have plans?'],
      ['Ça te dit d\'aller au cinéma ?', 'Do you fancy going to the cinema?'], ['Avec plaisir !', 'With pleasure!'],
      ['Bon week-end !', 'Have a good weekend!'],
    ],
    dialogue: [
      ['Lina', 'Qu\'est-ce que tu fais ce week-end ?', 'What are you doing this weekend?'],
      ['Omar', 'Samedi, je fais du yoga. Et dimanche, rien de spécial.', 'Saturday I do yoga. And Sunday, nothing special.'],
      ['Lina', 'Ça te dit d\'aller au cinéma dimanche ?', 'Do you fancy going to the cinema on Sunday?'],
      ['Omar', 'Avec plaisir ! Quel film ?', 'With pleasure! Which film?'],
      ['Lina', 'Une comédie française. On se retrouve à quinze heures ?', 'A French comedy. Shall we meet at three?'],
      ['Omar', 'Parfait ! Bon week-end !', 'Perfect! Have a good weekend!'],
    ],
    reading: {
      title: 'Mes loisirs',
      text: 'Pendant la semaine, je travaille beaucoup. Mais le week-end, j\'ai du temps libre. J\'adore me promener dans le parc et lire au soleil. Le samedi soir, je cuisine pour mes amis. Je déteste faire le ménage le dimanche !',
      en: 'During the week I work a lot. But at the weekend I have free time. I love walking in the park and reading in the sun. On Saturday evenings I cook for my friends. I hate doing housework on Sundays!',
      q: [
        ['Le samedi soir, je…', ['cuisine pour mes amis', 'fais le ménage', 'travaille'], 0],
        ['Qu\'est-ce que je déteste ?', ['lire', 'faire le ménage', 'me promener'], 1],
      ],
    },
    speak: [
      ['Qu\'est-ce que tu aimes faire ?', 'What do you like doing?', 'J\'aime {hobby1} et {hobby2}.'],
      ['Qu\'est-ce que tu fais ce week-end ?', 'What are you doing this weekend?', 'Ce week-end, je vais {hobby1}.'],
      ['Invitez un ami au cinéma.', 'Invite a friend to the cinema.', 'Ça te dit d\'aller au cinéma samedi ?'],
    ],
  },

  // ───────────────────────── A2 ─────────────────────────
  {
    id: 'a2-01', level: 'A2', title: 'Le week-end dernier', en: 'Talking about the past (avoir)',
    tip: 'Passé composé = avoir + past participle: j\'ai mangé, tu as fini, il a vu, nous avons fait. -er verbs → -é.',
    words: [
      ['j\'ai mangé', 'I ate', '🍕'], ['j\'ai regardé', 'I watched', '📺'], ['j\'ai fait', 'I did / made', '🛠️'],
      ['j\'ai vu', 'I saw', '👀'], ['j\'ai pris', 'I took / had', '🤲'], ['j\'ai dormi', 'I slept', '😴'],
      ['j\'ai acheté', 'I bought', '🛍️'], ['le week-end dernier', 'last weekend', '⏮️'], ['hier soir', 'last night', '🌙'],
      ['c\'était super', 'it was great', '🤩'],
    ],
    phrases: [
      ['Tu as passé un bon week-end ?', 'Did you have a good weekend?'], ['Qu\'est-ce que tu as fait ?', 'What did you do?'],
      ['J\'ai vu un super film.', 'I saw a great film.'], ['Je n\'ai rien fait.', 'I didn\'t do anything.'],
      ['C\'était comment ?', 'How was it?'],
    ],
    dialogue: [
      ['Sarah', 'Salut ! Tu as passé un bon week-end ?', 'Hi! Did you have a good weekend?'],
      ['Karim', 'Oui, très bien ! Samedi, j\'ai fait une randonnée en montagne.', 'Yes, very good! On Saturday I went hiking in the mountains.'],
      ['Sarah', 'Génial ! Il a fait beau ?', 'Great! Was the weather nice?'],
      ['Karim', 'Oui, super beau. Et toi, qu\'est-ce que tu as fait ?', 'Yes, really nice. And you, what did you do?'],
      ['Sarah', 'Pas grand-chose. J\'ai dormi et j\'ai regardé des séries.', 'Not much. I slept and watched series.'],
      ['Karim', 'Ça fait du bien aussi !', 'That\'s good too!'],
    ],
    reading: {
      title: 'Un samedi à Paris',
      text: 'Samedi dernier, j\'ai visité le musée d\'Orsay avec ma sœur. Nous avons vu des tableaux de Monet. À midi, nous avons mangé dans un petit restaurant. L\'après-midi, j\'ai acheté un livre sur les quais de la Seine. C\'était une journée parfaite.',
      en: 'Last Saturday I visited the Musée d\'Orsay with my sister. We saw paintings by Monet. At noon we ate in a small restaurant. In the afternoon I bought a book on the banks of the Seine. It was a perfect day.',
      q: [
        ['Avec qui ?', ['avec sa sœur', 'avec son ami', 'seul'], 0],
        ['Qu\'est-ce qu\'elle a acheté ?', ['un tableau', 'un livre', 'une robe'], 1],
      ],
    },
    speak: [
      ['Tu as passé un bon week-end ?', 'Did you have a good weekend?', 'Oui, j\'ai vu mes amis et j\'ai fait du sport.'],
      ['Qu\'est-ce que tu as mangé hier soir ?', 'What did you eat last night?', 'Hier soir, j\'ai mangé des pâtes.'],
      ['Qu\'est-ce que tu as regardé récemment ?', 'What have you watched recently?', 'J\'ai regardé un film français. C\'était super.'],
    ],
  },
  {
    id: 'a2-02', level: 'A2', title: 'Je suis allé(e)…', en: 'Past with être & travel',
    tip: 'Movement verbs use être: je suis allé(e), je suis parti(e), je suis arrivé(e), je suis resté(e). Add -e for a woman.',
    words: [
      ['je suis allé(e)', 'I went', '🚶'], ['je suis parti(e)', 'I left', '🛫'], ['je suis arrivé(e)', 'I arrived', '🛬'],
      ['je suis resté(e)', 'I stayed', '🏨'], ['je suis rentré(e)', 'I came back', '🔙'], ['les vacances', 'holidays', '🏖️'],
      ['la mer', 'the sea', '🌊'], ['la montagne', 'the mountains', '⛰️'], ['l\'hôtel', 'the hotel', '🏨'],
      ['la valise', 'the suitcase', '🧳'],
    ],
    phrases: [
      ['Tu es parti(e) où en vacances ?', 'Where did you go on holiday?'], ['Je suis allée en Espagne.', 'I went to Spain.'],
      ['On est restés une semaine.', 'We stayed a week.'], ['C\'était magnifique !', 'It was magnificent!'],
      ['Le voyage s\'est bien passé ?', 'Did the trip go well?'],
    ],
    dialogue: [
      ['Paul', 'Tu es partie où en vacances ?', 'Where did you go on holiday?'],
      ['Marta', 'Je suis allée en Bretagne avec mon copain.', 'I went to Brittany with my boyfriend.'],
      ['Paul', 'Super ! Vous êtes restés combien de temps ?', 'Great! How long did you stay?'],
      ['Marta', 'Dix jours. On est arrivés le premier août.', 'Ten days. We arrived on the first of August.'],
      ['Paul', 'Et le temps ?', 'And the weather?'],
      ['Marta', 'Il a plu deux jours, mais c\'était magnifique.', 'It rained two days, but it was magnificent.'],
    ],
    reading: {
      title: 'Mes vacances',
      text: 'L\'été dernier, je suis partie à Marseille. Je suis arrivée en train le lundi matin. Je suis restée dans un petit hôtel près du port. Tous les jours, je suis allée à la plage. Je suis rentrée chez moi bronzée et heureuse.',
      en: 'Last summer I went to Marseille. I arrived by train on Monday morning. I stayed in a small hotel near the port. Every day I went to the beach. I came home tanned and happy.',
      q: [
        ['Comment est-elle arrivée ?', ['en avion', 'en train', 'en voiture'], 1],
        ['Où est l\'hôtel ?', ['près du port', 'à la montagne', 'au centre'], 0],
      ],
    },
    speak: [
      ['Tu es parti(e) où en vacances ?', 'Where did you go on holiday?', 'Je suis allée en Italie l\'année dernière.'],
      ['Tu es resté(e) combien de temps ?', 'How long did you stay?', 'Je suis restée une semaine.'],
      ['Raconte ta journée d\'hier.', 'Tell me about yesterday.', 'Hier, je suis allée au travail, puis je suis rentrée à six heures.'],
    ],
  },
  {
    id: 'a2-03', level: 'A2', title: 'Faire les courses', en: 'Shopping & quantities',
    tip: 'After quantities use "de": un kilo de pommes, une bouteille d\'eau, beaucoup de pain. "Du / de la / des" = some.',
    words: [
      ['un kilo de', 'a kilo of', '⚖️'], ['une bouteille de', 'a bottle of', '🍾'], ['un paquet de', 'a packet of', '📦'],
      ['une tranche de', 'a slice of', '🍞'], ['les légumes', 'vegetables', '🥦'], ['les fruits', 'fruit', '🍎'],
      ['la viande', 'meat', '🥩'], ['le poisson', 'fish', '🐟'], ['le fromage', 'cheese', '🧀'], ['le pain', 'bread', '🥖'],
    ],
    phrases: [
      ['Je voudrais un kilo de pommes.', 'I\'d like a kilo of apples.'], ['Et avec ceci ?', 'Anything else?'],
      ['C\'est tout, merci.', 'That\'s all, thanks.'], ['Vous avez des fraises ?', 'Do you have strawberries?'],
      ['Je vous dois combien ?', 'How much do I owe you?'],
    ],
    dialogue: [
      ['Marchand', 'Bonjour madame, qu\'est-ce que je vous sers ?', 'Hello madam, what can I get you?'],
      ['Cliente', 'Je voudrais un kilo de tomates et trois courgettes.', 'I\'d like a kilo of tomatoes and three courgettes.'],
      ['Marchand', 'Voilà. Et avec ceci ?', 'Here you are. Anything else?'],
      ['Cliente', 'Vous avez des fraises ?', 'Do you have strawberries?'],
      ['Marchand', 'Oui, elles sont délicieuses aujourd\'hui. Une barquette ?', 'Yes, they\'re delicious today. A punnet?'],
      ['Cliente', 'Oui, merci. C\'est tout. Je vous dois combien ?', 'Yes, thanks. That\'s all. How much do I owe you?'],
    ],
    reading: {
      title: 'La liste de courses',
      text: 'Ce soir, j\'invite des amis à dîner. Je fais les courses au marché. J\'achète du poisson, des légumes et une bouteille de vin blanc. Je passe aussi à la boulangerie pour prendre deux baguettes. Pour le dessert, je prends une tarte aux pommes.',
      en: 'Tonight I\'m inviting friends to dinner. I go shopping at the market. I buy fish, vegetables and a bottle of white wine. I also stop at the bakery for two baguettes. For dessert I get an apple tart.',
      q: [
        ['Pourquoi fait-elle les courses ?', ['un dîner avec des amis', 'un anniversaire', 'un pique-nique'], 0],
        ['Le dessert, c\'est…', ['une glace', 'une tarte aux pommes', 'un gâteau au chocolat'], 1],
      ],
    },
    speak: [
      ['Commandez au marché.', 'Order at the market.', 'Je voudrais un kilo de pommes et un melon, s\'il vous plaît.'],
      ['Qu\'est-ce que tu achètes chaque semaine ?', 'What do you buy every week?', 'J\'achète du pain, du fromage, des fruits et des légumes.'],
      ['Et avec ceci ?', 'Anything else?', 'C\'est tout, merci. Je vous dois combien ?'],
    ],
  },
  {
    id: 'a2-04', level: 'A2', title: 'Les transports', en: 'Transport',
    tip: '"En" for vehicles you go inside: en bus, en train, en voiture, en avion. "À" for vehicles you sit on: à vélo, à pied, à moto.',
    words: [
      ['le bus', 'the bus', '🚌'], ['le métro', 'the underground', '🚇'], ['le train', 'the train', '🚆'],
      ['la voiture', 'the car', '🚗'], ['le vélo', 'the bike', '🚲'], ['à pied', 'on foot', '🚶'],
      ['le billet', 'the ticket', '🎫'], ['l\'arrêt', 'the stop', '🚏'], ['le quai', 'the platform', '🛤️'],
      ['en retard / à l\'heure', 'late / on time', '⏱️'],
    ],
    phrases: [
      ['Un aller-retour pour Lyon, s\'il vous plaît.', 'A return ticket to Lyon, please.'], ['Le train part à quelle heure ?', 'What time does the train leave?'],
      ['C\'est quel quai ?', 'Which platform is it?'], ['Le bus a dix minutes de retard.', 'The bus is ten minutes late.'],
      ['Je vais au travail en métro.', 'I go to work by underground.'],
    ],
    dialogue: [
      ['Voyageuse', 'Bonjour, un aller-retour pour Bordeaux, s\'il vous plaît.', 'Hello, a return ticket to Bordeaux, please.'],
      ['Agent', 'Pour quand ?', 'For when?'],
      ['Voyageuse', 'Demain matin, et retour dimanche soir.', 'Tomorrow morning, and back Sunday evening.'],
      ['Agent', 'Il y a un train à huit heures douze. Ça fait soixante-quatre euros.', 'There\'s a train at 8:12. That\'s 64 euros.'],
      ['Voyageuse', 'Parfait. Il part de quel quai ?', 'Perfect. Which platform does it leave from?'],
      ['Agent', 'Le quai est affiché vingt minutes avant le départ.', 'The platform is shown twenty minutes before departure.'],
    ],
    reading: {
      title: 'Comment je vais au travail',
      text: 'D\'habitude, je vais au travail à vélo. C\'est rapide et c\'est bon pour la santé. Quand il pleut, je prends le bus. Mais le bus est souvent en retard ! Le week-end, je prends parfois le train pour aller voir mes parents.',
      en: 'Usually I go to work by bike. It\'s fast and good for your health. When it rains I take the bus. But the bus is often late! At weekends I sometimes take the train to visit my parents.',
      q: [
        ['Quand il pleut, il prend…', ['le vélo', 'le bus', 'le train'], 1],
        ['Le week-end, il va voir…', ['ses amis', 'ses parents', 'son frère'], 1],
      ],
    },
    speak: [
      ['Comment tu vas au travail ?', 'How do you get to work?', 'À {city}, je vais au travail en bus.'],
      ['Achetez un billet de train.', 'Buy a train ticket.', 'Un aller simple pour Paris, s\'il vous plaît.'],
      ['Ton bus est en retard. Qu\'est-ce que tu dis ?', 'Your bus is late. What do you say?', 'Encore en retard ! Ça m\'énerve !'],
    ],
  },
  {
    id: 'a2-05', level: 'A2', title: 'Chez le médecin', en: 'At the doctor\'s',
    tip: 'J\'ai mal à + body part: j\'ai mal à la tête, j\'ai mal au dos, j\'ai mal aux dents.',
    words: [
      ['la tête', 'the head', '🤕'], ['le ventre', 'the stomach', '🤢'], ['le dos', 'the back', '🧍'],
      ['la gorge', 'the throat', '🗣️'], ['la fièvre', 'fever', '🌡️'], ['le rhume', 'a cold', '🤧'],
      ['malade', 'ill', '🤒'], ['le médicament', 'medicine', '💊'], ['l\'ordonnance', 'the prescription', '📝'],
      ['le rendez-vous', 'the appointment', '📆'],
    ],
    phrases: [
      ['J\'ai mal à la tête.', 'I have a headache.'], ['Depuis quand ?', 'Since when?'],
      ['Depuis deux jours.', 'For two days.'], ['Je voudrais prendre rendez-vous.', 'I\'d like to make an appointment.'],
      ['Reposez-vous et buvez beaucoup d\'eau.', 'Rest and drink lots of water.'],
    ],
    dialogue: [
      ['Médecin', 'Bonjour. Qu\'est-ce qui ne va pas ?', 'Hello. What\'s wrong?'],
      ['Patiente', 'J\'ai mal à la gorge et j\'ai de la fièvre.', 'I have a sore throat and a fever.'],
      ['Médecin', 'Depuis quand ?', 'Since when?'],
      ['Patiente', 'Depuis hier soir. Et je suis très fatiguée.', 'Since last night. And I\'m very tired.'],
      ['Médecin', 'C\'est une angine. Voici une ordonnance. Reposez-vous bien.', 'It\'s tonsillitis. Here\'s a prescription. Get plenty of rest.'],
      ['Patiente', 'Merci, docteur.', 'Thank you, doctor.'],
    ],
    reading: {
      title: 'Un petit rhume',
      text: 'Ce matin, je ne suis pas allé au travail. J\'ai un rhume : j\'ai le nez qui coule et j\'ai mal à la tête. J\'ai appelé mon chef. Je suis allé à la pharmacie et j\'ai acheté des médicaments. Maintenant, je bois un thé au miel au lit.',
      en: 'This morning I didn\'t go to work. I have a cold: my nose is running and I have a headache. I called my boss. I went to the pharmacy and bought some medicine. Now I\'m drinking honey tea in bed.',
      q: [
        ['Qu\'est-ce qu\'il a ?', ['une angine', 'un rhume', 'mal au dos'], 1],
        ['Il boit…', ['un café', 'un thé au miel', 'de l\'eau'], 1],
      ],
    },
    speak: [
      ['Qu\'est-ce qui ne va pas ?', 'What\'s wrong?', 'J\'ai mal au ventre depuis ce matin.'],
      ['Prenez rendez-vous par téléphone.', 'Make an appointment by phone.', 'Bonjour, je voudrais prendre rendez-vous avec le docteur, s\'il vous plaît.'],
      ['Ton ami est malade. Qu\'est-ce que tu dis ?', 'Your friend is ill. What do you say?', 'Oh, repose-toi bien ! Bon rétablissement !'],
    ],
  },
  {
    id: 'a2-06', level: 'A2', title: 'Mes projets', en: 'Plans (near future)',
    tip: 'Futur proche = aller + infinitive: je vais partir, tu vas voir, on va manger. It is the most common way to talk about the future in conversation.',
    words: [
      ['je vais partir', 'I\'m going to leave', '🧳'], ['ce soir', 'tonight', '🌙'], ['la semaine prochaine', 'next week', '⏭️'],
      ['l\'année prochaine', 'next year', '📆'], ['bientôt', 'soon', '⏳'], ['un projet', 'a plan / project', '🗒️'],
      ['organiser', 'to organise', '📋'], ['inviter', 'to invite', '💌'], ['fêter', 'to celebrate', '🥳'],
      ['peut-être', 'maybe', '🤷'],
    ],
    phrases: [
      ['Qu\'est-ce que tu vas faire ce soir ?', 'What are you going to do tonight?'], ['Je vais rester à la maison.', 'I\'m going to stay home.'],
      ['On va fêter mon anniversaire.', 'We\'re going to celebrate my birthday.'], ['Tu veux venir ?', 'Do you want to come?'],
      ['Je ne sais pas encore.', 'I don\'t know yet.'],
    ],
    dialogue: [
      ['Zoé', 'Qu\'est-ce que tu vas faire pendant les vacances ?', 'What are you going to do in the holidays?'],
      ['Ben', 'Je vais partir au Portugal avec des amis.', 'I\'m going to go to Portugal with friends.'],
      ['Zoé', 'Trop bien ! Vous allez faire quoi ?', 'So cool! What will you do?'],
      ['Ben', 'On va faire du surf et visiter Lisbonne. Et toi ?', 'We\'re going to surf and visit Lisbon. And you?'],
      ['Zoé', 'Moi, je vais rester ici. Je vais peut-être peindre ma chambre.', 'I\'m going to stay here. Maybe I\'ll paint my bedroom.'],
    ],
    reading: {
      title: 'L\'année prochaine',
      text: 'L\'année prochaine, je vais changer de vie. Je vais apprendre le français tous les jours. En été, je vais passer un mois en France. Je vais parler avec les gens au marché et au café. Je vais peut-être même trouver un travail à Paris !',
      en: 'Next year I\'m going to change my life. I\'m going to learn French every day. In summer I\'m going to spend a month in France. I\'m going to talk with people at the market and in cafés. Maybe I\'ll even find a job in Paris!',
      q: [
        ['Combien de temps en France ?', ['une semaine', 'un mois', 'un an'], 1],
        ['Elle va parler avec les gens…', ['au bureau', 'au marché et au café', 'à l\'école'], 1],
      ],
    },
    speak: [
      ['Qu\'est-ce que tu vas faire ce soir ?', 'What are you going to do tonight?', 'Ce soir, je vais cuisiner et regarder un film.'],
      ['Tes projets pour l\'été ?', 'Your plans for summer?', 'Cet été, je vais voyager en France.'],
      ['Invite quelqu\'un à ta fête.', 'Invite someone to your party.', 'Samedi, je vais fêter mon anniversaire. Tu veux venir ?'],
    ],
  },
  {
    id: 'a2-07', level: 'A2', title: 'Décrire quelqu\'un', en: 'Describing people',
    tip: 'Most adjectives go after the noun (un homme sympa), but short common ones go before: beau, petit, grand, jeune, vieux, bon.',
    words: [
      ['grand(e) / petit(e)', 'tall / short', '📏'], ['mince', 'slim', '🧍'], ['les cheveux', 'hair', '💇'],
      ['blond / brun / roux', 'blond / dark / red', '🎨'], ['les yeux bleus', 'blue eyes', '👁️'], ['sympa', 'nice / friendly', '😊'],
      ['drôle', 'funny', '😂'], ['timide', 'shy', '🙈'], ['sérieux / sérieuse', 'serious', '🧐'], ['gentil / gentille', 'kind', '💛'],
    ],
    phrases: [
      ['Il est comment ?', 'What is he like?'], ['Elle a les cheveux longs.', 'She has long hair.'],
      ['Il porte des lunettes.', 'He wears glasses.'], ['Elle a l\'air sympa.', 'She seems nice.'],
      ['Il ressemble à son père.', 'He looks like his father.'],
    ],
    dialogue: [
      ['Clara', 'Tu connais le nouveau collègue ?', 'Do you know the new colleague?'],
      ['Ali', 'Pas encore. Il est comment ?', 'Not yet. What\'s he like?'],
      ['Clara', 'Il est grand, brun, il porte des lunettes.', 'He\'s tall, dark-haired, he wears glasses.'],
      ['Ali', 'Et il est sympa ?', 'And is he nice?'],
      ['Clara', 'Oui, très ! Un peu timide, mais drôle.', 'Yes, very! A bit shy, but funny.'],
    ],
    reading: {
      title: 'Ma meilleure amie',
      text: 'Ma meilleure amie s\'appelle Olga. Elle est petite et mince, avec les cheveux roux et les yeux verts. Elle est très drôle et toujours de bonne humeur. Elle est aussi très généreuse : elle aide tout le monde. Nous sommes amies depuis l\'école.',
      en: 'My best friend is called Olga. She is short and slim, with red hair and green eyes. She is very funny and always in a good mood. She is also very generous: she helps everyone. We have been friends since school.',
      q: [
        ['Olga a les cheveux…', ['blonds', 'roux', 'bruns'], 1],
        ['Depuis quand sont-elles amies ?', ['depuis l\'école', 'depuis un an', 'depuis le travail'], 0],
      ],
    },
    speak: [
      ['Décris ton meilleur ami.', 'Describe your best friend.', 'Il est grand, brun et très drôle.'],
      ['Décris-toi.', 'Describe yourself.', 'Je m\'appelle {name}. Je suis {nat}. J\'aime {hobby1}.'],
      ['Tu ressembles à qui ?', 'Who do you look like?', 'Je ressemble à ma mère.'],
    ],
  },
  {
    id: 'a2-08', level: 'A2', title: 'Au téléphone', en: 'Phone & appointments',
    tip: 'On the phone, French people say "Allô ?" — only on the phone, never face to face.',
    words: [
      ['allô', 'hello (phone only)', '📞'], ['appeler', 'to call', '📲'], ['rappeler', 'to call back', '🔁'],
      ['le message', 'the message', '💬'], ['disponible', 'available', '🟢'], ['occupé(e)', 'busy', '🔴'],
      ['annuler', 'to cancel', '🚫'], ['reporter', 'to postpone', '⏩'], ['confirmer', 'to confirm', '✔️'],
      ['le créneau', 'the time slot', '🕒'],
    ],
    phrases: [
      ['Allô, c\'est {name}.', 'Hello, it\'s {name}.'], ['Je peux parler à Mme Martin ?', 'Can I speak to Mrs Martin?'],
      ['Ne quittez pas.', 'Hold the line.'], ['Vous pouvez parler plus lentement ?', 'Can you speak more slowly?'],
      ['Je dois annuler mon rendez-vous.', 'I need to cancel my appointment.'],
    ],
    dialogue: [
      ['Secrétaire', 'Cabinet du docteur Bernard, bonjour.', 'Doctor Bernard\'s surgery, hello.'],
      ['Patient', 'Bonjour, je dois reporter mon rendez-vous de jeudi.', 'Hello, I need to move my Thursday appointment.'],
      ['Secrétaire', 'Pas de problème. Vous êtes disponible lundi à dix heures ?', 'No problem. Are you available Monday at ten?'],
      ['Patient', 'Lundi, je suis occupé. Mardi, c\'est possible ?', 'Monday I\'m busy. Is Tuesday possible?'],
      ['Secrétaire', 'Mardi à quatorze heures trente, ça vous va ?', 'Tuesday at 2:30 pm, does that suit you?'],
      ['Patient', 'Parfait, merci beaucoup.', 'Perfect, thank you very much.'],
    ],
    reading: {
      title: 'Un message vocal',
      text: 'Bonjour Julien, c\'est Amélie. Je suis désolée, mais je ne peux pas venir au dîner ce soir. Ma fille est malade. Est-ce qu\'on peut reporter à samedi ? Rappelle-moi quand tu as un moment. Bisous !',
      en: 'Hi Julien, it\'s Amélie. I\'m sorry, but I can\'t come to dinner tonight. My daughter is ill. Can we postpone to Saturday? Call me back when you have a moment. Love!',
      q: [
        ['Pourquoi Amélie ne vient pas ?', ['elle travaille', 'sa fille est malade', 'elle est en vacances'], 1],
        ['Elle propose…', ['dimanche', 'samedi', 'demain'], 1],
      ],
    },
    speak: [
      ['Répondez au téléphone.', 'Answer the phone.', 'Allô, oui ? C\'est qui ?'],
      ['Annulez un rendez-vous.', 'Cancel an appointment.', 'Bonjour, je dois annuler mon rendez-vous de demain.'],
      ['Vous n\'avez pas compris.', 'You didn\'t understand.', 'Pardon, vous pouvez parler plus lentement, s\'il vous plaît ?'],
    ],
  },

  // ───────────────────────── TRAVAIL (work French) ─────────────────────────
  {
    id: 'pro-01', level: 'Pro', title: 'Pause café', en: 'Small talk at the office',
    tip: 'Colleagues usually say "tu" to each other in France and Luxembourg, but start with "vous" with managers and clients until they say "on peut se tutoyer".',
    words: [
      ['la pause café', 'coffee break', '☕'], ['un(e) collègue', 'a colleague', '🧑‍💼'], ['le télétravail', 'working from home', '🏠'],
      ['la cantine', 'the canteen', '🍽️'], ['les congés', 'time off', '🌴'], ['un pont', 'a long weekend (bridge day)', '🌉'],
      ['un bouchon', 'a traffic jam', '🚗'], ['un(e) frontalier(ère)', 'a cross-border worker', '🛂'],
      ['le tram', 'the tram', '🚋'], ['à midi', 'at lunchtime', '🕛'],
    ],
    phrases: [
      ['Tu as passé un bon week-end ?', 'Did you have a good weekend?'], ['Tu manges où à midi ?', 'Where are you eating at lunch?'],
      ['Tu es en télétravail demain ?', 'Are you working from home tomorrow?'], ['Il y avait des bouchons ce matin !', 'There were traffic jams this morning!'],
      ['Tu prends des congés cet été ?', 'Are you taking time off this summer?'],
    ],
    dialogue: [
      ['Marc', 'Salut {name} ! Un café ?', 'Hi {name}! A coffee?'],
      ['{name}', 'Oui, avec plaisir. Tu as passé un bon week-end ?', 'Yes, with pleasure. Did you have a good weekend?'],
      ['Marc', 'Oui, très calme. Et toi ?', 'Yes, very quiet. And you?'],
      ['{name}', 'Super. J\'ai pu {hobby1}. Mais ce matin, quel bouchon !', 'Great. I could do some {hobby1}. But this morning, what a traffic jam!'],
      ['Marc', 'Ah oui, avec les frontaliers, c\'est toujours pareil. Tu manges où à midi ?', 'Oh yes, with the cross-border workers it\'s always the same. Where are you eating at lunch?'],
      ['{name}', 'À la cantine. Tu viens avec moi ?', 'At the canteen. Are you coming with me?'],
    ],
    reading: {
      title: 'Le lundi au bureau',
      text: 'Le lundi matin, tout le monde arrive un peu fatigué. On se retrouve à la machine à café et on parle du week-end. Certains collègues sont en télétravail, alors on se voit en visio. À midi, on mange souvent ensemble à la cantine. C\'est le meilleur moment pour pratiquer le français !',
      en: 'On Monday morning everyone arrives a bit tired. We meet at the coffee machine and talk about the weekend. Some colleagues are working from home, so we see each other on video. At lunchtime we often eat together at the canteen. It\'s the best moment to practise French!',
      q: [
        ['Où est-ce qu\'on parle du week-end ?', ['à la machine à café', 'en réunion', 'au parking'], 0],
        ['Le meilleur moment pour pratiquer, c\'est…', ['le soir', 'le déjeuner', 'la réunion'], 1],
      ],
    },
    speak: [
      ['Tu as passé un bon week-end ?', 'Did you have a good weekend?', 'Oui, très bien ! J\'ai pu {hobby1}. Et toi ?'],
      ['Tu es en télétravail cette semaine ?', 'Are you working from home this week?', 'Oui, je suis en télétravail mercredi et vendredi.'],
      ['Invite un(e) collègue à déjeuner.', 'Invite a colleague to lunch.', 'Tu manges où à midi ? On va à la cantine ensemble ?'],
    ],
  },
  {
    id: 'pro-02', level: 'Pro', title: 'Mon parcours', en: 'Your career story',
    tip: 'To tell your career: "J\'ai commencé comme…" (I started as), "J\'ai été promue…" (I was promoted), "Ensuite, je suis passée à…" (then I moved to), "Depuis…, je suis…".',
    words: [
      ['le parcours', 'career path', '🧭'], ['la vente', 'sales', '🤝'], ['un(e) commercial(e)', 'a salesperson', '💼'],
      ['directeur / directrice commercial(e)', 'sales director', '👔'], ['être promu(e)', 'to be promoted', '📈'],
      ['gérer une équipe', 'to manage a team', '👥'], ['l\'informatique', 'IT', '💻'], ['une reconversion', 'a career change', '🔄'],
      ['l\'expérience', 'experience', '🗂️'], ['un poste', 'a position / job', '🪪'],
    ],
    phrases: [
      ['J\'ai commencé dans la vente.', 'I started in sales.'], ['J\'ai été promue directrice commerciale.', 'I was promoted to sales director.'],
      ['Ensuite, je suis passée à l\'informatique.', 'Then I moved into IT.'], ['Je travaille chez {company} depuis 2025.', 'I\'ve worked at {company} since 2025.'],
      ['J\'ai neuf ans d\'expérience dans la vente.', 'I have nine years of experience in sales.'],
    ],
    dialogue: [
      ['Claire', 'Enchantée ! Vous travaillez dans quel domaine ?', 'Nice to meet you! What field do you work in?'],
      ['{name}', 'Je suis {job} chez {company}, à {city}.', 'I\'m {jobEn} at {company}, in {city}.'],
      ['Claire', 'Intéressant ! Vous avez toujours travaillé dans l\'informatique ?', 'Interesting! Have you always worked in IT?'],
      ['{name}', 'Non, j\'ai commencé dans la vente. J\'ai géré une équipe de vingt personnes.', 'No, I started in sales. I managed a team of twenty people.'],
      ['Claire', 'Et pourquoi ce changement ?', 'And why the change?'],
      ['{name}', 'Je voulais résoudre les problèmes que je voyais tous les jours : les données, les processus…', 'I wanted to solve the problems I saw every day: data, processes…'],
    ],
    reading: {
      title: 'Une reconversion réussie',
      text: 'Elle a commencé comme commerciale à Kyiv. Deux ans plus tard, elle a été promue directrice commerciale. Ensuite, elle est passée à l\'informatique et elle a appris à programmer. Aujourd\'hui, elle aide les équipes de vente à mieux utiliser leurs données. Sa force : elle comprend les deux mondes.',
      en: 'She started as a salesperson in Kyiv. Two years later she was promoted to sales director. Then she moved into IT and learned to code. Today she helps sales teams use their data better. Her strength: she understands both worlds.',
      q: [
        ['Au début, elle était…', ['développeuse', 'commerciale', 'professeure'], 1],
        ['Quelle est sa force ?', ['elle parle cinq langues', 'elle comprend les deux mondes', 'elle travaille vite'], 1],
      ],
    },
    speak: [
      ['Vous travaillez dans quel domaine ?', 'What field do you work in?', 'Je suis {job} chez {company}.'],
      ['Comment avez-vous commencé ?', 'How did you start?', 'J\'ai commencé dans la vente, puis je suis passé{e} à l\'informatique.'],
      ['Quelles langues parlez-vous ?', 'Which languages do you speak?', 'Je parle {langs}.'],
    ],
  },
  {
    id: 'pro-03', level: 'Pro', title: 'Les données et le CRM', en: 'Data, CRM & sales',
    tip: 'Many tech words stay English in French offices (le CRM, un dashboard, un lead), but knowing the French ones helps: un tableau de bord, un prospect, un doublon.',
    words: [
      ['les données', 'data', '🗃️'], ['un tableau de bord', 'a dashboard', '📊'], ['un indicateur', 'an indicator / KPI', '🎯'],
      ['un doublon', 'a duplicate', '👯'], ['la qualité des données', 'data quality', '✅'], ['un prospect', 'a prospect / lead', '🧲'],
      ['le chiffre d\'affaires', 'turnover / revenue', '💶'], ['une mise à jour', 'an update', '🔄'],
      ['un utilisateur / une utilisatrice', 'a user', '👤'], ['automatiser', 'to automate', '🤖'],
    ],
    phrases: [
      ['Les données ne sont pas fiables.', 'The data isn\'t reliable.'], ['On a supprimé tous les doublons.', 'We removed all the duplicates.'],
      ['Je vais mettre à jour le tableau de bord.', 'I\'m going to update the dashboard.'], ['Combien de prospects ce mois-ci ?', 'How many leads this month?'],
      ['On peut automatiser cette tâche.', 'We can automate this task.'],
    ],
    dialogue: [
      ['Thomas', '{name}, le tableau de bord affiche des chiffres bizarres.', '{name}, the dashboard shows strange numbers.'],
      ['{name}', 'Je regarde. Ah, il y a des doublons dans les contacts.', 'Let me look. Ah, there are duplicates in the contacts.'],
      ['Thomas', 'Encore ? On les avait supprimés le mois dernier !', 'Again? We deleted them last month!'],
      ['{name}', 'Oui, mais la cause, c\'est l\'import automatique. Je vais ajouter un contrôle.', 'Yes, but the cause is the automatic import. I\'ll add a control.'],
      ['Thomas', 'Parfait. Ce sera prêt pour la réunion de lundi ?', 'Perfect. Will it be ready for Monday\'s meeting?'],
      ['{name}', 'Oui, je mets à jour le tableau de bord vendredi.', 'Yes, I\'ll update the dashboard on Friday.'],
    ],
    reading: {
      title: 'Mille doublons',
      text: 'L\'année dernière, le CRM de l\'entreprise contenait mille doublons. Les commerciaux appelaient parfois deux fois le même client ! L\'équipe a d\'abord cherché la cause. Ensuite, elle a nettoyé les données et ajouté des contrôles automatiques. Aujourd\'hui, il n\'y a plus de doublons, et un tableau de bord vérifie la qualité des données chaque semaine.',
      en: 'Last year the company\'s CRM contained a thousand duplicates. Salespeople sometimes called the same client twice! The team first looked for the cause. Then it cleaned the data and added automatic controls. Today there are no more duplicates, and a dashboard checks data quality every week.',
      q: [
        ['Quel était le problème ?', ['mille doublons', 'pas de clients', 'un bug'], 0],
        ['Qu\'est-ce que l\'équipe a fait d\'abord ?', ['acheter un logiciel', 'chercher la cause', 'appeler les clients'], 1],
      ],
    },
    speak: [
      ['Expliquez votre travail à un ami.', 'Explain your job to a friend.', 'J\'aide les équipes de vente à utiliser le CRM et à avoir des données fiables.'],
      ['Le tableau de bord est faux. Qu\'est-ce que vous dites ?', 'The dashboard is wrong. What do you say?', 'Je regarde tout de suite. Je pense que c\'est un problème de données.'],
      ['Proposez une amélioration.', 'Suggest an improvement.', 'Je propose d\'automatiser cette tâche. On va gagner du temps.'],
    ],
  },
  {
    id: 'pro-04', level: 'Pro', title: 'En réunion', en: 'Presenting results in a meeting',
    tip: 'Useful frame for a monthly review: "Ce mois-ci, … a augmenté / baissé de X %. La cause principale, c\'est… Je propose de…".',
    words: [
      ['l\'ordre du jour', 'the agenda', '📋'], ['les résultats', 'results', '📈'], ['augmenter / baisser', 'to go up / down', '↕️'],
      ['un écart', 'a gap / deviation', '📉'], ['la cause', 'the cause', '🔍'], ['une action corrective', 'a corrective action', '🛠️'],
      ['l\'objectif', 'the target', '🎯'], ['la direction', 'management', '🏢'], ['le suivi', 'the follow-up', '🔁'],
      ['d\'ici la fin du mois', 'by the end of the month', '🗓️'],
    ],
    phrases: [
      ['Je vous présente les résultats du mois.', 'Here are this month\'s results.'], ['Le nombre de prospects a augmenté de quinze pour cent.', 'The number of leads went up by fifteen per cent.'],
      ['On constate un écart par rapport à l\'objectif.', 'We see a gap compared with the target.'], ['Je propose deux actions.', 'I suggest two actions.'],
      ['Est-ce que vous avez des questions ?', 'Do you have any questions?'],
    ],
    dialogue: [
      ['{name}', 'Bonjour à tous. Je vous présente les résultats de novembre.', 'Hello everyone. Here are November\'s results.'],
      ['Directeur', 'Allez-y.', 'Go ahead.'],
      ['{name}', 'Les nouvelles affaires ont augmenté de douze pour cent. Par contre, on constate un écart en Belgique.', 'New business went up by twelve per cent. However, we see a gap in Belgium.'],
      ['Directeur', 'Quelle est la cause ?', 'What is the cause?'],
      ['{name}', 'Les activités ne sont pas saisies dans le CRM. Je propose une formation d\'ici la fin du mois.', 'Activities aren\'t entered in the CRM. I suggest a training session by the end of the month.'],
      ['Directeur', 'Très bien. On fait le suivi en décembre.', 'Very good. We\'ll follow up in December.'],
    ],
    reading: {
      title: 'Le compte rendu',
      text: 'Réunion mensuelle des ventes. Résultats : le chiffre d\'affaires a augmenté de huit pour cent, mais le nombre de rendez-vous a baissé. Cause principale : deux commerciaux étaient en congés. Actions : relancer les prospects chauds et mettre à jour le tableau de bord chaque lundi. Prochaine réunion : le cinq janvier.',
      en: 'Monthly sales meeting. Results: revenue went up by eight per cent, but the number of meetings went down. Main cause: two salespeople were on leave. Actions: follow up with warm leads and update the dashboard every Monday. Next meeting: 5 January.',
      q: [
        ['Qu\'est-ce qui a baissé ?', ['le chiffre d\'affaires', 'le nombre de rendez-vous', 'les prix'], 1],
        ['Pourquoi ?', ['deux commerciaux étaient en congés', 'le CRM était en panne', 'il neigeait'], 0],
      ],
    },
    speak: [
      ['Présentez un résultat.', 'Present a result.', 'Ce mois-ci, le nombre de prospects a augmenté de dix pour cent.'],
      ['Expliquez un écart.', 'Explain a gap.', 'On constate un écart par rapport à l\'objectif. La cause principale, c\'est le manque de données.'],
      ['Terminez la présentation.', 'Close the presentation.', 'Je propose deux actions. Est-ce que vous avez des questions ?'],
    ],
  },
  {
    id: 'pro-05', level: 'Pro', title: 'Le support', en: 'Helping users with problems',
    tip: 'Polite support phrases: "Pouvez-vous me montrer ?" (can you show me?), "Je m\'en occupe" (I\'ll take care of it), "Je reviens vers vous" (I\'ll get back to you).',
    words: [
      ['un ticket', 'a ticket', '🎫'], ['un incident', 'an incident', '⚠️'], ['résoudre', 'to solve', '✔️'],
      ['se connecter', 'to log in', '🔐'], ['le mot de passe', 'password', '🔑'], ['un message d\'erreur', 'an error message', '❌'],
      ['une capture d\'écran', 'a screenshot', '📸'], ['urgent', 'urgent', '🚨'], ['une formation', 'a training session', '🎓'],
      ['une procédure', 'a procedure', '📑'],
    ],
    phrases: [
      ['Qu\'est-ce qui ne marche pas ?', 'What isn\'t working?'], ['Pouvez-vous m\'envoyer une capture d\'écran ?', 'Can you send me a screenshot?'],
      ['Je m\'en occupe.', 'I\'ll take care of it.'], ['Je reviens vers vous cet après-midi.', 'I\'ll get back to you this afternoon.'],
      ['C\'est résolu, vous pouvez réessayer.', 'It\'s fixed, you can try again.'],
    ],
    dialogue: [
      ['Julien', 'Bonjour {name}, je n\'arrive pas à me connecter au CRM.', 'Hello {name}, I can\'t log in to the CRM.'],
      ['{name}', 'Bonjour Julien. Vous avez un message d\'erreur ?', 'Hello Julien. Do you get an error message?'],
      ['Julien', 'Oui, il dit que mon compte est bloqué.', 'Yes, it says my account is locked.'],
      ['{name}', 'D\'accord, je m\'en occupe. Vous pouvez m\'envoyer une capture d\'écran ?', 'OK, I\'ll take care of it. Can you send me a screenshot?'],
      ['Julien', 'C\'est envoyé. C\'est un peu urgent, j\'ai un client à dix heures.', 'Sent. It\'s a bit urgent, I have a client at ten.'],
      ['{name}', 'C\'est résolu, vous pouvez réessayer. Bon rendez-vous !', 'It\'s fixed, you can try again. Good meeting!'],
    ],
    reading: {
      title: 'Une nouvelle procédure',
      text: 'À partir de lundi, tous les nouveaux prospects du site web arrivent automatiquement dans le CRM. Chaque commercial reçoit une notification. Il doit contacter le prospect dans les vingt-quatre heures. Une formation de trente minutes est prévue jeudi. En cas de problème, créez un ticket.',
      en: 'From Monday, all new leads from the website go into the CRM automatically. Each salesperson gets a notification. They must contact the lead within twenty-four hours. A thirty-minute training session is planned on Thursday. If there\'s a problem, create a ticket.',
      q: [
        ['Le commercial doit contacter le prospect…', ['dans la semaine', 'dans les vingt-quatre heures', 'le lundi'], 1],
        ['En cas de problème, il faut…', ['appeler le directeur', 'créer un ticket', 'attendre'], 1],
      ],
    },
    speak: [
      ['Un collègue a un problème. Qu\'est-ce que vous demandez ?', 'A colleague has a problem. What do you ask?', 'Qu\'est-ce qui ne marche pas ? Vous avez un message d\'erreur ?'],
      ['Vous avez besoin de plus de temps.', 'You need more time.', 'Je m\'en occupe et je reviens vers vous cet après-midi.'],
      ['Annoncez une formation.', 'Announce a training session.', 'Jeudi, je propose une formation de trente minutes sur la nouvelle procédure.'],
    ],
  },
  {
    id: 'pro-06', level: 'Pro', title: 'L\'IA au travail', en: 'Talking about AI projects',
    tip: 'Talking about a project: "Le projet consiste à…" (the project is about…), "L\'objectif, c\'est de…" (the aim is to…), "La mise en production est prévue pour…" (go-live is planned for…).',
    words: [
      ['l\'intelligence artificielle (l\'IA)', 'artificial intelligence', '🤖'], ['un assistant', 'an assistant', '🧑‍💻'],
      ['un agent', 'an agent', '🕵️'], ['la sécurité', 'security', '🛡️'], ['tester', 'to test', '🧪'], ['un risque', 'a risk', '⚠️'],
      ['la mise en production', 'go-live', '🚀'], ['un coût', 'a cost', '💸'], ['les besoins', 'needs / requirements', '📝'],
      ['gagner du temps', 'to save time', '⏱️'],
    ],
    phrases: [
      ['Le projet consiste à trouver de nouveaux prospects.', 'The project is about finding new leads.'], ['L\'objectif, c\'est de gagner du temps.', 'The aim is to save time.'],
      ['On a testé la sécurité avant la mise en production.', 'We tested security before go-live.'], ['Quels sont les risques ?', 'What are the risks?'],
      ['La mise en production est prévue pour janvier.', 'Go-live is planned for January.'],
    ],
    dialogue: [
      ['Sophie', 'J\'ai entendu parler de ton projet d\'IA. Ça consiste en quoi ?', 'I heard about your AI project. What\'s it about?'],
      ['{name}', 'C\'est un agent qui trouve des prospects et les ajoute dans le CRM.', 'It\'s an agent that finds leads and adds them to the CRM.'],
      ['Sophie', 'Et les commerciaux, qu\'est-ce qu\'ils font ?', 'And what do the salespeople do?'],
      ['{name}', 'Ils valident en un clic. L\'objectif, c\'est de gagner du temps.', 'They approve in one click. The aim is to save time.'],
      ['Sophie', 'Et la sécurité ? C\'est un risque, non ?', 'And security? That\'s a risk, isn\'t it?'],
      ['{name}', 'Oui, c\'est pour ça qu\'on a tout testé avant la mise en production.', 'Yes, that\'s why we tested everything before go-live.'],
    ],
    reading: {
      title: 'Un assistant pour les ventes',
      text: 'Les commerciaux passent beaucoup de temps à chercher des informations. Un assistant d\'IA peut les aider : il prépare un résumé du client avant chaque rendez-vous. Mais il faut des règles claires. Qui peut l\'utiliser ? Quelles données peut-il voir ? Combien ça coûte ? Avec de bonnes règles, l\'IA devient une vraie aide.',
      en: 'Salespeople spend a lot of time looking for information. An AI assistant can help them: it prepares a client summary before each meeting. But clear rules are needed. Who can use it? What data can it see? How much does it cost? With good rules, AI becomes real help.',
      q: [
        ['Que prépare l\'assistant ?', ['un contrat', 'un résumé du client', 'un e-mail'], 1],
        ['Qu\'est-ce qu\'il faut ?', ['des règles claires', 'plus de commerciaux', 'un nouveau bureau'], 0],
      ],
    },
    speak: [
      ['Décrivez un projet en une phrase.', 'Describe a project in one sentence.', 'Le projet consiste à aider les commerciaux avec l\'IA.'],
      ['Quel est l\'objectif ?', 'What is the aim?', 'L\'objectif, c\'est de gagner du temps et d\'avoir de meilleures données.'],
      ['Quels sont les risques de l\'IA ?', 'What are the risks of AI?', 'Le risque principal, c\'est la sécurité des données. Il faut tester et avoir des règles.'],
    ],
  },

  // ───────────────────────── B1 ─────────────────────────
  {
    id: 'b1-01', level: 'B1', title: 'À mon avis…', en: 'Giving your opinion',
    tip: '"Je pense que / je trouve que" + indicative. "Je ne pense pas que" + subjunctive (je ne pense pas que ce soit vrai) — just learn it as a phrase for now.',
    words: [
      ['à mon avis', 'in my opinion', '💭'], ['je pense que', 'I think that', '🤔'], ['je trouve que', 'I find that', '🔍'],
      ['d\'accord / pas d\'accord', 'agree / disagree', '👍'], ['par contre', 'on the other hand', '↔️'], ['en fait', 'actually', '💡'],
      ['l\'avantage', 'the advantage', '➕'], ['l\'inconvénient', 'the drawback', '➖'], ['ça dépend', 'it depends', '⚖️'],
      ['franchement', 'honestly', '🙊'],
    ],
    phrases: [
      ['Qu\'est-ce que tu en penses ?', 'What do you think about it?'], ['Je suis tout à fait d\'accord.', 'I completely agree.'],
      ['Je ne suis pas sûr(e).', 'I\'m not sure.'], ['Ça dépend de…', 'It depends on…'],
      ['Tu as raison, mais…', 'You\'re right, but…'],
    ],
    dialogue: [
      ['Marc', 'Qu\'est-ce que tu penses du télétravail ?', 'What do you think of working from home?'],
      ['Elena', 'À mon avis, c\'est génial. On gagne du temps.', 'In my opinion, it\'s great. You save time.'],
      ['Marc', 'Oui, par contre on voit moins ses collègues.', 'Yes, but on the other hand you see your colleagues less.'],
      ['Elena', 'Tu as raison. Moi, je préfère deux jours à la maison et trois au bureau.', 'You\'re right. I prefer two days at home and three at the office.'],
      ['Marc', 'Je suis tout à fait d\'accord, c\'est l\'idéal.', 'I completely agree, that\'s ideal.'],
    ],
    reading: {
      title: 'Ville ou campagne ?',
      text: 'Beaucoup de gens rêvent de quitter la ville. À la campagne, la vie est plus calme et l\'air est plus pur. Par contre, il faut souvent une voiture et il y a moins de services. Moi, je pense que l\'idéal, c\'est une petite ville : on a le calme, mais aussi des cafés et des cinémas.',
      en: 'Many people dream of leaving the city. In the countryside life is calmer and the air is cleaner. On the other hand you often need a car and there are fewer services. I think the ideal is a small town: you get the calm, but also cafés and cinemas.',
      q: [
        ['Un inconvénient de la campagne ?', ['l\'air pur', 'il faut une voiture', 'le calme'], 1],
        ['Selon l\'auteur, l\'idéal c\'est…', ['une grande ville', 'une petite ville', 'la campagne'], 1],
      ],
    },
    speak: [
      ['Tu préfères la ville ou la campagne ?', 'City or countryside?', 'À mon avis, la ville est plus pratique. J\'aime bien {city}, par contre c\'est un peu cher.'],
      ['Que penses-tu des réseaux sociaux ?', 'What do you think of social media?', 'Je trouve que c\'est utile, mais on passe trop de temps dessus.'],
      ['Ton ami dit : « Le français est facile ! »', 'Your friend says "French is easy!"', 'Je ne suis pas d\'accord ! La prononciation est difficile.'],
    ],
  },
  {
    id: 'b1-02', level: 'B1', title: 'Quand j\'étais petit(e)', en: 'Childhood memories (imparfait)',
    tip: 'Imparfait for habits and descriptions in the past: j\'habitais, il faisait beau, nous jouions. Passé composé for single events: un jour, j\'ai vu…',
    words: [
      ['quand j\'étais petit(e)', 'when I was little', '🧒'], ['j\'habitais', 'I used to live', '🏘️'], ['je jouais', 'I used to play', '⚽'],
      ['il y avait', 'there was / were', '🕰️'], ['autrefois', 'in the past', '📜'], ['souvent', 'often', '🔁'],
      ['tous les étés', 'every summer', '☀️'], ['le souvenir', 'the memory', '💭'], ['l\'enfance', 'childhood', '🧸'],
      ['se souvenir de', 'to remember', '🧠'],
    ],
    phrases: [
      ['Quand j\'étais petite, j\'habitais à Kyiv.', 'When I was little, I lived in Kyiv.'], ['Tu te souviens de… ?', 'Do you remember…?'],
      ['C\'était le bon temps !', 'Those were the days!'], ['Tous les étés, on allait chez ma grand-mère.', 'Every summer we went to my grandmother\'s.'],
      ['Je ne m\'en souviens pas.', 'I don\'t remember it.'],
    ],
    dialogue: [
      ['Léo', 'Tu habitais où quand tu étais petite ?', 'Where did you live when you were little?'],
      ['Iryna', 'Dans un petit village. Il y avait une rivière et une forêt.', 'In a small village. There was a river and a forest.'],
      ['Léo', 'Ça devait être joli ! Qu\'est-ce que tu faisais ?', 'It must have been pretty! What did you do?'],
      ['Iryna', 'Je jouais dehors toute la journée avec mes cousins.', 'I played outside all day with my cousins.'],
      ['Léo', 'Moi, j\'étais en ville. Je passais mon temps devant la télé !', 'I was in the city. I spent my time in front of the TV!'],
    ],
    reading: {
      title: 'Les étés chez ma grand-mère',
      text: 'Quand j\'étais petit, je passais tous les étés chez ma grand-mère en Provence. Il faisait toujours très chaud. Le matin, nous allions au marché, et l\'après-midi, je nageais dans la rivière. Un jour, j\'ai trouvé un petit chat dans le jardin. Nous l\'avons appelé Soleil.',
      en: 'When I was little I spent every summer at my grandmother\'s in Provence. It was always very hot. In the morning we went to the market, and in the afternoon I swam in the river. One day I found a little cat in the garden. We called it Soleil.',
      q: [
        ['Où habitait la grand-mère ?', ['en Bretagne', 'en Provence', 'à Paris'], 1],
        ['Qu\'est-ce qu\'il a trouvé ?', ['un chien', 'un chat', 'un oiseau'], 1],
      ],
    },
    speak: [
      ['Tu habitais où quand tu étais petit(e) ?', 'Where did you live as a child?', 'Quand j\'étais petit{e}, j\'habitais {grewUp}.'],
      ['Qu\'est-ce que tu faisais le week-end ?', 'What did you use to do at weekends?', 'Le week-end, je jouais avec mes amis et j\'allais chez mes grands-parents.'],
      ['Raconte un souvenir.', 'Tell a memory.', 'Un jour, quand j\'avais dix ans, je suis allée à la mer pour la première fois.'],
    ],
  },
  {
    id: 'b1-03', level: 'B1', title: 'Le travail', en: 'Work & career',
    tip: '"Depuis" + present = how long you have been doing something: je travaille ici depuis trois ans (I have been working here for three years).',
    words: [
      ['l\'entreprise', 'the company', '🏢'], ['le poste', 'the position', '🪪'], ['le collègue', 'the colleague', '🧑‍💼'],
      ['le chef / la cheffe', 'the boss', '👔'], ['la réunion', 'the meeting', '📊'], ['le salaire', 'the salary', '💰'],
      ['l\'entretien', 'the job interview', '🤝'], ['les horaires', 'working hours', '🕘'], ['être en congé', 'to be on leave', '🌴'],
      ['un CV', 'a CV / résumé', '📄'],
    ],
    phrases: [
      ['Je travaille dans le marketing depuis cinq ans.', 'I\'ve worked in marketing for five years.'], ['Ça te plaît, ton travail ?', 'Do you like your job?'],
      ['J\'ai beaucoup de réunions.', 'I have a lot of meetings.'], ['Je cherche un nouveau poste.', 'I\'m looking for a new job.'],
      ['Mes horaires sont flexibles.', 'My hours are flexible.'],
    ],
    dialogue: [
      ['Recruteuse', 'Parlez-moi de votre expérience.', 'Tell me about your experience.'],
      ['Candidate', 'Je travaille comme chef de projet depuis quatre ans.', 'I\'ve worked as a project manager for four years.'],
      ['Recruteuse', 'Pourquoi voulez-vous changer de poste ?', 'Why do you want to change jobs?'],
      ['Candidate', 'J\'aimerais travailler dans une entreprise internationale.', 'I\'d like to work in an international company.'],
      ['Recruteuse', 'Quelles sont vos qualités ?', 'What are your strengths?'],
      ['Candidate', 'Je suis organisée, curieuse et j\'aime le travail en équipe.', 'I\'m organised, curious and I like teamwork.'],
    ],
    reading: {
      title: 'Une nouvelle vie professionnelle',
      text: 'Pendant dix ans, Nadia a travaillé dans une banque. Elle avait un bon salaire, mais elle s\'ennuyait. L\'année dernière, elle a décidé de changer de vie. Elle a suivi une formation et maintenant, elle est fleuriste. Elle gagne moins d\'argent, mais elle est beaucoup plus heureuse.',
      en: 'For ten years Nadia worked in a bank. She had a good salary but she was bored. Last year she decided to change her life. She did a training course and now she is a florist. She earns less money but she is much happier.',
      q: [
        ['Pourquoi a-t-elle changé ?', ['le salaire était bas', 'elle s\'ennuyait', 'elle a déménagé'], 1],
        ['Maintenant, elle est…', ['banquière', 'fleuriste', 'professeure'], 1],
      ],
    },
    speak: [
      ['Qu\'est-ce que tu fais dans la vie ?', 'What do you do?', 'Je suis {job}. J\'habite et je travaille à {city}.'],
      ['Ça te plaît, ton travail ?', 'Do you like your job?', 'Oui, j\'aime bien. Par contre, j\'ai trop de réunions.'],
      ['Présente tes qualités.', 'Present your strengths.', 'Je suis organisée, motivée et j\'apprends vite.'],
    ],
  },
  {
    id: 'b1-04', level: 'B1', title: 'Si j\'avais le temps…', en: 'Wishes & hypotheses',
    tip: 'Si + imparfait → conditionnel: si j\'avais de l\'argent, je voyagerais. Conditionnel = future stem + imparfait endings (-ais, -ait, -ions…).',
    words: [
      ['je voudrais', 'I would like', '🙏'], ['j\'aimerais', 'I would love', '💫'], ['je pourrais', 'I could', '💪'],
      ['je ferais', 'I would do', '🛠️'], ['j\'irais', 'I would go', '🧭'], ['je serais', 'I would be', '😌'],
      ['si j\'avais', 'if I had', '🤞'], ['si j\'étais', 'if I were', '🦸'], ['le rêve', 'the dream', '🌈'],
      ['gagner au loto', 'to win the lottery', '🎰'],
    ],
    phrases: [
      ['Si j\'avais le temps, je lirais plus.', 'If I had time, I would read more.'], ['Qu\'est-ce que tu ferais à ma place ?', 'What would you do in my place?'],
      ['À ta place, je dirais oui.', 'If I were you, I would say yes.'], ['Ce serait génial !', 'That would be great!'],
      ['Tu pourrais m\'aider ?', 'Could you help me?'],
    ],
    dialogue: [
      ['Hugo', 'Qu\'est-ce que tu ferais si tu gagnais au loto ?', 'What would you do if you won the lottery?'],
      ['Mila', 'J\'achèterais une maison près de la mer. Et toi ?', 'I would buy a house by the sea. And you?'],
      ['Hugo', 'Moi, je ferais le tour du monde.', 'I would travel around the world.'],
      ['Mila', 'Tu quitterais ton travail ?', 'Would you quit your job?'],
      ['Hugo', 'Peut-être pas. J\'aime bien mon travail, en fait !', 'Maybe not. I actually like my job!'],
    ],
    reading: {
      title: 'Ma vie idéale',
      text: 'Si je pouvais choisir, j\'habiterais dans un petit village au bord de la mer. Je travaillerais trois jours par semaine. Le reste du temps, je ferais du jardinage et je cuisinerais pour mes amis. Je parlerais français couramment, bien sûr ! Ce serait une vie simple, mais parfaite.',
      en: 'If I could choose, I would live in a small village by the sea. I would work three days a week. The rest of the time I would garden and cook for my friends. I would speak French fluently, of course! It would be a simple but perfect life.',
      q: [
        ['Combien de jours de travail ?', ['cinq', 'trois', 'quatre'], 1],
        ['Où habiterait-elle ?', ['à la montagne', 'au bord de la mer', 'à Paris'], 1],
      ],
    },
    speak: [
      ['Qu\'est-ce que tu ferais si tu avais plus de temps ?', 'What would you do with more time?', 'Si j\'avais plus de temps, j\'apprendrais à jouer du piano.'],
      ['Où aimerais-tu habiter ?', 'Where would you love to live?', 'J\'aimerais habiter à Nice, parce qu\'il fait beau. Mais j\'aime bien {city} !'],
      ['Demandez de l\'aide poliment.', 'Ask for help politely.', 'Excusez-moi, vous pourriez m\'aider, s\'il vous plaît ?'],
    ],
  },
  {
    id: 'b1-05', level: 'B1', title: 'Raconter un problème', en: 'Telling a story & solving problems',
    tip: 'Story connectors: d\'abord, puis, tout à coup (suddenly), finalement, heureusement (luckily), malheureusement (unfortunately).',
    words: [
      ['tout à coup', 'suddenly', '⚡'], ['heureusement', 'luckily', '🍀'], ['malheureusement', 'unfortunately', '😞'],
      ['perdre', 'to lose', '🔍'], ['oublier', 'to forget', '🫥'], ['tomber en panne', 'to break down', '🛠️'],
      ['rater le train', 'to miss the train', '🚉'], ['se tromper', 'to make a mistake', '🙃'], ['le problème', 'the problem', '❗'],
      ['finalement', 'in the end', '🏁'],
    ],
    phrases: [
      ['Tu ne vas pas croire ce qui m\'est arrivé !', 'You won\'t believe what happened to me!'], ['Qu\'est-ce qui s\'est passé ?', 'What happened?'],
      ['J\'ai perdu mes clés.', 'I lost my keys.'], ['Heureusement, tout s\'est bien terminé.', 'Luckily, it all ended well.'],
      ['Quelle galère !', 'What a hassle! (informal)'],
    ],
    dialogue: [
      ['Inès', 'Tu ne vas pas croire ce qui m\'est arrivé ce matin !', 'You won\'t believe what happened to me this morning!'],
      ['Tom', 'Raconte ! Qu\'est-ce qui s\'est passé ?', 'Tell me! What happened?'],
      ['Inès', 'J\'attendais le bus et tout à coup, j\'ai vu que je n\'avais plus mon portefeuille.', 'I was waiting for the bus and suddenly I saw I didn\'t have my wallet.'],
      ['Tom', 'Oh non ! Quelle galère !', 'Oh no! What a hassle!'],
      ['Inès', 'Heureusement, une dame l\'avait trouvé. Elle me l\'a rendu !', 'Luckily, a lady had found it. She gave it back to me!'],
      ['Tom', 'Il y a des gens gentils, finalement !', 'There are kind people after all!'],
    ],
    reading: {
      title: 'Un voyage compliqué',
      text: 'Le mois dernier, je devais aller à Lyon pour un mariage. Malheureusement, j\'ai raté mon train parce que le métro était en panne. J\'étais très stressée. Heureusement, il y avait un autre train une heure plus tard. Finalement, je suis arrivée juste à temps pour la cérémonie.',
      en: 'Last month I had to go to Lyon for a wedding. Unfortunately I missed my train because the metro had broken down. I was very stressed. Luckily, there was another train an hour later. In the end I arrived just in time for the ceremony.',
      q: [
        ['Pourquoi a-t-elle raté le train ?', ['elle s\'est réveillée tard', 'le métro était en panne', 'elle a perdu son billet'], 1],
        ['Finalement, elle est arrivée…', ['en retard', 'juste à temps', 'le lendemain'], 1],
      ],
    },
    speak: [
      ['Raconte un petit problème récent.', 'Tell about a recent small problem.', 'La semaine dernière, j\'ai perdu mes clés. Heureusement, mon voisin avait un double.'],
      ['Ton ami a raté son avion. Réagis.', 'Your friend missed their flight. React.', 'Oh non, quelle galère ! Qu\'est-ce que tu vas faire ?'],
      ['Qu\'est-ce qui s\'est passé ?', 'What happened?', 'Je suis tombée en panne sur l\'autoroute, alors j\'ai appelé un garage.'],
    ],
  },
  {
    id: 'b1-06', level: 'B1', title: 'Mes émotions', en: 'Feelings & reactions',
    tip: '"Je suis content(e) de + infinitive": je suis contente de te voir. "Ça me rend heureuse" = it makes me happy.',
    words: [
      ['content(e)', 'glad', '😊'], ['heureux / heureuse', 'happy', '😄'], ['triste', 'sad', '😢'],
      ['énervé(e)', 'annoyed', '😠'], ['inquiet / inquiète', 'worried', '😟'], ['stressé(e)', 'stressed', '😫'],
      ['fier / fière', 'proud', '🦚'], ['déçu(e)', 'disappointed', '😞'], ['surpris(e)', 'surprised', '😮'],
      ['avoir hâte de', 'to look forward to', '🤩'],
    ],
    phrases: [
      ['Je suis tellement content(e) pour toi !', 'I\'m so happy for you!'], ['Ne t\'inquiète pas.', 'Don\'t worry.'],
      ['Ça m\'énerve !', 'It annoys me!'], ['J\'ai hâte de partir en vacances.', 'I can\'t wait to go on holiday.'],
      ['Je comprends, c\'est dur.', 'I understand, it\'s hard.'],
    ],
    dialogue: [
      ['Nora', 'Tu as l\'air inquiète. Ça va ?', 'You look worried. Are you OK?'],
      ['Alice', 'J\'ai un examen de français demain et je suis stressée.', 'I have a French exam tomorrow and I\'m stressed.'],
      ['Nora', 'Ne t\'inquiète pas, tu as beaucoup travaillé.', 'Don\'t worry, you\'ve worked hard.'],
      ['Alice', 'Tu as raison. J\'étudie dix minutes tous les jours !', 'You\'re right. I study ten minutes every day!'],
      ['Nora', 'Tu vois ! Je suis sûre que tu vas réussir. Je suis fière de toi.', 'See! I\'m sure you\'ll pass. I\'m proud of you.'],
    ],
    reading: {
      title: 'Une bonne nouvelle',
      text: 'Hier, j\'ai reçu un message de mon amie Camille. Elle va avoir un bébé ! J\'étais tellement surprise et heureuse. Nous sommes amies depuis vingt ans. Je l\'ai tout de suite appelée pour la féliciter. J\'ai hâte de rencontrer le bébé.',
      en: 'Yesterday I got a message from my friend Camille. She\'s going to have a baby! I was so surprised and happy. We have been friends for twenty years. I immediately called her to congratulate her. I can\'t wait to meet the baby.',
      q: [
        ['Quelle est la nouvelle ?', ['un mariage', 'un bébé', 'un nouveau travail'], 1],
        ['Depuis combien de temps sont-elles amies ?', ['dix ans', 'vingt ans', 'deux ans'], 1],
      ],
    },
    speak: [
      ['Comment tu te sens aujourd\'hui ?', 'How do you feel today?', 'Aujourd\'hui, je suis contente parce qu\'il fait beau.'],
      ['Ton amie a un nouveau travail. Réagis.', 'Your friend has a new job. React.', 'Félicitations ! Je suis tellement contente pour toi !'],
      ['Qu\'est-ce qui t\'énerve ?', 'What annoys you?', 'Ça m\'énerve quand le bus est en retard.'],
    ],
  },
];
