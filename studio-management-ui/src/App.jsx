import './App.css';
import DashboardLayout from './Layout/DashboardLayout.jsx';
import HomePage from './Pages/HomePage.jsx';
export default function App() {
  return (
    <DashboardLayout>
      <HomePage/>
    </DashboardLayout>
  );
}
// kodun iki parçasını ayrı yerlere ekliyoruz. yorum satırları konumunu tarif eder 
//jsx içine bu satırları kopyalamaya gerek yok 
//App.jsx içinde kapanan ana tag farklıysa footerı,mecvut ana kapsayıcının sonuna kopyalayabiliriz.
//ikinci bir app footer satırı yazarsak ikinci görünür. ek dosyada tanımlanması yalnız bir kez görüneceği anlamına gelmez 
//deneme için iki kez kullanıp metni tek dosyadan değiştirebilir. ardından ikinci kullanımını silebiliriz.


