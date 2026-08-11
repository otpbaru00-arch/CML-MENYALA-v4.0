export async function POST(req){

const data=await req.json();

console.log("SAVE META ACCOUNT",data);

return Response.json({
success:true,
message:"Account saved"
});

}
