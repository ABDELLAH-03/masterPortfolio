import React, { useState, useEffect } from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import Button from "../../components/button/Button";
import AddressImg from "./AddressImg";
import { Fade } from "react-reveal";
import emailjs from "@emailjs/browser";
import "./ContactComponent.css";
import { contactPageData } from "../../portfolio.js";

const ContactData = contactPageData.contactSection;
const errorStyle = { color: "#d32f2f", fontSize: "14px", margin: "0" };

const Contact = (props) => {
  const { theme, onToggle } = props;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [sendError, setSendError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    emailjs.init("k0mm4-z_vN1bFcBkE");
  }, []);

  const validate = () => {
    const e = {};
    if (!formData.name.trim()) e.name = "Le nom est obligatoire";
    if (!formData.email.trim()) e.email = "L’e-mail est obligatoire";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      e.email = "E-mail invalide";
    if (!formData.message.trim()) e.message = "Le message est obligatoire";
    else if (formData.message.length < 10)
      e.message = "Message trop court (10 caractères minimum)";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSendError("");
    setSubmitted(false);
    setIsSubmitting(true);

    try {
      // In v3, you don't need to pass the Public Key in the send method
      // because we called init() above.
      await emailjs.send("service_qdc0kwu", "template_05lx299", {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
      });
      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      console.error("EmailJS error:", error);
      setSendError(
        "Échec de l’envoi. Réessayez ou écrivez à abdellah.chahdi.03@gmail.com."
      );
    }
    setIsSubmitting(false);
  };

  const contactItems = [
    {
      label: "E-mail",
      value: "abdellah.chahdi.03@gmail.com",
      href: "mailto:abdellah.chahdi.03@gmail.com",
    },
    {
      label: "Téléphone",
      value: "+212 688 967 390",
      href: "tel:+212688967390",
    },
    { label: "Adresse", value: "Salé, Maroc", href: "#" },
  ];

  return (
    <div className="contact-main">
      <Header theme={theme} />
      <div className="basic-contact">
        <Fade bottom duration={1000} distance="40px">
          <div className="contact-heading-div">
            <div className="contact-heading-img-div">
              <img
                src={require(`../../assets/images/${ContactData["profile_image_path"]}`)}
                alt=""
              />
            </div>
            <div className="contact-heading-text-div">
              <h1
                className="contact-heading-text"
                style={{ color: theme.text }}
              >
                {ContactData["title"]}
              </h1>
              <p
                className="contact-header-detail-text subTitle"
                style={{ color: theme.secondaryText }}
              >
                {ContactData["description"]}
              </p>
              <SocialMedia theme={theme} />
              <div className="resume-btn-div">
                <Button text="Voir mon CV" href="/resume" theme={theme} />
              </div>
            </div>
          </div>
        </Fade>

        <Fade bottom duration={1000} distance="40px">
          <div className="address-heading-div">
            <div className="contact-heading-img-div">
              <AddressImg theme={theme} />
              <div className="contact-info-glass">
                {contactItems.map((c) => (
                  <a key={c.label} href={c.href} className="glass-item">
                    <div className="glass-icon">
                      {c.label === "E-mail" && "📧"}
                      {c.label === "Téléphone" && "📱"}
                      {c.label === "Adresse" && "📍"}
                    </div>
                    <div className="glass-text">
                      <div
                        className="glass-label"
                        style={{ color: theme.secondaryText }}
                      >
                        {c.label.toUpperCase()}
                      </div>
                      <div
                        className="glass-value"
                        style={{ color: theme.text }}
                      >
                        {c.value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <form onSubmit={handleSubmit} className="contact-form" noValidate>
                <h1
                  className="address-heading-text"
                  style={{ color: theme.text }}
                >
                  Envoyer un message
                </h1>

                {submitted && (
                  <p className="success-message">
                    ✓ Message envoyé avec succès !
                  </p>
                )}

                <input
                  type="text"
                  placeholder="Votre nom"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="contact-input"
                />
                {errors.name && (
                  <p role="alert" style={errorStyle}>
                    {errors.name}
                  </p>
                )}

                <input
                  type="email"
                  placeholder="Votre e-mail"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="contact-input"
                />
                {errors.email && (
                  <p role="alert" style={errorStyle}>
                    {errors.email}
                  </p>
                )}

                <textarea
                  placeholder="Écrivez votre message..."
                  rows="6"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="contact-input contact-textarea"
                />
                {errors.message && (
                  <p role="alert" style={errorStyle}>
                    {errors.message}
                  </p>
                )}

                {sendError && (
                  <p role="alert" style={errorStyle}>
                    {sendError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="send-btn"
                >
                  {isSubmitting ? "Envoi..." : "Envoyer"}
                </button>
              </form>
            </div>
          </div>
        </Fade>
      </div>
      <Footer theme={theme} onToggle={onToggle} />
      <TopButton theme={theme} />
    </div>
  );
};

export default Contact;
