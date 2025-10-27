const TestimonialsSection = ({ testimonials }: { testimonials: any[] }) => (
  <section className="lp-testimonials">
    <h2 className="text-center mb-4">What Our Users Say</h2>

    <div className="lp-testimonials-container">
      {testimonials.map((item, i) => (
        <div key={i} className="lp-testimonial">
          <p>"{item.quote}"</p>
        </div>
      ))}
    </div>
  </section>
);

export default TestimonialsSection;
