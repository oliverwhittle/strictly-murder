
export default function Contact() {
  return (
    <div className="contact-content">
      <div className="contact-intro">
        <p className="section-eyebrow">GET IN TOUCH</p>
        <h2>Have a question?</h2>
        <p>
          Whether you're interested in booking us for an event
          or would like to find out more, we'd love to hear from you.
        </p>
      </div>

      <div className="contact-options">
        <div className="contact-option">
          <p className="section-eyebrow">EMAIL US</p>
          <h3>Let's start a conversation.</h3>
          <a href="mailto:strictlymurder1@outlook.com">
            strictlymurder1@outlook.com
          </a>
        </div>

        <div className="contact-option">
          <p className="section-eyebrow">BOOK YOUR EXPERIENCE</p>
          <h3>Your next mystery awaits.</h3>
          <a
            href="#"
            className="ticket-button"
            target="_blank"
            rel="noreferrer"
          >
            Find Tickets
          </a>
        </div>
      </div>
    </div>
  );
}
