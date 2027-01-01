from lib import *
# Level 3 starts here: longer sentences (6-9 words) with "because", and sums with pictures.
P=lambda q,a:[('pip',q),('momo',a)]
write_unit('L3-body-u01','me-and-my-body',('I Am Happy Because ...','Tớ vui vì ...'),
 ['Why are you happy / sad / angry / tired?','I am happy because I have a new ball.','I am sad because my ice cream fell down.'],
 ['happy','sad','angry','tired','because','new ball','ice cream','tower','fell down','ran','hug'],'because',
 ('I am happy because you played with me. Bye-bye!','Tớ vui vì bạn đã chơi cùng tớ. Tạm biệt nhé!'),
 [story([('wave','Today I feel a lot of things. Let me tell you why!','Hôm nay tớ có nhiều cảm xúc lắm. Để tớ kể bạn nghe vì sao nhé!'),
   ('happy-ball',[('pip','Why are you happy, Momo?','Sao Momo vui thế?'),('momo','I am happy because I have a new ball.','Tớ vui vì tớ có quả bóng mới.')]),
   ('sad-icecream',[('pip','Why are you sad, Momo?','Sao Momo buồn thế?'),('momo','I am sad because my ice cream fell down.','Tớ buồn vì cây kem của tớ rơi mất rồi.')]),
   ('angry-tower',[('pip','Why are you angry, Momo?','Sao Momo giận thế?'),('momo','I am angry because my tower fell down.','Tớ giận vì tháp của tớ đổ mất rồi.')]),
   ('tired-run',[('pip','Why are you tired, Momo?','Sao Momo mệt thế?'),('momo','I am tired because I ran and ran.','Tớ mệt vì tớ chạy mãi, chạy mãi.')]),
   ('feel-hug',[('pip','Here is a big hug for you!','Tớ ôm Momo thật chặt nè!'),('momo','Now I am happy because you are my friend.','Giờ tớ vui vì bạn là bạn của tớ.')])]),
  pick('pick','listening:because',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('Why are you sad?','I am sad because my ice cream fell down.'),['happy-ball','sad-icecream','tired-run'],'sad-icecream'),
   (P('Why are you happy?','I am happy because I have a new ball.'),['angry-tower','happy-ball'],'happy-ball'),
   (P('Why are you tired?','I am tired because I ran and ran.'),['tired-run','sad-icecream','feel-hug'],'tired-run'),
   (P('Why are you angry?','I am angry because my tower fell down.'),['feel-hug','angry-tower'],'angry-tower')]),
  build('grammar:because',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('I am happy',),('because',),('I have a new ball.',)],('I am happy because I have a new ball.','Tớ vui vì tớ có quả bóng mới.')),
   ([('I am sad',),('because',),('my ice cream',),('fell down.',)],('I am sad because my ice cream fell down.','Tớ buồn vì cây kem của tớ rơi mất rồi.')),
   ([('I am tired',),('because',),('I ran and ran.',)],('I am tired because I ran and ran.','Tớ mệt vì tớ chạy mãi, chạy mãi.'))]),
  say([('Why are you happy?','Sao bạn vui thế?'),('I am happy because I have a new ball.','Tớ vui vì tớ có quả bóng mới.'),('I am sad because my ice cream fell down.','Tớ buồn vì cây kem của tớ rơi mất rồi.')]),
  count('math:add-10',[
   (('Momo has three balls. Dad gives two more. How many balls now?','Momo có ba quả bóng. Bố cho thêm hai quả. Giờ có mấy quả bóng nào?'),'ball',5,[4,5,6],('Three and two make five!','Ba thêm hai là năm!'),{'plus':2}),
   (('Four blocks and three more blocks. How many blocks in all?','Bốn khối gỗ thêm ba khối gỗ. Tất cả có mấy khối gỗ nào?'),'block',7,[7,6,8],('Four and three make seven!','Bốn thêm ba là bảy!'),{'plus':3})],id='add'),
  count('math:take-10',[
   (('Momo has six ice creams. Two fall down! Tap them to say bye-bye, then count what is left.','Momo có sáu cây kem. Hai cây bị rơi! Bé chạm vào để tạm biệt chúng, rồi đếm xem còn mấy cây nào.'),'ice-cream',4,[3,4,5],('Six take away two is four.','Sáu bớt hai còn bốn.'),{'minus':2}),
   (('There are eight blocks. Three fall down! Tap them, then count what is left.','Có tám khối gỗ. Ba khối bị đổ! Bé chạm vào chúng, rồi đếm xem còn mấy khối nào.'),'block',5,[5,4,6],('Eight take away three is five.','Tám bớt ba còn năm.'),{'minus':3})],id='take'),
  count('math:count-20',[
   (('So many blocks for a big tower! Tap and count.','Thật nhiều khối gỗ để xây tháp cao! Bé chạm và đếm nhé.'),'block',12,[11,12,13],('Twelve blocks! What a big tower!','Mười hai khối gỗ! Tháp cao quá!')),
   (('How many balls? Tap and count.','Bé chạm và đếm xem có mấy quả bóng nào?'),'ball',15,[15,14,16],('Fifteen balls!','Mười lăm quả bóng!'))]),
 ],[],'2027.01.01-11',level=3,unit='u01')
