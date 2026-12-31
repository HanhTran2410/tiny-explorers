from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
write_unit('L2-garden-u03','nature-garden',('From Caterpillar to Butterfly','Từ sâu non thành bướm'),
 ['First, there is a tiny egg on the leaf.','The caterpillar eats and eats.','Now it is a butterfly!'],
 ['egg','tiny','caterpillar','eat','leaf','cocoon','sleep','butterfly','first','then','now'],'caterpillar',
 ('A tiny egg can become a beautiful butterfly. Bye-bye!','Một quả trứng nhỏ xíu có thể thành chú bướm thật đẹp. Tạm biệt nhé!'),
 [story([('wave','Hi! I am Momo. Let us look at the leaves in the garden.','Chào bạn! Tớ là Momo. Mình cùng xem những chiếc lá trong vườn nhé.'),
   ('bug-eggs',[('pip','What is on the leaf?','Trên chiếc lá có gì thế?'),('momo','First, there are tiny eggs on the leaf.','Đầu tiên, có những quả trứng nhỏ xíu trên lá.')]),
   ('caterpillar-eat',[('pip','Who comes out of the egg?','Ai chui ra từ quả trứng thế?'),('momo','A little caterpillar! It eats and eats, and it gets big.','Một chú sâu non! Nó ăn và ăn, rồi lớn lên.')]),
   ('cocoon-hang',[('pip','Where is the caterpillar now?','Giờ chú sâu ở đâu?'),('momo','Then it makes a cocoon. It sleeps inside.','Rồi nó làm một cái kén. Nó ngủ ở bên trong.')]),
   ('butterfly-out',[('pip','Look! What comes out of the cocoon?','Nhìn kìa! Cái gì chui ra từ cái kén?'),('momo','Now it is a beautiful butterfly! It can fly.','Giờ nó là một chú bướm thật đẹp! Nó bay được rồi.')]),
   ('happy','Egg, caterpillar, cocoon, butterfly!','Trứng, sâu non, kén, bướm!')]),
  pick('pick','listening:life-cycle',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('What is on the leaf?','There are tiny eggs on the leaf.'),['caterpillar-eat','bug-eggs','cocoon-hang'],'bug-eggs'),
   (P('What does the caterpillar do?','It eats and eats.'),['caterpillar-eat','butterfly-out'],'caterpillar-eat'),
   (P('What comes out of the cocoon?','A beautiful butterfly!'),['cocoon-hang','butterfly-out'],'butterfly-out'),
   (P('Where does it sleep?','It sleeps inside the cocoon.'),['bug-eggs','cocoon-hang','caterpillar-eat'],'cocoon-hang')]),
  order('logic:life-cycle',('What happens first? Tap the pictures in order.','Chuyện gì xảy ra trước? Bé chạm các tranh theo thứ tự nhé!'),[
   ([('bug-eggs','egg'),('caterpillar-eat','caterpillar'),('cocoon-hang','cocoon'),('butterfly-out','butterfly')],('Egg, caterpillar, cocoon, and then a butterfly!','Trứng, sâu non, kén, rồi thành bướm!')),
   ([('caterpillar-eat','caterpillar'),('butterfly-out','butterfly')],('First a caterpillar, and now a butterfly.','Lúc đầu là sâu non, giờ là bướm.'))]),
  missing('math:pattern-abc',('What is missing? Find it and put it in the box.','Còn thiếu gì nhỉ? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['caterpillar','cocoon','butterfly','caterpillar',None,'butterfly'],['cocoon','ladybug','caterpillar'],'cocoon',('Caterpillar, cocoon, butterfly!','Sâu non, kén, bướm!')),
   (['ladybug','ladybug','caterpillar','ladybug','ladybug',None],['caterpillar','ladybug','butterfly'],'caterpillar',('Ladybug, ladybug, caterpillar!','Bọ rùa, bọ rùa, sâu non!'))]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('The caterpillar',),('eats',),('and eats.',)],('The caterpillar eats and eats.','Chú sâu non ăn và ăn.')),
   ([('Now',),('it is',),('a butterfly!',)],('Now it is a butterfly!','Giờ nó là một chú bướm!'))]),
  say([('First, there is a tiny egg on the leaf.','Đầu tiên, có một quả trứng nhỏ xíu trên lá.'),('The caterpillar eats and eats.','Chú sâu non ăn và ăn.'),('Now it is a beautiful butterfly!','Giờ nó là một chú bướm thật đẹp!')]),
  count('math:count-10',[
   (('How many caterpillars? Tap and count.','Bé chạm và đếm xem có mấy chú sâu non nào?'),'caterpillar',7,[7,6,8],('Seven hungry caterpillars!','Bảy chú sâu non đói bụng!')),
   (('How many ladybugs? Tap and count.','Bé chạm và đếm xem có mấy con bọ rùa nào?'),'ladybug',9,[9,8,10],('Nine little ladybugs!','Chín chú bọ rùa nhỏ!'))]),
 ],[],'2027.01.01-6',level=2,unit='u03')
