from lib import *
D=['S.#..','#.#.#','#...G','#.###']
E=['S..#...','#.##.#.','#....#.','#.##...','#..#.#G']
write_unit('L2-jobs-u01','jobs-helpers',('Who Can Help?','Ai giúp được nhỉ?'),
 ['Who can help? The {job} can help.','I am a {job}. I help people when {when}.'],
 ['help','sick','fire','hungry','learn','doctor','firefighter','cook','teacher','farmer','when'],'who-helps',
 ('Thank you, helpers! You help us every day. Bye-bye!','Cảm ơn các cô chú! Ngày nào các cô chú cũng giúp chúng mình. Tạm biệt nhé!'),
 [story([('sad',[('pip','Oh no, Momo! What is wrong?','Ôi, Momo! Bạn sao thế?'),('momo','I am sick. Who can help me?','Tớ bị ốm. Ai giúp được tớ nhỉ?')]),
   ('doctor',[('pip','Look! Who is this?','Nhìn kìa! Ai đây?'),('momo','I am a doctor. I help people when they are sick.','Tớ là bác sĩ. Tớ giúp mọi người khi họ bị ốm.')]),
   ('firefighter',[('pip','Who can help when there is a fire?','Khi có cháy thì ai giúp được nhỉ?'),('momo','I am a firefighter. I help people when there is a fire.','Tớ là lính cứu hoả. Tớ giúp mọi người khi có cháy.')]),
   ('chef',[('pip','I am hungry. Who can help?','Tớ đói rồi. Ai giúp được nhỉ?'),('momo','I am a cook. I cook food when people are hungry.','Tớ là đầu bếp. Tớ nấu ăn khi mọi người đói.')]),
   ('teacher',[('pip','I want to learn. Who can help?','Tớ muốn học. Ai giúp được nhỉ?'),('momo','I am a teacher. I help children when they learn.','Tớ là cô giáo. Tớ giúp các bạn nhỏ khi các bạn học.')]),
   ('farmer','I am a farmer. I grow food for everyone.','Tớ là bác nông dân. Tớ trồng thức ăn cho mọi người.'),
   ('happy','Thank you, helpers! Now I am well again.','Cảm ơn các cô chú! Giờ tớ khoẻ lại rồi.')]),
  pick('pick','listening:who-help',('Listen and tap who can help.','Bé nghe rồi chạm vào người giúp được nhé!'),[
   ([('pip','I am sick. Who can help me?'),('momo','The doctor can help you.')],['chef','doctor'],'doctor'),
   ([('pip','There is a fire! Who can help?'),('momo','The firefighter can help.')],['firefighter','teacher'],'firefighter'),
   ([('pip','I am hungry. Who can help?'),('momo','The cook can help.')],['farmer','chef'],'chef'),
   ([('pip','I want to learn. Who can help?'),('momo','The teacher can help.')],['teacher','doctor'],'teacher')]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('The doctor',),('helps people',),('when they are sick.',)],('The doctor helps people when they are sick.','Bác sĩ giúp mọi người khi họ bị ốm.')),
   ([('The firefighter',),('helps people',),('when there is a fire.',)],('The firefighter helps people when there is a fire.','Lính cứu hoả giúp mọi người khi có cháy.'))]),
  say([('Who can help? The doctor can help.','Ai giúp được nhỉ? Bác sĩ giúp được.'),
   ('The firefighter helps people when there is a fire.','Lính cứu hoả giúp mọi người khi có cháy.'),
   ('The cook cooks food when people are hungry.','Đầu bếp nấu ăn khi mọi người đói.')]),
  maze('maze','math:maze',('Momo is sick. Help Momo find the way to the doctor.','Momo bị ốm. Bé giúp Momo tìm đường đến bác sĩ nhé!'),[
   (D,'doctor',('Here is the doctor. The doctor can help me!','Bác sĩ đây rồi. Bác sĩ giúp được tớ!')),
   (E,'chef',('Here is the cook. Yummy! The cook can help when I am hungry.','Đầu bếp đây rồi. Ngon quá! Đầu bếp giúp tớ khi tớ đói.'))]),
  puzzle('puzzle','math:puzzle',('Put the picture back together.','Bé ghép lại bức tranh nhé!'),[
   ('firefighter',3,('I am a firefighter. I help people when there is a fire.','Tớ là lính cứu hoả. Tớ giúp mọi người khi có cháy.')),
   ('doctor',4,('I am a doctor. I help people when they are sick.','Tớ là bác sĩ. Tớ giúp mọi người khi họ bị ốm.'))]),
  count('math:count-10',[
   (('How many helmets? Tap and count.','Bé chạm và đếm xem có mấy chiếc mũ cứu hoả nào?'),'helmet',8,[8,6,7],('Eight helmets for the firefighters!','Tám chiếc mũ cho các chú lính cứu hoả!')),
   (('How many carrots? Tap and count.','Bé chạm và đếm xem có mấy củ cà rốt nào?'),'carrot',10,[9,10,8],('Ten carrots from the farmer! One, two, three, four, five, six, seven, eight, nine, ten.','Mười củ cà rốt của bác nông dân! Một, hai, ba, bốn, năm, sáu, bảy, tám, chín, mười.'))]),
 ],[],'2026.12.30-3',level=2,unit='u01')
