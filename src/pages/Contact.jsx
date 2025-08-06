import React from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";
import bg from "../assets/images/bg.jpg";
import contact from "../assets/images/contact.png";

const Contact = () => {
  return (
    <div>
      <img
        src={contact}
        alt="Contact Page Banner"
        className="w-full h-auto object-cover"
      />

      <section className="bg-white py-16 px-4 border-radius">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row relative overflow-hidden shadow-xl rounded-lg">
          <div className="bg-[#a33005] text-white md:w-1/2 p-10 flex flex-col justify-between relative z-10">
            <div>
              <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
              
              <div className="space-y-4 mb-8">
                <div>
                  <h3 className="text-xl font-semibold mb-1">📞 Contact Information</h3>
                  <p className="text-white text-sm">
                    For immediate assistance, call us at <strong>+91 9876543210</strong> or email <strong>info@moradabadbulls.in</strong>. Our support team is available 24/7 for urgent matters.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-1">🏢 Headquarters</h3>
                  <p className="text-white text-sm">
                    <strong>Moradabad Bulls Central Office</strong><br />
                    123 Stadium Road, Moradabad<br />
                    Uttar Pradesh 244001<br />
                    Office Hours: Mon-Fri, 9:00 AM - 5:00 PM
                  </p>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-1">⚽ Training Facilities</h3>
                  <p className="text-white text-sm">
                    <strong>Primary Venue:</strong> Moradabad Sports Complex<br />
                    <strong>Secondary Venue:</strong> Bulls Arena (City Center)<br />
                    Training schedules vary by season - contact us for current timings.
                  </p>
                </div>
              </div>

              <p className="text-white text-sm leading-relaxed mb-8">
                We welcome connections from fans, potential sponsors, media partners, and aspiring players. Whether you have questions about tickets, partnerships, or player trials, our dedicated team is ready to assist you.
                <br /><br />
                <strong>Your voice matters to us!</strong> Share your feedback, suggestions, or simply your enthusiasm for the Bulls. We typically respond to all inquiries within 24-48 hours during business days.
              </p>
            </div>

            
            <div className="flex space-x-4 text-xl">
              <a href="#" className="hover:text-gray-300"><i className="fab fa-facebook-f" /></a>
              <a href="#" className="hover:text-gray-300"><i className="fab fa-instagram" /></a>
              <a href="#" className="hover:text-gray-300"><i className="fab fa-x-twitter" /></a>
              <a href="#" className="hover:text-gray-300"><i className="fab fa-youtube" /></a>
            </div>
          </div>

          <div
            className="md:w-1/2 p-6 md:p-10 bg-cover bg-center relative"
            style={{ backgroundImage: `url(${bg})` }}
          >
            <div className="absolute inset-0 bg-black/40 rounded-r-lg z-0" />
            <form className="relative z-10 bg-white/90 backdrop-blur-lg p-8 rounded-lg space-y-5">
              <h3 className="text-3xl font-bold text-[#a33005] mb-4">Send a Message</h3>

              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <label className="block text-gray-700 font-medium mb-1">First Name</label>
                  <input type="text" placeholder="First Name" className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#a33005]" />
                </div>
                <div className="flex-1">
                  <label className="block text-gray-700 font-medium mb-1">Last Name</label>
                  <input type="text" placeholder="Last Name" className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#a33005]" />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-1">Email</label>
                <input type="email" placeholder="you@example.com" className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#a33005]" />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-1">Phone Number</label>
                <input type="tel" placeholder="+91 9876543210" className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#a33005]" />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-1">Message</label>
                <textarea rows="4" placeholder="Your message..." className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#a33005]" />
              </div>

              <button type="submit" className="bg-[#a33005] text-white px-6 py-2 rounded hover:bg-[#c74007] transition">
                Send
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="mt-1 px-4 md:px-0">
        <div className="max-w-6xl mx-auto overflow-hidden rounded-lg shadow-lg">
          <iframe
            title="Moradabad Bulls Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.6081417562314!2d78.7702640749766!3d28.61127988434405!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ab52ceeb924cb%3A0x80e3d86e129845b2!2sMoradabad%2C%20Uttar%20Pradesh%2C%20India!5e0!3m2!1sen!2sin!4v1694086013545!5m2!1sen!2sin"
            width="100%"
            height="300"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full border-0"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default Contact;