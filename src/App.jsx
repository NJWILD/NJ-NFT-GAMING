import React, { useEffect, useRef, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration (ms)
      once: true, // whether animation should happen only once
      offset: 100, // offset from the bottom before triggering
    });
    AOS.refresh();
  }, []);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);

  const carouselImages = [
    "https://framerusercontent.com/images/2pTn0VQMQSjKiAt1gwbBd5RoA4.png?width=1832&height=2625",
    "https://framerusercontent.com/images/rz1YWo8bT7mBgckKGBZdJwUOp5o.png?width=1083&height=1632",
    "https://framerusercontent.com/images/2pTn0VQMQSjKiAt1gwbBd5RoA4.png?width=1832&height=2625",
    "https://framerusercontent.com/images/rz1YWo8bT7mBgckKGBZdJwUOp5o.png?width=1083&height=1632",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % carouselImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrent(
      (prev) => (prev - 1 + carouselImages.length) % carouselImages.length
    );
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % carouselImages.length);
  };

  return (
    <>
      <main
        className="bg-linear-to-br from-[#2C035A] to-[#A78BFA]
"
      >
        <div className="relative w-full min-h-screen overflow-hidden">
          {/* Navbar */}
          <nav className="w-full flex items-center justify-between px-6 md:px-20 py-6  z-50 fixed top-0 left-0 bg-linear-to-br from-[#2C035A]/40 to-[#A78BFA]/40 backdrop-blur-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-full">
                <img
                  src="https://framerusercontent.com/images/rz1YWo8bT7mBgckKGBZdJwUOp5o.png?width=1083&height=1632"
                  alt=""
                  className="w-10 h-10 object-cover p-1"
                />
              </div>
              <h1 className="text-white text-2xl font-audiowide">Peng</h1>
            </div>

            <button
              onClick={() => setOpen(true)}
              className="text-white text-4xl focus:outline-none cursor-pointer"
            >
              ☰
            </button>
          </nav>

          {/* Slide Menu */}
          <div
            className={`fixed top-0 right-0 w-65 h-full bg-[#E68900] text-white p-6 transition-transform duration-300 z-50 flex flex-col gap-10  text-3xl ${
              open ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <button
              onClick={() => setOpen(false)}
              className="text-6xl self-end focus:outline-none cursor-pointer"
            >
              ×
            </button>

            <a
              href="#about"
              className="hover:opacity-70 transition font-orbitron font-bold"
            >
              About
            </a>
            <a
              href="#collection"
              className="hover:opacity-70 transition  font-orbitron font-bold"
            >
              Collection
            </a>
            <a
              href="#buy"
              className="hover:opacity-70 transition  font-orbitron font-bold"
            >
              Buy
            </a>
            <a
              href="#roadmap"
              className="hover:opacity-70 transition  font-orbitron font-bold"
            >
              Roadmap
            </a>
            <a
              href="#team"
              className="hover:opacity-70 transition  font-orbitron font-bold"
            >
              Team
            </a>
            <a
              href="#faq"
              className="hover:opacity-70 transition  font-orbitron font-bold"
            >
              FAQS
            </a>
          </div>

          {/* Hero Section */}
          <main className="relative w-full min-h-[80vh] flex items-center justify-center px-4 md:px-0 py-40 xl:py-15">
            <div className="absolute right-0 top-0 w-[60%] h-full bg-[#E68900] rounded-l-[50%]"></div>
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center max-w-7xl mx-auto">
              <div className="text-white" data-aos="fade-up">
                <h1 className="text-[2.2rem] md:text-8xl leading-tight font-orbitron font-bold">
                  New to Peng NFT Universe
                </h1>
                <p className="mt-9 text-[1.2rem] md:text-[2rem] opacity-80 max-w-xl font-exo2 text-wrap">
                  Create, collect, and adventure with our exclusive NFT
                  characters.
                </p>
                <br />
                <button className="cursor-pointer bg-linear-to-br from-[#E68900] to-[#FF2400] border border-[#E68900] px-10 py-5 font-audiowide rounded-full">
                  <a href="#about">EXPLORE NFTS</a>
                </button>
              </div>
              <div
                className="relative flex justify-center lg:justify-end"
                data-aos="slide-up"
              >
                <img
                  src="https://framerusercontent.com/images/2pTn0VQMQSjKiAt1gwbBd5RoA4.png?width=1832&height=2625"
                  alt="Penguin NFT"
                  className="w-[300px] md:w-[500px] relative z-10 drop-shadow-2xl max-w-full"
                />
              </div>
            </div>
          </main>
        </div>

        {/* About Section */}
        <section className="xl:h-280" id="about">
          <div className="flex justify-center flex-wrap text-white py-50 gap-10 md:gap-20  p-5">
            <div data-aos="zoom-in">
              <img
                src="https://framerusercontent.com/images/rz1YWo8bT7mBgckKGBZdJwUOp5o.png?width=1083&height=1632"
                alt=""
                className="w-[300px] md:w-[500px]"
              />
            </div>
            <div data-aos="fade-in">
              <h1 className="text-[2.2rem] md:text-7xl leading-tight font-orbitron font-bold">
                About Peng <br /> Gaming NFT
              </h1>
              <p className="mt-9 text-[1.2rem] md:text-[1.7rem] leading-10 opacity-80 max-w-xl font-orbitron text-wrap">
                Peng is all about giving gamers a new way to own, play, and
                trade unique gaming characters. Each Peng NFT is a one-of-a-kind
                collectible that unlocks special in-game abilities, rewards, and
                customizations to enhance your experience
              </p>
              <button className="cursor-pointer bg-linear-to-br from-[#E68900] to-[#FF2400] border border-[#E68900] px-13 py-5 font-audiowide rounded-full mt-9">
                <a href="https://discord.gg/reactiflux"> DISCORD</a>
              </button>
            </div>
          </div>
        </section>

        {/* Collection Section */}
        <section className="xl:h-200 " id="collection">
          <div
            className="text-white text-center lg:py-20 md:py-40 py-20 lg:p-0 md:p-5 p-4"
            data-aos="fade-up"
          >
            <h1 className="font-orbitron font-bold text-[2.2rem] md:text-7xl">
              Character Collection
            </h1>
            <p className="font-orbitron text-[1.2rem] md:text-[1.7rem] mt-5">
              These newly launched NFT characters are now available to grab.
            </p>
          </div>

          {/* === Simple Side-Preview Carousel === */}
          <div className="relative w-full max-w-5xl mx-auto">
            <div className="relative flex justify-center  overflow-hidden h-[450px] md:h-[470px]">
              {carouselImages.map((img, index) => {
                const isActive = index === current;
                const offset = index - current;

                let translateX = offset * 60;
                let scale = isActive ? 1 : 0.6;
                let opacity = isActive ? 1 : 0.5;
                let blur = isActive ? 0 : 4;

                return (
                  <img
                    key={index}
                    src={img}
                    alt={`slide-${index}`}
                    className="absolute rounded-xl shadow-xl transition-all duration-700"
                    style={{
                      transform: `translateX(${translateX}%) scale(${scale})`,
                      opacity: opacity,
                      filter: `blur(${blur}px)`,
                      zIndex: isActive ? 20 : 10,
                      width: isActive ? "320px" : "240px",
                    }}
                  />
                );
              })}
            </div>

            {/* Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-5 top-1/2 transform -translate-y-1/2 bg-white text-black px-4 py-2 rounded-full shadow-lg z-10"
            >
              ‹
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-5 top-1/2 transform -translate-y-1/2 bg-white text-black px-4 py-2 rounded-full shadow-lg z-10"
            >
              ›
            </button>
          </div>
        </section>

        {/**Buying Section */}

        <section className="xl:h-250 " id="buy">
          <div className="flex justify-around flex-wrap md:py-30 py-30 p-10 md:p-5 gap-20 xl:gap-0 lg:gap-0 md:gap-0">
            <div className=" flex-2" data-aos="fade-up">
              <h1 className="font-orbitron font-bold md:text-5xl text-[2.2rem] text-white">
                How To Buy
              </h1>
              <br />
              <p className="text-white font-orbitron md:text-3xl text-[1.2rem]">
                How you can own Peng yourself.
              </p>
              <div className="flex flex-wrap justify-around">
                <div className="bg-white/5 px-10 py-10 w-70 mt-9 rounded-2xl">
                  <div className=" bg-[#E68900] rounded-full w-20 p-3 ">
                    <img
                      src="https://framerusercontent.com/images/Pb2UI8Hvf222TF1gpe9RvRCslE.svg"
                      alt=""
                      className="w-20"
                    />
                  </div>
                  <br />
                  <p className="text-white font-orbitron text-2xl font-bold">
                    Connect Your Wallet
                  </p>
                </div>
                <div className="bg-white/5 px-10 py-10 w-70 mt-9 rounded-2xl">
                  <div className=" bg-[#E68900] rounded-full w-20 p-3 ">
                    <img
                      src="https://framerusercontent.com/images/wQIWC9R71X577GoaYZUJEc9j41A.svg?width=56&height=56"
                      alt=""
                      className="w-20"
                    />
                  </div>
                  <br />
                  <p className="text-white font-orbitron text-2xl font-bold">
                    Confirm Transaction
                  </p>
                </div>
                <div className="bg-white/5 px-10 py-10 w-70 mt-9 rounded-2xl">
                  <div className=" bg-[#E68900] rounded-full w-20 p-3 ">
                    <img
                      src="https://framerusercontent.com/images/vf1q2GTJneTYa5P4alrEaMvk.svg?width=55&height=56"
                      alt=""
                      className="w-20"
                    />
                  </div>
                  <br />
                  <p className="text-white font-orbitron text-2xl font-bold">
                    Purchase The Peng
                  </p>
                </div>
                <div className="bg-white/5 px-10 py-10 w-70 mt-9 rounded-2xl">
                  <div className=" bg-[#E68900] rounded-full w-20 p-3 ">
                    <img
                      src="https://framerusercontent.com/images/BAk6loUUNnrqOmPCrV5BfI9svS4.svg?width=56&height=56"
                      alt=""
                      className="w-20"
                    />
                  </div>
                  <br />
                  <p className="text-white font-orbitron text-2xl font-bold">
                    Verify Ownership
                  </p>
                </div>
              </div>
            </div>
            <div className="xl:flex-2" data-aos="slide-up">
              <div>
                <img
                  src="https://framerusercontent.com/images/kzrIQttxVR1bnXnE8gPvfpV7fs.png?width=1706&height=2284"
                  alt=""
                  className="w-full xl:h-250 lg:h-250 md:h-200  mt-15 xl:mt-0 lg:mt-10 md:mt-10"
                />
              </div>
            </div>
          </div>
        </section>

        {/**Community Section */}

        <section className="xl:h-160 " id="community">
          <div className="flex justify-evenly flex-wrap-reverse gap-20 py-30 md:p-0 p-5">
            <div data-aos="fade-up">
              <img
                src="https://framerusercontent.com/images/GF3y8KfNikXJmxyPqOZ2lVmc.png?width=1991&height=1918"
                alt=""
                className="w-full xl:h-140"
              />
            </div>
            <div data-aos="fade-up">
              <h1 className="text-white font-orbitron text-[2.8rem] font-bold">
                Join The <br />
                Community
              </h1>
              <br />
              <p className="text-white font-orbitron text-xl">
                Join the loveliest NFT gaming universe.
              </p>
              <br />
              <button className="font-orbitron font-bold rounded-full cursor-pointer bg-white px-13 py-5 hover:bg-[#E68900] hover:text-white duration-300 transition-all ease-in-out">
                <a href="https://twitter.com">TWITTER</a>
              </button>
              <button className="xl:ml-5 cursor-pointer bg-linear-to-br from-[#E68900] to-[#FF2400] border border-[#E68900] text-white px-13 py-5 font-orbitron font-bold rounded-full mt-9">
                <a href="https://discord.gg/reactiflux"> DISCORD</a>
              </button>
            </div>
          </div>
        </section>

        {/**Roadmap Section */}
        <section className="" id="roadmap">
          <div className="py-20 text-center">
            <h1 className="text-white font-orbitron text-[3rem] font-bold">
              Roadmap
            </h1>
            <br />
            <p className="text-white font-orbitron text-2xl">
              Unpredictable future plan
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-20">
            <div data-aos="fade-up">
              <img
                src="https://framerusercontent.com/images/c3Yr5rWUToxLwHqwMtGBOy9l5OE.png?width=1527&height=1307"
                alt=""
                className="w-full xl:h-90 rounded-3xl"
              />
            </div>
            <div
              className="bg-white/5 px-10 py-10 w-140 mt-9 rounded-2xl"
              data-aos="fade-up"
            >
              <h1 className="text-[#E68900] font-orbitron text-2xl font-bold">
                Phase 1
              </h1>
              <br />
              <h1 className="text-white font-orbitron text-3xl font-bold">
                Platform Launch
              </h1>
              <br />
              <p className="text-white font-orbitron text-2xl">
                Completed – Marketplace and NFT trading live.
              </p>
            </div>
            <div data-aos="fade-up">
              <img
                src="https://framerusercontent.com/images/ae7QrURE6ifaXJXFYWrh7Qel78.png?width=1018&height=872"
                alt=""
                className="w-full xl:h-90 rounded-3xl"
              />
            </div>
            <div
              className="bg-white/5 px-10 py-10 w-140 mt-9 rounded-2xl"
              data-aos="fade-up"
            >
              <h1 className="text-[#E68900] font-orbitron text-2xl font-bold">
                Phase 2
              </h1>
              <br />
              <h1 className="text-white font-orbitron text-3xl font-bold">
                Enhanced Gameplay
              </h1>
              <br />
              <p className="text-white font-orbitron text-2xl">
                In Progress – Expanding games, quests, and utility token.
              </p>
            </div>
            <div data-aos="fade-up">
              <img
                src="https://framerusercontent.com/images/5azO0cS6HVlTdHreNrDH4R4Z8HU.png?width=1527&height=1307"
                alt=""
                className="w-full xl:h-90 rounded-3xl"
              />
            </div>
            <div
              className="bg-white/5 px-10 py-10 w-140 mt-9 rounded-2xl"
              data-aos="fade-up"
            >
              <h1 className="text-[#E68900] font-orbitron text-2xl font-bold">
                Phase 3
              </h1>
              <br />
              <h1 className="text-white font-orbitron text-3xl font-bold">
                Community Governance
              </h1>
              <br />
              <p className="text-white font-orbitron text-2xl">
                Coming Soon – Community voting and user-generated NFTs.
              </p>
            </div>
            <div data-aos="fade-up">
              <img
                src="https://framerusercontent.com/images/Q4jLsjNwXm7Hi5NyxcqPmaTHCCk.png?width=1526&height=1307"
                alt=""
                className="w-full xl:h-90 rounded-3xl"
              />
            </div>
            <div
              className="bg-white/5 px-10 py-10 w-140 mt-9 rounded-2xl"
              data-aos="fade-up"
            >
              <h1 className="text-[#E68900] font-orbitron text-2xl font-bold">
                Phase 4
              </h1>
              <br />
              <h1 className="text-white font-orbitron text-3xl font-bold">
                Metaverse Expansion
              </h1>
              <br />
              <p className="text-white font-orbitron text-2xl">
                Planned – Metaverse integration and cross-game NFTs.
              </p>
            </div>
          </div>
        </section>

        {/**Team Section */}

        <section id="team">
          <div className="text-[4rem] font-orbitron font-bold text-center text-white py-30">
            <h1>Team</h1>
          </div>
          <div className="flex justify-around flex-wrap p-5 xl:gap-0 gap-20">
            <div>
              <div className="p-2 bg-[#1A1333]/30 rounded-2xl">
                <img
                  src="https://framerusercontent.com/images/tmrMy6wHRcJFAdaolc61diykrRQ.png?width=620&height=592"
                  alt=""
                  className="w-full xl:h-60 rounded-2xl"
                />
              </div>
              <br />
              <h1 className="text-[1.5rem] text-white font-bold font-orbitron text-center">
                Kathryn Murphy
              </h1>
              <p className="text-white/70 text-[1.3rem] font-orbitron text-center">
                Artist
              </p>
            </div>
            <div>
              <div className="p-2 bg-[#1A1333]/30 rounded-2xl">
                <img
                  src="https://framerusercontent.com/images/edMOkd4eVEO3nP94741AUKYpeyk.png?width=620&height=592"
                  alt=""
                  className="w-full xl:h-60 rounded-2xl"
                />
              </div>
              <br />
              <h1 className="text-[1.5rem] text-white font-bold font-orbitron text-center">
                Guy Hawkins
              </h1>
              <p className="text-white/70 text-[1.3rem] font-orbitron text-center">
                Artist
              </p>
            </div>
            <div>
              <div className="p-2 bg-[#1A1333]/30 rounded-2xl">
                <img
                  src="https://framerusercontent.com/images/0X0bgQAHasr6JYKJZNkVBEKjoh0.png?width=620&height=592"
                  alt=""
                  className="w-full xl:h-60 rounded-2xl"
                />
              </div>
              <br />
              <h1 className="text-[1.5rem] text-white font-bold font-orbitron text-center">
                Robert Fox
              </h1>
              <p className="text-white/70 text-[1.3rem] font-orbitron text-center">
                Artist
              </p>
            </div>
            <div>
              <div className="p-2 bg-[#1A1333]/30 rounded-2xl">
                <img
                  src="https://framerusercontent.com/images/mZ0d4gunWgEl1P8mnXeZgfwuyTk.png?width=621&height=592"
                  alt=""
                  className="w-full xl:h-60 rounded-2xl"
                />
              </div>
              <br />
              <h1 className="text-[1.5rem] text-white font-bold font-orbitron text-center">
                Albert Flores
              </h1>
              <p className="text-white/70 text-[1.3rem] font-orbitron text-center">
                Artist
              </p>
            </div>
          </div>
        </section>

        {/**FAQ Section */}

        <section className="" id="faq">
          <div className="flex flex-wrap justify-around py-30 gap-30 xl:gap-0 md:p-0 p-10">
            <div data-aos="fade-up">
              <h1 className="md:text-[3rem] text-[2.2rem] text-white font-bold font-orbitron ml-2">
                Frequently <br />
                asked questions
              </h1>
              <br />
              <br />
              <details className="bg-white/10 rounded-4xl xl:w-150 py-3 px-8">
                <summary className="text-white text-2xl font-bold font-orbitron">
                  What is the Peng Gaming Character NFT?
                </summary>
                <br />
                <p className="text-lg font-orbitron text-white/80">
                  A unique digital collectible that unlocks exclusive in-game
                  characters and perks
                </p>
              </details>
              <br />
              <details className="bg-white/10 rounded-4xl xl:w-150 py-6 px-8">
                <summary className="text-white text-2xl font-bold font-orbitron">
                  How do I use it?
                </summary>
                <br />
                <p className="text-xl font-orbitron text-white/80">
                  A unique digital collectible that unlocks exclusive in-game
                  characters and perks
                </p>
              </details>
              <br />
              <details className="bg-white/10 rounded-4xl xl:w-150 py-6 px-8">
                <summary className="text-white text-2xl font-bold font-orbitron">
                  How do I buy one?
                </summary>
                <br />
                <p className="text-xl font-orbitron text-white/80">
                  A unique digital collectible that unlocks exclusive in-game
                  characters and perks
                </p>
              </details>
              <br />
              <details className="bg-white/10 rounded-4xl xl:w-150 py-6 px-8">
                <summary className="text-white text-2xl font-bold font-orbitron">
                  Can I sell or trade it?
                </summary>
                <br />
                <p className="text-xl font-orbitron text-white/80">
                  A unique digital collectible that unlocks exclusive in-game
                  characters and perks
                </p>
              </details>
            </div>
            <div data-aos="fade-in">
              <img
                src="https://framerusercontent.com/images/v8iOVbBbC2F51EOB5hsIHzv2Ua8.png?scale-down-to=2048&width=1668&height=2074"
                alt=""
                className="w-full xl:h-140"
              />
            </div>
          </div>
        </section>

        {/**Newsletter Section */}
        <section className="">
          <div className="text-center py-30 md:p-0 p-5" data-aos="fade-up">
            <h1 className="md:text-[2.8rem] text-[2.2rem] text-white font-bold font-orbitron">
              Subscribe To Our <br />
              Newsletter
            </h1>
            <br />
            <p className="text-white font-orbitron md:text-3xl text-[1.2rem]">
              And never miss latest Updates!
            </p>
            <br />
            <br />
            <div className="flex flex-wrap justify-center gap-10">
              <input
                type="email"
                className="font-orbitron xl:w-180 h-20  w-full outline-[#E68900] bg-white/3 placeholder-amber-50 text-2xl px-10 text-white rounded-full"
                placeholder="Email Address"
                required
              />
              <button
                type="submit"
                className=" cursor-pointer bg-linear-to-br from-[#E68900] to-[#FF2400] border border-[#E68900] text-white px-13 py-5 font-orbitron font-bold rounded-full"
              >
                SUBSCRIBE
              </button>
            </div>
          </div>
        </section>
        {/**Footer */}

        <footer className="">
          <div>
            <img
              src="https://framerusercontent.com/images/OPumbSzxX17gecNm8nYoAk8IP7A.svg"
              alt=""
              className="w-full"
            />
          </div>
          <br />
          <br />
          <h1 className="text-2xl text-[#E68900] font-orbitron font-bold">
            PENG-{" "}
            <span className="text-2xl text-white font-orbitron font-bold">
              GAMING NFT
            </span>
          </h1>
        </footer>
      </main>
    </>
  );
}

export default App;
