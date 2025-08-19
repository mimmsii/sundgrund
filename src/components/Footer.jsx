function Footer() {

    return (
        <footer className="bg-sky-950/45 text-white py-6 px-4">
            <div className="max-w-4xl mx-auto space-y-4">
                    <p className="font-light text-center">
                        info@sundgrund.se
                    </p>
                    <div className="flex justify-center gap-6 text-sm font-light">
                        <a href="#" className="hover:underline uppercase">Våra tjänster</a>
                        <a href="/about" className="hover:underline uppercase">Om oss</a>
                        <a href="/contact" className="hover:underline uppercase">Kontakt</a>
                    </div>
                    <p className="uppercase tracking-widest text-sm text-center font-light">
                        &copy; {new Date().getFullYear()} SundGrund
                    </p>
            </div>
        </footer>

    );
}

export default Footer;