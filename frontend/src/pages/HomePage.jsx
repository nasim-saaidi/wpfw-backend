import selfPhoto from "../assets/self.jpeg";

export default function HomePage() {
    return (
        <section aria-label="Home" className="grid items-center gap-12 md:grid-cols-2">
            <div>
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-green-400">Mijn naam is</p>
                <h1 className="mb-6 text-4xl font-black tracking-tight text-white sm:text-5xl">Nasim Saaïdi.</h1>

                <div className="mb-8 space-y-2 text-lg leading-relaxed text-slate-400">
                    <p className="font-bold text-white">Ik ben 21 jaar oud</p>
                    <p className="font-bold text-white">Ik studeer momenteel op het hbo, ik kwam van het mbo</p>
                    <p>
                        Ik ben gespecialiseerd in <strong className="text-white">webdesign</strong>, ik heb kennis in{" "}
                        <strong className="text-white">html</strong>, <strong className="text-white">javascript</strong>,{" "}
                        <strong className="text-white">css</strong> <strong className="text-white">java</strong>,{" "}
                        <strong className="text-white">php</strong>, <strong className="text-white">bootstrap</strong>,{" "}
                        <strong className="text-white">vue</strong> en <strong className="text-white">python</strong>
                    </p>
                </div>

                <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-7 text-sm leading-relaxed text-slate-400">
                    <p>Hey, mijn naam is nasim, ik ben 21</p>
                    <p>Mijn hobbies zijn lezen, gamen, films kijken en sporten.</p>
                    <p>Ik heb een kat.</p>
                    <p>
                        Ik ben vanaf het mbo naar het hbo gekomen, ik studeerde in het mbo op het roc-mondriaan, waar ik
                        software engineering studeerde.
                    </p>
                    <p>Ik studeerde talen zoals html, css, javascript en php, ook waren we bezig met databases.</p>
                    <p>Uiteindelijk heb ik mijn examen in php gedaan, waar ik bezig was met databases.</p>
                    <p>In deze portfolio zie je meer over mij.</p>
                </div>
            </div>

            <img
                src={selfPhoto}
                alt="foto van zelf"
                className="mx-auto max-h-[500px] rounded-2xl border border-white/10"
            />
        </section>
    );
}
