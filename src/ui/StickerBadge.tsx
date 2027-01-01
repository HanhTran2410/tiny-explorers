import { Picture } from '../art/Picture';
import type { Pic, Say } from '../content';

// Each sticker says one sentence from its lesson when the child taps it on the shelf.
const STICKERS: Record<string, { pic: Pic; bg: string; name: Say }> = {
  'momo-jump': { pic: 'jump', bg: '#ffe28a', name: { en: 'I can jump!', vi: 'Tớ biết nhảy!' } },
  'momo-smell': { pic: 'smell', bg: '#d6f0d0', name: { en: 'I can smell with my nose.', vi: 'Tớ ngửi bằng mũi.' } },
  'momo-happy': { pic: 'clap', bg: '#ffd6e4', name: { en: 'I am happy. Clap, clap!', vi: 'Tớ vui lắm. Vỗ tay nào!' } },
  'my-family': { pic: 'family', bg: '#d8ecff', name: { en: 'This is my family.', vi: 'Đây là gia đình tớ.' } },
  'my-home': { pic: 'house', bg: '#fff0c2', name: { en: 'This is my home.', vi: 'Đây là nhà của tớ.' } },
  'yummy-food': { pic: 'eat', bg: '#ffe0e0', name: { en: 'Yummy! I like to eat.', vi: 'Ngon quá! Tớ thích ăn.' } },
  'weather': { pic: 'rainy', bg: '#d3dde8', name: { en: 'It is raining.', vi: 'Trời đang mưa.' } },
  'school': { pic: 'school', bg: '#dff1ff', name: { en: 'This is my school.', vi: 'Đây là trường của tớ.' } },
  'animals': { pic: 'dog', bg: '#e6f4dc', name: { en: 'The dog says woof.', vi: 'Con chó kêu gâu gâu.' } },
  'vehicles': { pic: 'bus', bg: '#fff3d6', name: { en: 'The bus is big.', vi: 'Xe buýt to quá.' } },
  'playground': { pic: 'kite', bg: '#dff1ff', name: { en: 'I can fly a kite.', vi: 'Tớ biết thả diều.' } },
  'garden': { pic: 'flower', bg: '#e6f4dc', name: { en: 'It is a pretty flower.', vi: 'Đây là bông hoa đẹp.' } },
  'jobs': { pic: 'firefighter', bg: '#fff1e8', name: { en: 'The firefighter helps people.', vi: 'Lính cứu hoả giúp mọi người.' } },
  'party': { pic: 'gift', bg: '#fff4f8', name: { en: 'It is a gift for you!', vi: 'Đây là quà tặng bạn!' } },
  'teddy': { pic: 'teddy', bg: '#e8ecff', name: { en: 'Where is Teddy? Teddy is here!', vi: 'Teddy đâu rồi? Teddy ở đây!' } },
  'long-short': { pic: 'pencil', bg: '#eef5ff', name: { en: 'The pencil is long.', vi: 'Cây bút chì dài.' } },
  'go-by-bus': { pic: 'go-bus', bg: '#fff4d6', name: { en: 'I go to school by bus.', vi: 'Tớ đi học bằng xe buýt.' } },
  'want-play': { pic: 'on-swing', bg: '#e3f3ff', name: { en: 'I want to go on the swing.', vi: 'Tớ muốn chơi xích đu.' } },
  'windy-kite': { pic: 'windy', bg: '#e6f2fb', name: { en: 'It is windy, so I fly my kite.', vi: 'Trời có gió, nên tớ thả diều.' } },
  'who-helps': { pic: 'doctor', bg: '#e8f6f3', name: { en: 'Who can help? The doctor can help.', vi: 'Ai giúp được nhỉ? Bác sĩ giúp được.' } },
  'mid-autumn': { pic: 'carry-lantern', bg: '#e6e9f8', name: { en: 'At Mid-Autumn Festival, we carry lanterns.', vi: 'Tết Trung thu, chúng mình rước đèn.' } },
  'clean-hands': { pic: 'wash-hands', bg: '#e3f1fb', name: { en: 'I wash my hands before I eat.', vi: 'Tớ rửa tay trước khi ăn.' } },
  'hungry-rice': { pic: 'eat-rice', bg: '#fff0d6', name: { en: 'I am hungry, so I eat some rice.', vi: 'Tớ đói, nên tớ ăn cơm.' } },
  'my-rooms': { pic: 'in-living', bg: '#fff3dc', name: { en: 'I watch TV in the living room.', vi: 'Tớ xem ti vi ở phòng khách.' } },
  'caterpillar': { pic: 'butterfly-out', bg: '#eef8ff', name: { en: 'Now it is a beautiful butterfly!', vi: 'Giờ nó là một chú bướm thật đẹp!' } },
  'grow-up': { pic: 'farmer', bg: '#eaf7e0', name: { en: 'When I grow up, I want to be a farmer.', vi: 'Khi lớn lên, tớ muốn làm nông dân.' } },
  'birthday': { pic: 'birthday-four', bg: '#fff4f8', name: { en: 'Happy birthday! I am four years old.', vi: 'Chúc mừng sinh nhật! Tớ bốn tuổi rồi.' } },
  'because': { pic: 'feel-hug', bg: '#fdeefe', name: { en: 'I am happy because you are my friend!', vi: 'Tớ vui vì bạn là bạn của tớ!' } },
  'bedtime': { pic: 'grandma-story', bg: '#e9e4fb', name: { en: 'My grandma reads me a story every night.', vi: 'Bà đọc truyện cho tớ mỗi tối.' } },
  'left-right': { pic: 'lr-tidy', bg: '#fff4e0', name: { en: 'My teddy is on the left, and my ball is on the right.', vi: 'Gấu bông ở bên trái, quả bóng ở bên phải.' } },
  'please': { pic: 'ask-rice', bg: '#fff0d6', name: { en: 'Can I have some more rice, please?', vi: 'Cho con thêm cơm được không ạ?' } },
  'seasons': { pic: 'season-autumn', bg: '#fff0d9', name: { en: 'In autumn, the leaves fall from the trees.', vi: 'Mùa thu, lá rơi khỏi cây.' } },
  'turtle-race': { pic: 'turtle-wins', bg: '#fff4d6', name: { en: 'The turtle is slow, but he wins the race!', vi: 'Rùa chậm, nhưng rùa thắng cuộc đua!' } },
  'visit-grandpa': { pic: 'grandpa-house', bg: '#e3f3ff', name: { en: 'We take the bus to visit Grandpa.', vi: 'Chúng tớ đi xe buýt đến thăm ông.' } },
  'higher': { pic: 'swing-higher', bg: '#dff1ff', name: { en: 'I can swing higher than my little brother!', vi: 'Tớ đánh đu cao hơn em trai tớ!' } },
  'seed-grow': { pic: 'plant-grow', bg: '#fff8ec', name: { en: 'The seed needs water and sun to grow.', vi: 'Hạt cần nước và ánh nắng để lớn lên.' } },
  'fire-dad': { pic: 'fire-hero', bg: '#fff4d6', name: { en: 'My dad is a firefighter. He helps people when there is a fire.', vi: 'Bố tớ là lính cứu hỏa. Bố giúp mọi người khi có đám cháy.' } },
  'yesterday': { pic: 'draw-sun', bg: '#fff4d6', name: { en: 'Yesterday, I painted a big yellow sun.', vi: 'Hôm qua, tớ đã vẽ một ông mặt trời vàng thật to.' } },
  'tet-memories': { pic: 'fireworks', bg: '#1f2a4d', name: { en: 'At night, we watched the fireworks. What a happy Tết!', vi: 'Buổi tối, cả nhà đã xem pháo hoa. Tết vui quá!' } },
  'feel-better': { pic: 'take-medicine', bg: '#f3fbea', name: { en: 'I take my medicine, and now I feel better!', vi: 'Tớ uống thuốc, và giờ tớ khỏe hơn rồi!' } },
  'take-turns': { pic: 'my-turn', bg: '#e3f3ff', name: { en: 'It is my turn. Whee!', vi: 'Đến lượt tớ rồi. Vèo!' } },
  'school-day': { pic: 'class-sing', bg: '#fff3dc', name: { en: 'At school, we sing songs together.', vi: 'Ở trường, bọn tớ cùng hát.' } },
  'rainbow': { pic: 'see-rainbow', bg: '#e3f3ff', name: { en: 'It stops raining, and I see a rainbow!', vi: 'Trời tạnh mưa, và tớ thấy cầu vồng!' } },
  'there-are': { pic: 'table-cup-3', bg: '#e9f4f1', name: { en: 'There are three cups on the table.', vi: 'Có ba cái cốc trên bàn.' } },
  'whose': { pic: 'whose-dad', bg: '#e6effd', name: { en: 'Whose hat is this? It is Dad\'s hat.', vi: 'Mũ này của ai? Mũ của bố.' } },
  'road-water-sky': { pic: 'plane', bg: '#dff1ff', name: { en: 'A plane flies in the sky. A boat goes on the water.', vi: 'Máy bay bay trên trời. Thuyền đi trên nước.' } },
  'fruit-salad': { pic: 'eat-salad', bg: '#fff4e4', name: { en: 'We mix the fruit. Our fruit salad is yummy!', vi: 'Mình trộn trái cây. Món salad trái cây ngon quá!' } },
  'can-fly': { pic: 'bird', bg: '#dff1ff', name: { en: 'A bird can fly, but a fish can swim.', vi: 'Chim bay được, còn cá thì bơi được.' } },
  'strong': { pic: 'grow-strong', bg: '#fff3dc', name: { en: 'I eat vegetables, so I grow big and strong!', vi: 'Tớ ăn rau, nên tớ lớn nhanh và khoẻ mạnh!' } },
  'xmas': { pic: 'merry-xmas', bg: '#fdeee6', name: { en: 'Merry Christmas! I put a big star on top of the tree.', vi: 'Giáng sinh vui vẻ! Tớ gắn ngôi sao to lên ngọn cây.' } },
  'helper-tools': { pic: 'firefighter', bg: '#ffe9e0', name: { en: 'A firefighter uses a hose to put out fires.', vi: 'Lính cứu hỏa dùng vòi nước để dập lửa.' } },
  'day-night': { pic: 'night-sky', bg: '#3d4c86', name: { en: 'At night, I see the moon and the stars.', vi: 'Buổi tối, tớ thấy trăng và sao.' } },
  'hide-seek': { pic: 'in-front-tree', bg: '#dff1ff', name: { en: 'I am in front of the tree. You can see me!', vi: 'Tớ ở trước cái cây. Cậu thấy tớ rồi!' } },
  'sharing': { pic: 'give-crayon', bg: '#eaf3ff', name: { en: 'Can I have the red crayon, please? Here you are!', vi: 'Cho tớ mượn bút sáp đỏ nhé? Của cậu đây!' } },
  'dressed': { pic: 'put-shoes', bg: '#fdf0e2', name: { en: 'I put on my shoes. I am ready!', vi: 'Tớ đi giày. Tớ sẵn sàng rồi!' } },
  'helper': { pic: 'help-plants', bg: '#e6f4ff', name: { en: 'I help Dad water the plants.', vi: 'Tớ giúp bố tưới cây.' } },
  'tet': { pic: 'red-envelope', bg: '#fff1e6', name: { en: 'Happy New Year! I get a red envelope.', vi: 'Chúc mừng năm mới! Tớ được lì xì.' } },
  'garden-count': { pic: 'see-butterfly-3', bg: '#e6f4ff', name: { en: 'I see three butterflies.', vi: 'Tớ thấy ba con bướm.' } },
  'good-morning': { pic: 'grandma', bg: '#fff0e6', name: { en: 'Good morning, Grandma!', vi: 'Cháu chào bà buổi sáng ạ!' } },
  'beep-beep': { pic: 'plane', bg: '#dff1ff', name: { en: 'The plane goes zoom!', vi: 'Máy bay bay vèo vèo!' } },
  'my-toys': { pic: 'hug-teddy', bg: '#fdeedd', name: { en: 'I hug my teddy.', vi: 'Tớ ôm gấu bông.' } },
  'feed-animals': { pic: 'feed-dog', bg: '#fff0d6', name: { en: 'The dog eats a bone.', vi: 'Chú chó ăn xương.' } },
  'shapes': { pic: 'shape-star', bg: '#fff6e8', name: { en: 'It is a star.', vi: 'Đây là ngôi sao.' } },
  'colors': { pic: 'paints', bg: '#fff6e8', name: { en: 'Red, yellow and green!', vi: 'Đỏ, vàng và xanh lá!' } },
  'stop-go': { pic: 'light-green', bg: '#dff1ff', name: { en: 'The light is green, so the car goes.', vi: 'Đèn xanh, nên xe đi.' } },
  'animal-homes': { pic: 'live-nest', bg: '#e6f3ff', name: { en: 'The bird lives in a nest.', vi: 'Chim sống trong tổ.' } },
  'garden-grow': { pic: 'bloom', bg: '#e6f4dc', name: { en: 'The little seed grows into a flower.', vi: 'Hạt nhỏ lớn lên thành bông hoa.' } },
  'family-doing': { pic: 'dad-reading', bg: '#e8f1ff', name: { en: 'Dad is reading a book.', vi: 'Bố đang đọc sách.' } },
  'pets': { pic: 'cat', bg: '#f3eefb', name: { en: 'I have a cat.', vi: 'Tớ có một con mèo.' } },
  'veggies': { pic: 'carrot', bg: '#eaf7e4', name: { en: 'I like carrots.', vi: 'Tớ thích cà rốt.' } },
};

