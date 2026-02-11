"use client";

import Blogs from "../../components/Home/Blogs";

const blogspage = () => {
    return (
        <main className="min-h-screen bg-white p-4 sm:p-6 md:p-8 lg:p-10 m-4 sm:m-6 md:m-8 lg:m-10">
            <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-10 sm:py-14 md:py-16 lg:py-20">
                <div className="flex flex-col gap-6 sm:gap-8 md:gap-10 items-center">

                    <div className="space-y-6 sm:space-y-8 md:space-y-10">
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-9xl font-bold text-[#141414] leading-none tracking-tight">
                            Our Blogs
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
            <Blogs/>
        </main>
    )
}

export default blogspage;