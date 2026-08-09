// Renders a schema.org object as a JSON-LD <script> tag.
// JSON.stringify output is escaped to prevent breaking out of the script context.
export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
