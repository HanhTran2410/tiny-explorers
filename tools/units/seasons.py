from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
write_unit('L3-weather-u01','clothes-weather',('The Four Seasons','Bốn mùa'),
 ['In spring, the flowers bloom and the birds sing.','In summer, it is hot, so we go swimming.','In autumn, the leaves fall from the trees.','In winter, it is cold, so I wear my coat.'],
 ['spring','summer','autumn','winter','season','bloom','hot','cold','leaves','fall','coat','scarf'],'seasons',
 ('Spring, summer, autumn, winter. I love every season! Bye-bye!','Xuân, hạ, thu, đông. Mùa nào tớ cũng thích! Tạm biệt nhé!'),
 [story([('wave','There are four seasons in a year. Let\'s look at my tree!','Một năm có bốn mùa. Mình cùng ngắm cái cây của tớ nhé!'),
   ('season-spring',[('pip','What happens in spring?','Mùa xuân thì sao?'),('momo','In spring, the flowers bloom and the birds sing.','Mùa xuân, hoa nở và chim hót.')]),
   ('season-summer',[('pip','What do you do in summer?','Mùa hè Momo làm gì?'),('momo','In summer, it is hot, so we go swimming.','Mùa hè trời nóng, nên chúng tớ đi bơi.')]),
   ('season-autumn',[('pip','What happens in autumn?','Mùa thu thì sao?'),('momo','In autumn, the leaves turn orange and fall from the trees.','Mùa thu, lá chuyển màu cam và rơi khỏi cây.')]),
   ('season-winter',[('pip','What do you wear in winter?','Mùa đông Momo mặc gì?'),('momo','In winter, it is cold, so I wear my coat and scarf.','Mùa đông trời lạnh, nên tớ mặc áo khoác và quàng khăn.')]),
   ('happy','Then spring comes again, and the flowers bloom again!','Rồi mùa xuân lại đến, và hoa lại nở!')]),
  pick('pick','listening:seasons',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('What happens in autumn?','In autumn, the leaves fall from the trees.'),['season-spring','season-autumn','season-winter'],'season-autumn'),
   (P('What do you wear in winter?','In winter, it is cold, so I wear my coat.'),['season-winter','season-summer'],'season-winter'),
   (P('What happens in spring?','In spring, the flowers bloom and the birds sing.'),['season-autumn','season-summer','season-spring'],'season-spring'),
   (P('What do you do in summer?','In summer, it is hot, so we go swimming.'),['season-summer','season-winter'],'season-summer')]),
  order('logic:season-order',('Which season comes next? Tap the pictures in order.','Mùa nào đến tiếp theo? Bé chạm các tranh theo thứ tự nhé!'),[
   ([('season-spring','spring'),('season-summer','summer'),('season-autumn','autumn'),('season-winter','winter')],('Spring, summer, autumn, winter!','Xuân, hạ, thu, đông!')),
   ([('season-autumn','autumn'),('season-winter','winter'),('season-spring','spring')],('After autumn comes winter, and then spring.','Sau mùa thu là mùa đông, rồi đến mùa xuân.'))]),
  sort_act('math:sort-2',('Hot or cold? Put each thing with the right season.','Nóng hay lạnh? Bé đặt mỗi đồ vào đúng mùa nhé!'),
   [('summer','sun',('summer','mùa hè')),('winter','snow',('winter','mùa đông'))],
   [('s1','sunglasses','summer',None),('s2','hat','summer',None),('s3','ice-cream','summer',None),('s4','juice','summer',None),
    ('w1','coat','winter',None),('w2','scarf','winter',None),('w3','sock','winter',None),('w4','boots','winter',None)],
   ('Sunglasses, a hat, ice cream and juice for hot summer. A coat, a scarf, socks and boots for cold winter.',
    'Kính râm, mũ, kem và nước cam cho mùa hè nóng. Áo khoác, khăn, tất và ủng cho mùa đông lạnh.')),
  build('grammar:so',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('In winter,',),('it is cold,',),('so I wear',),('my coat.',)],('In winter, it is cold, so I wear my coat.','Mùa đông trời lạnh, nên tớ mặc áo khoác.')),
   ([('In autumn,',),('the leaves fall',),('from the trees.',)],('In autumn, the leaves fall from the trees.','Mùa thu, lá rơi khỏi cây.')),
   ([('In summer,',),('it is hot,',),('so we go swimming.',)],('In summer, it is hot, so we go swimming.','Mùa hè trời nóng, nên chúng tớ đi bơi.'))]),
  say([('In spring, the flowers bloom.','Mùa xuân, hoa nở.'),('In summer, it is hot, so we go swimming.','Mùa hè trời nóng, nên chúng tớ đi bơi.'),('In winter, it is cold, so I wear my coat.','Mùa đông trời lạnh, nên tớ mặc áo khoác.')]),
  count('math:take-10',[
   (('There are nine leaves on the tree. Four leaves fall down! Tap them, then count what is left.','Trên cây có chín chiếc lá. Bốn chiếc rơi xuống! Bé chạm vào chúng, rồi đếm xem còn mấy chiếc nào.'),'leaf',5,[5,4,6],('Nine take away four is five.','Chín bớt bốn còn năm.'),{'minus':4})],id='take'),
  count('math:add-10',[
   (('Three butterflies in spring. Four more come. How many butterflies?','Mùa xuân có ba con bướm. Thêm bốn con nữa bay đến. Có mấy con bướm nào?'),'butterfly',7,[6,7,8],('Three and four make seven!','Ba thêm bốn là bảy!'),{'plus':4})],id='add'),
  count('math:count-20',[
   (('So many flowers in spring! Tap and count.','Mùa xuân có thật nhiều hoa! Bé chạm và đếm nhé.'),'flower',14,[13,14,15],('Fourteen flowers!','Mười bốn bông hoa!'))]),
 ],[],'2027.01.01-15',level=3,unit='u01')
