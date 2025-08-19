
function Hero() {

return (
    <section className="flex items-center justify-center min-h-screen text-center">

      <div className="space-y-4">
            {/* Introtext */}
            <p className="text-white text-xl uppercase font-light">
                Specialister på krypgrundsavfuktare
            </p>

            {/* Stor rubrik */}
            <h1 className="text-8xl text-white tracking-wide">
                <span className="font-light uppercase">Sund</span>
                <span className="font-semibold uppercase">Grund</span>
            </h1>

            {/* Underrubrik */}
            <p className="text-white text-lg font-light mt-14">
                Kontakta oss för rådgivning eller offert
            </p>

            {/* Formulär */}
            <form className="flex justify-center items-center gap-4 flex-wrap">
                <input
                    type="text"
                    placeholder="Din e-post eller telefon"
                    className="px-4 py-2 border border-white bg-transparent text-white placeholder-white focus:outline-none focus:ring-1 focus:ring-white"
                />
                <button
                    type="submit"
                    className="bg-sky-950 border border-white text-white px-6 py-2 cursor-pointer hover:bg-sky-900 transition">
                    Skicka
                </button>
            </form>
        </div>

    </section>
);
}

export default Hero;
