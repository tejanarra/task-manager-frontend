const BenefitsSection = ({ benefits }: { benefits: any[] }) => (
  <section className="lp-benefits">
    <h2 className="text-center mb-4">Why Choose Us?</h2>

    <div className="lp-benefits-container">
      {benefits.map((benefit) => (
        <div key={benefit.title} className="lp-benefit text-center">
          <i className={benefit.icon || "bi bi-check-circle"}></i>
          <h4>{benefit.title}</h4>
          <p>{benefit.description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default BenefitsSection;
