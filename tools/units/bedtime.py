from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
write_unit('L3-family-u01','my-family',('My Grandma Reads Me a Story','Bà đọc truyện cho tớ nghe'),
 ['First, I take a bath.','Then, I brush my teeth and put on my pajamas.','Finally, my grandma reads me a story every night.'],
 ['first','then','finally','bath','brush my teeth','pajamas','grandma','story','every night','good night'],'bedtime',
 ('Good night! Sleep tight! See you tomorrow!','Chúc ngủ ngon! Mai gặp lại nhé!'),
 [story([('sleepy','It is eight o\'clock. It is time for bed!','Tám giờ rồi. Đến giờ đi ngủ rồi!'),
   ('take-bath',[('pip','What do you do first, Momo?','Momo làm gì trước tiên?'),('momo','First, I take a warm bath with my duck.','Đầu tiên, tớ tắm nước ấm với chú vịt.')]),
   ('brush-teeth',[('pip','What do you do then?','Rồi sau đó Momo làm gì?'),('momo','Then, I brush my teeth. They are clean and white!','Sau đó, tớ đánh răng. Răng trắng sạch tinh!')]),
   ('put-pajamas',[('pip','Oh, what are you wearing?','Ồ, Momo mặc gì thế?'),('momo','I put on my blue pajamas and my sleeping cap.','Tớ mặc bộ đồ ngủ xanh và đội mũ ngủ.')]),
   ('grandma-story',[('pip','Who reads you a story?','Ai đọc truyện cho Momo?'),('momo','Finally, my grandma reads me a story every night.','Cuối cùng, bà đọc truyện cho tớ nghe mỗi tối.')]),
   ('good-night','Good night, Grandma. Good night, moon. Good night, Pip!','Chúc bà ngủ ngon. Chúc trăng ngủ ngon. Chúc Pip ngủ ngon!')]),
  pick('pick','listening:bedtime',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('What do you do first?','First, I take a warm bath with my duck.'),['brush-teeth','take-bath','good-night'],'take-bath'),
   (P('Who reads you a story?','My grandma reads me a story every night.'),['grandma-story','put-pajamas'],'grandma-story'),
   (P('What are you wearing?','I put on my blue pajamas and my sleeping cap.'),['take-bath','put-pajamas','grandma-story'],'put-pajamas'),
   (P('What do you do then?','Then, I brush my teeth.'),['brush-teeth','good-night'],'brush-teeth')]),
  order('logic:order-4',('What happens first? Tap the pictures in order.','Chuyện gì xảy ra trước? Bé chạm các tranh theo thứ tự nhé!'),[
   ([('take-bath','bath'),('brush-teeth','teeth'),('put-pajamas','pajamas'),('grandma-story','story')],('First, I take a bath. Then, I brush my teeth and put on my pajamas. Finally, Grandma reads me a story.','Đầu tiên tớ tắm. Sau đó tớ đánh răng và mặc đồ ngủ. Cuối cùng bà đọc truyện cho tớ.')),
   ([('grandma-story','story'),('good-night','sleep')],('Grandma reads me a story, and then I go to sleep.','Bà đọc truyện, rồi tớ đi ngủ.'))]),
  build('grammar:first-then',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('First,',),('I take',),('a warm bath.',)],('First, I take a warm bath.','Đầu tiên, tớ tắm nước ấm.')),
   ([('Then,',),('I brush',),('my teeth.',)],('Then, I brush my teeth.','Sau đó, tớ đánh răng.')),
   ([('Finally,',),('my grandma',),('reads me',),('a story.',)],('Finally, my grandma reads me a story.','Cuối cùng, bà đọc truyện cho tớ.'))]),
  say([('First, I take a warm bath.','Đầu tiên, tớ tắm nước ấm.'),('Then, I brush my teeth.','Sau đó, tớ đánh răng.'),('Finally, my grandma reads me a story.','Cuối cùng, bà đọc truyện cho tớ.')]),
  missing('math:pattern-abc',('What is missing? Find it and put it in the box.','Còn thiếu gì nhỉ? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['rubber-duck','toothbrush','bed-icon','rubber-duck',None,'bed-icon'],['toothbrush','bed-icon','rubber-duck'],'toothbrush',('Duck, toothbrush, bed! Bath, teeth, sleep!','Vịt, bàn chải, giường! Tắm, đánh răng, ngủ!')),
   (['toothbrush','toothbrush','rubber-duck','toothbrush',None,'rubber-duck'],['rubber-duck','toothbrush','bed-icon'],'toothbrush',('Toothbrush, toothbrush, duck!','Bàn chải, bàn chải, vịt!'))]),
  count('math:add-10',[
   (('Grandma has four books. Grandpa brings three more. How many books now?','Bà có bốn quyển sách. Ông mang thêm ba quyển. Giờ có mấy quyển sách nào?'),'book',7,[6,7,8],('Four and three make seven books!','Bốn thêm ba là bảy quyển sách!'),{'plus':3}),
   (('Momo has five rubber ducks. Dad gives one more. How many ducks?','Momo có năm chú vịt cao su. Bố cho thêm một chú. Có mấy chú vịt nào?'),'rubber-duck',6,[5,6,7],('Five and one make six!','Năm thêm một là sáu!'),{'plus':1})],id='add'),
  count('math:count-20',[
   (('Look at the night sky! How many stars? Tap and count.','Bé nhìn bầu trời đêm nè! Có mấy ngôi sao? Bé chạm và đếm nhé.'),'star',16,[15,16,17],('Sixteen stars! Good night, stars!','Mười sáu ngôi sao! Chúc các ngôi sao ngủ ngon!')),
   (('How many toothbrushes? Tap and count.','Bé chạm và đếm xem có mấy bàn chải nào?'),'toothbrush',11,[11,12,10],('Eleven toothbrushes!','Mười một cái bàn chải!'))]),
 ],[],'2027.01.01-12',level=3,unit='u01')
