from lib import *
P=lambda a:[('pip','What is the weather like?'),('momo',a)]
write_unit('L2-weather-u01','clothes-weather',('It Is Raining','Trời mưa rồi'),
 ['What is the weather like?','It is {weather}, so I wear my {clothes}.','It is windy, so I fly my kite.'],
 ['weather','raining','sunny','windy','cold','so','wear','boots','hat','scarf','sunglasses','umbrella'],'windy-kite',
 ('Sunny, rainy, windy or cold, I love every day. Bye-bye!','Nắng, mưa, gió hay lạnh, ngày nào tớ cũng thích. Tạm biệt nhé!'),
 [story([('wave',"Hi! I am Momo. Let's look outside. What is the weather like today?",'Chào bạn! Tớ là Momo. Mình nhìn ra ngoài nào. Hôm nay thời tiết thế nào nhỉ?'),
   ('sunny',[('pip','What is the weather like, Momo?','Thời tiết thế nào hả Momo?'),('momo','It is sunny, so I wear my hat.','Trời nắng, nên tớ đội mũ.')]),
   ('rainy',[('pip','Oh no! What is the weather like now?','Ôi! Giờ thời tiết thế nào rồi?'),('momo','It is raining, so I wear my boots.','Trời mưa, nên tớ đi ủng.')]),
   ('windy',[('pip','Whoosh! What is the weather like now?','Vù vù! Giờ thời tiết thế nào rồi?'),('momo','It is windy, so I fly my kite.','Trời có gió, nên tớ thả diều.')]),
   ('snowy',[('pip','Brrr! It is so cold!','Brừ! Lạnh quá!'),('momo','It is cold, so I wear my scarf.','Trời lạnh, nên tớ quàng khăn.')]),
   ('happy','Sunny, rainy, windy or cold, I love every day!','Nắng, mưa, gió hay lạnh, ngày nào tớ cũng thích!')]),
  pick('pick','listening:so',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('It is raining, so I wear my boots.'),['sunny','rainy'],'rainy'),
   (P('It is cold, so I wear my scarf.'),['snowy','windy'],'snowy'),
   (P('It is windy, so I fly my kite.'),['rainy','windy'],'windy'),
   (P('It is sunny, so I wear my hat.'),['sunny','snowy'],'sunny')]),
  sort_act('math:sort',('What do we wear? Put each thing with the right weather.','Mình mặc gì nhỉ? Bé đặt mỗi đồ vào đúng thời tiết nhé!'),
   [('sun','sun',('sunny','trời nắng')),('rain','rain',('rainy','trời mưa')),('cold','snow',('cold','trời lạnh'))],
   [('s1','hat','sun',None),('s2','sunglasses','sun',None),('r1','umbrella','rain',None),('r2','boots','rain',None),('c1','scarf','cold',None),('c2','coat','cold',None)],
   ('A hat and sunglasses for a sunny day. An umbrella and boots for a rainy day. A scarf and a coat for a cold day.',
    'Mũ và kính râm cho ngày nắng. Ô và ủng cho ngày mưa. Khăn và áo khoác cho ngày lạnh.')),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('It is raining,',),('so I wear',),('my boots.','boots')],('It is raining, so I wear my boots.','Trời mưa, nên tớ đi ủng.')),
   ([('It is cold,',),('so I wear',),('my scarf.','scarf')],('It is cold, so I wear my scarf.','Trời lạnh, nên tớ quàng khăn.'))]),
  say([('It is raining, so I wear my boots.','Trời mưa, nên tớ đi ủng.'),('It is sunny, so I wear my hat.','Trời nắng, nên tớ đội mũ.'),
   ('It is windy, so I fly my kite.','Trời có gió, nên tớ thả diều.')]),
  puzzle('puzzle','math:puzzle',('Put the picture back together.','Bé ghép lại bức tranh nhé!'),[
   ('windy',3,('It is windy, so I fly my kite.','Trời có gió, nên tớ thả diều.')),
   ('rainy',4,('It is raining, so I wear my boots.','Trời mưa, nên tớ đi ủng.'))]),
  count('math:count-10',[
   (('How many umbrellas? Tap and count.','Bé chạm và đếm xem có mấy cái ô nào?'),'umbrella',7,[6,7,8],('Seven umbrellas! It is raining.','Bảy cái ô! Trời đang mưa.')),
   (('How many boots? Tap and count.','Bé chạm và đếm xem có mấy chiếc ủng nào?'),'boot',10,[10,9,8],('Ten boots! One, two, three, four, five, six, seven, eight, nine, ten.','Mười chiếc ủng! Một, hai, ba, bốn, năm, sáu, bảy, tám, chín, mười.'))]),
 ],[],'2026.12.30-2',level=2,unit='u01')
