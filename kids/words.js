// Mots magiques — words from the class vocabulary sheets (Cycle 3.1, Livre 1 « À l'école », Livre 2 « C'est la fête »).
// Each word: id, fr, g (m/f for nouns), art (le/la/l'), de, uk, pic ('svg:name' | emoji | 'color' | 'prep'), ex (example sentence).
// To add a new topic later, copy one block below.
window.KIDS = {
  topics: [
    {
      id: 'materiel', fr: 'Le matériel scolaire', de: 'Die Schulsachen', uk: 'Шкільне приладдя', icon: 'svg:trousse', kind: 'noun',
      words: [
        { id: 'trousse', fr: 'trousse', g: 'f', art: 'la', de: 'die Schachtel', uk: 'пенал', pic: 'svg:trousse' },
        { id: 'stylo', fr: 'stylo', g: 'm', art: 'le', de: 'die Füllfeder', uk: 'ручка', pic: 'svg:stylo' },
        { id: 'feutre', fr: 'feutre', g: 'm', art: 'le', de: 'der Stift', uk: 'фломастер', pic: 'svg:feutre' },
        { id: 'crayon', fr: 'crayon', g: 'm', art: 'le', de: 'der Bleistift', uk: 'олівець', pic: 'svg:crayon' },
        { id: 'gomme', fr: 'gomme', g: 'f', art: 'la', de: 'der Gummi', uk: 'гумка', pic: 'svg:gomme' },
        { id: 'cartable', fr: 'cartable', g: 'm', art: 'le', de: 'der Schulranzen', uk: 'ранець', pic: 'svg:cartable' },
        { id: 'colle', fr: 'colle', g: 'f', art: 'la', de: 'der Kleber', uk: 'клей', pic: 'svg:colle' },
        { id: 'cahier', fr: 'cahier', g: 'm', art: 'le', de: 'das Heft', uk: 'зошит', pic: 'svg:cahier' },
        { id: 'livre', fr: 'livre', g: 'm', art: 'le', de: 'das Buch', uk: 'книжка', pic: 'svg:livre' },
        { id: 'classeur', fr: 'classeur', g: 'm', art: 'le', de: 'der Ordner', uk: 'папка', pic: 'svg:classeur' },
        { id: 'feuille', fr: 'feuille', g: 'f', art: 'la', de: 'das Blatt', uk: 'аркуш', pic: 'svg:feuille' }
      ]
    },
    {
      id: 'classe', fr: 'La salle de classe', de: 'Das Klassenzimmer', uk: 'Клас', icon: 'svg:tableau', kind: 'noun',
      words: [
        { id: 'ordinateur', fr: 'ordinateur', g: 'm', art: "l'", de: 'der Computer', uk: "комп'ютер", pic: '💻' },
        { id: 'tableau', fr: 'tableau', g: 'm', art: 'le', de: 'die Tafel', uk: 'дошка', pic: 'svg:tableau' },
        { id: 'bureau', fr: 'bureau', g: 'm', art: 'le', de: 'das Pult', uk: 'учительський стіл', pic: 'svg:bureau' },
        { id: 'banc', fr: 'banc', g: 'm', art: 'le', de: 'die Bank', uk: 'парта', pic: 'svg:banc' },
        { id: 'chaise', fr: 'chaise', g: 'f', art: 'la', de: 'der Stuhl', uk: 'стілець', pic: 'svg:chaise' },
        { id: 'fenetre', fr: 'fenêtre', g: 'f', art: 'la', de: 'das Fenster', uk: 'вікно', pic: '🪟' },
        { id: 'porte', fr: 'porte', g: 'f', art: 'la', de: 'die Tür', uk: 'двері', pic: 'svg:porte' },
        { id: 'fille', fr: 'fille', g: 'f', art: 'la', de: 'das Mädchen', uk: 'дівчинка', pic: '👧' },
        { id: 'garcon', fr: 'garçon', g: 'm', art: 'le', de: 'der Junge', uk: 'хлопчик', pic: '👦' },
        { id: 'enseignant', fr: 'enseignant', g: 'm', art: "l'", de: 'der Lehrer', uk: 'вчитель', pic: '👨‍🏫' },
        { id: 'enseignante', fr: 'enseignante', g: 'f', art: "l'", de: 'die Lehrerin', uk: 'вчителька', pic: '👩‍🏫' }
      ]
    },
    {
      id: 'couleurs', fr: 'Les couleurs', de: 'Die Farben', uk: 'Кольори', icon: '🎨', kind: 'color',
      words: [
        { id: 'bleu', fr: 'bleu', fem: 'bleue', hex: '#1f46d6', de: 'blau', uk: 'синій' },
        { id: 'jaune', fr: 'jaune', fem: 'jaune', hex: '#ffd21f', de: 'gelb', uk: 'жовтий' },
        { id: 'vert', fr: 'vert', fem: 'verte', hex: '#2f9e44', de: 'grün', uk: 'зелений' },
        { id: 'rouge', fr: 'rouge', fem: 'rouge', hex: '#e8262b', de: 'rot', uk: 'червоний' },
        { id: 'gris', fr: 'gris', fem: 'grise', hex: '#8d8d8d', de: 'grau', uk: 'сірий' },
        { id: 'rose', fr: 'rose', fem: 'rose', hex: '#f472b6', de: 'rosa', uk: 'рожевий' },
        { id: 'blanc', fr: 'blanc', fem: 'blanche', hex: '#ffffff', de: 'weiß', uk: 'білий' },
        { id: 'orange', fr: 'orange', fem: 'orange', hex: '#ff8a1f', de: 'orange', uk: 'помаранчевий' },
        { id: 'noir', fr: 'noir', fem: 'noire', hex: '#1d1d1f', de: 'schwarz', uk: 'чорний' },
        { id: 'mauve', fr: 'mauve', fem: 'mauve', hex: '#7b4fd6', de: 'lila', uk: 'бузковий' }
      ]
    },
    {
      id: 'prepositions', fr: 'Les prépositions', de: 'Wo ist es?', uk: 'Де це?', icon: '🦎', kind: 'prep',
      words: [
        { id: 'sur', fr: 'sur', de: 'auf', uk: 'на', ex: 'Le caméléon est sur la boîte.' },
        { id: 'sous', fr: 'sous', de: 'unter', uk: 'під', ex: 'Le caméléon est sous la boîte.' },
        { id: 'dans', fr: 'dans', de: 'in / im', uk: 'в, у', ex: 'Le caméléon est dans la boîte.' },
        { id: 'devant', fr: 'devant', de: 'vor', uk: 'перед', ex: 'Le caméléon est devant la boîte.' },
        { id: 'derriere', fr: 'derrière', de: 'hinter', uk: 'за', ex: 'Le caméléon est derrière la boîte.' }
      ]
    },
    {
      id: 'verbes', fr: 'Les verbes', de: 'Die Verben', uk: 'Дієслова', icon: '🎤', kind: 'verb',
      words: [
        { id: 'jouer', fr: 'jouer', de: 'spielen', uk: 'грати', pic: '🎲', ex: 'Je joue avec mes amis.' },
        { id: 'montrer', fr: 'montrer', de: 'zeigen', uk: 'показувати', pic: '👉', ex: 'Je montre le tableau.' },
        { id: 'ecouter', fr: 'écouter', de: 'hören / zuhören', uk: 'слухати', pic: '👂', ex: "J'écoute l'enseignante." },
        { id: 'coller', fr: 'coller', de: 'kleben', uk: 'клеїти', pic: 'svg:colle', ex: 'Je colle la feuille dans le cahier.' },
        { id: 'chanter', fr: 'chanter', de: 'singen', uk: 'співати', pic: '🎤', ex: 'Je chante une chanson.' },
        { id: 'chercher', fr: 'chercher', de: 'suchen', uk: 'шукати', pic: '🔍', ex: 'Je cherche ma gomme.' },
        { id: 'trouver', fr: 'trouver', de: 'finden', uk: 'знаходити', pic: '🎁', ex: 'Je trouve mon crayon.' },
        { id: 'fermer', fr: 'fermer', de: 'schließen', uk: 'закривати', pic: '🚪', ex: 'Je ferme la porte.' },
        { id: 'ranger', fr: 'ranger', de: 'räumen / aufräumen', uk: 'прибирати', pic: '🧺', ex: 'Je range mon cartable.' },
        { id: 'dessiner', fr: 'dessiner', de: 'malen', uk: 'малювати', pic: '🖍️', ex: 'Je dessine avec un feutre.' },
        { id: 'regarder', fr: 'regarder', de: 'schauen', uk: 'дивитися', pic: '👀', ex: 'Je regarde le livre.' },
        { id: 'aimer', fr: 'aimer', de: 'lieben', uk: 'любити', pic: '❤️', ex: "J'aime ma famille." },
        { id: 'manger', fr: 'manger', de: 'essen', uk: 'їсти', pic: '🍽️', ex: 'Je mange une pomme.' },
        { id: 'prendre', fr: 'prendre', de: 'nehmen', uk: 'брати', pic: '✋', ex: 'Je prends mon cahier.' },
        { id: 'mettre', fr: 'mettre', de: 'legen / setzen / stellen', uk: 'класти, ставити', pic: '📥', ex: 'Je mets la gomme dans la trousse.' },
        { id: 'avoir', fr: 'avoir', de: 'haben', uk: 'мати', pic: '🎒', ex: "J'ai une sœur." }
      ]
    },
    {
      id: 'famille', fr: 'La famille', de: 'Die Familie', uk: "Сім'я", icon: '👨‍👩‍👧', kind: 'noun',
      words: [
        { id: 'mere', fr: 'mère', g: 'f', art: 'la', de: 'die Mutter', uk: 'мама', pic: '👩', ex: 'La mère, c’est la maman.' },
        { id: 'pere', fr: 'père', g: 'm', art: 'le', de: 'der Vater', uk: 'тато', pic: '👨', ex: 'Le père, c’est le papa.' },
        { id: 'grandmere', fr: 'grand-mère', g: 'f', art: 'la', de: 'die Großmutter / die Oma', uk: 'бабуся', pic: '👵', ex: 'La grand-mère, c’est la mamie.' },
        { id: 'grandpere', fr: 'grand-père', g: 'm', art: 'le', de: 'der Großvater / der Opa', uk: 'дідусь', pic: '👴', ex: 'Le grand-père, c’est le papy.' },
        { id: 'frere', fr: 'frère', g: 'm', art: 'le', de: 'der Bruder', uk: 'брат', pic: '🙋‍♂️', ex: "J'ai un frère." },
        { id: 'soeur', fr: 'sœur', g: 'f', art: 'la', de: 'die Schwester', uk: 'сестра', pic: '🙋‍♀️', ex: "J'ai une sœur." }
      ]
    },
    {
      id: 'nombres', fr: 'Les nombres', de: 'Die Zahlen', uk: 'Числа', icon: '🔢', kind: 'number',
      words: [
        { id: 'n1', fr: 'un', n: 1, de: 'eins', uk: 'один' },
        { id: 'n2', fr: 'deux', n: 2, de: 'zwei', uk: 'два' },
        { id: 'n3', fr: 'trois', n: 3, de: 'drei', uk: 'три' },
        { id: 'n4', fr: 'quatre', n: 4, de: 'vier', uk: 'чотири' },
        { id: 'n5', fr: 'cinq', n: 5, de: 'fünf', uk: "п'ять" },
        { id: 'n6', fr: 'six', n: 6, de: 'sechs', uk: 'шість' },
        { id: 'n7', fr: 'sept', n: 7, de: 'sieben', uk: 'сім' },
        { id: 'n8', fr: 'huit', n: 8, de: 'acht', uk: 'вісім' },
        { id: 'n9', fr: 'neuf', n: 9, de: 'neun', uk: "дев'ять" },
        { id: 'n10', fr: 'dix', n: 10, de: 'zehn', uk: 'десять' },
        { id: 'n11', fr: 'onze', n: 11, de: 'elf', uk: 'одинадцять' },
        { id: 'n12', fr: 'douze', n: 12, de: 'zwölf', uk: 'дванадцять' }
      ]
    },
    {
      id: 'aliments', fr: 'Les aliments', de: 'Die Lebensmittel', uk: 'Їжа', icon: '🎂', kind: 'noun',
      words: [
        { id: 'gateau', fr: 'gâteau', g: 'm', art: 'le', de: 'der Kuchen', uk: 'торт', pic: '🎂' },
        { id: 'tarte', fr: 'tarte', g: 'f', art: 'la', de: 'die Torte', uk: 'пиріг', pic: '🥧' },
        { id: 'pain', fr: 'pain', g: 'm', art: 'le', de: 'das Brot', uk: 'хліб', pic: '🍞' },
        { id: 'baguette', fr: 'baguette', g: 'f', art: 'la', de: 'das Baguette', uk: 'багет', pic: '🥖' },
        { id: 'bonbon', fr: 'bonbon', g: 'm', art: 'le', de: 'der Bonbon', uk: 'цукерка', pic: '🍬' },
        { id: 'saucisse', fr: 'saucisse', g: 'f', art: 'la', de: 'die Wurst', uk: 'сосиска', pic: '🌭' },
        { id: 'eau', fr: 'eau', g: 'f', art: "l'", de: 'das Wasser', uk: 'вода', pic: '💧' },
        { id: 'jus', fr: 'jus', g: 'm', art: 'le', de: 'der Saft', uk: 'сік', pic: '🧃' },
        { id: 'limonade', fr: 'limonade', g: 'f', art: 'la', de: 'die Limonade', uk: 'лимонад', pic: '🥤' },
        { id: 'legumes', fr: 'légumes', g: 'm', pl: true, art: 'les', de: 'das Gemüse', uk: 'овочі', pic: '🥦' },
        { id: 'salade', fr: 'salade', g: 'f', art: 'la', de: 'der Salat', uk: 'салат', pic: '🥬' }
      ]
    },
    {
      id: 'fruits', fr: 'Les fruits et légumes', de: 'Obst und Gemüse', uk: 'Фрукти й овочі', icon: '🍎', kind: 'noun',
      words: [
        { id: 'carotte', fr: 'carotte', g: 'f', art: 'la', de: 'die Karotte / die Möhre', uk: 'морква', pic: '🥕' },
        { id: 'tomate', fr: 'tomate', g: 'f', art: 'la', de: 'die Tomate', uk: 'помідор', pic: '🍅' },
        { id: 'poivron', fr: 'poivron', g: 'm', art: 'le', de: 'die Paprika', uk: 'перець', pic: '🫑' },
        { id: 'fruitsw', fr: 'fruits', g: 'm', pl: true, art: 'les', de: 'das Obst', uk: 'фрукти', pic: '🍇' },
        { id: 'pomme', fr: 'pomme', g: 'f', art: 'la', de: 'der Apfel', uk: 'яблуко', pic: '🍎' },
        { id: 'citron', fr: 'citron', g: 'm', art: 'le', de: 'die Zitrone', uk: 'лимон', pic: '🍋' },
        { id: 'fraise', fr: 'fraise', g: 'f', art: 'la', de: 'die Erdbeere', uk: 'полуниця', pic: '🍓' },
        { id: 'orangef', fr: 'orange', g: 'f', art: "l'", de: 'die Orange', uk: 'апельсин', pic: '🍊' },
        { id: 'melon', fr: 'melon', g: 'm', art: 'le', de: 'die Melone', uk: 'диня', pic: '🍈' },
        { id: 'poire', fr: 'poire', g: 'f', art: 'la', de: 'die Birne', uk: 'груша', pic: '🍐' }
      ]
    },
    {
      id: 'raconte', fr: "Raconte l'image", de: 'Erzähle das Bild', uk: 'Розкажи про картинку', icon: '🖼️', kind: 'frame',
      words: [
        { id: 'r1', fr: "C'est un dessin / une photo.", de: 'Das ist eine Zeichnung / ein Foto.', uk: 'Це малюнок / фото.', ex: "C'est un dessin." },
        { id: 'r2', fr: 'Voilà un / une / des…', de: 'Da ist / Da sind …', uk: 'Ось …', ex: 'Voilà une trousse.' },
        { id: 'r3', fr: "Il y a un / une / des… sur l'image.", de: 'Auf dem Bild gibt es …', uk: 'На картинці є …', ex: "Il y a un livre sur l'image." },
        { id: 'r4', fr: "Sur l'image il y a un / une / des…", de: 'Auf dem Bild gibt es …', uk: 'На картинці є …', ex: "Sur l'image il y a des crayons." },
        { id: 'r5', fr: "Sur l'image se trouve(nt) un / une / des…", de: 'Auf dem Bild befindet sich …', uk: 'На картинці знаходиться …', ex: "Sur l'image se trouve une chaise." },
        { id: 'r6', fr: "Je vois une / deux… personne(s) sur l'image.", de: 'Ich sehe eine / zwei Person(en) auf dem Bild.', uk: 'Я бачу одну / дві людини на картинці.', ex: "Je vois deux personnes sur l'image." },
        { id: 'r7', fr: 'Ici on voit un / une / des…', de: 'Hier sieht man …', uk: 'Тут видно …', ex: 'Ici on voit une fille.' },
        { id: 'r8', fr: "La scène se passe au / à / à la / à l'…", de: 'Die Szene spielt in / im …', uk: 'Сцена відбувається в …', ex: "La scène se passe à l'école." },
        { id: 'r9', fr: 'Le / La… est rouge / rose / orange…', de: 'Der / Die … ist rot / rosa / orange …', uk: '… червоний / рожевий …', ex: 'La trousse est rouge.' },
        { id: 'r10', fr: 'En haut / En bas je vois un / une / des…', de: 'Oben / Unten sehe ich …', uk: 'Вгорі / Внизу я бачу …', ex: 'En haut je vois un tableau.' },
        { id: 'r11', fr: 'À gauche / À droite se trouve(nt) un / une / des…', de: 'Links / Rechts befindet sich …', uk: 'Ліворуч / Праворуч знаходиться …', ex: 'À gauche se trouve un cahier.' }
      ]
    }
  ]
};
