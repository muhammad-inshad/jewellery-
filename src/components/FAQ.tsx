export default function FAQ() {
  return (
    <section id="faq" className="py-20 px-6 max-w-4xl mx-auto">
      <h2 className="text-4xl font-serif text-center mb-12">
        Frequently Asked Questions
      </h2>

      <div className="space-y-8">

        <div>
          <h3 className="font-semibold text-xl">
            Do you offer free shipping?
          </h3>

          <p className="mt-2 text-gray-600">
            Yes, we provide free shipping on all jewellery orders across India.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-xl">
            Is your jewellery certified?
          </h3>

          <p className="mt-2 text-gray-600">
            Yes, every diamond and gold jewellery item comes with certification.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-xl">
            Can I return my order?
          </h3>

          <p className="mt-2 text-gray-600">
            Yes. We offer an easy return policy within 7 days of delivery.
          </p>
        </div>

      </div>
    </section>
  );
}