import './AccountPage.css';
import { useAuth } from "../../hooks/useAuth";




    function AccountPage() {

    const { user } = useAuth();


    const firstName = user?.fullName.trim().split(/\s+/)[0] || "there";

    return (
        <section className="account-page">

            <h4 className="greeting">Welcome back, {firstName}</h4>

            <main className="account-main-container">


                <div className="account-right-container">
                    <hr className="divider" />

                    <div className="coming-soon">
                        <h2>Coming Soon</h2>
                    </div>

                </div>
            </main>


        </section>
    );
}



export default AccountPage;