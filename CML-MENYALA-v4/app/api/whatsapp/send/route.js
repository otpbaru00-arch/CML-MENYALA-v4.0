export async function POST(req){

const body=await req.json();

console.log("SEND MESSAGE",body);

return Response.json({
success:true,
message:"WhatsApp API endpoint ready"
});

}
