import Sidebar from'../components/Slidebar.jsx';
import Toolbar from'../components/Toolbar.jsx';
import AppFooter from'../components/AppFooter.jsx';
//Toolbar başlığın içeriğini üretir,başlığın menüye ve ana içeriğe göre konumu ise layout un sorumluluğudur.
// import satırları sadece adları kullanılabilir hale getirir. görünğr sırayı aşağıdaki jsx kodları belirler.
export default function DashboardLayout({children}) {
    return(
        <div className="dashboard panel-layout">
            <Sidebar/>
            <div className="panel-body">
                <Toolbar/>
                <main>{children}</main>
                <AppFooter/>
            </div>
        </div>
    );
}   