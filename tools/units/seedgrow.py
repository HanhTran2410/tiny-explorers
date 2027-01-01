from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
R=lambda q:[('pip',q)]
write_unit('L3-garden-u01','nature-garden',('The Seed Needs Water and Sun to Grow','Hạt cần nước và nắng để lớn'),
 ['The seed needs water and sun to grow.','If there is no water, the plant is dry.','If there is no sun, the plant is pale and weak.'],
 ['seed','pot','water','sun','grow','needs','if','dry','pale','window','flower'],'seed-grow',
 ('Water and sun help my flower grow. Bye-bye!','Nước và nắng giúp bông hoa của tớ lớn lên. Tạm biệt nhé!'),
 [story([('seed','I plant a little seed in a pot.','Tớ gieo một hạt giống nhỏ vào chậu.'),
   ('plant-water',[('pip','What does the seed need?','Hạt giống cần gì?'),('momo','The seed needs water, so I water it every day.','Hạt cần nước, nên ngày nào tớ cũng tưới.')]),
   ('plant-sun',[('pip','What else does it need?','Nó còn cần gì nữa?'),('momo','It needs the sun, so I put the pot by the window.','Nó cần ánh nắng, nên tớ đặt chậu cạnh cửa sổ.')]),
   ('plant-dry',[('pip','What happens if there is no water?','Nếu không có nước thì sao?'),('momo','If there is no water, the plant is dry and sad.','Nếu không có nước, cây sẽ khô héo và buồn.')]),
   ('plant-dark',[('pip','What happens if there is no sun?','Nếu không có nắng thì sao?'),('momo','If there is no sun, the plant is pale and weak.','Nếu không có nắng, cây sẽ nhợt nhạt và yếu ớt.')]),
   ('plant-grow','Look! Water and sun help my seed grow. Now it has a flower!','Nhìn này! Nước và nắng giúp hạt của tớ lớn lên. Giờ nó có hoa rồi!')]),
  pick('pick','listening:if',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('What happens if there is no water?','If there is no water, the plant is dry.'),['plant-grow','plant-dry','plant-dark'],'plant-dry'),
   (P('What happens if there is no sun?','If there is no sun, the plant is pale.'),['plant-dark','plant-water'],'plant-dark'),
   (P('What do you do every day?','I water my plant every day.'),['plant-sun','plant-water','plant-dry'],'plant-water'),
   (P('Where do you put the pot?','I put the pot by the window.'),['plant-sun','plant-dark'],'plant-sun')]),
  pick('riddle','logic:riddle',('Listen to the riddle and find the answer.','Bé nghe câu đố rồi tìm đáp án nhé!'),[
   (R('It is not red. It is not long. It is orange and round. What is it?'),['apple','banana','orange'],'orange',('It is an orange!','Đó là quả cam!')),
   (R('It is green. It is not a vegetable. It is very big. What is it?'),['broccoli','watermelon','apple'],'watermelon',('It is a watermelon!','Đó là quả dưa hấu!')),
   (R('It is long. It is not yellow. It is orange. What is it?'),['corn','banana','carrot'],'carrot',('It is a carrot!','Đó là củ cà rốt!')),
   (R('It is not a fruit. It is yellow. It grows tall in the garden. What is it?'),['corn','banana','broccoli'],'corn',('It is corn!','Đó là bắp ngô!'))]),
  order('logic:order-4',('How does the seed grow? Tap the pictures in order.','Hạt lớn lên thế nào? Bé chạm các tranh theo thứ tự nhé!'),[
   ([('seed','seed'),('plant-water','water'),('sprout','sprout'),('bloom','flower')],('First, a seed. Then, I water it. Then, a sprout. Finally, a flower!','Đầu tiên là hạt. Rồi tớ tưới nước. Rồi mầm nhú lên. Cuối cùng là bông hoa!'))]),
  build('grammar:if',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('The seed needs',),('water and sun',),('to grow.',)],('The seed needs water and sun to grow.','Hạt cần nước và nắng để lớn lên.')),
   ([('If there is',),('no water,',),('the plant is dry.',)],('If there is no water, the plant is dry.','Nếu không có nước, cây sẽ khô héo.')),
   ([('I put the pot',),('by the window.',)],('I put the pot by the window.','Tớ đặt chậu cạnh cửa sổ.'))]),
  say([('The seed needs water and sun to grow.','Hạt cần nước và nắng để lớn lên.'),('If there is no water, the plant is dry.','Nếu không có nước, cây sẽ khô héo.'),('Now it has a flower!','Giờ nó có hoa rồi!')]),
  count('math:add-10',[
   (('Six flowers bloom today. Three more bloom tomorrow. How many flowers?','Hôm nay sáu bông hoa nở. Ngày mai thêm ba bông nữa. Có mấy bông hoa nào?'),'flower',9,[8,9,10],('Six and three make nine!','Sáu thêm ba là chín!'),{'plus':3})],id='add'),
  count('math:take-10',[
   (('There are seven bees in the garden. Three fly away! Tap them, then count what is left.','Trong vườn có bảy con ong. Ba con bay đi! Bé chạm vào chúng, rồi đếm xem còn mấy con nào.'),'bee',4,[4,3,5],('Seven take away three is four.','Bảy bớt ba còn bốn.'),{'minus':3})],id='take'),
  count('math:count-20',[
   (('So many ladybugs on the leaves! Tap and count.','Thật nhiều bọ rùa trên lá! Bé chạm và đếm nhé.'),'ladybug',17,[16,17,18],('Seventeen ladybugs!','Mười bảy con bọ rùa!'))]),
 ],[],'2027.01.01-19',level=3,unit='u01')
