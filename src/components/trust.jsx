import React from "react";

const Trust = () => {
      const color = "#212427"

  return (
    <div className="container py-5">
       <p data-aos="fade-up" data-aos-duration="1000" className="h1 text-center my-5" style={{ fontFamily: 'Sagrantino', color: color }}>Why Choose Our Fragrances</p>


      <div className="row g-4">
        <div className="col-6 col-md-3 px-2">
          <div className="choose-box text-center p-4 rounded-4 h-100">
            <i className="fa fa-magic mb-3" style={{ fontSize: 40, color: "#001f54" }}></i>
            <h5 className="fw-bold text-uppercase mb-3" style={{ color: "#001f54" }}>
              SIGNATURE SCENTS FOR EVERY MOOD
            </h5>
            <p className="text-secondary">
              From fresh citrus to deep oud and warm musks — find your perfect match.
            </p>
          </div>
        </div>

        <div className="col-6 col-md-3 px-2">
          <div className="choose-box text-center p-4 rounded-4 h-100">
            <i className="fa fa-diamond mb-3" style={{ fontSize: 40, color: "#001f54" }}></i>
            <h5 className="fw-bold text-uppercase mb-3" style={{ color: "#001f54" }}>
              LUXURY QUALITY, FAIR PRICES
            </h5>
            <p className="text-secondary">
              Premium blends without the premium markup. Enjoy bundles and seasonal offers.
            </p>
          </div>
        </div>

        <div className="col-6 col-md-3 px-2">
          <div className="choose-box text-center p-4 rounded-4 h-100">
            <i className="fa fa-truck mb-3" style={{ fontSize: 40, color: "#001f54" }}></i>
            <h5 className="fw-bold text-uppercase mb-3" style={{ color: "#001f54" }}>
              DELIVERY ALL OVER PAKISTAN
            </h5>
            <p className="text-secondary">
              Fast, safe delivery of your perfumes to every city and area in Pakistan.
            </p>
          </div>
        </div>

        <div className="col-6 col-md-3 px-2">
          <div className="choose-box text-center p-4 rounded-4 h-100">
            <i className="fa fa-leaf mb-3" style={{ fontSize: 40, color: "#001f54" }}></i>
            <h5 className="fw-bold text-uppercase mb-3" style={{ color: "#001f54" }}>
              PREMIUM OILS & LONGEVITY
            </h5>
            <p className="text-secondary">
              High‑quality fragrance oils for excellent projection, smooth dry‑down, and long wear.
            </p>
          </div>
        </div>
      </div>

      {/* Optional internal styles */}
      <style jsx>{`
        .choose-box {
          background: #f8f9fa;
          transition: all 0.3s ease;
        }
        .choose-box:hover {
          background: #eef1f5;
          transform: translateY(-5px);
        }
      `}</style>
    </div>
  );
};

export default Trust;
