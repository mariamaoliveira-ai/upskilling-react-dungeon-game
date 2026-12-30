export default function PlayerOptions(options: { label: string[] }) {
  return (
    <>
      {options.label.map((label, index) => (
        <button key={index}>{label}</button>
      ))}
    </>
  );
}