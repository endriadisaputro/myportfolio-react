import DataImage from "./data";
import { listTools, listProyek } from "./data";
function App() {
  return (
    <>
      {/* Hero */}
      <div className="hero grid md:grid-cols-2 pt-10 items-center xl:gap-0 gap-6 grid-cols-1">
        <div className="animate__animated animate__fadeInUp animate__delay-3s">
          <div className="flex items-center gap-3 mb-6 bg-zinc-800 w-fit p-4 rounded-2xl animate__animated animate__fadeInUp animate__delay-3s">
            <img
              src={DataImage.HeroImage}
              alt="Hero Image"
              loading="lazy"
              className="w-10 rounded-md"
            />
            <q>Beautiful code is born from perseverance</q>
          </div>
          <h1 className="text-5xl/tight font-bold mb-6">
            Hi, I'am Endri Adi Saputro
          </h1>
          <p className="text-base/loose mb-6 opacity-65">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus
            quo quas ea expedita veritatis reprehenderit, vitae nulla qui?
            Explicabo facilis officiis animi sint, dolorum natus placeat aliquid
            fugit quod nulla.
          </p>
          <div className="flex items-center gap-4">
            <a
              href=""
              className="bg-violet-700 p-3 rounded-2xl hover:bg-violet-600"
            >
              Download CV <i className="ri-arrow-down-circle-line ri-lg"></i>
            </a>
            <a
              href=""
              className="bg-zinc-700 p-3 rounded-2xl hover:bg-zinc-600"
            >
              Open Project <i className="ri-eye-line ri-lg"></i>
            </a>
          </div>
        </div>
        <img
          src={DataImage.HeroImage}
          alt="Hero Image"
          loading="lazy"
          className="w-[500px] md:ml-auto animate__animated animate__fadeInUp animate__delay-4s"
        />
      </div>
      {/* Hero */}

      {/* About */}
      <div className="about mt-32 py-10" id="about">
        <h1
          className="text-center text-4xl font-bold mb-4"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          About Me
        </h1>
        <div
          className="xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-zinc-800 rounded-lg"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          <p className="text-base/loose mb-10">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque quia
            ut eveniet ex esse reiciendis earum. Culpa rem, sunt totam deserunt
            enim tempore alias numquam doloribus iure sapiente at architecto
            earum cumque recusandae illum odit hic asperiores eius, facilis
            rerum. Assumenda debitis quam pariatur libero unde voluptate soluta
            commodi sed?
          </p>
          <div className="flex items-center justify-between">
            <img
              src={DataImage.HeroImage}
              alt="image"
              loading="lazy"
              className="w-12 rounded-md"
            />
            <div className="flex items-center gap-6">
              <div>
                <h1 className="text-4xl mb-1">
                  45<span className="text-violet-500">+</span>
                </h1>
                <p>Project</p>
              </div>
              <div>
                <h1 className="text-4xl mb-1">
                  4<span className="text-violet-500">Year</span>
                </h1>
                <p>Experience</p>
              </div>
            </div>
          </div>
        </div>
        <div className="tools mt-32">
          <h1
            className="text-4xl/snug font-bold mb-4"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            Tools
          </h1>
          <p
            className="xl:w-2/5 lg:w-2/4 md:w-2/3 sm:w-3/4 w-full text-base/loose opacity-50"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="300"
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde
            eligendi, illum ex autem provident corrupti.
          </p>
          <div className="tools-box mt-7 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
            {listTools.map((tool) => (
              <div
                className="flex items-center gap-2 p-3 border border-zinc-600 hover:bg-zinc-800 rounded-md"
                key={tool.id}
                data-aos="fade-up"
                data-aos-duration="1000"
                data-aos-delay={tool.dad}
              >
                <img
                  src={tool.gambar}
                  alt="Tool image"
                  loading="lazy"
                  className="w-14 bg-zinc-800 p-1 group-hover:bg-zinc-900"
                />
                <div>
                  <h4 className="font-bold">{tool.nama}</h4>
                  <p className="opacity-60">{tool.ket}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* About */}

      {/* Project */}
      <div className="project mt-32 py-10" id="project">
        <h1
          className="text-center text-4xl font-bold mb-2"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          Project
        </h1>
        <p
          className="text-base/loose text-center opacity-50"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="300"
        >
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi, aut?
        </p>
        <div className="project-box mt-14 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
          {listProyek.map((proyek) => (
            <div
              key={proyek.id}
              className="p-4 bg-zinc-800 rounded-md"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay={proyek.dad}
            >
              <img src={proyek.gambar} alt="Proyek gambar" loading="lazy" />
              <div>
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
                    href=""
                    className="bg-violet-700 p-3 rounded-lg block border border-zinc-600 hover:bg-violet-600"
                  >
                    Detail
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Project */}

      {/* Contact */}
      <div className="contact mt-32  sm:p-10 p-0" id="contact">
        <h1
          className="text-4xl mb-2 font-bold text-center"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          Contact
        </h1>
        <p
          className="text-base/loose text-center mb-10 opacity-50"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="300"
        >
          Lorem ipsum dolor sit amet.
        </p>
        <form
          action="https://formsubmit.co/endryady77@gmail.com"
          method="POST"
          className="bg-zinc-800 p-10 sm:w-fit w-full mx-auto rounded-md"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="400"
        >
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="font-semibold">Fullname</label>
              <input
                className="border border-zinc-600 p-2 rounded-md"
                type="text"
                name="nama"
                placeholder="Input yourname.."
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-semibold">Email</label>
              <input
                className="border border-zinc-600 p-2 rounded-md"
                type="email"
                name="email"
                required
                placeholder="Input your email.."
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-semibold" htmlFor="pesan">
                Message
              </label>
              <textarea
                className="border border-zinc-600 p-2 rounded-md"
                name="pesan"
                required
                id="pesan"
                placeholder="Input your message.."
                cols="45"
                rows="7"
              ></textarea>
            </div>
            <div className="text-center">
              <button
                type="submit"
                className="p-3 bg-violet-600 rounded-lg w-full cursor-pointer border border-zinc-600 hover:bg-violet-500"
              >
                Send Message
              </button>
            </div>
          </div>
        </form>
      </div>
      {/* Contact */}
    </>
  );
}

export default App;
