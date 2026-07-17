import ReactMarkdown from "react-markdown";

export default function ClaudeRecipe(props) {
  return (
    <section className="recipe-card">
      <h1>🍽️ Chef Rajul's Recipe</h1>
      <br />
      <div className="recipe-content">
        <ReactMarkdown>{props.recipe}</ReactMarkdown>
      </div>
    </section>
  );
}
