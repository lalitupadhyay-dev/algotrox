import { Outlet } from "react-router";
import Sidebar from "./components/Sidebar";

function Body() {
    return <section className="border-4 border-black">

        <main className="flex justify-start align-top">

        <Sidebar />
        
        <Outlet />

        </main>

    </section>
}

export default Body;