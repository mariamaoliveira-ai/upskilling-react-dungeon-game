import HandSection from "./HandSection/HandSection";


export default function BlackjackTable() {
  return (
    <section>
      <HandSection playerTitle="Dealer" score={0} cards={[]} />
      <div>Beat the dealer. Stay at 21 or below.</div>
      <HandSection playerTitle="Your hand" score={0} cards={[{ suit: "spades", rank: "A" }]} />
      <p>Place your bet to begin</p>
    </section>

  );
}