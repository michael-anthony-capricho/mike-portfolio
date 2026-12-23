import { useState } from "react";
import { Button, Container, Form } from "react-bootstrap";
import { ArrowUpRight } from "react-bootstrap-icons";
import Swal from "sweetalert2";
import "../css/ContactMe.css";

function ContactMe() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", "9c6b5fd9-3d61-423f-b128-1393818b1ae1");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(Object.fromEntries(formData)),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Please try again in a moment.");
      }

      await Swal.fire({
        title: "Message sent",
        text: "Thanks for reaching out. I'll get back to you soon.",
        icon: "success",
      });
      form.reset();
    } catch (error) {
      await Swal.fire({
        title: "Couldn't send your message",
        text: error instanceof Error ? error.message : "Please try again in a moment.",
        icon: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact-me" id="contact-me">
      <Container>
        <div className="contact-heading">
          <span>Say hello</span>
          <h1>Let’s work together</h1>
          <p>Have a project in mind or want to talk about an opportunity? Send me a message.</p>
        </div>

        <div className="contact-panel">
          <div className="contact-intro">
            <div className="contact-monogram" aria-hidden="true">M</div>
            <h2>Have something in mind?</h2>
            <p>
              I’m always open to discussing software projects, collaboration, and new opportunities.
            </p>
            <div className="contact-availability">
              <span aria-hidden="true" />
              Available for opportunities
            </div>
          </div>

          <Form className="contact-form" onSubmit={onSubmit}>
            <Form.Group controlId="contact-name">
              <Form.Label>Name</Form.Label>
              <Form.Control name="name" type="text" placeholder="Your name" autoComplete="name" required />
            </Form.Group>
            <Form.Group controlId="contact-email">
              <Form.Label>Email</Form.Label>
              <Form.Control name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
            </Form.Group>
            <Form.Group controlId="contact-message">
              <Form.Label>Message</Form.Label>
              <Form.Control
                as="textarea"
                name="message"
                placeholder="Tell me a little about what you have in mind..."
                rows={5}
                required
              />
            </Form.Group>
            <Button className="contact-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Send message"}
              {!isSubmitting && <ArrowUpRight aria-hidden="true" />}
            </Button>
          </Form>
        </div>
      </Container>
    </section>
  );
}

export default ContactMe;
