'use client';

import {useState} from "react";

export default function Account(){

const [status,setStatus]=useState("Belum Connected");

async function testMessage(){

await fetch("/api/whatsapp/send",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
phone:"628xxxx",
template:"hello_world"
})
});

alert("Request dikirim");

}

return <main style={{padding:40,fontFamily:"Arial"}}>

<h1>🔥 WhatsApp Account</h1>

<div style={{
background:"#f5f5f5",
padding:30,
borderRadius:15
}}>

<h2>🟢 {status}</h2>

<p>Business: CML MENYALA</p>
<p>WABA ID: -</p>
<p>Phone Number ID: -</p>
<p>Quality Rating: -</p>

<button onClick={testMessage}
style={{
padding:"12px 20px",
background:"#1877f2",
color:"white",
border:0,
borderRadius:8
}}>
Send Test Message
</button>

</div>

</main>
}
