const Footer = () => {
  return (
    <div className="mt-32 mb-5 border-t-1 py-2 flex md:flex-row flex-col gap-6 md:gap-0 justify-between items-center">
      <h1 className="text-2xl font-bold">Portfolio</h1>
      <div className="flex gap-7">
        <a href="#home">Beranda</a>
        <a href="#about">About Me</a>
        <a href="#project">Project</a>
      </div>
      <div className="flex items-center gap-3">
        <a href="">
          <i className="ri-github-fill ri-2xl"></i>
        </a>
        <a href="">
          <i className="ri-instagram-fill ri-2xl"></i>
        </a>
        <a href="">
          <i className="ri-linkedin-fill ri-2xl"></i>
        </a>
      </div>
    </div>
  );
};

export default Footer;
