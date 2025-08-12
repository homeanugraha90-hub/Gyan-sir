import { MapPin, Mail, Phone } from "lucide-react";

export default function Contacts() {
  return (
    <div className="bg-white text-gray-800 pt-20">
      {/* Contact Hero Section */}
      <section className="bg-[#f8f5f2] py-32 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <div className="flex justify-center mb-4">
            <span className="text-4xl">🍃</span>
          </div>
          <h2 className="text-4xl font-semibold mb-2">Contact us</h2>
          <p className="text-lg text-gray-500">
            We would love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Info and Form */}
      <section className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Side: Info */}
        <div className="space-y-8">
          <div>
            <h3 className="text-sm uppercase tracking-wider text-[#d9776a]">
              Get in touch
            </h3>
            <h2 className="text-3xl font-semibold mt-2">Let’s start talk</h2>
            <p className="mt-4 text-gray-600">
              Mollis enim porttitor auctor hendrerit fermentum neque turpis
              placerat sapien diam montes.
            </p>
          </div>

          {/* Locations */}
          <div className="flex items-start space-x-4">
            <MapPin className="text-[#d9776a]" size={28} />
            <div>
              <h4 className="font-medium text-lg">Locations</h4>
              <p className="text-gray-600">
                Jalan Cempaka Wangi No 22
                <br /> Jakarta - Indonesia
              </p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start space-x-4">
            <Mail className="text-[#d9776a]" size={28} />
            <div>
              <h4 className="font-medium text-lg">Email us</h4>
              <p className="text-gray-600">
                support@yourdomain.tld
                <br />
                hello@yourdomain.tld
              </p>
            </div>
          </div>

          {/* Call */}
          <div className="flex items-start space-x-4">
            <Phone className="text-[#d9776a]" size={28} />
            <div>
              <h4 className="font-medium text-lg">Call us</h4>
              <p className="text-gray-600">
                +6221.2002.2012
                <br />
                +6221.2002.2013 (Fax)
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="bg-white shadow-xl p-8 rounded-lg">
          <h3 className="text-2xl font-semibold mb-4">Send us a message</h3>
          <p className="text-gray-600 mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
            tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
          </p>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Name"
              className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#d9776a]"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#d9776a]"
            />
            <textarea
              placeholder="Message"
              rows={5}
              className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#d9776a]"
            ></textarea>
            <button
              type="submit"
              className="bg-[#a44d25] text-white px-6 py-3 rounded-md hover:bg-[#98602c] transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Map Section */}
      <section className="w-full h-[400px]">
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19841.878967846394!2d-0.121889!3d51.503324!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604b3b8a1d4c3%3A0xe3c68b229b0e7a9e!2sLondon%20Eye!5e0!3m2!1sen!2suk!4v1693664872723!5m2!1sen!2suk"
          width="100%"
          height="100%"
          allowFullScreen=""
          loading="lazy"
          className="border-0"
        ></iframe>
      </section>
    </div>
  );
}
