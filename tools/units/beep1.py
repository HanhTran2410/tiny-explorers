from lib import *
write_unit('L1-vehicles-u02','things-that-go',('Beep, Beep!','Bíp bíp!'),
 ['The {vehicle} goes {sound}.'],
 ['car','train','bike','plane','boat','beep','choo-choo','ring','zoom','toot'],'beep-beep',
 ('Beep, beep! Choo-choo! See you next time!','Bíp bíp! Tu tu! Hẹn gặp lại nhé!'),
 [story([('wave','Hi! I am Momo. Listen to the things that go!','Chào bạn! Tớ là Momo. Bé nghe tiếng xe cộ nhé!'),
   ('car','The car goes beep, beep.','Ô tô kêu bíp bíp.'),
   ('train','The train goes choo-choo.','Tàu hoả kêu tu tu.'),
   ('bike','The bike goes ring, ring.','Xe đạp kêu kính coong.'),
   ('boat','The boat goes toot, toot.','Thuyền kêu tuýt tuýt.'),
   ('plane','The plane goes zoom!','Máy bay bay vèo vèo!')]),
  pick('pick','vocab:vehicles',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   ('The train goes choo-choo.',['car','train'],'train'),
   ('The bike goes ring, ring.',['bike','boat'],'bike'),
   ('The car goes beep, beep.',['plane','car'],'car'),
   ('The boat goes toot, toot.',['boat','train'],'boat')]),
  say([('The car goes beep, beep.','Ô tô kêu bíp bíp.'),('The train goes choo-choo.','Tàu hoả kêu tu tu.'),('The bike goes ring, ring.','Xe đạp kêu kính coong.')]),
  pick('sound','logic:vehicle-sounds',('Listen to the sound. Which one is it?','Bé nghe tiếng kêu. Đó là xe nào nhỉ?'),[
   ('Choo-choo! Choo-choo!',['bike','train'],'train',('It is the train. The train goes choo-choo.','Đó là tàu hoả. Tàu hoả kêu tu tu.')),
   ('Beep, beep! Beep, beep!',['car','boat'],'car',('It is the car. The car goes beep, beep.','Đó là ô tô. Ô tô kêu bíp bíp.')),
   ('Ring, ring! Ring, ring!',['plane','bike'],'bike',('It is the bike. The bike goes ring, ring.','Đó là xe đạp. Xe đạp kêu kính coong.'))]),
  count('math:count-5',[
   (('How many cars? Tap and count.','Bé chạm và đếm xem có mấy chiếc ô tô nào?'),'car',5,[5,4,3],('Five cars! Beep, beep!','Năm chiếc ô tô! Bíp bíp!')),
   (('How many bikes? Tap and count.','Bé chạm và đếm xem có mấy chiếc xe đạp nào?'),'bike',4,[3,4,5],('Four bikes! Ring, ring!','Bốn chiếc xe đạp! Kính coong!'))]),
  missing('math:pattern',('What comes next? Find it and put it in the box.','Tiếp theo là gì? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['red-light','green-light','red-light','green-light','red-light',None],['green-light','red-light','yellow-light'],'green-light',('Red, green, red, green, red, green!','Đỏ, xanh, đỏ, xanh, đỏ, xanh!')),
   (['car','ball','car','ball',None],['ball','car','teddy'],'car',('Car, ball, car, ball, car!','Ô tô, bóng, ô tô, bóng, ô tô!'))]),
 ],[],'2026.12.31-8',level=1,unit='u02')
