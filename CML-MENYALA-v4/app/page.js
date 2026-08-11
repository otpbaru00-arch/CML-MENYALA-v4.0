import Link from "next/link";

export default function Home(){
return <main style={{padding:40,fontFamily:"Arial"}}>
<h1>🔥 CML MENYALA</h1>
<h2>WhatsApp Business Automation Platform</h2>
<p>Meta WhatsApp API Management Dashboard</p>

<Link href="/account">
<button style={{padding:"15px 25px",background:"#16a34a",color:"white",border:0,borderRadius:10}}>
Masuk Dashboard WhatsApp
</button>
</Link>
</main>
}
