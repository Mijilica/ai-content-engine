import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>
      
      <h1>AI Content Engine</h1>

      <p>Generate viral content ideas in seconds.</p>

      <Link href="/generate">
        <button style={{
          marginTop: "20px",
          padding: "10px 20px",
          background: "black",
          color: "white",
          borderRadius: "8px"
        }}>
          Generate 3 Ideas
        </button>
      </Link>

    </main>
  );
}