import Header from "../Header";

export default function HeaderExample() {
  return <Header onAddItem={() => console.log("Add item clicked")} />;
}
