from lib import *
write_unit('L1-garden-u02','nature-garden',('One, Two, Three Flowers','Một, hai, ba bông hoa'),
 ['I see {number} {things}.'],
 ['one','two','three','four','five','flower','flowers','butterfly','butterflies','bee','bees','see'],'garden-count',
 ('One, two, three, four, five. I can count! Bye-bye!','Một, hai, ba, bốn, năm. Tớ biết đếm rồi! Tạm biệt!'),
 [story([('wave','Hi! I am Momo. Let us count in the garden!','Chào bạn! Tớ là Momo. Cùng đếm trong vườn nhé!'),
   ('see-bee-1','I see one bee. Buzz!','Tớ thấy một con ong. Vo ve!'),
   ('see-butterfly-2','I see two butterflies.','Tớ thấy hai con bướm.'),
   ('see-flower-3','I see three flowers.','Tớ thấy ba bông hoa.'),
   ('see-butterfly-4','I see four butterflies.','Tớ thấy bốn con bướm.'),
   ('see-flower-5','I see five flowers!','Tớ thấy năm bông hoa!')]),
  pick('pick','math:count-listen',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   ('I see two butterflies.',['see-butterfly-3','see-butterfly-2'],'see-butterfly-2'),
   ('I see three flowers.',['see-flower-3','see-flower-1'],'see-flower-3'),
   ('I see one bee.',['see-bee-2','see-bee-1'],'see-bee-1'),
   ('I see four flowers.',['see-flower-4','see-flower-5'],'see-flower-4')]),
  say([('I see one bee.','Tớ thấy một con ong.'),('I see two butterflies.','Tớ thấy hai con bướm.'),('I see three flowers.','Tớ thấy ba bông hoa.')]),
  pick('more','math:more',('Which picture has more? Listen and tap.','Tranh nào nhiều hơn? Bé nghe rồi chạm nhé!'),[
   ('Which one has more flowers?',['see-flower-2','see-flower-4'],'see-flower-4',('Four flowers. Four is more than two.','Bốn bông hoa. Bốn nhiều hơn hai.')),
   ('Which one has more bees?',['see-bee-3','see-bee-1'],'see-bee-3',('Three bees. Three is more than one.','Ba con ong. Ba nhiều hơn một.'))]),
  count('math:count-5',[
   (('How many flowers? Tap and count.','Bé chạm và đếm xem có mấy bông hoa nào?'),'flower',5,[4,5,3],('Five flowers! One, two, three, four, five.','Năm bông hoa! Một, hai, ba, bốn, năm.')),
   (('How many butterflies? Tap and count.','Bé chạm và đếm xem có mấy con bướm nào?'),'butterfly',3,[3,2,4],('Three butterflies!','Ba con bướm!'))]),
  missing('math:pattern',('What comes next? Find it and put it in the box.','Tiếp theo là gì? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['butterfly','bee','butterfly','bee','butterfly',None],['bee','butterfly','bird'],'bee',('Butterfly, bee, butterfly, bee, butterfly, bee!','Bướm, ong, bướm, ong, bướm, ong!')),
   (['bee','bee','butterfly','bee','bee',None],['bee','butterfly','bird'],'butterfly',('Bee, bee, butterfly! Bee, bee, butterfly!','Ong, ong, bướm! Ong, ong, bướm!'))]),
 ],[],'2026.12.31-10',level=1,unit='u02')
