
export default function PublicEvents() {
  return (
    <div className="public-events-content">
      <div className="public-events-intro">
        <p className="section-eyebrow">UPCOMING PERFORMANCES</p>

        <h2>
          Find your next
          <br />
          <span>murder mystery.</span>
        </h2>

        <p>
          Browse our upcoming public events and find an evening
          of mystery, intrigue and entertainment.
        </p>
      </div>

      <div className="events-calendar">
        <div className="calendar-heading">
          <p className="section-eyebrow">EVENT CALENDAR</p>
          <h3>Upcoming Events</h3>
          <p>
            Explore our upcoming performances and see when
            we're available.
          </p>
        </div>

        <div className="outlook-calendar">
          <iframe
            src="https://outlook.com/owa/calendar/00000000-0000-0000-0000-000000000000/5a35ca56-6d09-44f5-9db4-531a36c3921c/cid-7D0177A67F916520/index.html"
            title="Strictly Murder Events Calendar"
            width="100%"
            height="650"
            frameBorder="0"
            scrolling="yes"
          />
        </div>

        <p className="calendar-note">
          Event dates and availability are subject to change.
          Please contact us if you have any questions.
        </p>
      </div>

      <div className="events-booking-note">
        <h3>Found an event?</h3>
        <p>
          Interested in attending one of our performances?
          Visit the venues website to book tickets.
        </p>
      </div>
    </div>
  );
}
