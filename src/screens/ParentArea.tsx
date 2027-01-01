import { useEffect, useMemo, useRef, useState } from 'react';
import { exportBackup, readBackup } from '../backup';
import type { Manifest } from '../content';
import { isPersisted } from '../db';
import { pickVoice } from '../speech';
import { today, useApp } from '../state';
import { applyUpdate, checkForUpdate, useUpdateState, type UpdateState } from '../update';

// The parent area is for Vietnamese parents, so its text is Vietnamese.

const LIMITS = [10, 15, 20, 30, 45, 60];

const SKILL_NAMES: Record<string, string> = {
  listening: 'Nghe hiểu câu',
  'vocab:body': 'Từ vựng cơ thể',
  'vocab:face': 'Từ vựng khuôn mặt',
  'vocab:family': 'Từ vựng gia đình',
  'math:big-small': 'To và nhỏ',
  'vocab:home': 'Từ vựng đồ vật trong nhà',
  'vocab:colors': 'Màu sắc',
  'math:position': 'Trên và dưới',
  'math:color-sort': 'Tìm màu khác nhóm',
  'vocab:food': 'Từ vựng đồ ăn',
  'math:more': 'Nhiều hơn',
  'vocab:weather': 'Thời tiết',
  'vocab:clothes': 'Quần áo',
  'logic:what-to-wear': 'Suy luận: mặc gì theo thời tiết',
  'vocab:school': 'Đồ dùng học tập',
  'logic:what-for': 'Suy luận: cần gì để làm việc gì',
  'math:pattern': 'Quy luật: tiếp theo là gì',
  'vocab:animals': 'Các con vật',
  'logic:animal-sounds': 'Suy luận: nghe tiếng đoán con vật',
  'logic:can': 'Suy luận: con nào biết bay / bơi',
  'vocab:vehicles': 'Xe cộ',
  'logic:where-go': 'Suy luận: xe nào đi trên đường / nước / trời',
  'vocab:playground': 'Sân chơi',
  'math:up-down': 'Lên và xuống',
  'vocab:nature': 'Thiên nhiên, khu vườn',
  'logic:grow': 'Suy luận: cây lớn lên theo thứ tự',
  'vocab:jobs': 'Nghề nghiệp',
  'logic:who-helps': 'Suy luận: ai giúp mình',
  'vocab:party': 'Lễ hội, sinh nhật',
  'math:age-candles': 'Đếm nến theo tuổi',
  'listening:where': 'Nghe hiểu: ở đâu (in / on / under)',
  'grammar:sentence': 'Xếp thẻ thành câu',
  'math:sort': 'Phân loại vào nhóm',
  'listening:bedtime': 'Nghe câu First, then, finally (giờ đi ngủ)',
  'logic:order-4': 'Xếp 4 tranh theo thứ tự',
  'grammar:first-then': 'Câu First, then, finally',
  'listening:left-right': 'Nghe trái / phải (left / right)',
  'math:left-right': 'Vị trí trái / phải',
  'grammar:left-right': 'Câu on the left / on the right',
  'grammar:can-i-please': 'Câu Can I have ___, please?',
  'listening:seasons': 'Nghe bốn mùa',
  'logic:season-order': 'Thứ tự bốn mùa',
  'math:sort-2': 'Phân loại 2 nhóm, 8 đồ vật',
  'grammar:so': 'Câu ___, so ___ (nên)',
  'listening:compare': 'Nghe so sánh (bigger / faster than)',
  'logic:size-order': 'Xếp từ nhỏ đến to',
  'math:sort-size': 'Phân loại to / nhỏ',
  'grammar:compare': 'Câu so sánh ___er than',
  'listening:trip': 'Nghe câu kể chuyến đi',
  'grammar:to-visit': 'Câu ___ to visit ___',
  'listening:ordinal': 'Nghe first / second / third',
  'math:pattern-grow': 'Quy luật tăng dần (1, 2, 3 …)',
  'listening:if': 'Nghe câu If … (nếu … thì …)',
  'logic:riddle': 'Câu đố loại trừ',
  'grammar:if': 'Câu If …, … (nếu … thì …)',
  'listening:when': 'Nghe câu … when … (khi …)',
  'grammar:when': 'Câu … when … (khi …)',
  'listening:past': 'Nghe câu thì quá khứ (-ed)',
  'grammar:past': 'Câu thì quá khứ Yesterday, I ___ed',
  'math:number-after': 'Số liền trước / liền sau',
  'math:skip-count': 'Đếm cách 2',
  'math:count-10': 'Đếm đến 10',
  'math:count-20': 'Đếm đến 20',
  'math:add-10': 'Cộng trong 10 bằng hình',
  'math:take-10': 'Bớt trong 10 bằng hình',
  'listening:because': 'Nghe câu có "because" (vì sao)',
  'listening:like': 'Nghe hỏi – đáp thích / không thích',
  'listening:doing': 'Nghe hiểu ai đang làm gì (-ing)',
  'grammar:he-she': 'He / She',
  'listening:what': 'Nghe hỏi – đáp What is this?',
  'math:sequence': 'Sắp xếp thứ tự trước – sau',
  'vocab:size': 'Từ vựng long / short / tall',
  'math:length': 'So sánh dài – ngắn, cao – thấp',
  'listening:by': 'Nghe câu I go to … by …',
  'vocab:where-go': 'Xe nào đi đường bộ, đường ray, trên nước, trên trời',
  'math:puzzle': 'Ghép hình 2–4 mảnh',
  'listening:want': 'Nghe câu I want to …',
  'math:maze': 'Tìm đường trong mê cung',
  'listening:who-help': 'Nghe câu Who can help? The … can help.',
  'listening:festival': 'Nghe câu At Mid-Autumn Festival, we …',
  'math:pattern-abb': 'Quy luật ABB, AABB',
  'listening:live': 'Nghe câu The … lives in / on …',
  'listening:hungry': 'Nghe câu I am hungry / thirsty, so I …',
  'math:pattern-missing': 'Quy luật: tìm phần còn thiếu',
  'listening:stop-go': 'Nghe câu The light is …, so the car …',
  'vocab:shapes': 'Từ vựng: hình khối',
  'math:shape-sort': 'Tìm hình khác loại',
  'logic:what-eat': 'Con vật ăn gì?',
  'vocab:toys': 'Từ vựng: đồ chơi và hành động',
  'logic:vehicle-sounds': 'Nghe tiếng xe đoán xe',
  'logic:greetings': 'Chào hỏi, cảm ơn đúng lúc',
  'math:count-listen': 'Nghe số lượng, chọn tranh đúng',
  'vocab:tet': 'Từ vựng: Tết',
  'math:count-5': 'Đếm đến 5',
  'listening:help': 'Nghe câu I help … (giúp việc nhà)',
  'listening:life-cycle': 'Nghe câu First … / Then … / Now it is a butterfly',
  'logic:life-cycle': 'Xếp thứ tự trứng – sâu – kén – bướm',
  'listening:want-to-be': 'Nghe câu I want to be a … because …',
  'logic:helper-sort': 'Xếp đồ vào nhóm chữa bệnh / làm ra đồ ăn',
  'listening:birthday': 'Nghe câu How old are you? I am … years old',
  'logic:birthday-order': 'Xếp thứ tự ước – thổi nến – mở quà',
  'listening:sick': 'Nghe câu What is wrong? I have a cold / a tummy ache',
  'logic:sick-order': 'Xếp thứ tự ốm – uống thuốc – nghỉ – khỏe lại',
  'listening:review': 'Bài ôn tập: nghe và chọn tranh',
  'listening:turns': 'Nghe câu It is my turn / your turn',
  'logic:turn-order': 'Xếp thứ tự hỏi – chờ lượt – đến lượt',
  'listening:school-day': 'Nghe câu In the morning … / After lunch …',
  'logic:day-routine': 'Xếp thứ tự một ngày ở trường',
  'listening:after-rain': 'Nghe câu It stops raining. / I see a rainbow.',
  'logic:rain-order': 'Xếp thứ tự mưa – tạnh – cầu vồng',
  'listening:there-is': 'Nghe câu There is one … / There are three …',
  'listening:whose': 'Nghe câu Whose … is this? It is Mom\'s …',
  'listening:where-go': 'Nghe câu A … goes on the road / on the water / flies in the sky',
  'logic:road-water-sky': 'Xếp xe vào đường bộ, dưới nước, trên trời',
  'listening:salad': 'Nghe câu First we wash … Then … Last …',
  'logic:salad-order': 'Xếp thứ tự làm salad: rửa – cắt – trộn – ăn',
  'logic:fruit-veg': 'Trái cây hay rau củ',
  'listening:can-cant': 'Nghe câu A … can …, but it can\'t …',
  'logic:can-fly': 'Con nào bay được, con nào không',
  'listening:healthy': 'Nghe câu I eat … / I drink … / I sleep …',
  'logic:healthy': 'Đồ ăn mỗi ngày hay chỉ một chút',
  'listening:xmas': 'Nghe câu I hang … / I put … on the tree',
  'logic:decorate-order': 'Xếp thứ tự trang trí cây thông',
  'listening:tools': 'Nghe câu A doctor uses a … to …',
  'logic:tools': 'Xếp dụng cụ vào đúng nghề',
  'listening:day-night': 'Nghe câu In the morning … / At night …',
  'logic:day-night': 'Xếp đồ vào ban ngày hay ban đêm',
  'logic:day-order': 'Xếp thứ tự sáng – trưa – chiều – tối',
  'listening:position': 'Nghe câu I am behind / next to / in front of the tree',
  'logic:hide-order': 'Xếp thứ tự trò trốn tìm: đếm, trốn, tìm thấy',
  'listening:please': 'Nghe câu Can I have …, please? / Here you are. / Thank you!',
  'math:pattern-abc': 'Quy luật ABC, tìm phần còn thiếu',
  'listening:dressed': 'Nghe câu First / Next / Then / Last, I put on my …',
  'logic:dress-order': 'Mặc đồ theo đúng thứ tự',
  'math:pattern-clothes': 'Quy luật quần áo, tìm phần còn thiếu',
  'listening:rooms': 'Nghe câu I … in the bedroom / kitchen',
  'listening:before': 'Nghe câu before / after (trước / sau khi)',
  'listening:so': 'Nghe câu It is …, so I wear …',
  'grammar:plural': 'Số nhiều (-s)',
  'math:fewer': 'So sánh ít hơn / nhiều hơn',
  speaking: 'Nói theo',
  'math:count-3': 'Đếm đến 3',
  'math:match-shape': 'Ghép hình giống nhau',
  'math:odd-one-out': 'Tìm hình khác nhóm',
};