const FALLBACK = { pic: 'happy' as Pic, bg: '#d8ecff', name: { en: 'Well done!', vi: 'Giỏi lắm!' } };

// Review lessons (review-<level>-<n>) share one look, with Momo in a different pose each time.
const REVIEW_POSES: Pic[] = ['clap', 'jump', 'happy', 'wave'];
function lookup(id: string) {
  const s = STICKERS[id];
  if (s) return s;
  const m = /^review-(\d+)-(\d+)$/.exec(id);
  if (m) return { pic: REVIEW_POSES[Number(m[2]) % REVIEW_POSES.length], bg: '#fff3b0', name: { en: 'I remember! I can do it!', vi: 'Tớ nhớ rồi! Tớ làm được!' } };
  return FALLBACK;
}

/** The sentence a sticker says when tapped. */
export const stickerName = (id: string): Say => lookup(id).name;

export function StickerBadge({ id, className = '', onTap }: { id: string; className?: string; onTap?: () => void }) {
  const s = lookup(id);
  return (
    <div
      className={`sticker ${className}`}
      style={{ background: s.bg }}
      data-sticker={id}
      {...(onTap ? { role: 'button', 'aria-label': s.name.en, onClick: onTap } : {})}
    >
      <Picture pic={s.pic} />
    </div>
  );
}
