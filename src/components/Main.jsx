import { Parallax } from "react-parallax";
import { Link } from "react-router-dom";
import BG from "../assets/pic1.png";

function Main() {
    return (
        <div>
            <Parallax strength={400} bgImage={BG}>
                <div className="content bg-gradient-to-b from-black/70 via-black/60 to-black/80 backdrop-blur-[1px] flex flex-col items-center justify-center text-white py-20 px-5 min-h-screen text-center">
                    <h1 className="font-bold text-4xl p-5 fade-in-up">
                        Swami Vivekananda Social Development and Charitable Trust Kurukshetra
                    </h1>
                    <p className="text-lg max-w-3xl fade-in-up" style={{ animationDelay: '0.15s' }}>
                        Dedicated to uplifting communities through impactful initiatives. Join us in our mission to create a better world.
                    </p>
                </div>
            </Parallax>

            <section className="py-10 px-5 bg-gray-100 text-gray-900">
                <h2 className="text-3xl font-semibold text-center text-orange-600 mb-5">Our Initiatives</h2>
                <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {[
                        {
                            title: "Skill Development",
                            desc: "We offer free tailoring and vocational training sessions to empower women with skills that help them become financially independent and self-sufficient. Our goal is to uplift communities by providing sustainable skill development opportunities."
                        },
                        {
                            title: "Food Distribution",
                            desc: "We provide free nutritious meals to poor families, ensuring that no one in our community sleeps hungry. Through our food distribution drives, we aim to combat malnutrition and hunger, especially among children and the elderly."
                        },
                        {
                            title: "Educational Support",
                            desc: "We help underprivileged children by providing free learning materials, tuition assistance, and mentorship programs. Our goal is to bridge the educational gap and create a brighter future for those in need through knowledge and guidance."
                        },
                        {
                            title: "Environmental Care",
                            desc: "We organize plantation drives, cleanliness campaigns, and awareness programs to promote a greener and cleaner environment. Our efforts focus on reducing pollution, conserving resources, and spreading awareness about sustainable living."
                        }
                    ].map((item, index) => (
                        <div
                            key={index}
                            className="p-6 bg-white rounded-xl shadow-lg transition transform hover:scale-105 hover:-translate-y-1 hover:bg-orange-600 hover:text-white duration-300 fade-in-up"
                            style={{ animationDelay: `${0.1 * index}s` }}
                        >
                            <h3 className="font-semibold text-xl mb-2">{item.title}</h3>
                            <p>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="py-10 px-5 bg-white text-gray-900">
                <h2 className="text-3xl font-semibold text-center text-orange-600 mb-5">Get Involved</h2>
                <p className="text-center max-w-3xl mx-auto mb-5">
                    Be a part of our mission! Whether through volunteering, spreading awareness, or contributing in other ways, every effort counts.
                </p>
                <div className="flex justify-center">
                    <Link
                        to="/about-us#donate"
                        className="bg-orange-600 text-white py-2 px-5 rounded-xl text-lg transition duration-200 ease-in-out hover:bg-orange-700"
                    >
                        Join Us
                    </Link>
                </div>
            </section>
        </div>
    );
}

export default Main;
