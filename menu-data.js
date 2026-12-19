/* Breaking Family – données du menu (partagées par index.html et admin.html) */
const SEC={
 entrees:['Entrées','Voorgerechten','Starters','Başlangıçlar'],
 salades:['Salades','Salades','Salads','Salatalar'],
 plats:['Plats en sauce','Gerechten in saus','Mains in sauce','Soslu yemekler'],
 pates:['Pâtes','Pasta','Pasta','Makarnalar'],
 pizza:['Pizzas','Pizza’s','Pizzas','Pizzalar'],
 snack:['Snacking','Snacks','Snacks','Atıştırmalık'],
 burger:['Burgers','Burgers','Burgers','Burgerler'],
 texmex:['Tex Mex','Tex Mex','Tex Mex','Tex Mex'],
 couscous:['Couscous & tajine','Couscous & tajine','Couscous & tagine','Kuskus & tajin'],
 kids:['Menu enfant','Kindermenu','Kids’ menu','Çocuk menüsü'],
 sign:['Signatures','Signatures','Signatures','İmza tatlılar'],
 build:['Composez votre dessert','Stel je dessert samen','Build your dessert','Tatlını kendin yap'],
 classic:['Desserts','Desserts','Desserts','Klasik tatlılar'],
 bowls:['Bowls','Bowls','Bowls','Bowl’lar'],
 iced:['Cafés glacés','IJskoffie','Iced coffee','Soğuk kahveler'],
 sale:['Gourmand salé','Hartige snacks','Savoury bites','Tuzlu lezzetler'],
 formules:['Formules signature','Signature-formules','Signature sets','İmza kahvaltılar'],
 bowlsbk:['Bowls','Bowls','Bowls','Bowl’lar'],
 toasts:['Toasts','Toasts','Toasts','Tostlar'],
 omelette:['Omelette','Omelet','Omelette','Omlet'],
 croque:['Menu croque','Croque-menu','Croque meal','Croque menü'],
 brunch:['Brunch sucré','Zoete brunch','Sweet brunch','Tatlı brunch'],
 matcha:['Matcha & ube','Matcha & ube','Matcha & ube','Matcha & ube'],
 hot:['Boissons chaudes','Warme dranken','Hot drinks','Sıcak içecekler'],
 mojito:['Mojitos','Mojito’s','Mojitos','Mojitolar'],
 mocktail:['Mocktails','Mocktails','Mocktails','Mocktailler'],
 smoothie:['Smoothies & jus','Smoothies & sap','Smoothies & juice','Smoothie & meyve suyu'],
 milk:['Milkshakes','Milkshakes','Milkshakes','Milkshake’ler'],
 royal:['Milkshakes royaux','Royale milkshakes','Royal milkshakes','Özel milkshake’ler'],
 soft:['Softs & eaux','Frisdrank & water','Soft drinks & water','Meşrubat & su']
};
const NOTE={
 brunch:['Base au choix : crêpe, pancake ou pain perdu','Basis naar keuze: crêpe, pancake of wentelteefje','Choose your base: crêpe, pancake or French toast','Taban seçimi: krep, pankek veya pain perdu'],
 plats:['Servi avec légumes sautés et riz, penne ou frites au choix','Geserveerd met gewokte groenten en rijst, penne of frietjes naar keuze','Served with sautéed vegetables and rice, penne or fries','Sote sebze ve tercihen pilav, penne veya patates kızartmasıyla'],
 pates:['Pâtes au choix : penne, spaghetti ou tagliatelle','Pasta naar keuze: penne, spaghetti of tagliatelle','Choose your pasta: penne, spaghetti or tagliatelle','Makarna seçimi: penne, spagetti veya tagliatelle'],
 pizza:['Base au choix : tomate ou crème fraîche','Basis naar keuze: tomaat of verse room','Choose your base: tomato or crème fraîche','Taban seçimi: domates veya krema'],
 snack:['Paninis servis avec salade','Panini’s geserveerd met salade','Paninis served with salad','Paniniler salata ile servis edilir'],
 texmex:['Accompagnement : salade et sauce au choix','Met salade en saus naar keuze','With salad and a sauce of your choice','Salata ve seçtiğiniz sos ile']
};
const S=(n,p,d,img,sub)=>({n,p,d:d?d.split(', '):[],img,sub});
const F=(n,p,img,base,acc,bois,des)=>({n,p,d:[],img,f:[['base',base],['acc',acc],['bois',bois],['des',des]].filter(x=>x[1])});
const E=(...a)=>({...S(...a),early:true});
const X=it=>({...it,out:true});
const BOWLS=[S('Pop bowl',null,'fraises, banane, myrtilles, kiwi, yaourt grec, granola, miel'),S('Mango tropical',null,'mangue concentré, mangue, ananas, banane, lait de coco, kiwi, fruits de la passion, granola, coco râpé')];
const BRK=[
 {id:'formules',lay:'list',items:[
  F('Break français',9.5,'bk_croissant','viennoiserie, toast','fromage frais, olive, amlou, miel, beurre, confiture, pain frais','boisson chaude au choix, jus d’orange','yaourt'),
  F('Break simple',10,'','œuf cuisson au choix','fromage frais, gouda, olive, amlou, miel, yaourt, beurre, confiture, pain frais','boisson chaude au choix, jus d’orange',''),
  F('Break catalan',11.5,'','omelette, toast à la sauce tomate','fromage frais, olive, amlou, miel, beurre, confiture, pain frais','boisson chaude au choix, jus d’orange','yaourt'),
  F('Break Istanbul',12.5,'','œuf au plat avec sauce tomate, sucuk, crudités (concombre & tomate)','feta, fromage frais, olive, amlou, miel, beurre, confiture, pain turc','boisson chaude, jus d’orange','yaourt'),
  F('Break marocain',13,'bk_msemen','œuf au plat, msemen, harcha, baghrir','fromage frais, olive, amlou, pain frais, confiture, beurre','boisson chaude au choix, jus d’orange','yaourt'),
  F('Breaking break',16,'bk_plate','œuf cuisson au choix, merguez, dinde fumée, légumes sautés','fromage frais, olive, amlou, miel, beurre, confiture, pain frais','boisson chaude, jus d’orange','salade de fruits & yaourt'),
  F('Break King',20,'','œuf cuisson au choix, viennoiserie, harcha, baghrir, msemen, charcuterie','fromage frais, olive, amlou, miel, beurre, confiture, pain turc','boisson chaude, jus d’orange','salade de fruits & yaourt')]},
 {id:'bowlsbk',lay:'list',items:BOWLS},
 {id:'toasts',lay:'list',items:[
  S('Avocado toast',10.6,'pain toasté grillé, guacamole d’avocat, œuf poché, sauce hollandaise','avotoast'),
  S('Toast classique',9,'œuf, saumon fumé, guacamole'),
  S('Trio gourmand',13,'œuf, saumon fumé, guacamole, fromage frais, tomates cerises, œuf dur')],exl:'supp',
  extras:[['poulet',3.5],['œuf',2],['burrata',4],['saumon',4],['champignons',3]]},
 {id:'omelette',lay:'list',items:[S('Omelette nature',6,'','bk_omelette')],exl:'supp',
  extras:[['fromage',1.5],['légumes',2],['poulet',2.5],['dinde fumée',2.5],['kefta',2.5]]},
 {id:'croque',lay:'list',items:[
  F('Croque monsieur',9.9,'bk_croque','toast au fromage, dinde fumée','fromage frais, olive, miel, beurre, confiture, amlou, pain frais','boisson chaude au choix, jus d’orange','yaourt'),
  F('Croque madame',10.9,'bk_madame','toast au fromage, dinde fumée, omelette','fromage frais, olive, miel, beurre, confiture, amlou, pain frais','boisson chaude au choix, jus d’orange','yaourt')]}
];
const DIN=[
 {id:'entrees',lay:'list',items:[S('Harira',5),E('Bisara',5),E('Scampis diabolo',10),E('Scampis à l’ail',9)]},
 {id:'salades',lay:'list',items:[
  S('Salade niçoise',12,'laitue, concombre, tomates cerises, oignons rouges, haricots verts, maïs, thon, œuf dur'),
  S('Salade César',12,'salade, tomates, poulet, parmesan, croûtons, sauce caesar'),
  S('Salade burrata & mangue',12,'salade, roquette, tomates cerises, sésame, purée de mangue, fraises','burrata'),
  S('Scampis burrata',12,'scampis, burrata, roquette, tomates cerises'),
  S('Salade Breaking',15,'laitue, concombre, tomates cerises, oignons rouges, poulet caramélisé, maïs, œuf dur, olives, parmesan')]},
 {id:'plats',lay:'list',items:[E('Escalope de poulet grillée',15,'','escalope'),E('Escalope de poulet gratinée',16,'','escalope'),E('Escalope de poulet panée',15),E('Steak de veau grillé',17,'','steak'),E('Steak de veau gratiné',18,'','steak')]},
 {id:'pates',lay:'grid',items:[
  S('Aux fruits de mer',12,'cocktail de fruits de mer, sauce spéciale','p_fdm'),E('Breaking',14,'fruits de mer, scampis, saumon, sauce du chef','p_breaking'),
  S('Au poulet',10.9,'poulet, sauce champignon, fromage','p_poulet'),S('À la dinde fumée',10.9,'dinde fumée, sauce blanche, fromage','p_dinde'),S('Poulet andalouse',10.9,'poulet, sauce andalouse maison, fromage','p_andalouse'),
  S('Au saumon',13,'saumon, sauce spéciale, fromage','p_saumon'),S('Aux scampis',13,'scampis, sauce spéciale, fromage','p_scampi'),
  S('4 fromages',10.9,'chèvre, gorgonzola, parmesan, emmental','p_4f'),S('Bolognaise',10.9,'viande hachée, sauce bolognaise, fromage','p_bolo')]},
 {id:'pizza',lay:'grid',early:true,items:[
  S('Margherita',9.5,'sauce tomate, mozzarella','margherita','t'),S('Végétarienne',10.5,'légumes, mozzarella','vegetarienne','t'),S('Thon',11.5,'sauce tomate, thon, olives, oignons rouges, mozzarella','thon','t'),
  S('Kefta',11.5,'sauce tomate, viande hachée, mozzarella','kefta','t'),S('Hawaïenne',11.9,'sauce tomate, dinde fumée, ananas, mozzarella','hawaienne','t'),S('Régina',11.9,'sauce tomate, dinde fumée, champignons, mozzarella','regina','t'),
  S('Chicken',11.9,'sauce tomate, poulet épicé, oignons rouges, mozzarella','chicken','t'),S('4 saisons',11.9,'sauce tomate, dinde fumée, artichauts, olives, champignons, mozzarella','4saisons','t'),S('4 fromages',12.5,'sauce tomate, chèvre, parmesan, gorgonzola, mozzarella','4fromagesp','t'),
  S('Brésilienne',12.5,'sauce tomate, viande hachée, merguez, poivrons, mozzarella','bresilienne','t'),S('Texas',11.9,'sauce tomate, sauce barbecue, chorizo, poivrons, mozzarella, piments forts','texas','t'),S('Andalouse',12.5,'sauce tomate, chorizo, dinde fumée, champignons, olives, mozzarella','andalouse','t'),
  S('Western',12.9,'sauce tomate, sauce barbecue, poulet, merguez, oignons','western','t'),S('Royal',13.5,'sauce tomate, viande hachée, poulet, mozzarella','royal','t'),S('Fruits de mer',13.5,'sauce tomate, mozzarella, cocktail de fruits de mer','fruitdemerp','t'),
  S('Scampi',13.9,'sauce tomate, scampis, mozzarella','scampip','t'),S('Fermière',12.5,'crème fraîche, poulet épicé, pomme de terre, mozzarella','fermiere','c'),S('Dauphinoise',12.5,'crème fraîche, dinde fumée, pomme de terre, parmesan, mozzarella','dauphinoise','c'),
  S('Saumon',13.9,'crème fraîche, saumon fumé, mozzarella','saumonp','c'),S('King',14.9,'crème fraîche, saumon fumé, scampis, fruits de mer, sauce à l’ail, mozzarella','kingp','c')]},
 {id:'snack',lay:'list',items:[S('Panini poulet',7.9,'','panini'),S('Panini kefta',7.9),S('Panini pesto',6.9,'tomate, pesto, mozzarella'),S('Panini dinde & fromage',7.9)],
  combo:{n:['Menu panini','Panini-menu','Panini meal','Panini menü'],d:'panini au choix, frites, soft au choix',p:11.5}},
 {id:'burger',lay:'list',items:[
  S('Burger beef',12.9,'viande hachée, œuf, sauce maison, laitue, tomate, oignons rouges, cheddar','burger'),
  S('Burger spicy',12.9,'tenders, sauce spéciale, laitue, tomate, oignons frits, cheddar'),
  E('Burger chicken',12,'escalope de poulet, sauce maison, laitue, tomate, oignons rouges, cheddar')]},
 {id:'texmex',lay:'list',items:[E('Pain à l’ail',6.5,'huile aromatique à l’ail, mozzarella'),S('Nuggets · 6 pièces',8.5),S('Chicken wings · 6 pièces',9.5,'','wings'),S('Tenders · 5 pièces',9.9,'','tenders'),S('Frites',3.5)]},
 {id:'couscous',lay:'list',days:[5,6],items:[S('Couscous poulet',14),S('Couscous viande',17),S('Couscous végétarien',12),S('Tajine de poulet & légumes',13.5),S('Tajine de poulet & olives',12.5,'','tajine_olives'),S('Tajine de viande & légumes',17.5),S('Tajine de viande aux pruneaux',16.5,'','tajine_pruneaux'),S('Tajine de kefta',12)]},
 {id:'kids',lay:'list',early:true,items:[S('Pâtes bolognaise',8.5),S('Pâtes poulet champignons',8.5,'','kids_pates'),S('Cheese burger',8.5)]}
];
const DES=[
 {id:'sign',lay:'list',items:[
  S('Dubaï',12.9,'kunafeh, crème pistache, chocolat blanc, fraise','dubai'),S('B’Fruity',10.9,'chocolat, fraise, banane, glace vanille','bfruity'),S('Bonofraise',10.9,'coulis de bueno, bueno, fraises, vanille'),
  S('Gourmande',11.9,'fraise, banane, kiwi, myrtilles, caramel beurre salé, vanille','crepekiwi'),S('Banana confort',10.9,'spéculoos, banane, coulis de spéculoos','banana'),S('Cocoello',9.9,'chocolat, noix de coco, raffaello'),
  S('Coco blanco',11.9,'chocolat blanc, bueno white, noix de coco'),S('Rougissimo',9.9,'coulis de fruits rouges, chocolat blanc, noisettes','rougissimo'),S('Choco crunch',9.9,'chocolat, cookies, chocolat blanc'),S('Fit boost',10.9,'chocolat blanc, banane, avoine')]},
 {id:'build',lay:'build'},
 {id:'bowls',lay:'list',items:BOWLS},
 {id:'classic',lay:'list',items:[S('Crème brûlée',5.9,'','brulee'),S('Tiramisu',4.9,'','tiramisu'),S('Tarte du jour',6.9),S('Moelleux au chocolat',5.9,'','moelleux'),S('Cup Dubaï',7.9),S('Salade de fruits',8.9)]},
];
const DRK=[
 {id:'hot',lay:'list',banner:'bn_hot',items:[S('Expresso',2.5),S('Café au lait',2.5),S('Cappuccino',3),S('Latte macchiato',3),S('Chocolat chaud',3.5),S('Thé à la menthe',2.5),S('Matcha latte',4.5),S('Ube latte',4.5)],
  extras:[['sirop vanille, sirop caramel, sirop noisette',1],['sirop chocolat blanc',0.7],['sirop coco',0.7],['chantilly',0.5]]},
 {id:'iced',lay:'list',items:[S('Ice americano',4),S('Ice latte',4.5,'','g_latte'),S('Ice matcha',5.5),S('Ice matcha mangue',7),S('Ice ube',5.5),S('Ube coco',6.5)],
  extras:[['sirop vanille, sirop caramel, sirop noisette',1],['sirop chocolat blanc',0.7],['sirop coco',0.7],['chantilly',0.5]]},
 {id:'mojito',lay:'list',banner:'bn_mojito',items:[S('Menthe-citron',6.5),S('Violette',6.5),S('Fraise',6.5),S('Passion',6.5),S('Bubble gum',6.5)]},
 {id:'mocktail',lay:'list',items:[S('Piña colada',8.5),S('Passion',8.5),S('Flamenco',8.5)]},
 {id:'smoothie',lay:'list',banner:'bn_smoothie',items:[S('Jus d’orange',4.9),S('King',5.9,'orange, mangue, ananas, banane, passion'),S('Dolcezza',5.9,'mangue, fraises, citron, menthe'),S('Caliente',6.9,'pastèque, fraise, orange'),S('Phuket',5.9,'orange, fraise, ananas'),S('Hawaï',5.9,'orange, mangue, ananas, coco'),S('Marbella',5.9,'orange, mangue, fraise, banane'),S('Costa Rica',5.9,'orange, ananas, citron, menthe'),S('Fresh Tek',5.9,'mangue, gingembre, citron'),S('Rio',5.9,'fraise, mangue, vanille'),S('Tokyo',4.9,'fraise, banane, vanille'),S('Havana',5.9,'orange, ananas, banane, citron'),S('Marrakech',5.9,'orange, mangue, banane, vanille, dattes, amandes'),S('Antalya',5.9,'orange, fraise, banane')]},
 {id:'milk',lay:'list',banner:'bn_milk',items:[S('Vanille',4.9),S('Fraise & banane',5.9,'','g_straw'),S('Bueno',5.9,'','g_choco'),S('Oreo',5.9),S('Spéculoos',5.9),S('Avocat',5.9),S('Avocat & banane',5.9)]},
 {id:'royal',lay:'list',items:[S('Vanaccino',6.9,'cappuccino, vanille, caramel beurre salé'),S('Pecan bliss',6.9,'noix de pécan, caramel beurre salé, vanille'),S('Bueno blanco',5.9),S('Raffaello',6.9),S('Zahzah',6.9,'avocat, banane, amandes, dattes')]},
 {id:'soft',lay:'list',banner:'bn_soft',items:[S('Palescola',2.5),S('Sprite',2.5),S('Iced tea pêche',2.5),S('Oasis',2.5),S('Capri-Sun',2.5),S('Schweppes agrumes',2.5),S('Eau plate',2.5),S('Eau pétillante',2.5)]}
];
const BUILD=[
 {k:'base',one:true,p:4,t:['Base','Basis','Base','Taban'],o:'crêpe, bubble cup, gaufre, pancake, pain perdu'},
 {k:'top',p:1.5,t:['Toppings','Toppings','Toppings','Soslar'],o:'chocolat, caramel beurre salé, spéculoos, fraise, chocolat noir, chocolat blanc, bueno, coulis de fruits rouges'},
 {k:'pist',p:2,t:['Crème pistache','Pistachecrème','Pistachio cream','Fıstık kreması'],o:'crème pistache'},
 {k:'fruit',p:2,t:['Fruits','Fruit','Fruit','Meyveler'],o:'fraise, banane, kiwi, mangue, myrtilles'},
 {k:'nuts',p:2.5,t:['Fruits secs & céréales','Noten & granen','Nuts & grains','Kuruyemiş & tahıl'],o:'noix de pécan, pistache, noisettes, amandes, noix de coco, avoine'},
 {k:'irr',p:2.5,t:['Irrésistibles','Onweerstaanbaar','Irresistibles','Vazgeçilmezler'],o:'Bueno, Oreo, Spéculoos, M&M’s, Raffaello, Snickers, Brownie, Kinder Country, Kinder Maxi, Cookies'},
 {k:'ice',p:2.5,t:['Boule de glace','IJsbol','Ice cream scoop','Top dondurma'],o:'vanille, chocolat, fraise, mangue, framboise, spéculoos, citron'}
].map(g=>({...g,o:g.o.split(', ')}));
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
[BRK,DIN,DES,DRK].forEach(ss=>ss.forEach(s=>(s.items||[]).forEach(it=>{it.id=it.id||slug(s.id+'-'+it.n)})));
const optId=(g,o)=>slug('build-'+g+'-'+o);
