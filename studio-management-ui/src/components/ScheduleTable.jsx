export default function ScheduleTable({ rows }) {
    return (
        <table>
            <thead>
                <tr>
                    <th>Saat</th>
                    <th>Ders</th>
                    <th>Salon</th>
                    <th>Eğitmen</th>
                </tr>
            </thead>
            <tbody>
                {rows.map((s) => (
                <tr key={s.id}>
                    <td>{s.time}</td>
                    <td>{s.lesson}</td>
                    <td>{s.room}</td>
                    <td>{s.trainer}</td>
                </tr>
                ))}
            </tbody>
        </table>
    );
}
// map her kayıt için fonksiyonu çalıştırır, key aynı liste içindeki satırı güncellemeler arasında tanıtır.
// s bu turda işlenen tek oturum nesnesidir. s yerine session yazabilirdir. önemli olan aynı adı bütün alan erişimlerinde kullanmak.
// ok işaretinin sağındaki parantez jsx satırını doğdrudan döndürür.
// her td bir veri hücresidir.ve surası başlıkların sırasıyla eşleşmelidir. 
// key için her kyatıtta farklı ve zaman içinde aynı kalan id kullanırız.
// bu değer tabloya ayrıca basılmaz.
// 
