// QUIZ MASTER - MATHEMATIQUES FACILE - PARTIE 1
// 50 questions - Niveau secondaire

const MATHEMATIQUES_FACILE_P1 = [

{
id:"MAT-001",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quel ensemble contient tous les nombres rationnels et irrationnels ?",
a:["Les entiers relatifs","Les nombres réels","Les nombres naturels","Les nombres décimaux"],
correct:1,
explanation:"L'ensemble des réels R regroupe les nombres rationnels et les nombres irrationnels."
},
{
id:"MAT-002",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quel nombre appartient à l'ensemble des irrationnels ?",
a:["√2","0,25","-7","3/5"],
correct:0,
explanation:"√2 est irrationnel, car son écriture décimale est infinie et non périodique."
},
{
id:"MAT-003",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quelle relation existe entre les ensembles N et Z ?",
a:["N contient Z","N et Z sont disjoints","N est inclus dans Z","Z est inclus dans N"],
correct:2,
explanation:"Tout nombre naturel est un entier relatif, mais les entiers relatifs comprennent aussi les nombres négatifs."
},
{
id:"MAT-004",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Laquelle de ces écritures représente un nombre rationnel ?",
a:["√7","π","√11","-13/4"],
correct:3,
explanation:"Un nombre rationnel peut s'écrire comme le quotient de deux entiers avec un dénominateur non nul."
},
{
id:"MAT-005",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quelle propriété caractérise un nombre décimal ?",
a:["Il possède toujours une partie entière positive","Il admet une écriture décimale finie","Il est toujours entier","Il est nécessairement irrationnel"],
correct:1,
explanation:"Un nombre décimal possède une écriture décimale finie, comme 2,375."
},
{
id:"MAT-006",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quel nombre appartient à la fois à Z et à Q ?",
a:["√3","π","-8","√5"],
correct:2,
explanation:"Tout entier relatif est aussi un nombre rationnel, car il peut être écrit avec un dénominateur égal à 1."
},
{
id:"MAT-007",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quelle affirmation concernant √25 est exacte ?",
a:["C'est un nombre irrationnel","C'est un nombre imaginaire","C'est un nombre négatif","C'est un nombre naturel"],
correct:3,
explanation:"√25 = 5, et 5 appartient à l'ensemble des nombres naturels."
},
{
id:"MAT-008",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quel ensemble contient les nombres négatifs, positifs et zéro sans partie décimale ?",
a:["Les entiers relatifs","Les nombres naturels","Les nombres irrationnels","Les nombres complexes uniquement"],
correct:0,
explanation:"L'ensemble Z comprend les entiers négatifs, zéro et les entiers positifs."
},
{
id:"MAT-009",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quel est le statut du nombre π dans l'ensemble des réels ?",
a:["Entier relatif","Nombre rationnel","Nombre irrationnel","Nombre naturel"],
correct:2,
explanation:"π est irrationnel : il ne peut pas être exprimé comme quotient de deux entiers."
},
{
id:"MAT-010",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quelle affirmation décrit correctement l'ensemble Q ?",
a:["Il contient uniquement les entiers positifs","Il contient les quotients de deux entiers avec dénominateur non nul","Il contient uniquement les nombres irrationnels","Il exclut les nombres entiers"],
correct:1,
explanation:"Les nombres rationnels sont les nombres pouvant s'écrire sous la forme a/b, avec a et b entiers et b non nul."
},

{
id:"MAT-011",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quel est le signe du produit de trois nombres négatifs ?",
a:["Positif","Nul","Impossible à déterminer","Négatif"],
correct:3,
explanation:"Le produit d'un nombre impair de facteurs négatifs est négatif."
},
{
id:"MAT-012",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quel est le signe du quotient de deux nombres relatifs de signes contraires ?",
a:["Négatif","Positif","Nul obligatoirement","Toujours indéfini"],
correct:0,
explanation:"Le quotient de deux nombres non nuls de signes contraires est négatif."
},
{
id:"MAT-013",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quel est le signe d'une puissance paire d'un nombre réel négatif non nul ?",
a:["Toujours négatif","Toujours positif","Toujours nul","Toujours irrationnel"],
correct:1,
explanation:"Une puissance paire contient un nombre pair de facteurs négatifs : leur produit est positif."
},
{
id:"MAT-014",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quel est le signe de (-3)⁵ ?",
a:["Positif","Nul","Négatif","Non défini"],
correct:2,
explanation:"L'exposant 5 est impair. Une puissance impaire conserve le signe négatif de la base."
},
{
id:"MAT-015",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quelle comparaison est correcte entre -8 et -3 ?",
a:["-8 est supérieur à -3","Ils sont égaux","-8 est positif","-8 est inférieur à -3"],
correct:3,
explanation:"Sur une droite graduée, le nombre le plus éloigné vers la gauche est le plus petit."
},
{
id:"MAT-016",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quel nombre est l'opposé de l'opposé de -12 ?",
a:["-12","12","0","-24"],
correct:0,
explanation:"Prendre deux fois l'opposé d'un nombre redonne le nombre initial."
},
{
id:"MAT-017",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quelle propriété décrit correctement la valeur absolue d'un réel ?",
a:["Elle est toujours négative","Elle dépend uniquement du signe","Elle est toujours positive ou nulle","Elle est toujours égale au nombre"],
correct:2,
explanation:"La valeur absolue représente une distance à zéro. Une distance ne peut pas être négative."
},
{
id:"MAT-018",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Si a est négatif et b positif, quel est le signe de a × b ?",
a:["Positif","Négatif","Nul obligatoirement","Indéterminé"],
correct:1,
explanation:"Le produit de deux nombres non nuls de signes contraires est négatif."
},

{
id:"MAT-019",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Dans l'expression 5x² - 3x + 7, quel est le coefficient du terme en x ?",
a:["5","2","7","-3"],
correct:3,
explanation:"Le coefficient du terme en x est -3, car le terme considéré est -3x."
},
{
id:"MAT-020",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quel est le degré du polynôme 4x³ - 2x² + x - 9 ?",
a:["3","2","1","4"],
correct:0,
explanation:"Le degré d'un polynôme est le plus grand exposant de la variable dont le coefficient est non nul."
},
{
id:"MAT-021",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quelle expression est un monôme ?",
a:["x + 4","3x²","x² + 2x","a - b"],
correct:1,
explanation:"Un monôme est une expression algébrique constituée d'un seul terme."
},
{
id:"MAT-022",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Combien de termes contient le polynôme 3x² - 5x + 8 ?",
a:["Deux","Quatre","Trois","Un"],
correct:2,
explanation:"Les trois termes sont 3x², -5x et 8."
},
{
id:"MAT-023",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quelle expression est équivalente à 2(x + 3) ?",
a:["2x + 3","x + 6","2x - 6","2x + 6"],
correct:3,
explanation:"La distributivité consiste à multiplier 2 par chaque terme de la parenthèse."
},
{
id:"MAT-024",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Dans l'équation 4x - 7 = 9, quelle valeur vérifie l'égalité ?",
a:["x = 4","x = 3","x = 5","x = -4"],
correct:0,
explanation:"Pour x = 4, on obtient 4 × 4 - 7 = 16 - 7 = 9."
},
{
id:"MAT-025",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quelle est la nature de l'expression 6x² + 4x - 1 ?",
a:["Un monôme","Un binôme","Un trinôme","Une fraction algébrique"],
correct:2,
explanation:"Cette expression contient trois termes : c'est un trinôme."
},
{
id:"MAT-026",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Dans une expression algébrique, que représente le coefficient ?",
a:["Le nom de la variable","Le facteur numérique qui multiplie une partie littérale","Le signe de l'égalité","Le degré du polynôme obligatoirement"],
correct:1,
explanation:"Le coefficient est le facteur numérique associé à un terme littéral."
},

{
id:"MAT-027",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quelle propriété caractérise un triangle équilatéral ?",
a:["Il possède trois côtés de même longueur","Il possède uniquement deux côtés égaux","Il possède un angle droit","Il possède quatre sommets"],
correct:0,
explanation:"Un triangle équilatéral possède trois côtés de même longueur et trois angles de 60°."
},
{
id:"MAT-028",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Comment appelle-t-on un quadrilatère dont les côtés opposés sont parallèles deux à deux ?",
a:["Trapèze quelconque","Losange uniquement","Triangle","Parallélogramme"],
correct:3,
explanation:"Un parallélogramme possède deux paires de côtés opposés parallèles."
},
{
id:"MAT-029",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quelle propriété distingue un rectangle d'un parallélogramme quelconque ?",
a:["Ses côtés opposés sont parallèles","Ses quatre angles sont droits","Ses quatre côtés sont nécessairement égaux","Il possède trois diagonales"],
correct:1,
explanation:"Un rectangle possède quatre angles droits. Ses côtés opposés sont également parallèles."
},
{
id:"MAT-030",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quelle propriété est toujours vraie pour les diagonales d'un losange ?",
a:["Elles sont toujours de même longueur","Elles sont parallèles","Elles sont perpendiculaires et se coupent en leur milieu","Elles ne se rencontrent jamais"],
correct:2,
explanation:"Les diagonales d'un losange sont perpendiculaires et se coupent en leur milieu."
},
{
id:"MAT-031",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Combien de diagonales possède un pentagone ?",
a:["Quatre","Cinq","Six","Sept"],
correct:1,
explanation:"Un pentagone possède cinq diagonales reliant les sommets non consécutifs."
},
{
id:"MAT-032",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quelle est la somme des angles intérieurs d'un quadrilatère ?",
a:["180°","270°","540°","360°"],
correct:3,
explanation:"La somme des angles intérieurs de tout quadrilatère simple est égale à 360°."
},
{
id:"MAT-033",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quel segment relie le centre d'un cercle à un point de sa circonférence ?",
a:["Le rayon","La corde","La tangente","La diagonale"],
correct:0,
explanation:"Le rayon est un segment qui relie le centre du cercle à un point de sa circonférence."
},
{
id:"MAT-034",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quelle relation existe entre le diamètre et le rayon d'un cercle ?",
a:["Le diamètre est la moitié du rayon","Le diamètre est le double du rayon","Ils sont toujours égaux","Le rayon est le triple du diamètre"],
correct:1,
explanation:"Le diamètre passe par le centre et correspond à deux rayons alignés."
},

{
id:"MAT-035",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Dans quel quadrant se trouve un angle de 135° ?",
a:["Premier quadrant","Deuxième quadrant","Troisième quadrant","Quatrième quadrant"],
correct:1,
explanation:"Un angle compris entre 90° et 180° appartient au deuxième quadrant."
},
{
id:"MAT-036",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quel est le signe du cosinus d'un angle situé dans le troisième quadrant ?",
a:["Positif","Nul obligatoirement","Négatif","Toujours égal à 1"],
correct:2,
explanation:"Dans le troisième quadrant, l'abscisse est négative, donc le cosinus est négatif."
},
{
id:"MAT-037",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Dans quel quadrant le sinus est-il positif et le cosinus négatif ?",
a:["Premier quadrant","Troisième quadrant","Quatrième quadrant","Deuxième quadrant"],
correct:3,
explanation:"Dans le deuxième quadrant, l'ordonnée est positive et l'abscisse est négative."
},
{
id:"MAT-038",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Dans quels quadrants la tangente est-elle positive ?",
a:["Premier et troisième","Deuxième et quatrième","Premier et deuxième","Troisième et quatrième"],
correct:0,
explanation:"La tangente est positive lorsque le sinus et le cosinus ont le même signe."
},
{
id:"MAT-039",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quel est le signe du sinus dans le quatrième quadrant ?",
a:["Positif","Négatif","Nul pour tous les angles","Toujours égal à 1"],
correct:1,
explanation:"Dans le quatrième quadrant, l'ordonnée est négative, donc le sinus est négatif."
},
{
id:"MAT-040",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quel est le signe du cosinus dans le premier quadrant ?",
a:["Négatif","Nul","Positif","Indéterminé"],
correct:2,
explanation:"Dans le premier quadrant, les coordonnées sont positives, donc le cosinus est positif."
},
{
id:"MAT-041",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"À quelle valeur correspond un angle plat ?",
a:["90°","45°","360°","180°"],
correct:3,
explanation:"Un angle plat mesure exactement 180°."
},
{
id:"MAT-042",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quelle est la mesure en degrés d'un angle droit ?",
a:["90°","180°","270°","360°"],
correct:0,
explanation:"Un angle droit mesure exactement 90°."
},

{
id:"MAT-043",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Dans un repère cartésien, que représente l'abscisse d'un point ?",
a:["Sa position verticale","Sa position horizontale","Sa distance à l'origine uniquement","Son angle avec l'axe vertical"],
correct:1,
explanation:"L'abscisse est la première coordonnée et indique la position horizontale du point."
},
{
id:"MAT-044",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quel est le nom du point où les axes d'un repère cartésien se coupent ?",
a:["Le sommet","Le foyer","L'origine","Le milieu"],
correct:2,
explanation:"L'origine est le point d'intersection des axes, de coordonnées (0 ; 0)."
},
{
id:"MAT-045",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quelle est la caractéristique de deux droites perpendiculaires ?",
a:["Elles ne se rencontrent jamais","Elles sont toujours confondues","Elles forment un angle de 45°","Elles se coupent à angle droit"],
correct:3,
explanation:"Deux droites perpendiculaires se coupent en formant un angle de 90°."
},
{
id:"MAT-046",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quelle affirmation décrit deux droites parallèles distinctes dans un même plan ?",
a:["Elles ne se rencontrent pas","Elles se coupent à 90°","Elles possèdent obligatoirement un point commun","Elles sont toujours verticales"],
correct:0,
explanation:"Deux droites parallèles distinctes restent à distance constante et ne se rencontrent jamais."
},
{
id:"MAT-047",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quel est le rôle d'une bissectrice d'un angle ?",
a:["Mesurer sa longueur","Le partager en deux angles de même mesure","Le transformer en angle droit","Relier deux côtés parallèles"],
correct:1,
explanation:"La bissectrice partage un angle en deux angles de même mesure."
},
{
id:"MAT-048",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quel est le nom du segment reliant deux points d'un cercle ?",
a:["Rayon","Diamètre uniquement","Corde","Tangente"],
correct:2,
explanation:"Une corde est un segment dont les deux extrémités appartiennent au cercle."
},
{
id:"MAT-049",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quelle propriété caractérise deux angles complémentaires ?",
a:["Leur somme est 180°","Ils sont nécessairement égaux","Leur somme est 360°","Leur somme est 90°"],
correct:3,
explanation:"Deux angles complémentaires ont une somme égale à 90°."
},
{
id:"MAT-050",matiere:"Mathématiques",niveau_scolaire:"secondaire",difficulte:1,
q:"Quelle propriété caractérise deux angles supplémentaires ?",
a:["Leur somme est 180°","Leur somme est 90°","Ils sont toujours aigus","Ils ont obligatoirement la même mesure"],
correct:0,
explanation:"Deux angles supplémentaires ont une somme égale à 180°."
}

];
