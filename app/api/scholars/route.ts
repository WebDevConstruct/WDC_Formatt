
// app/api/scholars/route.ts
import { auth, currentUser } from "@clerk/nextjs/server";
import { createHash, randomBytes } from "crypto";
import { db } from "@/lib/prisma";
import { ageCategory, LEGAL_VERSION } from "@/lib/age";

const LEVELS = ["L100","L200","L300","L400","L500","L600","POSTGRADUATE"];

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "unauthenticated" }, { status: 401 });
  const body = await req.json();
  const dob = new Date(body.dateOfBirth);
  if (isNaN(+dob) || !LEVELS.includes(body.level) || !body.department)
    return Response.json({ error: "invalid" }, { status: 400 });

  const cat = ageCategory(dob);
  if (cat === "BLOCKED") return Response.json({ error: "under_age" }, { status: 403 });
  if (!body.consents?.terms || !body.consents?.privacy)
    return Response.json({ error: "consent_required" }, { status: 400 });
  if (cat === "MINOR" && !body.guardianEmail)
    return Response.json({ error: "guardian_required" }, { status: 400 });

  const cu = await currentUser();
  const email = cu?.emailAddresses[0]?.emailAddress ?? "";
  const username = cu?.username ?? "";
  const session = await db.academicSession.findFirst({ where: { isCurrent: true } });
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "";
  const ipHash = createHash("sha256").update(ip).digest("hex");
  const ua = req.headers.get("user-agent") ?? undefined;
  const token = randomBytes(32).toString("hex");

  await db.$transaction([
db.user.upsert({
      where: { clerkId: userId },
      update: {},
      create: { clerkId: userId,
         email, username, 
         department: body.department,
        level: body.level, levelSessionId: session?.id, levelConfirmedAt: new Date(),
        dateOfBirth: dob, ageCategory: cat, guardianRequired: cat === "MINOR" },
    }),
    db.consentRecord.createMany({ data: ["TERMS","PRIVACY"].map(d => ({
      userId, document: d as any, version: LEGAL_VERSION, accepted: true, ipHash, userAgent: ua })) }),
    ...(cat === "MINOR" ? [db.guardianConsent.create({ data: {
      userId, guardianEmail: body.guardianEmail,
      tokenHash: createHash("sha256").update(token).digest("hex") } })] : []),
  ]);
  // TODO: email `token` link to guardian; minors blocked from generation until status = GRANTED
  return Response.json({ ok: true, guardianPending: cat === "MINOR" });
}



// import { db } from "@/lib/prisma";
// import { auth } from "@clerk/nextjs/server";
// import { currentUser } from "@clerk/nextjs/server";

//  export async function POST(req : Request){
//    // const {department} = req
//    const body = await req.json()
//    const {department} = body;
//    const ClerkUser = await currentUser()
//     const {userId} = await auth();
//     const username = ClerkUser?.username;
//     const email = ClerkUser?.emailAddresses[0]?.emailAddress
    

//     try {
//         if(userId){
//     await db.user?.create({
//       data : {
//       clerkId : userId|| "",
//       email : email || "",
//       username : username || "",
//       university : "UNILAG",
//       department : department,
//       planTier : "free",
//       expiresAt : new Date(),
//       createdAt : new Date(),
//       generationsUsed : 0,
//       isWaitlisted : true
//  }
//      })
//       }
//     if(!userId){
//         return new Response(JSON.stringify({error : "User obj unavailable", message : "User authentication failed"}
//         ), {status : 404, headers : {"Content-Type" : "application/json"} })
//     }else{
//         return new Response(JSON.stringify({
//             success : true, message : "User Created Successfully"
//         }), {status : 200, headers : {"Content-Type" : "application/json"}})
//     }
    

//     }catch(error){
//    return new Response(JSON.stringify({error : "Internal Server error", message : "Try again some other time"}), {
//     status : 500, headers : {"Content-Type" : "application/json" }
//    })
//     }
//  }

//  export async function GET(){
//    const {userId} = await auth();

//    if(!userId){
//     return new Response(JSON.stringify({error : "user authenntication error", 
//         message : "userId unknown"
//     }), {status : 404, headers :{ "Content-Type" : "application/json"}})
//    }
//    try{
// const response = await db.user.findUnique({
//     where : {
//         clerkId : userId || "",
//     }, include :{
//         generations : {
//             orderBy : {createdAt : "desc"},
//             take : 2
//         }
//     }
// })
// if(response?.clerkId === userId){
// return new Response(JSON.stringify({success : true, message : "User exists in the database"}), {
//     status : 200, headers : {"Content-Type" : "application/json"}
// })
// }else if(response?.clerkId !== userId){
//     return new Response(JSON.stringify({success : true, message : "User not found"}), {
//     status : 404, headers : {"Content-Type" : "application/json"}
// })
// }

//    }catch(error){
//     return new Response(JSON.stringify({error :"Internal server error", message : "Request could not be proccesses" }),
// {
//     status : 500, headers : {"Content-Type" : "application/json"}
// })
//    }


   

//  }