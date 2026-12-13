
import StorylinesSection from "../components/StorylinesSection";

export default function Home() {
  return (
    <div className="home-content">

      <div className="intro-copy">

        <p className="section-eyebrow">
          WELCOME TO STRICTLY MURDER
        </p>

      </div>

      <div className="feature-list">

        <StorylinesSection
          eyebrow="01 / COMING SOON"
          title="Murder at the Manor Hotel"
          image=""
        >
          <p>
            The war may be over, but its ghosts still linger. Behind the
            grandeur of the Manor Hotel, old secrets refuse to stay buried.
            As guests gather beneath its elegant roof, the past threatens
            to catch up with the present.
          </p>
        </StorylinesSection>

        <StorylinesSection
          eyebrow="02 / HORTON MAGNA"
          title="Horton: Here's a Whodunnit"
          image="/images/02. Horton, Here's a Whodunnit.jpg"
          reverse
        >
          <p>
            In Horton Magna, even a friendly game of bingo can take a
            deadly turn. Behind the familiar faces and village gossip,
            secrets are waiting to be uncovered. Keep your eyes open,
            because everyone has something to hide and someone has a motive.
          </p>
        </StorylinesSection>

        <StorylinesSection
          eyebrow="03 / THE THEATRE"
          title="A Funny Thing Happened…"
          image="/images/03. A Funny Thing Happened.jpg"
        >
          <p>
            The stage is set, the performers are ready and the spotlight
            is shining. But behind the laughter and applause, something
            far more sinister is unfolding. When the curtain falls,
            the real performance begins.
          </p>
        </StorylinesSection>

        <StorylinesSection
          eyebrow="04 / ART & DECEPTION"
          title="The Sculpture Garden"
          image="/images/04. The Sculpture Garden.jpg"
          reverse
        >
          <p>
            A place created to celebrate beauty and creativity becomes
            the setting for something far more sinister. Beneath the
            sculptures and artistic displays lie hidden tensions,
            bitter rivalries and secrets that someone would kill to protect.
          </p>
        </StorylinesSection>

        <StorylinesSection
          eyebrow="05 / ANCIENT MYSTERIES"
          title="An Egyptian Enigma"
          image="/images/05. An Egyptian Enigma.jpg"
        >
          <p>
            Surrounded by priceless relics and the mysteries of ancient
            Egypt, not everything is as it first appears. While the
            treasures may be centuries old, human greed, jealousy and
            ambition are timeless. Can you uncover the truth buried
            beneath the secrets?
          </p>
        </StorylinesSection>

        <StorylinesSection
          eyebrow="06 / FAMILY SECRETS"
          title="Death in the Drawing Room"
          image="/images/06. Death in the Drawing Room.jpg"
          reverse
        >
          <p>
            Welcome to Astbury House, where family loyalty is tested
            and old grievances refuse to stay buried. Behind the
            respectable appearances lie tangled relationships,
            hidden resentments and dangerous secrets. In this family,
            trust may be the deadliest mistake of all.
          </p>
        </StorylinesSection>

        <StorylinesSection
          eyebrow="07 / GLAMOUR & DECEIT"
          title="Murder at Mystiques"
          image="/images/07. Murder at Mystiques.jpg"
        >
          <p>
            Step into the glamorous world of Mystiques, where appearances
            are everything and everyone has a secret. Beneath the sparkle
            and spectacle, rivalries simmer and ambitions collide.
            But when murder takes centre stage, can you see through
            the disguises?
          </p>
        </StorylinesSection>

        <StorylinesSection
          eyebrow="08 / DUTY & BETRAYAL"
          title="For Home and Country"
          image="/images/08. For Home and Country.jpg"
          reverse
        >
          <p>
            In a village united by patriotism and a shared sense of duty,
            loyalty is everything. Yet beneath the proud appearances
            and community spirit, suspicion begins to take hold.
            When tragedy strikes, old allegiances are questioned
            and nobody is above suspicion.
          </p>
        </StorylinesSection>

        <StorylinesSection
          eyebrow="09 / FICTION & REALITY"
          title="How to Write a Murder"
          image="/images/09. How to Write a Murder.jpg"
        >
          <p>
            Every writer knows that the best stories are built around
            believable characters and convincing motives. But what
            happens when the line between fiction and reality begins
            to disappear? When a story becomes dangerously real,
            the author may have written their own ending.
          </p>
        </StorylinesSection>

        <StorylinesSection
          eyebrow="10 / COMING SOON"
          title="Death à la Carte"
          image=""
          reverse
        >
          <p>
            At the prestigious Prix du Palais, the evening promises
            fine dining and impeccable service. But when the final
            course arrives, the evening takes a deadly turn.
            Behind the polished silver and elegant surroundings,
            someone has a taste for murder.
          </p>
        </StorylinesSection>

        <StorylinesSection
          eyebrow="11 / MUSIC & MURDER"
          title="Murder Most Musical"
          image="/images/11. Murder Most Musical.jpg"
        >
          <p>
            The music is playing, the performers are in tune and the
            atmosphere is electric. But beneath the melodies and
            harmonies, discord is brewing. Everyone has a part to play,
            every note may hold a clue, and one final performance
            could prove fatal.
          </p>
        </StorylinesSection>

        <StorylinesSection
          eyebrow="12 / COMING SOON"
          title="The Vale House Murder"
          image=""
          reverse
        >
          <p>
            A murder has taken place at Vale House, and nothing is
            quite as it seems. Behind closed doors, secrets are
            waiting to surface and everyone has a story to tell.
            But whose version of events can you really trust?
          </p>
        </StorylinesSection>

        <StorylinesSection
          eyebrow="13 / COMING SOON"
          title="Dead Water"
          image=""
        >
          <p>
            Beneath still waters, some legends refuse to die.
            As an unsettling mystery begins to surface, the truth
            proves far more dangerous than the stories people tell.
            Something lies beneath, and it may be better left undisturbed.
          </p>
        </StorylinesSection>

      </div>

    </div>
  );
}
