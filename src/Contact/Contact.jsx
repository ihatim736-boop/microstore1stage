import React, { useState } from 'react';
import { fs } from '../Config';
import { toast } from 'react-toastify';
import './Contact.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await fs.collection("contacts").add({
        name: form.name,
        email: form.email,
        message: form.message,
        createdAt: new Date()
      });

      toast.success("Message sent successfully 🎉");
      setForm({ name: '', email: '', message: '' });

    } catch (err) {
      toast.error("Something went wrong ❌");
    }

    setLoading(false);
  };
  return (
    <section className="contact-section">
      <div className="overlay"></div>
      <div className="contact-container">
        <h1 className="title">Contact Us</h1>
          <p className="text-center mb-4">
          Have a question? We’re here to help!
        </p>
        
        <div className="glass-card">
          <form onSubmit={handleSubmit}>
            <div className="input-box">
              <i className="bi bi-person"></i>
              <input type="text" name="name"  placeholder="Your Name"    value={form.name} onChange={handleChange}  required/>
           </div>

           <div className="input-box">
              <i className="bi bi-envelope"></i>
              <input  type="email"   name="email"   placeholder="Your Email" value={form.email} onChange={handleChange} require/>
            </div>

            <div className="input-box textarea">
              <i className="bi bi-chat-dots"></i>
              <textare name="message"  placeholder="Your Message" value={form.message} onChange={handleChange} rows="5" required/>
            </div>
            
            <button className="send-btn" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
            </button>
            </form>
        </div>
      </div>
    </section>
  );
};
export default Contact;