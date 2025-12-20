import './AboutUs.css'
function AboutUs() {
  return (
    <div className="about-container">
      <section className="about-hero">
        <h1>About GreenCart</h1>
        <p>
          GreenCart is a simple product management demo that brings everyday
          groceries, fresh produce, and daily essentials together in one easy‑to‑use interface.
        </p>
      </section>

      <section className="about-section">
        <h2>Our Purpose</h2>
        <p>
          This application is built to showcase how products can be added, managed,
          and viewed in a clean and organized way. It focuses on a smooth user
          experience rather than complex features.
        </p>
      </section>

      <section className="about-section">
        <h2>What You Can Do</h2>
        <ul>
          <li>Add new products with essential details like name, price, quantity, and category.</li>
          <li>View all products in a simple inventory table with clear information.</li>
          <li>Delete items and refresh the list to keep the inventory up to date.</li>
        </ul>
      </section>

      <section className="about-section">
        <h2>For Demo & Learning</h2>
        <p>
          GreenCart is designed as a practice project to understand how frontend
          components, forms, tables, and basic CRUD operations work together in a
          modern web application.
        </p>
      </section>
    </div>
  );
}

export default AboutUs;
