import Header from "../components/Header";
import AllProjects from "../components/AllProjects";
import Footer from "../components/Footer";
import AmbientMotion from "../components/AmbientMotion";

function AllProjectsPage() {
    return (
        <div className="relative isolate min-h-screen overflow-clip">
            <AmbientMotion />
            <div className="relative z-10">
                <Header />
                <AllProjects />
                <Footer />
            </div>
        </div>
    );
}

export default AllProjectsPage;
