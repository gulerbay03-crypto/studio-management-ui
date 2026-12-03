export default function StatCard({ label, value }) {
    return (
        <article>
            <strong>{value}</strong>
            <p>{label}</p>
        </article>
    );
}

// fonksiyon parametrsedindeki süslü parantezler prop nesnesinden label ve value alanlarını alır.
// return içindeki süslü parantezlerin işi farklıdır. Javascript değerini jsx içine yerleştirir.
// value sözcüğünü parantezsiz yazarsak ekranda sayı yerine value metni görünür.
//article kartın kapsayıcısı strong sayının p ise açıklamanın bulunduğu html tagıdır.
// bir önceki kartınıza özel class adları varsa bu tanıma taşıyın.
// 