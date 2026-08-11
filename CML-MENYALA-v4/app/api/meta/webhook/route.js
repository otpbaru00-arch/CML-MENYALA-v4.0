export async function GET(req){

const url=new URL(req.url);

const token=url.searchParams.get("hub.verify_token");
const challenge=url.searchParams.get("hub.challenge");

if(token===process.env.WEBHOOK_VERIFY_TOKEN){
return new Response(challenge);
}

return new Response("Forbidden",{status:403});
}


export async function POST(req){

const body=await req.json();

console.log("META WEBHOOK",body);

return Response.json({
received:true
});

}
