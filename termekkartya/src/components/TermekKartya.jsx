import "./termekkartya.css"
import round from "./round.js";

export default function TermekKartya({akcio, keszlet, ertekeles,nev,ar}){

    const kerekitettErtek = Math.round(ertekeles);
    const csillagok = "★".repeat(kerekitettErtek) + "☆".repeat(5 - kerekitettErtek);
    if(keszlet===0){
        return(
            <>
            <main>
                <article className="cardelfogyott">
                    <h1 className="cim">{nev}</h1>
                    <button className="card-button:disabled">kosárba</button>
                    <p>elfogyott</p>
                </article>
            </main>
            </>
        )
    }
    if(keszlet<=5)
    {

        if(akcio>0){
            return(
                <>
                <main>
                    <article className="card">
                        <p className="akciovan"><s>{ar.toLocaleString('hu-HU')} Ft</s> <span className="piros">{round(ar,akcio).toLocaleString('hu-HU')} Ft</span> {csillagok}</p>
                        <h1 className="cim">{nev}</h1>
                        <p className="narancs">utolso {keszlet} db!</p>
                        <button >kosárba</button>
                    </article>
                </main>
                </>
            )
        }
        if(akcio===0){
            return(
                <>
                <main>
                    <article className="card">
                        <p><b>{ar.toLocaleString('hu-HU')} Ft</b> {csillagok}</p>
                        <h1 className="cim">{nev}</h1>
                        <p className="narancs">utolso {keszlet} db!</p>
                        <button >kosárba</button>
                    </article>
                </main>
                </>
            )
        }
    }
    if(keszlet>5){
        if(akcio>0){
            return(
                <>
                <main>
                    <article className="card">
                        <p className="akciovan"><s>{ar.toLocaleString('hu-HU')} Ft</s> <span className="piros">{round(ar,akcio).toLocaleString('hu-HU')} Ft</span> {csillagok}</p>
                        <h1 className="cim">{nev}</h1>
                        <p className="zod">raktaron</p>
                        <button >kosárba</button>
                    </article>
                </main>
                </>
            )
        }
        if(akcio===0){
            return(
                <>
                <main>
                    <article className="card">
                        <p><b>{ar.toLocaleString('hu-HU')} Ft</b> {csillagok}</p>
                        <h1 className="cim">{nev}</h1>
                        <p className="zod">raktaron</p>
                        <button >kosárba</button>
                    </article>
                </main>
                </>
            )
        }
    }
}