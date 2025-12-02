import DataImage from "./data";
import { listTools, listProyek } from "./data";

function App() {
  return (
    <>
      {/* ===========================
          Hero Section
      ============================ */}
    <div className="hero grid md:grid-cols-2 items-center pt-20 xl:gap-0 gap-10">
  {/* Left Text */}
  <div className="animate_animated animatefadeInUp animate_delay-3s">

    {/* Badge */}
    <div className="flex items-center gap-3 mb-6 bg-zinc-800/60 backdrop-blur-sm w-fit px-5 py-3 rounded-2xl border border-zinc-700">
      <img
        src={DataImage.HeroImage}
        alt="Hero Image"
        className="w-10 h-10 rounded-xl object-cover"
      />
      <span className="opacity-80 text-sm">Focused on clarity and usability</span>
    </div>

    {/* Title */}
    <h1 className="text-5xl/tight font-bold mb-6 leading-tight">
      Hi, I’m <span className="text-violet-400">Marshanda Simangunsong</span>
    </h1>

    {/* New Paragraph */}
    <p className="text-base leading-relaxed mb-8 opacity-70">
      I am an Information Technology diploma student with interests in web development,
      data analysis, and creative interface design. I enjoy creating clean and functional
      digital experiences while exploring data to uncover meaningful insights. My focus is
      on producing work that feels structured, clear, and visually consistent.
    </p>

    {/* Buttons */}
    <div className="flex items-center gap-4">
    <a
  href="/assets/Marshanda Kasih Simangunsong-resume.pdf"
  download="Marshanda-Kasimangunsong-CV.pdf"
  className="bg-violet-700 px-5 py-3 rounded-xl hover:bg-violet-600 transition-all border border-violet-500/40"
>
  Download CV <i className="ri-download-line ri-lg"></i>
</a>



      <a
        href="#proyek"
        className="bg-zinc-800 px-5 py-3 rounded-xl hover:bg-zinc-700 transition-all border border-zinc-700"
      >
        View Projects <i className="ri-arrow-down-line ri-lg"></i>
      </a>
    </div>
  </div>

  {/* Right Image */}
  <div className="flex justify-center md:justify-end">
    <img
      src={DataImage.HeroImage}
      alt="Hero Image"
      className="w-[450px] rounded-[20px] shadow-xl shadow-black/40 animate_animated animatefadeInUp animate_delay-4s"
      loading="lazy"
    />
  </div>
</div>



      {/* ===========================
          Tentang Section
      ============================ */}
     <div className="tentang mt-32 py-10" id="tentang">
  <div
    className="xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-zinc-800/60 backdrop-blur-md rounded-2xl shadow-lg border border-white/5"
    data-aos="fade-up"
    data-aos-duration="1000"
    data-aos-once="true"
  >
    {/* Mobile Image */}
    <img
      src={DataImage.HeroImage}
      alt="Image"
      className="w-14 rounded-xl mb-10 sm:hidden shadow-md"
      loading="lazy"
    />

    {/* ABOUT TEXT */}
    <p className="text-base leading-relaxed opacity-80 mb-10">
      I am an Information Technology diploma student who focuses on web development,
      data analysis, and interface design. I enjoy creating clean and structured digital
      experiences by turning ideas into functional and visually consistent layouts.
      I also like exploring data to find meaningful patterns that support better
      decision-making. Through every project, I aim to combine creativity, clarity,
      and technical understanding to produce work that is both useful and aesthetically pleasing.
    </p>

    {/* Statistics */}
    <div className="flex items-center justify-between">
      <img
        src={DataImage.HeroImage}
        alt="Image"
        className="w-14 rounded-xl sm:block hidden shadow-md"
        loading="lazy"
      />

      <div className="flex items-center gap-10">
        <div>
          <h1 className="text-4xl font-semibold mb-1">
            5<span className="text-violet-500">+</span>
          </h1>
          <p className="opacity-80">Completed Projects</p>
        </div>

        <div>
          <h1 className="text-4xl font-semibold mb-1">
            2<span className="text-violet-500">+</span>
          </h1>
          <p className="opacity-80">Years of Learning</p>
        </div>
      </div>
    </div>
  </div>
</div>

        {/* ===========================
            Tools Section
        ============================ */}
        <div className="tools mt-32">
          <h1
            className="text-4xl/snug font-bold mb-4"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-once="true"
          >
            Tools I Use
          </h1>

          <p
            className="xl:w-2/5 lg:w-2/4 md:w-2/3 sm:w-3/4 w-full text-base/loose opacity-50"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="300"
            data-aos-once="true"
          >
            Here are some of the tools I frequently work with.
          </p>

          <div className="tools-box mt-14 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
            {listTools.map((tool) => (
              <div
                key={tool.id}
                className="flex items-center gap-2 p-3 border border-zinc-600 rounded-md hover:bg-zinc-800 group"
                data-aos="fade-up"
                data-aos-duration="1000"
                data-aos-delay={tool.dad}
                data-aos-once="true"
              >
                <img
                  src={tool.gambar}
                  alt="Tools Image"
                  className="w-14 bg-zinc-800 p-1 group-hover:bg-zinc-900"
                  loading="lazy"
                />

                <div>
                  <h4 className="font-bold">{tool.nama}</h4>
                  <p className="opacity-50">{tool.ket}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      {/* ===========================
          Proyek Section
      ============================ */}
      <div className="proyek mt-32 py-10" id="proyek">
        <h1
          className="text-center text-4xl font-bold mb-2"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-once="true"
        >
          Proyek
        </h1>

        <p
          className="text-base/loose text-center opacity-50"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="300"
          data-aos-once="true"
        >
          Berikut ini beberapa proyek yang telah saya buat.
        </p>

        <div className="proyek-box mt-14 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
          {listProyek.map((proyek) => (
            <div
              key={proyek.id}
              className="p-4 bg-zinc-800 rounded-md border border-zinc-700"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay={proyek.dad}
              data-aos-once="true"
            >
              <img
                src={proyek.gambar}
                alt="Proyek Image"
                className="rounded-md"
              />

              <h1 className="text-2xl font-bold my-4">{proyek.nama}</h1>

              <p className="text-base/loose mb-4">{proyek.desk}</p>

              <div className="flex flex-wrap gap-2">
                {proyek.tools.map((tool, index) => (
                  <p
                    key={index}
                    className="py-1 px-3 border border-zinc-500 bg-zinc-600 rounded-md font-semibold"
                  >
                    {tool}
                  </p>
                ))}
              </div>

              <div className="mt-8 text-center">
              <a
  href={proyek.link}
  target="_blank"
  rel="noopener noreferrer"
  className="bg-violet-700 p-3 rounded-lg block border border-zinc-600 hover:bg-violet-600"
>
  View Project
</a>

              </div>
            </div>
          ))}
        </div>

        {/* ===========================
            Kontak Section
        ============================ */}
        <div className="kontak mt-32 sm:p-10 p-0" id="kontak">
          <h1
            className="text-4xl mb-2 font-bold text-center"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-once="true"
          >
            Kontak
          </h1>

          <p
            className="text-base/loose text-center mb-10 opacity-50"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="300"
            data-aos-once="true"
          >
            Mari terhubung dengan saya.
          </p>

          <form
            action="https://formsubmit.co/marshanda.ksh@gmail.com"
            method="POST"
            className="bg-zinc-800 p-10 sm:w-fit w-full mx-auto rounded-md"
            autoComplete="off"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="500"
            data-aos-once="true"
          >
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label className="font-semibold">Nama Lengkap</label>
                <input
                  type="text"
                  name="nama"
                  placeholder="Masukkan Nama..."
                  className="border border-zinc-500 p-2 rounded-md"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-semibold">Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Masukkan Email..."
                  className="border border-zinc-500 p-2 rounded-md"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-semibold">Pesan</label>
                <textarea
                  name="pesan"
                  cols="45"
                  rows="7"
                  placeholder="Pesan..."
                  className="border border-zinc-500 p-2 rounded-md"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-violet-700 p-3 rounded-lg w-full border border-zinc-600 hover:bg-violet-600"
              >
                Kirim Pesan
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default App;