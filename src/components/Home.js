import Header from "../components/Header";
import Hero from "../components/Hero";
import Description from "../components/Description";
import Projects from "../components/Projects";
import Experience from "../components/Experience";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";
import AmbientMotion from "../components/AmbientMotion";

function Home() {
    return (
        <div className="relative isolate overflow-clip">
            <AmbientMotion />
            <div className="relative z-10">
                <Header />
                <Hero />
                <Description />
                <Projects />
                <Experience />
                <ContactForm />
                <Footer />
            </div>
        </div>
    );
}

export default Home;