function updateText(u: UpdateState, contentVersion: string) {
  switch (u.status) {
    case 'dev':
      return 'Bản chạy thử trên máy dev, không kiểm tra cập nhật.';
    case 'checking':
      return 'Đang kiểm tra…';
    case 'available':
      return `Có bản mới${u.remote ? `: app ${u.remote.app} · nội dung ${u.remote.content}` : ''}.`;
    case 'latest':
      return `Đang dùng bản mới nhất (nội dung ${contentVersion}).`;
    case 'offline':
      return 'Chưa kiểm tra được, đang học offline.';
    default:
      return 'Chưa kiểm tra.';
  }
}

export function ParentArea({ manifest, onClose }: { manifest: Manifest; onClose: () => void }) {
  const { settings, progress, updateSettings, updateProgress, replaceAll } = useApp();
  const levels = [...new Set(manifest.units.map((u) => u.level))];

  /** Learn a level again: its lessons lose their stars, place and stickers, and lock again in order. */
  const restartLevel = (level: number) => {
    const units = manifest.units.filter((u) => u.level === level);
    const done = units.filter((u) => progress.units[u.id]).length;
    if (!window.confirm(`Xoá tiến độ của ${done} bài ở Level ${level} (cả ★ và sticker) để bé học lại từ đầu? Không lấy lại được.`)) return;
    const ids = new Set(units.map((u) => u.id));
    const stickers = new Set(units.map((u) => u.sticker));
    updateProgress((p) => ({
      ...p,
      units: Object.fromEntries(Object.entries(p.units).filter(([id]) => !ids.has(id))),
      stickers: p.stickers.filter((s) => !stickers.has(s)),
      log: p.log.filter((a) => !ids.has(a.unit)),
    }));
  };
  const upd = useUpdateState();
  const [persisted, setPersisted] = useState<boolean | null>(null);
  const [message, setMessage] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    void isPersisted().then(setPersisted);
    void checkForUpdate(true);
  }, []);

  const minutesToday = progress.usage.date === today() ? Math.round(progress.usage.seconds / 60) : 0;

  const skills = useMemo(() => {
    const by = new Map<string, { n: number; first: number }>();
    for (const a of progress.log) {
      const s = by.get(a.skill) ?? { n: 0, first: 0 };
      s.n++;
      if (a.correct) s.first++;
      by.set(a.skill, s);
    }
    return [...by.entries()];
  }, [progress.log]);

  const enVoice = pickVoice('en');
  const viVoice = pickVoice('vi');

  const doImport = async (file: File | undefined) => {
    if (!file) return;
    try {
      const data = await readBackup(file);
      if (!window.confirm('Thay tiến độ hiện tại bằng dữ liệu trong file sao lưu?')) return;
      replaceAll(data.settings, data.progress);
      setMessage('Đã nhập tiến độ từ file sao lưu.');
    } catch (e) {
      setMessage(
        (e as Error).message === 'newer-version'
          ? 'File sao lưu được tạo từ bản app mới hơn. Hãy cập nhật app trước.'
          : 'File này không phải file sao lưu của Tiny Explorers.',
      );
    }
  };

  return (
    <div className="parent">
      <div className="parent-panel">
        <header>
          <h2>Khu vực phụ huynh</h2>
          <button className="close" onClick={onClose} aria-label="Đóng">
            ✕
          </button>
        </header>

        <section>
          <h3>Ngôn ngữ nghe</h3>
          <div className="seg">
            {(['vi', 'en'] as const).map((l) => (
              <button
                key={l}
                className={settings.lang === l && !settings.langLocked ? 'on' : ''}
                onClick={() => updateSettings({ lang: l, langDefault: l })}
              >
                {l === 'vi' ? 'Có tiếng Việt' : 'Chỉ tiếng Anh'}
              </button>
            ))}
          </div>
          <label className="check-row">
            <input type="checkbox" checked={settings.langLocked} onChange={(e) => updateSettings({ langLocked: e.target.checked })} />
            Khoá chỉ nghe tiếng Anh (ẩn nút EN/VI của bé)
          </label>
          <p className="muted">
            Giọng tiếng Anh: {enVoice ? enVoice.name : 'không tìm thấy'} · Giọng tiếng Việt:{' '}
            {viVoice ? viVoice.name : 'chưa có — tải trong Cài đặt > Trợ năng > Nội dung được đọc > Giọng nói > Tiếng Việt'}
          </p>
        </section>

        <section>
          <h3>Thời gian học mỗi ngày</h3>
          <div className="seg">
            {LIMITS.map((m) => (
              <button key={m} className={settings.dailyLimitMin === m ? 'on' : ''} onClick={() => updateSettings({ dailyLimitMin: m })}>
                {m} phút
              </button>
            ))}
          </div>
          <p className="muted">Hôm nay bé đã học khoảng {minutesToday} phút.</p>
        </section>

        <section>
          <h3>Tiến độ</h3>
          <label className="check-row">
            <input type="checkbox" checked={settings.unlockAll} onChange={(e) => updateSettings({ unlockAll: e.target.checked })} />
            Mở khoá tất cả bài (bỏ chọn để bé học lần lượt từng bài)
          </label>
          <div className="seg restart">
            {levels.map((l) => (
              <button key={l} data-level={l} onClick={() => restartLevel(l)}>
                ↺ Học lại Level {l}
              </button>
            ))}
          </div>
          {manifest.units.map((u) => {
            const p = progress.units[u.id];
            return (
              <p key={u.id}>
                <b>{u.title.en}</b>:{' '}
                {p?.completed
                  ? `đã học xong ${p.plays} lần`
                  : p
                    ? `đang ở hoạt động ${p.activityIndex + 1}`
                    : 'chưa học'}
              </p>
            );
          })}
          {skills.length > 0 && (
            <table className="skills">
              <thead>
                <tr>
                  <th>Kỹ năng</th>
                  <th>Số câu</th>
                  <th>Đúng ngay lần đầu</th>
                </tr>
              </thead>
              <tbody>
                {skills.map(([skill, s]) => (
                  <tr key={skill}>
                    <td>{SKILL_NAMES[skill] ?? skill}</td>
                    <td>{s.n}</td>
                    <td>{Math.round((s.first / s.n) * 100)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        <section>
          <h3>Sao lưu tiến độ</h3>
          <p className="muted">
            Nên xuất file mỗi tuần và lưu vào Tệp. iPad có thể xoá dữ liệu khi máy gần đầy bộ nhớ.
            {persisted === false && ' Lưu ý: trình duyệt chưa xác nhận giữ dữ liệu lâu dài, hãy mở app từ Màn hình chính.'}
          </p>
          <div className="row">
            <button className="btn" onClick={() => void exportBackup(settings, progress)}>
              Xuất file sao lưu
            </button>
            <button className="btn ghost" onClick={() => fileRef.current?.click()}>
              Nhập file sao lưu
            </button>
            <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => void doImport(e.target.files?.[0])} />
          </div>
          {message && <p className="note">{message}</p>}
        </section>

        <section>
          <h3>Phiên bản</h3>
          <p>
            App {__APP_VERSION__} · Nội dung {manifest.contentVersion}
            <span className="muted"> · build {new Date(__BUILT_AT__).toLocaleString('vi-VN')}</span>
          </p>
          <p className="muted">
            {updateText(upd, manifest.contentVersion)}
            {upd.lastCheck && ` Kiểm tra lúc ${new Date(upd.lastCheck).toLocaleTimeString('vi-VN')}.`}
          </p>
          {upd.status === 'available' && upd.remote?.notes?.vi && <p className="note">{upd.remote.notes.vi}</p>}
          <div className="row">
            <button className="btn ghost" onClick={() => void checkForUpdate(true)} disabled={upd.status === 'checking' || upd.status === 'dev'}>
              Kiểm tra cập nhật
            </button>
            {upd.status === 'available' && (
              <button className="btn" onClick={() => void applyUpdate()}>
                Cập nhật ngay
              </button>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
