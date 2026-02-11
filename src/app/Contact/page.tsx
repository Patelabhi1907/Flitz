"use client";

import ContactComponent from "../../components/Contact-components/ContactComponent";
import ContactInfo from "../../components/Contact-components/ContactInfo";

const Contactpage = () => {
    return (
        <main className="min-h-screen bg-white mb-6 sm:mb-8 md:mb-10">
            <section className="max-w-7xl mx-auto my-6 sm:my-8 md:my-10 px-4 sm:px-6 md:px-12 py-10 sm:py-14 md:py-16 lg:py-20">
                <div className="flex flex-col gap-6 sm:gap-8 md:gap-10 items-center">

                    <div className="space-y-6 sm:space-y-8 md:space-y-10">
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-9xl font-[560] text-[#141414] leading-none tracking-tight">
                            Contact Us
                        </h1>

                        <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-[27px] text-[#494252] font-extralight leading-relaxed">
                            Understand the various reasons behind these retractions,
                            from personal conviction to external pressures,and
                            discover the profound implications they can have on
                            individuals, justice, and public perception
                        </p>
                    </div>
                </div>
            </section>
            <ContactComponent />
            <ContactInfo />
        </main>
    )
}

export default Contactpage;