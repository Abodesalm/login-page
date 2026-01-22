
import Link from "next/link";
import { getTranslations } from 'next-intl/server';
import Lang from "@/components/layout/Lang";


export default async function LoginPage() {

    const t_nav = await getTranslations('nav');
    const t_first = await getTranslations('first');
    const t_sec = await getTranslations('sec');


  return (
    <div
      className="min-h-screen bg-white relative overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[url('/bg-network.svg')] bg-repeat opacity-40" />

      {/* Header */}
      <header className="relative z-10 flex flex-row-reverse items-center justify-around py-4 border-b">
        <Lang />
        {/* <Link href={`/${t_nav("link")}`} className="flex items-center flex-row-reverse gap-2 text-sm text-black cursor-pointer">
          <span className="text-lg text-acent2">🌐</span>
          <span className="">{t_nav("lang")}</span>
        </Link> */}

        <div className="flex items-center gap-6">
          <img src="/icon.png" alt="UJ Vision" className="h-12 scale-150" />
{/*           <img src="/uj-logo-2.png" alt="University of Jeddah" className="h-10" />
 */}        </div>
      </header>

      {/* Main */}
      <main className="relative z-10 flex items-center justify-center py-20">
        <div className="grid grid-cols-1 gap-10 max-w-6xl w-full px-6">

{/* Right Card – University Login */}
          <div className=" p-10">
            <h2 className="text-3xl md:text-2xl font-bold text-acent mb-8 text-start">
              {t_first("title")}
            </h2>

            <div className="mb-6">
              <label className="block text-sm text-gray-700 mb-2 text-start">
                {t_first("inp1")}
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder={t_first("inp1")}
                  className="w-full border border-black rounded-md py-3 px-4 ps-12 focus:outline-none placeholder:text-start"
                />
                <span className="absolute top-1/2 -translate-y-1/2 start-4  text-acent2">
                  👤
                </span>
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-sm text-gray-700 mb-2 text-start">
                {t_first("inp2")}
              </label>
              <div className="relative">
                <input
                  type="password"
                  placeholder={t_first("inp2")}
                  className="w-full border border-black rounded-md py-3 px-4 ps-12 focus:outline-none placeholder:text-start "
                />
                <span className="absolute top-1/2 -translate-y-1/2 start-4 text-acent2">
                  🔒
                </span>
              </div>
            </div>

            <button className="w-full bg-acent2 hover:bg-acent text-white font-semibold py-3 rounded-md transition mb-4">
              {t_first("submit")}
            </button>

            <button className="border border-acent2 text-acent2 px-6 py-2 rounded-md text-sm hover:bg-blue-50 transition text-start">
              {t_first("foget")}
            </button>
          </div>
          
          {/* Left Card – National Access */}
          <div className="border-2 border-acent rounded-xl shadow-lg bg-white p-10 text-center">
            <h2 className="text-3xl md:text-2xl font-bold text-acent mb-6">
              {t_sec("title")}
            </h2>

            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              {t_sec("desk")}
            </p>

            <div className="flex justify-center mb-6">
              <img src="/a.png" alt="NIC" className="h-12" />
            </div>

            <div className="relative mb-5">
              <input
                type="text"
                placeholder={t_sec("inp1")}
                className="w-full border border-black rounded-lg py-3 px-4 ps-12 focus:outline-none"
              />
              <span className="absolute top-1/2 -translate-y-1/2 start-4 text-acent2">
                👤
              </span>
            </div>

            <button className="w-full bg-acent2 hover:bg-acent text-white font-semibold py-3 rounded-lg transition">
              {t_sec("submit")}
            </button>

            <div className="flex justify-center gap-3 mt-6">
              <img src="/appgallery.png" className="h-10" />
              <img src="/googleplay.png" className="h-10" />
              <img src="/appstore.png" className="h-10" />
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t mt-20 py-4 text-center text-sm md:text-[10px] bg-acent text-white">
        {t_nav('foot')}
      </footer>
    </div>
  );
}
