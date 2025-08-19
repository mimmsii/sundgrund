function Us() {
    return (
        <section className="flex items-center justify-center min-h-screen text-center pt-38">

            <div className="space-y-8">

                {/* Introtext */}
                <h2 className="text-white text-2xl uppercase font-base">
                    Vi installerar din krypgrundsavfuktare till marknadens bästa pris
                </h2>

                {/* Underrubrik */}
                <p className="text-white text-lg font-light mt-10 max-w-prose mx-auto">
                <span className="font-extralight uppercase">Sund</span><span className="font-semibold uppercase">Grund</span> erbjuder installationer av krypgrundsavfuktare för dig som vill skydda ditt hus mot fuktproblem.</p>

                <p className="text-white text-lg font-light mt-8 max-w-prose mx-auto">Vår affärsidé är enkel: att leverera rätt lösning till ett konkurrenskraftigt pris utan att kompromissa med kvalitet eller service.</p>

                <p className="text-white text-lg font-light mt-8 max-w-prose mx-auto">Med många års erfarenhet i branschen ser våra certifierade fukttekniker till att varje uppdrag utförs noggrant, effektivt och med kundens långsiktiga trygghet i fokus.</p>

                <p className="text-white text-lg font-light mt-8 max-w-prose mx-auto"><span className="font-extralight uppercase">Sund</span><span className="font-semibold uppercase">Grund</span> är verksamma i hela södra och mellersta Sverige.</p>

                <p className="text-white text-lg font-light mt-8 max-w-prose mx-auto">Vi garanterar lång hållbarhet och högsta kvalitet med svensktillverkade maskiner från Corroventa.</p>

                {/* Bild */}
                <img
                    src="/corroventa-logo-primary-black.svg" // justera sökvägen efter din mappstruktur
                    alt="Krypgrundsavfuktare installerad"
                    className="mx-auto w-full max-w-xs mb-10"
                />

            </div>
        </section>

    );
}

export default Us;